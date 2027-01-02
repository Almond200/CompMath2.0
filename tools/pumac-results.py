#!/usr/bin/env python3
"""Rate PUMaC from the official results: Divisions A and B, 2015 to 2025 (owner, 2027-01-01).

  python3 tools/pumac-results.py            show what the rule gives, and the biggest changes
  python3 tools/pumac-results.py --apply    write the ratings (the old ones stay in the data file)
  python3 tools/pumac-results.py --check    fail if a rating disagrees with the saved counts
  python3 tools/pumac-results.py --undo [2024 | "Division B" | ...]   put the old ratings and reasons back,
                                            all of them or only those whose name contains the text

PUMaC's results pages list every student's eight marks and a score. From 2016 on the score weighs a solved
problem by w = 1 - ln(share of the field that solved it), so the share is exp(1 - w), and every count comes
out as a whole number. The pages of 2015 have fixed points, so their marks were counted.
tools/data/pumac-solve-counts.json keeps the counts, never a name, with each page's address.

    rating = A + 295 * ln((n - s + 1/2) / (s + 1/2)),  rounded to the nearest 10

for s solvers among the n students who solved at least one problem of the round: the form of
tools/hmmt-results.py with constants A of PUMaC's own, in the data file ("constants"): one for each division,
and lower ones for 2015. DIFFICULTY-RATINGS.md, "PUMaC from the official results", says where they come from.
A Division B copy of a Division A problem gets the rating that Division A's results give.
"""
import json, math, re, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import contest_levels

ROOT = Path(__file__).resolve().parents[1]
COUNTS = ROOT / 'tools/data/pumac-solve-counts.json'
MANUAL = ROOT / 'tools/data/manual-difficulty-ratings.json'
APP = ROOT / 'js/data/problems/difficulty-ratings.js'
ALIASES = ROOT / 'js/data/problems/problem-aliases.json'
REGISTER = ROOT / 'tools/data/diagnostic-reviews.json'
B = 295

slug = lambda ref: re.sub(r'-problem-(?=\d+$)', '-', re.sub(r'[^a-z0-9]+', '-', ref.lower()).strip('-'))


def rating(s, n, a):
    return int(round((a + B * math.log((n - s + 0.5) / (s + 0.5))) / 10) * 10)


