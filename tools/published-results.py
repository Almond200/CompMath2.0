#!/usr/bin/env python3
"""Rate the problems of contests that published what share of their students got each answer right (owner, 2027-01-01).

  python3 tools/published-results.py            show what the rule gives, and the biggest changes
  python3 tools/published-results.py --apply    write the ratings (the old ones stay in the data file)
  python3 tools/published-results.py --check    fail if a rating disagrees with the saved results
  python3 tools/published-results.py --undo [2010 | "AMC 8" | ...]   put the old ratings back, LIVE's included,
                                                all of them or only those whose name contains the text

tools/data/published-results.json keeps each paper's totals, never a name or a mark of a student: the percent of
students who chose the right answer, who left it blank, and who chose the least popular wrong answer.

On a multiple-choice question some right answers are guesses. Nobody works out the least popular wrong answer, so
its share is taken as the share of pure guesses on each choice:

    p = right - least popular wrong,    rating = a + b * ln((1 - p) / p),  rounded to the nearest 10

with constants a and b of each paper. Where the number of solvers was published instead ("solved"), nothing is taken
off, and (1 - p) / p is (n - s + 1/2) / (s + 1/2) for s solvers among n students. DIFFICULTY-RATINGS.md, "Contests with percent correct", says where they
come from. When the right answer was chosen hardly more than the average wrong one (less than 2 percent of the
students more), the result only says "at least this hard": the rating goes up to that limit (p at least 0.02) but
never down. A share above 0.98 counts as 0.98, since the few others mostly slipped. A problem on two or three papers of the same day gets the average of what those papers give.
"""
import json, math, re, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import contest_levels

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / 'tools/data/published-results.json'
MANUAL = ROOT / 'tools/data/manual-difficulty-ratings.json'
APP = ROOT / 'js/data/problems/difficulty-ratings.js'
ALIASES = ROOT / 'js/data/problems/problem-aliases.json'
REGISTER = ROOT / 'tools/data/diagnostic-reviews.json'
LEAST, MOST, HARD = 0.02, 0.98, 2

slug = lambda ref: re.sub(r'-problem-(?=\d+$)', '-', re.sub(r'[^a-z0-9]+', '-', ref.lower()).strip('-'))
list_of = lambda xs: xs[0] if len(xs) == 1 else ', '.join(xs[:-1]) + ' and ' + xs[-1]


def one(paper, i):
    """What one paper says about its question i: (rating before rounding, only a lower limit?, the result in words)."""
    if 'solved' in paper:    # a count of solvers, for answers written out
        n, s = paper['students'], paper['solved'][i]
        return paper['a'] + paper['b'] * math.log((n - s + 0.5) / (s + 0.5)), False, f"solved by {s} of the {n} students on"
    right, guess = paper['right'][i], paper['guess'][i]
    if guess is None:      # a number had to be written, so nothing was guessed
        p, limit = right / 100, False
    else:
        limit = right - (100 - right - paper['blank'][i]) / 4 < HARD
        p = (right - guess) / 100
        p = max(p, LEAST) if limit else p
    p = min(p, MOST)
    return paper['a'] + paper['b'] * math.log((1 - p) / p), limit, f'answered right by {right:g}% on'


def targets(data, app_ratings, canon):
    """{main slug: (rating, reason, [refs on the papers])} from the papers; old ratings count only for lower limits."""
    found = {}
    for name, paper in data['papers'].items():
        for i in range(len(paper.get('right') or paper['solved'])):
            ref = f'{name}, Problem {i + 1}'
            if 'right' in paper and paper['right'][i] is None:
                continue
            found.setdefault(canon.get(slug(ref), slug(ref)), []).append((name, ref) + one(paper, i))
    out = {}
    for main, rows in found.items():
        exact = [r for r in rows if not r[3]] or rows
        value = sum(r[2] for r in exact) / len(exact)
        reason = 'Official results: ' + list_of([f'{r[4]} the {r[0]}' for r in rows]) + '.'
        if exact[0][3]:
            value = max(value, app_ratings[main])
            reason += ' Hardly more than by guessing, so this is a lower limit: the old rating stays if it is higher.'
        out[main] = (int(round(value / 10)) * 10, reason, [r[1] for r in rows])
    return out


