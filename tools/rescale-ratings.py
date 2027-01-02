#!/usr/bin/env python3
"""Put ten contests' author estimates on the scale of the AMC ratings (2026-12-24).

  python3 tools/rescale-ratings.py            check the rule against the pairs and show each contest
  python3 tools/rescale-ratings.py --apply    write the ratings (once; the old values stay in the data file)
  python3 tools/rescale-ratings.py --undo     put the old values back

Since 2027-01-02 these contests stand 250 higher, with the AMC (tools/contest_levels.py), so --undo first needs
tools/contest_levels.py --undo for them, and the error of the pairs is shown without that move.

The rule, the re-solved problems, the test pairs and every old value are in
tools/data/rating-scale-2026-12-24.json. DIFFICULTY-RATINGS.md explains the method.
"""
import json, re, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import contest_levels

ROOT = Path(__file__).resolve().parents[1]
SCALE = ROOT / 'tools/data/rating-scale-2026-12-24.json'
MANUAL = ROOT / 'tools/data/manual-difficulty-ratings.json'
APP = ROOT / 'js/data/problems/difficulty-ratings.js'
ALIASES = ROOT / 'js/data/problems/problem-aliases.json'

slug = lambda ref: re.sub(r'-problem-(?=\d+$)', '-', re.sub(r'[^a-z0-9]+', '-', ref.lower()).strip('-'))
median = lambda v: sorted(v)[len(v) // 2]


def rule_for(scale, ref):
    return next((k for k in scale['rules'] if re.match(r'\d{4} ' + re.escape(k), ref)), None)


def rescaled(points, old):
    """Straight lines between the rule's points, rounded to 10."""
    if old <= points[0][0]:
        return points[0][1]
    for (a, x), (b, y) in zip(points, points[1:]):
        if old <= b:
            return round((x + (y - x) * (old - a) / (b - a)) / 10) * 10
    return points[-1][1]


def main():
    scale = json.loads(SCALE.read_text())
    manual = json.loads(MANUAL.read_text())
    app = APP.read_text()
    rated = {m[1]: (int(m[2]), m[3]) for m in re.finditer(r'"([^"]+)": \{"elo":(\d+),"source":"(\w+)"\}', app)}
    old = {f'{paper}, Problem {n}': v for paper, vs in scale['before'].items() for n, v in vs.items()}
    refs = [r for r in manual['ratings'] if rule_for(scale, r) and rated.get(slug(r), (0, ''))[1] == 'manual']
    if not old:
        old = {r: manual['ratings'][r][0] for r in refs}

    judged = {**scale['kept'], **scale['resolved']}
    new = {}
    for r in refs:
        new[r] = judged.get(r) or rescaled(scale['rules'][rule_for(scale, r)], old[r])
    # The same problem in two papers keeps one rating; a rating judged by itself wins.
    canon, group = json.loads(ALIASES.read_text()), {}
    for r in refs:
        s = slug(r)
        while s in canon:
            s = canon[s]
        group.setdefault(s, []).append(r)
    for s, rs in group.items():
        anchor = rated.get(s, (0, ''))
        solved = [judged[r] for r in rs if r in judged]
        value = anchor[0] if anchor[1] == 'live' else solved[0] if solved else median([new[r] for r in rs])
        for r in rs:
            new[r] = value

    levels = contest_levels.load()['moves']['AMC']
    live = lambda r: rated[slug(r)][0] - (levels['points'][0][1] if levels['on'] else 0)
    pairs = [(old[r], rescaled(scale['rules'][rule_for(scale, r)], old[r]), live(m)) for r, m in scale['pairs'].items()]
    print(f"{len(pairs)} test pairs: median error {median([abs(a - t) for a, b, t in pairs])} before, "
          f"{median([abs(b - t) for a, b, t in pairs])} after; median shift {median([a - t for a, b, t in pairs])} before, "
          f"{median([b - t for a, b, t in pairs])} after")
    for k in scale['rules']:
        rs = [r for r in refs if rule_for(scale, r) == k]
        num = lambda r: int(r.rsplit(' ', 1)[1])
        last = {}
        for r in rs:
            last[r.rsplit(',', 1)[0]] = max(last.get(r.rsplit(',', 1)[0], 0), num(r))
        quarter = lambda r: min(3, (num(r) - 1) * 4 // last[r.rsplit(',', 1)[0]])
        line = lambda v: '/'.join(str(median([v[r] for r in rs if quarter(r) == q])) for q in range(4))
        print(f'{k}: {len(rs)} problems, medians by quarter of the paper {line(old)} -> {line(new)}')

    if '--apply' in sys.argv or '--undo' in sys.argv:
        if any(contest_levels.move_of(contest_levels.load(), r) for r in refs):
            sys.exit('first take back the later move of these contests: tools/contest_levels.py --undo')
        values = old if '--undo' in sys.argv else new
        if '--apply' in sys.argv and not scale['before']:
            for r, v in old.items():
                paper, n = r.split(', Problem ')
                scale['before'].setdefault(paper, {})[n] = v
            text = json.dumps({k: v for k, v in scale.items() if k != 'before'}, indent=1, ensure_ascii=False)
            text = re.sub(r'\[\s+(\d+),\s+(\d+)\s+\]', r'[\1, \2]', text)
            rows = ',\n'.join(f'  {json.dumps(p)}: {json.dumps(v)}' for p, v in scale['before'].items())
            SCALE.write_text(text[:-2] + ',\n "before": {\n' + rows + '\n }\n}\n')
        raw = MANUAL.read_text()
        for r, v in values.items():
            manual['ratings'][r][0] = v
            app = app.replace(f'"{slug(r)}": {{"elo":{rated[slug(r)][0]},', f'"{slug(r)}": {{"elo":{v},', 1)
        first = json.dumps(json.loads(raw), indent=2, ensure_ascii=False)
        MANUAL.write_text(json.dumps(manual, indent=2, ensure_ascii=False) + raw[len(raw.rstrip()):])
        assert first.strip() == raw.strip() or '--force' in sys.argv, 'manual ratings file has another layout'
        APP.write_text(app)
        print(len(values), 'ratings written')


if __name__ == '__main__':
    main()