def main():
    data = json.loads(COUNTS.read_text())
    raw = MANUAL.read_text()
    manual = json.loads(raw)
    app = APP.read_text()
    canon = json.loads(ALIASES.read_text())
    register = json.loads(REGISTER.read_text())
    by_slug = {slug(r): r for r in manual['ratings']}
    copies = {}
    for copy, main_slug in canon.items():
        copies.setdefault(main_slug, []).append(copy)

    def constant(name):
        year, division = name[:4], name.split('Division ')[1][0]
        return data['constants'].get(f'{year} {division}', data['constants'][division])

    want = {}
    for name, v in data['rounds'].items():
        for i, s in enumerate(v['solved']):
            ref = f'{name}, Problem {i + 1}'
            if s is None or ref in data['kept']:
                continue
            if slug(ref) in canon:
                main = canon[slug(ref)]
                if 'pumac-division-a' not in main:
                    sys.exit(f'{ref} is a copy of {main}: look at it by hand')
                continue    # rated with its Division A original, or kept with it
            value = rating(s, v['n'], constant(name))
            want[ref] = [value, f"Official results: {s} of the {v['n']} students who sat the round solved it."]
            for c in copies.get(slug(ref), []):
                other = by_slug.get(c)
                if not other or 'PUMaC Division B' not in other:
                    sys.exit(f'{c}, a copy of {ref}, is not a PUMaC Division B problem with an estimate: look at it by hand')
                want[other] = [value, f"Official results of the same problem in Division A: {s} of the {v['n']} students who sat that round solved it."]

    # The review register has one entry for a problem and its copies, under the original.
    own = lambda ref: slug(ref) not in canon
    def review(ref, old):
        return {'previous': old, 'elo': want[ref][0], 'reason': want[ref][1] + ' The rating comes from that count; the problem was not solved again for it.'}

    def write(values, reviews):
        nonlocal app
        for r, v in reviews.items():
            if v is None:
                register[slug(r)].pop('ratingReview', None)
            else:
                register[slug(r)]['ratingReview'] = v
        REGISTER.write_text(json.dumps(register, indent=2, ensure_ascii=False) + '\n')
        for r, v in values.items():
            manual['ratings'][r] = v
            app, hits = re.subn(r'("%s": \{"elo":)\d+(,"source":"manual"\})' % re.escape(slug(r)), lambda m: m[1] + str(v[0]) + m[2], app)
            if hits != 1:
                sys.exit('no manual rating in the app file for ' + r)
        MANUAL.write_text(json.dumps(manual, indent=2, ensure_ascii=False) + raw[len(raw.rstrip()):])
        APP.write_text(app)
        contest_levels.follow({r: v[0] for r, v in values.items()})
        print(len(values), 'ratings written')

    if '--check' in sys.argv:
        wrong = [r for r, v in want.items() if manual['ratings'].get(r) != v or f'"{slug(r)}": {{"elo":{v[0]},"source":"manual"}}' not in app
                 or own(r) and register[slug(r)]['ratingReview'] != review(r, data['before'][r][0])]
        if wrong:
            sys.exit(f'PUMaC ratings disagree with the official results for {len(wrong)} problems, e.g. {wrong[0]}')
        print(f'PUMaC ratings: {len(want)} problems match their official solve counts.')
        return
    if '--undo' in sys.argv:
        part = ' '.join(sys.argv[sys.argv.index('--undo') + 1:])
        write({r: v for r, v in data['before'].items() if part in r}, {r: v for r, v in data['reviewsBefore'].items() if part in r})
        return
    old = {r: data['before'].get(r) or manual['ratings'][r] for r in want}
    moved = sorted((v[0] - old[r][0], r, old[r][0], v[0]) for r, v in want.items())
    for part in sorted({f"{r[:4]} {r.split('Division ')[1][0]}" for r in want}):
        m = [x for x in moved if own(x[1]) and f"{x[1][:4]} {x[1].split('Division ')[1][0]}" == part]
        print(f"{part}: {len(m)} problems, average change {sum(x[0] for x in m) / len(m):+.0f}, average size {sum(abs(x[0]) for x in m) / len(m):.0f}")
    mine = [m for m in moved if own(m[1])]
    print(f"{len(mine)} problems and {len(moved) - len(mine)} copies; average change {sum(m[0] for m in mine) / len(mine):+.0f}, "
          f"average size {sum(abs(m[0]) for m in mine) / len(mine):.0f}, {sum(abs(m[0]) >= 200 for m in mine)} by 200 or more")
    for d, r, a, b in mine[:20] + mine[-20:]:
        print(f'  {d:+5d}  {r}: {a} -> {b}   {want[r][1][18:]}')
    if '--apply' in sys.argv:
        reviews = {r: data['reviewsBefore'][r] if r in data['reviewsBefore'] else register[slug(r)].get('ratingReview') for r in want if own(r)}
        head = json.dumps({k: v for k, v in data.items() if k not in ('before', 'reviewsBefore', 'rounds')}, indent=1, ensure_ascii=False)[:-2]
        line = lambda d: ',\n'.join(f'  {json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}' for k, v in d.items())
        COUNTS.write_text(head + ',\n "rounds": {\n' + line(data['rounds']) + '\n },\n "before": {\n' + line(old) + '\n },\n "reviewsBefore": {\n' + line(reviews) + '\n }\n}\n')
        write(want, {r: review(r, old[r][0]) for r in want if own(r)})


if __name__ == '__main__':
    main()