def main():
    data = json.loads(DATA.read_text())
    raw = MANUAL.read_text()
    manual = json.loads(raw)
    app = APP.read_text()
    now = {k: (int(float(e)), s) for k, e, s in re.findall(r'"([^"]+)": \{"elo":([\d.]+),"source":"(\w+)"\}', app)}
    canon = json.loads(ALIASES.read_text())
    register = json.loads(REGISTER.read_text())
    refs = {slug(r): r for r in re.findall(r'\bref:\s*"([^"]+)"', (ROOT / 'js/data/problems/problem-db.js').read_text())}
    copies = {}
    for copy, main_slug in canon.items():
        copies.setdefault(main_slug, []).append(copy)
    before = data['before']
    old = {s: before[refs[s]][0] if refs[s] in before else now[s][0] for s in now if s in refs}
    want = targets(data, old, canon)
    for other in ('pumac-solve-counts.json', 'hmmt-solve-rates.json'):
        if any(r in (ROOT / 'tools/data' / other).read_text() for m in want for r in want[m][2]):
            sys.exit('a problem here is already rated from ' + other)
    every = {s: want[m][:2] for m in want for s in [m, *copies.get(m, [])]}
    review = lambda m: {'previous': old[m], 'elo': want[m][0], 'reason': want[m][1] + ' The rating comes from that share; the problem was not solved again for it.'}

    def write(values, reviews):
        nonlocal app
        for m, v in reviews.items():
            if v is None:
                register[m].pop('ratingReview', None)
            else:
                register[m]['ratingReview'] = v
        REGISTER.write_text(json.dumps(register, indent=2, ensure_ascii=False) + '\n')
        for s, (elo, source, reason) in values.items():
            if reason is None:
                manual['ratings'].pop(refs[s], None)
            else:
                manual['ratings'][refs[s]] = [elo, reason]
            app, hits = re.subn(r'("%s": )\{"elo":[\d.]+,"source":"\w+"\}' % re.escape(s), lambda m: m[1] + json.dumps({'elo': elo, 'source': source}, separators=(',', ':')), app)
            if hits != 1:
                sys.exit('no rating in the app file for ' + s)
        for source in ('live', 'manual'):
            app = re.sub(r'("%sCount": )\d+' % source, lambda m: m[1] + str(app.count(f'"source":"{source}"')), app)
        MANUAL.write_text(json.dumps(manual, indent=2, ensure_ascii=False) + raw[len(raw.rstrip()):])
        APP.write_text(app)
        contest_levels.follow({refs[s]: v[0] for s, v in values.items()})
        print(len(values), 'ratings written')

    def save():
        line = lambda d: ',\n'.join(f'  {json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}' for k, v in d.items())
        parts = [f' {json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}' for k, v in data.items() if k not in ('papers', 'before', 'reviewsBefore')]
        parts += [f' "{k}": {{\n' + line(data[k]) + '\n }' for k in ('papers', 'before', 'reviewsBefore')]
        DATA.write_text('{\n' + ',\n'.join(parts) + '\n}\n')

    if '--check' in sys.argv:
        wrong = [s for s, v in every.items() if now[s] != (v[0], 'manual') or manual['ratings'].get(refs[s]) != list(v) or refs[s] not in before]
        wrong += [m for m in want if m in register and register[m].get('ratingReview') != review(m)]
        if wrong:
            sys.exit(f'Ratings disagree with the published results for {len(wrong)} problems, e.g. {wrong[0]}. If only the register entry is new, --apply fills it in')
        print(f'Published results: {len(want)} problems and {len(every) - len(want)} copies match.')
        return
    if '--undo' in sys.argv:
        part = ' '.join(sys.argv[sys.argv.index('--undo') + 1:])
        mains = [m for m in want if any(part in refs[s] for s in [m, *copies.get(m, [])])]
        undo = [s for m in mains for s in [m, *copies.get(m, [])]]
        write({s: before[refs[s]] for s in undo}, {m: data['reviewsBefore'][m] for m in mains if m in data['reviewsBefore']})
        for s in undo:
            del before[refs[s]]    # LIVE's value, or the estimate, is in force again
        save()
        return
    groups = {}
    for m, v in want.items():
        groups.setdefault(re.sub(r'^\d{4} (Spring |Fall )?', '', refs[m].split(', Problem')[0]), []).append((v[0] - old[m], refs[m], old[m], v[0]))
    for g, rows in [*sorted(groups.items()), ('All', sum(groups.values(), []))]:
        d = [x[0] for x in rows]
        print(f'{g}: {len(d)} problems, average change {sum(d) / len(d):+.0f}, average size {sum(map(abs, d)) / len(d):.0f}, {sum(abs(x) >= 200 for x in d)} by 200 or more, {d.count(0)} the same')
    moved = sorted(sum(groups.values(), []))
    for d, r, a, b in moved[:20] + moved[-20:]:
        print(f'  {d:+5d}  {r}: {a} -> {b}   {want[slug(r)][1][18:]}')
    if '--apply' in sys.argv:
        for s in every:
            if refs[s] not in before:
                before[refs[s]] = [now[s][0], now[s][1], manual['ratings'].get(refs[s], [0, None])[1]]
        for m in want:
            if m in register:
                data['reviewsBefore'].setdefault(m, register[m].get('ratingReview'))
        save()
        write({s: (v[0], 'manual', v[1]) for s, v in every.items()}, {m: review(m) for m in want if m in register})


if __name__ == '__main__':
    main()
