#!/usr/bin/env python3
"""Move whole contests on the rating scale, with every old rating kept (owner, 2027-01-02).

  python3 tools/contest_levels.py                  show each move: how many problems, and by how much
  python3 tools/contest_levels.py --apply NAME     move one contest (or several: --apply "AMC" "AIME")
  python3 tools/contest_levels.py --undo NAME      put its old ratings back
  python3 tools/contest_levels.py --check          fail if a moved rating is not its old one plus the move

tools/data/contest-levels.json holds the moves. Each has a pattern for its papers (and for its years,
when only some of them move that way) and its points: pairs [old
rating, change], with straight lines between them and the end values beyond them. So a move always keeps the order
of the problems inside a contest. "on" says whether the move is in force, and "before" keeps the rating each
problem had without it (for a LIVE rating that is LIVE's own value, which tools/import-live-ratings.py moves too).

Ratings that are computed from official results move by their constants: those of a paper in published-results.json
and pumac-solve-counts.json rise by the same number, and the old ratings that those files keep for their own --undo
rise with them. DIFFICULTY-RATINGS.md, "Whole contests moved", has the evidence for each move.
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / 'tools/data/contest-levels.json'
MANUAL = ROOT / 'tools/data/manual-difficulty-ratings.json'
PUBLISHED = ROOT / 'tools/data/published-results.json'
PUMAC = ROOT / 'tools/data/pumac-solve-counts.json'
APP = ROOT / 'js/data/problems/difficulty-ratings.js'
REGISTER = ROOT / 'tools/data/diagnostic-reviews.json'

slug = lambda ref: re.sub(r'-problem-(?=\d+$)', '-', re.sub(r'[^a-z0-9]+', '-', ref.lower()).strip('-'))


def load():
    return json.loads(DATA.read_text())


def pattern(m):
    """What the references of a move's papers look like. "years" narrows it to some years."""
    return re.compile(f"(?:{m.get('years', '[0-9]{4}')}) (?:{m['papers']})")


def move_of(data, ref, on_only=True):
    """The name of the move that covers this problem, if any."""
    return next((k for k, m in data['moves'].items() if (m['on'] or not on_only) and pattern(m).match(ref)), None)


def moved(points, old):
    """The rating after a move, rounded to 10."""
    if old <= points[0][0]:
        by = points[0][1]
    elif old >= points[-1][0]:
        by = points[-1][1]
    else:
        by = next(x + (y - x) * (old - a) / (b - a) for (a, x), (b, y) in zip(points, points[1:]) if old <= b)
    return int((old + by) / 10 + 0.5) * 10


def follow(values):
    """Another tool wrote these ratings {ref: new}: keep the saved ones in step, so that --check and --undo stay right."""
    data = load()
    for ref, new in values.items():
        m = data['moves'].get(move_of(data, ref))
        if m:
            p, n = ref.rsplit(', Problem ', 1)
            old = new - m['points'][0][1]      # a contest with official results moves by one number
            if moved(m['points'], old) != new:
                sys.exit(f'{ref}: its contest moves by more than one number, so its rating cannot be followed back')
            m['before'][p][n] = old
    save(data)


def dump_rows(path, data, rows):
    """Write a data file with one line for each entry of the named parts, as its own tool does."""
    line = lambda d: ',\n'.join(f'  {json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}' for k, v in d.items())
    parts = [f' {json.dumps(k)}: ' + (f'{{\n{line(v)}\n }}' if k in rows else json.dumps(v, ensure_ascii=False)) for k, v in data.items()]
    path.write_text('{\n' + ',\n'.join(parts) + '\n}\n')


def main():
    data = load()
    refs = {slug(r): r for r in re.findall(r'\bref:\s*"([^"]+)"', (ROOT / 'js/data/problems/problem-db.js').read_text())}
    app = APP.read_text()
    now = {k: (int(float(e)), s) for k, e, s in re.findall(r'"([^"]+)": \{"elo":([\d.]+),"source":"(\w+)"\}', app)}
    published, pumac = json.loads(PUBLISHED.read_text()), json.loads(PUMAC.read_text())
    paper = lambda ref: ref.rsplit(', Problem ', 1)
    papers = lambda m: {r for r in refs.values() if pattern(m).match(r)}
    saved = lambda m: {f'{p}, Problem {n}': v for p, vs in m['before'].items() for n, v in vs.items()}

    if '--check' in sys.argv:
        wrong, total = [], 0
        for name, m in data['moves'].items():
            if not m['on']:
                continue
            old = saved(m)
            total += len(old)
            wrong += [r for r, v in old.items() if now[slug(r)][0] != moved(m['points'], v)]
            wrong += [r for r in papers(m) if r not in old]
        if wrong:
            sys.exit(f'{len(wrong)} ratings are not their old one plus the move of their contest, e.g. {wrong[0]}')
        print(f'Contest levels: {total} ratings match the moves in force.')
        return

    def shift(name, sign):
        """Put a move in force (sign 1) or take it back (sign -1)."""
        nonlocal app
        m = data['moves'][name]
        if m['on'] == (sign == 1):
            sys.exit(f'{name} is already ' + ('moved' if sign == 1 else 'at its old level'))
        raw = MANUAL.read_text()
        manual, register = json.loads(raw), json.loads(REGISTER.read_text())
        mine = papers(m)
        if sign == 1:
            m['before'] = {}
            for r in refs.values():
                if r in mine:
                    p, n = paper(r)
                    m['before'].setdefault(p, {})[n] = now[slug(r)][0]
        value = {r: moved(m['points'], v) if sign == 1 else v for r, v in saved(m).items()}
        official = {r for d in (published, pumac) for r in d['before']}
        flat = {c for _, c in m['points']}
        for r, v in value.items():
            s, (old, source) = slug(r), now[slug(r)]
            app, hits = re.subn(r'("%s": \{"elo":)[\d.]+' % re.escape(s), lambda k: k[1] + str(v), app)
            if hits != 1:
                sys.exit('no rating in the app file for ' + r)
            if source == 'manual':
                manual['ratings'][r][0] = v
            review = register.get(s, {}).get('ratingReview')
            if review and review['elo'] == old:
                review['elo'] = v
                if r in official:      # its tool writes this entry from the constants and the saved old rating
                    review['previous'] += v - old
                elif sign == 1:
                    review['contestMove'] = v - old
                else:
                    review.pop('contestMove', None)
        mover = pattern(m)
        if any(mover.match(r) for r in official):
            if len(flat) != 1:
                sys.exit(f'{name} has ratings from official results, so its move must be the same for every rating')
            by = sign * flat.pop()
            for r, v in published['before'].items():
                if mover.match(r):
                    v[0] += by
            for p, v in published['papers'].items():
                if mover.match(p + ', Problem 1'):
                    v['a'] += by
            for r, v in pumac['before'].items():
                if mover.match(r):
                    v[0] += by
            if mover.match('2016 PUMaC Division A'):
                pumac['constants'] = {k: v + by for k, v in pumac['constants'].items()}
        m['on'] = sign == 1
        if sign == -1:
            m['before'] = {}
        for d in (published, pumac):   # the reviews that those files put back when they are undone
            for r, v in d.get('reviewsBefore', {}).items():
                ref = refs.get(r, r)
                if v and mover.match(ref) and 'elo' in v:
                    v['elo'] = d['before'][ref][0]
        if any(mover.match(r) for r in published['before']):
            dump_rows(PUBLISHED, published, ('papers', 'before', 'reviewsBefore'))
        if any(mover.match(r) for r in pumac['before']):
            dump_rows(PUMAC, pumac, ('constants', 'kept', 'rounds', 'before', 'reviewsBefore'))
        REGISTER.write_text(json.dumps(register, indent=2, ensure_ascii=False) + '\n')
        MANUAL.write_text(json.dumps(manual, indent=2, ensure_ascii=False) + raw[len(raw.rstrip()):])
        APP.write_text(app)
        save(data)
        now.update({slug(r): (v, now[slug(r)][1]) for r, v in value.items()})
        print(f'{name}: {len(value)} ratings written')

    for flag, sign in (('--apply', 1), ('--undo', -1)):
        if flag in sys.argv:
            names = sys.argv[sys.argv.index(flag) + 1:]
            if not names or set(names) - set(data['moves']):
                sys.exit('name a move: ' + ', '.join(data['moves']))
            for name in names:
                shift(name, sign)
            return

    for name, m in data['moves'].items():
        old = saved(m) if m['on'] else {r: now[slug(r)][0] for r in papers(m)}
        d = [moved(m['points'], v) - v for v in old.values()]
        print(f"{name}: {len(d)} problems, {'moved' if m['on'] else 'not moved yet'}, by {min(d):+d} to {max(d):+d}, {sum(d) / len(d):+.0f} on average")


def save(data):
    row = lambda v: json.dumps(v, ensure_ascii=False)
    moves = []
    for k, m in data['moves'].items():
        head = ',\n'.join(f'   {json.dumps(a)}: {row(b)}' for a, b in m.items() if a != 'before')
        before = ',\n'.join(f'    {json.dumps(p)}: {row(v)}' for p, v in m['before'].items())
        moves.append(f'  {json.dumps(k)}: {{\n{head},\n   "before": {{\n{before}\n   }}\n  }}')
    DATA.write_text('{\n "about": ' + row(data['about']) + ',\n "moves": {\n' + ',\n'.join(moves) + '\n }\n}\n')


if __name__ == '__main__':
    main()
