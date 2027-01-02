#!/usr/bin/env python3
"""Add new contest problems, or follow-ups for existing ones, from a compact authoring file.

python3 tools/add-problems.py FILE... [--papers papers.json] [--followups-only | --finish] [--check]

One block per problem:

@ 2026 BMT Algebra, Problem 1
cards: linear-elimination            the cards the solution uses (`main:` is optional; `alt:` with `as:`, a second
                                     route opening "Alternatively, ", too; `cards: none` where no card fits)
tree: alg.eq.linear.system
elo: 900 ; why this level            left out with --followups-only; the rule is at the top of DIFFICULTY-RATINGS.md
ans: 9/4                             a typed answer, or `letter: C` for a multiple-choice paper
s: a brief solution                  may run over several lines and paragraphs
figure: drawn                        for a geometry problem printed without a figure: `drawn` (it is in problem-diagrams.js),
                                     `not needed ; why`, or `not done ; why`. The script says so when a block needs this line
i: the key idea shown after an attempt: it says the idea in one short sentence and never asks
c: a check on the work
q: using the intersection point      completes "Which step in ... needs practice?"
C: label :: task [card]              one line per step that may need practice: C concept, S starting,
                                     R recognition, X carelessness, T timing, N connect
D: task [card]                       a task for a reader who used another route; the card is optional
v: how the answer was verified       what was really done, by computer or by hand (goes to the review register)
sub: algebra                         the subject, where the problem has no topic
also: REF | REF                      the same follow-up for the same problem in other papers
src: https://...                     sources for the register, if not the paper itself

`same: 2024 PUMaC Division A Algebra, Problem 1` makes the block a second appearance of that problem:
it copies cards, tree, rating, answer and solution, and adds the alias.

What a problem needs is the table in CONVENTIONS §11, "Finishing a problem". The register's `steps` get one answer for each
step: done, not done, or not needed and why. With --followups-only, `kept: cards tree solution` says that the cards and the
topic were compared with the solution, and that the solution was checked; what a block doesn't say is recorded as not done.

--finish completes problems that are already in the archive: `s:` becomes their brief solution, and `cards:`, `main:`,
`alt:`/`as:`, `tree:`, `elo:`, `ans:` and `note:` replace what is there when given (left out, they stay). The follow-up is
added, or replaced when the block has steps; a problem that has one may leave it out. The register records the review,
with the old rating beside a changed one. The script fills in no judgment by itself: what stays is named in
`kept: cards tree followup` once it has been compared with the solution, and a rating that is an author estimate takes
`elo: 1400 ; why` or, where the number fits, `elo: keep ; why`; `elo: open ; why` says that nobody has judged it yet.
`elo: keep` leaves a reason that is already written down for the rating as it is.
LIVE's ratings and official results are not changed, so they take no line (DIFFICULTY-RATINGS.md). `also:` completes the same problem in other papers; its copies must end up
with the same cards, topics and rating, so give them where they differ now. A `tree:` takes a calculus problem back into the
topic tree. It refuses a problem that has a solution already, unless `redo: yes`.

papers.json: {"2026 BMT Algebra": {"url": ..., "solUrl": ..., "place": "before 2025 BMT Algebra", "links": true,
"ratingUrl": ...}}. `place` says where the paper's block goes in problem-db.js ("before X" or "after X");
`links` also lists the addresses in contest-papers.js (leave it out when js/contest-sources.js builds them).

The script writes problem-db.js, manual-difficulty-ratings.json, difficulty-ratings.js (its manual rows only; the
LIVE snapshot is untouched), the answer keys, contest-papers.js, problem-aliases.json, review-guidance.js and
diagnostic-reviews.json. Then run tools/build-problem-catalog.cjs, tools/check-twins.cjs (is a new problem already here
in another paper?) and tools/check-problems.sh. --check only validates; with --finish it also puts every file together and
writes none of them.
"""
import copy, json, re, sys, argparse
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / 'js/data/problems'
STEP = {'C': 'concept', 'S': 'starting', 'R': 'recognition', 'X': 'carelessness', 'T': 'timing', 'N': 'connect'}
SUBJECT = {'alg': 'algebra', 'cp': 'combinatorics', 'geo': 'geometry', 'nt': 'number theory'}
KEYS = 'redo kept cards main alt as tree elo ans fmt letter s i c q D v src same also note sub figure'.split() + list(STEP)
# *word* reaches the reader as asterisks (CONVENTIONS); formulas and the * of a product with spaces are fine
markdown = lambda t: re.search(r'(?<![\w^_{*])\*(?![\s*])[^*\n]+?(?<!\s)\*(?![\w*])', re.sub(r'\$[^$]*\$', 'M', t))
slug = lambda ref: re.sub(r'^-+|-+$', '', re.sub(r'[^a-z0-9]+', '-', re.sub(r',?\s*problem\s+', '-', ref.lower())))
J = lambda v: json.dumps(v, ensure_ascii=False)


OFFICIAL = re.compile(r'Official results|Author estimate \(Lehigh posts')   # ratings from solve counts


def figures():
    """The problems with a figure of their own, printed or drawn for the app."""
    drawn = set(re.findall(r'PROB\["([^"]+)"\] =', (ROOT / 'js/data/diagrams/problem-diagrams.js').read_text()))
    printed = {m.group(1) for f in (DATA / 'statements').rglob('*.js')
               for m in re.finditer(r'^"?([a-z0-9-]+)"?: \{ ?s: String\.raw`([^`]*)`', f.read_text(), re.M) if '@@fig:' in m.group(2)}
    return drawn, printed


def figure_step(b, s, nodes, drawn, printed, err):
    """The figure's answer for the register; a geometry problem without a printed figure has to give one."""
    if s in printed: return 'not needed: the statement prints one'
    if s in drawn: return 'done'
    if not any(n.startswith('geo') for n in nodes): return 'not needed: not geometry'
    said, _, why = b.get('figure', '').partition(' ; ')
    if said == 'drawn': err(b, 'figure: drawn, but problem-diagrams.js has none')
    elif said not in ('not needed', 'not done') or not why: err(b, 'geometry without a figure: draw one, or figure: not needed ; why, or figure: not done ; why')
    return f'{said}: {why}' if said == 'not needed' else 'not done'


def parse(path):
    blocks, cur, key = [], None, None
    for line in path.read_text().split('\n'):
        m = re.match(r'@ (.+)$', line)
        if m:
            cur = {'ref': m.group(1).strip(), 'steps': []}; blocks.append(cur); key = None; continue
        if cur is None: continue
        m = re.match(r'(%s): (.*)$' % '|'.join(KEYS), line)
        if m:
            key, value = m.groups()
            if key in STEP:
                label, _, task = value.partition(' :: ')
                card = re.search(r'\s*\[([a-z0-9-]+)\]$', task)
                assert task, (cur['ref'], line)
                cur['steps'].append((STEP[key], label.strip(), task[:card.start()] if card else task.strip(), card and card.group(1)))
            else:
                assert key not in cur, (cur['ref'], 'twice', key)
                cur[key] = value
        elif key and key not in STEP: cur[key] += '\n' + line
        elif line.strip(): raise SystemExit(f'{cur["ref"]}: stray line {line!r}')
    for b in blocks:
        for k, v in b.items():
            if isinstance(v, str): b[k] = v.strip()
        # A card at the end of `D:` belongs to that choice, as in a step; anywhere else a reader would see its id.
        card = re.search(r'\s*\[([a-z]{3,}(?:-[a-z0-9]+)*)\]$', b.get('D', ''))
        if card: b['D'], b['Dcard'] = b['D'][:card.start()], card.group(1)
        for text in [b.get(k, '') for k in 'icqD'] + [x for s in b['steps'] for x in s[1:3]]:
            if re.search(r'\[[a-z]{3,}(?:-[a-z0-9]+)*\]', text): raise SystemExit(f'{b["ref"]}: a card id stands inside the text {text!r}')
        if '?' in b.get('i', ''): raise SystemExit(f'{b["ref"]}: a key idea says the idea and does not ask for it (CONVENTIONS, section 16)')
    return blocks


def insert_sorted(text, start, rows):
    """Insert '    "key": value,' rows into the sorted run of one-line rows that begins after `start`."""
    head, tail = text[:start], text[start:].split('\n')
    end = next(i for i, l in enumerate(tail) if i and not re.match(r'\s*"', l))
    body = tail[1:end]
    if body and not body[-1].rstrip().endswith(','): body[-1] += ','; trail = False
    else: trail = True
    pad = re.match(r'\s*', body[0]).group() if body else '    '
    keyof = lambda l: re.match(r'\s*"([^"]+)"', l).group(1)
    have = {keyof(l): i for i, l in enumerate(body)}
    for k, row in rows.items():
        line = f'{pad}"{k}": {row},'
        if k in have: body[have[k]] = line; continue
        at = next((i for i, l in enumerate(body) if keyof(l) > k), len(body))
        body.insert(at, line); have = {keyof(l): i for i, l in enumerate(body)}
    if not trail: body[-1] = body[-1].rstrip(',')
    return head + '\n'.join(tail[:1] + body + tail[end:])


def known():
    """The card ids and the topic-tree nodes."""
    cards = set(re.findall(r'"([a-z0-9-]+)":', (ROOT / 'js/data/topic-homes.js').read_text()))
    for f in ROOT.glob('js/data/**/*.js'):
        if 'problems' not in f.parts and 'curriculum' not in f.parts: cards |= set(re.findall(r'\bid:\s*"([a-z0-9-]+)"', f.read_text()))
    return cards, set(re.findall(r'^\s*\["([a-z0-9.]+)",', (ROOT / 'js/data/topic-tree.js').read_text(), re.M))


def followup(b, have):
    choices = {}
    for kind, label, task, card in b['steps']: choices[kind] = {'label': label, 'task': task, **({'card': card} if card else {})}
    choices['different'] = {'label': 'I attempted a different approach.', 'task': b['D'], **({'card': b['Dcard']} if 'Dcard' in b else {})}
    choices['none'] = {'label': 'None of these describes my difficulty.'}
    first = next((c for _, _, _, c in b['steps'] if c), (have or [None])[0])
    return {**({'practiceCard': first} if first else {}), 'insight': b['i'], 'check': b['c'],
            'diagnostic': {'question': f'Which step in {b["q"]} needs practice?', 'choices': choices}}


def fields(row):
    """A problem's line in problem-db.js as {field: its value as written}, and what stands after the closing brace."""
    out, at = {}, row.index('{') + 1
    value = re.compile(r'\s*(\w+):\s*("(?:[^"\\]|\\.)*"|\[(?:[^"\]]|"(?:[^"\\]|\\.)*")*\])\s*(,?)')
    while m := value.match(row, at):
        out[m.group(1)] = m.group(2); at = m.end()
    end = re.fullmatch(r'\s*(\}.*)', row[at:])
    if not end: raise SystemExit('cannot read this line of problem-db.js: ' + row[:120])
    return out, end.group(1)


def write_all(files):
    """Write every file, or none: each goes beside its place first, and the places change only when all are there.
    If a place can't be changed, the ones already changed get their old text back. (A crash or a power cut
    in between is not covered: `git status` shows it, and `git checkout` undoes it.)"""
    ready, old, done = [], {f: f.read_bytes() if f.exists() else None for f in files}, []
    try:
        for f, text in files.items():
            spare = f.with_name(f.name + '.new'); ready.append((spare, f)); spare.write_text(text)
    except OSError:
        for spare, _ in ready: spare.unlink(missing_ok=True)
        raise
    try:
        for spare, f in ready: spare.replace(f); done.append(f)
    except OSError as failure:
        stuck = []
        for f in done:
            try: f.unlink() if old[f] is None else f.write_bytes(old[f])
            except OSError: stuck.append(str(f))
        for spare, _ in ready: spare.unlink(missing_ok=True)
        if stuck: raise SystemExit(f'{failure}\nThese files have the new text and could not be put back: ' + ', '.join(stuck))
        raise


def finish(blocks, check):
    """Complete problems of the archive that had no solution (see the opening comment)."""
    db = (DATA / 'problem-db.js').read_text(); cards, nodes = known(); problems = []
    guide = (DATA / 'review-guidance.js').read_text(); reg_f = ROOT / 'tools/data/diagnostic-reviews.json'; reg = json.loads(reg_f.read_text())
    man_f = ROOT / 'tools/data/manual-difficulty-ratings.json'; manual = json.loads(man_f.read_text())
    # A problem whose rating comes from solve counts now keeps it, whatever estimate is still on file.
    live = set(re.findall(r'"([^"]+)": \{"elo":\d+,"source":"live"\}', (DATA / 'difficulty-ratings.js').read_text()))
    rated = lambda ref: None if slug(ref) in live and not OFFICIAL.match((manual['ratings'].get(ref) or [0, ''])[1]) else manual['ratings'].get(ref)
    err = lambda b, t: problems.append(f'{b["ref"]}: {t}')
    blocks += [{**b, 'ref': r, 'twin': b['ref']} for b in blocks for r in filter(None, b.get('also', '').split(' | '))]
    urls = {}
    for f in (DATA / 'statements').rglob('*.js'):
        t = f.read_text()
        for b in blocks:
            m = re.search(r'^"?' + re.escape(slug(b['ref'])) + r'"?: \{.*?\bu: "([^"]+)"', t, re.M)
            if m: urls[b['ref']] = m.group(1)
    ids = lambda have, k: json.loads(have.get(k, '[]'))
    aliases = json.loads((DATA / 'problem-aliases.json').read_text())
    new, short, notes, letters = {}, {}, {}, {}; drawn, printed = figures()
    if len({b['ref'] for b in blocks}) < len(blocks): raise SystemExit('a problem has two blocks')
    for b in blocks:
        s = b['slug'] = slug(b['ref'])
        m = re.search(r'^  \{ ref: "' + re.escape(b['ref']) + r'", .*$', db, re.M)
        if not m: err(b, 'not in the database'); continue
        b['row'] = m.group(0); row, b['tail'] = fields(m.group(0)); b['fields'] = row
        if b.get('redo', 'no') not in ('yes', 'no'): err(b, 'redo: is yes or no')
        if json.loads(row.get('strategy', '""')) and b.get('redo') != 'yes': err(b, 'has a solution already')
        if 'same' in b: err(b, 'same: does not go with --finish; use also:')
        if 's' not in b: err(b, 'missing s')
        b['have'] = [c for c in b['cards'].split() if c != 'none'] if 'cards' in b else ids(row, 'cards')
        b['nodes'] = b['tree'].split() if 'tree' in b else ids(row, 'tree')
        b['second'] = b['alt'].split() if 'alt' in b else ids(row, 'alternateCards')
        for c in b['have'] + b['second'] + b.get('main', '').split():
            if c not in cards: err(b, 'unknown card ' + c)
        if 'main' not in b and set(ids(row, 'mainCards')) - set(b['have']): err(b, 'its main card is no longer among its cards: give main:')
        for n in b['nodes']:
            if n not in nodes: err(b, 'unknown topic ' + n)
        old = rated(b['ref']); kept = b.get('kept', '').split()
        # Judged by an author, not taken from solve counts.
        estimate = old and not OFFICIAL.match(old[1])
        b['open'] = b.get('elo', '').startswith('open ; ')
        if old and 'elo' in b: b['elo'] = re.sub(r'^(keep|open)(?= ; )', str(old[0]), b['elo'])
        if estimate and 'elo' not in b: err(b, f'judge its rating, {old[0]}: elo: N ; why, elo: keep ; why, or elo: open ; why')
        if old and not estimate and 'elo' in b: err(b, 'its rating comes from official solve counts and is not changed: leave elo: out')
        if set(kept) - {'cards', 'tree', 'followup'}: err(b, 'kept: names cards, tree or followup')
        for k in ('cards', 'tree'):
            if k not in b and k not in kept and (k == 'cards' or b['nodes']): err(b, f'give {k}: or, after comparing them with the solution, kept: {k}')
        b['level'] = b['elo'].split()[0] if 'elo' in b else str((old or [''])[0])
        if 'twin' in b:
            lead = next(x for x in blocks if x['ref'] == b['twin'])
            for k in ('have', 'nodes', 'level'):
                if b[k] != lead.get(k): err(b, f'differs from {b["twin"]} in {k}: {lead.get(k)} and {b[k]}')
        if ('alt' in b) != ('as' in b): err(b, 'alt: and as: go together')
        if not b['nodes'] and 'sub' not in b: err(b, 'has no topic: give sub:')
        b['fig'] = figure_step(b, s, b['nodes'], drawn, printed, err)
        for k in ('s', 'as'):
            if k in b: b[k] = re.sub(r'\$[^$]*\$', lambda m: re.sub(r'<\s*', r'\\lt ', m.group(0)), b[k])
        if 'v' not in b: err(b, 'missing v')
        if 'letter' in b and not re.fullmatch('[A-E]', b['letter']): err(b, 'letter: is one of A to E')
        guided = f'\n  "{aliases.get(s, s)}": {{' in guide
        if guided and not b['steps'] and 'followup' not in kept: err(b, 'read its follow-up again: write new steps, or kept: followup')
        if b['steps'] or not guided:
            for k in 'icqD':
                if k not in b: err(b, 'missing ' + k)
            if len(b['steps']) < 2: err(b, 'needs at least two steps')
            if len({x[0] for x in b['steps']}) < len(b['steps']): err(b, 'a step kind is used twice')
            if b.get('Dcard') and b['Dcard'] not in b['have'] + b['second']: err(b, 'follow-up card not among the cards: ' + b['Dcard'])
            for x in b['steps']:
                if x[3] and x[3] not in b['have'] + b['second']: err(b, 'follow-up card not among the cards: ' + x[3])
                if '$' in x[1] + x[2]: err(b, 'steps are plain text, without $')
            for k in ('i', 'c', 'q', 'D'):
                if '$' in b.get(k, ''): err(b, k + ' is plain text, without $')
        for k, v in b.items():
            if isinstance(v, str) and k != 'row' and '\u2014' in v: err(b, k + ' has an em dash')
            if isinstance(v, str) and k != 'row' and markdown(v): err(b, k + ' has *emphasis*, which readers see as asterisks')
        old = rated(b['ref'])
        if 'elo' in b:
            if not re.match(r'\d+ ; .', b['elo']): err(b, 'elo needs a number and a reason')
            elif not old: err(b, 'its rating is not one of ours')
    if problems: raise SystemExit('\n'.join(problems))
    print(len(blocks), 'blocks are valid')
    for b in blocks:
        s, row = b['slug'], b['row']
        # Only the fields the block gives change; an alternate solution, hints or an address it leaves out stay.
        f = dict(b['fields']); f['cards'] = J(b['have']); f['strategy'] = J(b['s'])
        if b['nodes']: f['tree'] = J(b['nodes']); f.pop('offtree', None)
        if 'main' in b: f['mainCards'] = J(b['main'].split())
        if 'alt' in b:
            f['alternateCards'], f['alternateStrategy'] = J(b['second']), J(b['as'])
            if set(ids(f, 'alternateMainCards')) - set(b['second']): f.pop('alternateMainCards')
        db = db.replace(row, '  { ' + ', '.join(f'{k}: {v}' for k, v in f.items()) + ' ' + b['tail'])
        old = rated(b['ref']); lead = aliases.get(s, s); r = copy.deepcopy(reg.get(lead, {}))
        r.update(subject=b.get('sub') or (SUBJECT[b['nodes'][0].split('.')[0]] if b['nodes'] else r['subject']), verification=b['v'],
                 steps={'solved': 'done', 'solution': 'done', 'cards': 'done', 'topic': 'done' if b['nodes'] else 'not needed: outside the topic tree',
                        'rating': 'not needed: from LIVE or official results' if 'elo' not in b else 'not done' if b['open'] else 'done',
                        'followup': 'done', 'figure': b['fig']},
                 sources=list(dict.fromkeys(b['src'].split() if 'src' in b else r.get('sources', []) + [u for u in [urls.get(b['ref'])] if u])))
        for k in ('mathVerified', 'cardsReviewed', 'followUpsReviewed'): r.pop(k, None)   # `steps` says it
        if not r['sources']: del r['sources']
        if 'elo' in b:
            n, why = b['elo'].split(' ; ', 1); n = int(n)
            had = r.get('ratingReview') or {}; same = n == old[0]   # a rating that stays keeps the reasons written down for it
            if not (same and had.get('elo') == n and had.get('judged') is not False and had.get('reason')):
                r['ratingReview'] = ({'judged': False} if b['open'] else {}) | {'previous': old[0], 'elo': n, 'reason':
                    f'Not judged yet: {why}.' if b['open'] else f'Keep {n}: {why}.' if same else f'{old[0]} to {n}: {why}.'}
            if not b['open'] and not (same and manual['ratings'].get(b['ref'], [None])[0] == n):
                manual['ratings'][b['ref']] = [n, 'Author estimate: ' + why + '.']; new[s] = f'{{"elo":{n},"source":"manual"}}'
        # Copies of one question share one review and one follow-up, kept under the problem the others link to.
        if lead == s or lead not in {x['slug'] for x in blocks}: reg[lead] = r
        if 'letter' in b: letters[s] = J(b['letter'])
        if 'ans' in b: short[s] = '{' + (f'"format": {J(b["fmt"])}, ' if 'fmt' in b else '') + f'"answers": {J(b["ans"].split(" || "))}' + '}'
        if 'note' in b: notes[s] = J(b['note'])
        if b['steps'] and (lead == s or lead not in {x['slug'] for x in blocks}):
            s = lead; text = f'\n  "{s}": ' + json.dumps(followup(b, b['have']), indent=2, ensure_ascii=False).replace('\n', '\n  ')
            at = guide.find(f'\n  "{s}": {{')
            if at >= 0: guide = guide[:at] + text + guide[guide.index('\n  }', at) + 4:]
            else: guide = guide.rstrip()[:-3] + ',' + text + '\n};\n'
    files = {DATA / 'problem-db.js': db, DATA / 'review-guidance.js': guide}
    files |= {f: json.dumps(v, indent=2, ensure_ascii=False) + '\n' for f, v in ((reg_f, reg), (man_f, manual))}
    if new:
        f = DATA / 'difficulty-ratings.js'; t = f.read_text(); files[f] = insert_sorted(t, t.index('  "ratings": {'), new)
    if short or notes:
        f = DATA / 'answer-keys-short.js'; t = f.read_text()
        if short: t = insert_sorted(t, t.index('  answers: {'), short)
        if notes: t = insert_sorted(t, t.index('  notes: {'), notes)
        files[f] = t
    for s, letter in letters.items():   # a letter stays in the file that has it
        for f in (DATA / 'answer-keys-more.js', DATA / 'answer-keys.js'):
            t = files.get(f) or f.read_text(); n, found = re.subn(r'("' + re.escape(s) + r'": )"[A-E]"', lambda m: m.group(1) + letter, t, count=1)
            if found:
                if n != t: files[f] = n
                break
        else: raise SystemExit(f'{s}: letter: found no letter key to change')
    print(f'{len(files)} files are ready')
    if check: return
    write_all(files)
    print('finished', len(blocks), 'problems')


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('files', nargs='+', type=Path); ap.add_argument('--papers', type=Path)
    ap.add_argument('--followups-only', action='store_true'); ap.add_argument('--finish', action='store_true'); ap.add_argument('--check', action='store_true')
    a = ap.parse_args()
    papers = json.loads(a.papers.read_text()) if a.papers else {}
    blocks = [b for f in a.files for b in parse(f)]
    if a.finish: return finish(blocks, a.check)
    blocks += [{**b, 'ref': r} for b in blocks for r in filter(None, b.get('also', '').split(' | '))]
    db = (DATA / 'problem-db.js').read_text()
    cards = set(re.findall(r'"([a-z0-9-]+)":', (ROOT / 'js/data/topic-homes.js').read_text()))
    for f in ROOT.glob('js/data/**/*.js'):
        if 'problems' not in f.parts and 'curriculum' not in f.parts: cards |= set(re.findall(r'\bid:\s*"([a-z0-9-]+)"', f.read_text()))
    nodes = set(re.findall(r'^\s*\["([a-z0-9.]+)",', (ROOT / 'js/data/topic-tree.js').read_text(), re.M))
    byref, problems = {b['ref']: b for b in blocks}, []
    existing = {}
    for m in re.finditer(r'^\s*\{ ref: "([^"]+)", (.*)\},?\s*$', db, re.M):
        if m.group(1) in byref or a.followups_only: existing[m.group(1)] = m.group(2)
    err = lambda b, t: problems.append(f'{b["ref"]}: {t}'); drawn, printed = figures()
    for b in blocks:
        if b.get('cards') == 'none': b['cards'] = ''
        if 'same' in b:
            o = byref.get(b['same'])
            if not o: err(b, 'same: names a problem that is not in these files'); continue
            for k in ('cards', 'main', 'alt', 'as', 'tree', 's', 'ans', 'fmt', 'letter', 'note', 'sub'):
                if k in o: b[k] = o[k]
            b['elo'] = o['elo'] + f' (shared with {b["same"]})'
        if a.followups_only:
            row = existing.get(b['ref'])
            if row is None: err(b, 'not in the database'); continue
            have = set(sum((re.findall(r'"([^"]+)"', x) for x in re.findall(r'(?:cards|alternateCards): \[([^\]]*)\]', row)), []))
            tree = re.search(r'tree: \[([^\]]*)\]', row); b['nodes'] = re.findall(r'"([^"]+)"', tree.group(1)) if tree else []
            if not tree and 'sub' not in b: err(b, 'has no topic: give sub:')
            b['have'] = re.findall(r'"([^"]+)"', re.search(r'cards: \[([^\]]*)\]', row).group(1))
        else:
            if b['ref'] in existing: err(b, 'already in the database')
            for k in ('cards', 'tree', 'elo', 's'):
                if k not in b: err(b, 'missing ' + k); b[k] = 'x ; x'
            have = set(b['cards'].split()) | set(b.get('alt', '').split()); b['nodes'] = b['tree'].split(); b['have'] = b['cards'].split()
            for c in have | set(b.get('main', '').split()):
                if c not in cards: err(b, 'unknown card ' + c)
            for n in b['nodes']:
                if n not in nodes: err(b, 'unknown topic ' + n)
            if ('alt' in b) != ('as' in b): err(b, 'alt: and as: go together')
            for k in ('s', 'as'):   # a raw < in maths would be read as an HTML tag
                if k in b: b[k] = re.sub(r'\$[^$]*\$', lambda m: re.sub(r'<\s*', r'\\lt ', m.group(0)), b[k])
            if ('ans' in b) == ('letter' in b): err(b, 'needs ans or letter')
            if not re.match(r'\d+ ; .', b['elo']): err(b, 'elo needs a number and a reason')
        if 'same' in b: continue
        kept = b.get('kept', '').split(); full = not a.followups_only; asked = lambda k: 'done' if full or k in kept else 'not done'
        if set(kept) - {'cards', 'tree', 'solution'}: err(b, 'kept: names cards, tree or solution')
        b['answers'] = {'solved': 'done', 'solution': asked('solution'), 'cards': asked('cards'), 'topic': asked('tree'), 'rating': asked('elo'), 'followup': 'done',
                        'figure': figure_step(b, slug(b['ref']), b['nodes'], drawn, printed, err) if full or 'figure' in b else 'not done'}
        for k in 'icqDv':
            if k not in b: err(b, 'missing ' + k)
        if len(b['steps']) < 2: err(b, 'needs at least two steps')
        if len({s[0] for s in b['steps']}) < len(b['steps']): err(b, 'a step kind is used twice')
        if b.get('Dcard') and b['Dcard'] not in have: err(b, 'follow-up card not among the cards: ' + b['Dcard'])
        for s in b['steps']:
            if s[3] and s[3] not in have: err(b, 'follow-up card not among the cards: ' + s[3])
        for k in ('i', 'c', 'q', 'D'):
            if '$' in b.get(k, ''): err(b, k + ' is plain text, without $')
        if any('$' in s[1] + s[2] for s in b['steps']): err(b, 'steps are plain text, without $')
        for k, v in b.items():
            if isinstance(v, str) and ('—' in v): err(b, k + ' has an em dash')
            if isinstance(v, str) and markdown(v): err(b, k + ' has *emphasis*, which readers see as asterisks')
    if problems: raise SystemExit('\n'.join(problems))
    print(len(blocks), 'blocks are valid'); 
    if a.check: return
    fresh = [b for b in blocks if not a.followups_only]
    paper = lambda b: re.sub(r',\s*Problem\s+\d+$', '', b['ref'])
    # problem-db.js, one block per paper
    for name in dict.fromkeys(map(paper, fresh)):
        P, rows = papers[name], []
        rows.append(f'  // ---- {name}. {P.get("comment", "Cards, topics, rating and a brief solution; the official paper is linked by the app.")}')
        for b in (x for x in fresh if paper(x) == name):
            f = [f'ref: {J(b["ref"])}', f'cards: {J(b["cards"].split())}']
            if 'main' in b: f.append(f'mainCards: {J(b["main"].split())}')
            if 'alt' in b: f += [f'alternateCards: {J(b["alt"].split())}', f'alternateStrategy: {J(b["as"])}']
            f += [f'strategy: {J(b.get("s", ""))}', f'tree: {J(b["nodes"])}']
            rows.append('  { ' + ', '.join(f) + ' },')
        side, other = P['place'].split(' ', 1); lines = db.split('\n')
        at = [i for i, l in enumerate(lines) if l.startswith(f'  {{ ref: "{other}, Problem ')]
        i = at[0] if side == 'before' else at[-1] + 1
        if side == 'before':
            while lines[i - 1].lstrip().startswith('//'): i -= 1
        elif not lines[i - 1].rstrip().endswith(','): lines[i - 1] += ','
        db = '\n'.join(lines[:i] + rows + lines[i:])
    if fresh: (DATA / 'problem-db.js').write_text(db)
    # ratings
    if fresh:
        f = ROOT / 'tools/data/manual-difficulty-ratings.json'; manual = json.loads(f.read_text())
        for name in dict.fromkeys(map(paper, fresh)): manual['papers'][name] = papers[name].get('ratingUrl') or papers[name]['url']
        new = {}
        for b in fresh:
            n, why = b['elo'].split(' ; ', 1)
            manual['ratings'][b['ref']] = [int(n), 'Author estimate: ' + why + '.']; new[slug(b['ref'])] = f'{{"elo":{n},"source":"manual"}}'
        f.write_text(json.dumps(manual, indent=2, ensure_ascii=False) + '\n')
        f = DATA / 'difficulty-ratings.js'; t = f.read_text()
        t = insert_sorted(t, t.index('  "ratings": {'), new)
        t = re.sub(r'("manualCount": )(\d+)', lambda m: m.group(1) + str(t.count('"source":"manual"')), t)
        f.write_text(t)
        # keys
        short = {slug(b['ref']): '{' + (f'"format": {J(b["fmt"])}, ' if 'fmt' in b else '') + f'"answers": {J(b["ans"].split(" || "))}' + '}' for b in fresh if 'ans' in b}
        letters = {slug(b['ref']): J(b['letter']) for b in fresh if 'letter' in b}
        f = DATA / 'answer-keys-short.js'; t = f.read_text()
        src = {slug(paper(b) + ', Problem 1')[:-2]: J(papers[paper(b)].get('solUrl') or papers[paper(b)]['url']) for b in fresh if 'ans' in b}
        t = insert_sorted(t, t.index('  sources: {'), src); t = insert_sorted(t, t.index('  answers: {'), short)
        notes = {slug(b['ref']): J(b['note']) for b in fresh if 'note' in b}
        if notes: t = insert_sorted(t, t.index('  notes: {'), notes)
        f.write_text(t)
        if letters:
            f = DATA / 'answer-keys-more.js'; t = f.read_text()
            m = re.search(r'^\s*"?answers"?: \{$', t, re.M); f.write_text(insert_sorted(t, m.start(), letters))
        # paper addresses
        f = DATA / 'contest-papers.js'; t = f.read_text()
        for name in dict.fromkeys(map(paper, fresh)):
            P = papers[name]
            if not P.get('links'): continue
            entry = f'  {J(name)}: {{\n    "url": {J(P["url"])}' + (f',\n    "solUrl": {J(P["solUrl"])}' if 'solUrl' in P else '') + '\n  },\n'
            side, other = P['place'].split(' ', 1); i = t.index(f'  {J(other)}: {{')
            if side == 'after': i = t.index('\n  }', i); i = t.index('\n', i + 1) + 1
            t = t[:i] + entry + t[i:]
        f.write_text(t)
        same = {slug(b['ref']): slug(b['same']) for b in fresh if 'same' in b}
        if same:
            f = DATA / 'problem-aliases.json'; al = json.loads(f.read_text()); al.update(same)
            f.write_text(json.dumps(al, indent=2, ensure_ascii=False) + '\n')
    # follow-ups and the register
    f = DATA / 'review-guidance.js'; t = f.read_text().rstrip(); assert t.endswith('\n};'); t = t[:-3]
    g = ROOT / 'tools/data/diagnostic-reviews.json'; reg = json.loads(g.read_text())
    keyfile = (DATA / 'answer-keys-short.js').read_text()
    keyed = lambda s: re.findall(r'^    "' + re.escape(s.rsplit('-', 1)[0]) + r'": "(http[^"]+)"', keyfile, re.M)[:1]
    for b in blocks:
        if 'same' in b: continue
        s = slug(b['ref']); assert f'\n  "{s}": {{' not in t, s
        choices = {}
        for kind, label, task, card in b['steps']: choices[kind] = {'label': label, 'task': task, **({'card': card} if card else {})}
        choices['different'] = {'label': 'I attempted a different approach.', 'task': b['D'], **({'card': b['Dcard']} if 'Dcard' in b else {})}
        choices['none'] = {'label': 'None of these describes my difficulty.'}
        first = next((c for _, _, _, c in b['steps'] if c), (b['have'] or [None])[0])
        entry = {**({'practiceCard': first} if first else {}), 'insight': b['i'], 'check': b['c'],
                 'diagnostic': {'question': f'Which step in {b["q"]} needs practice?', 'choices': choices}}
        t += f',\n  "{s}": ' + json.dumps(entry, indent=2, ensure_ascii=False).replace('\n', '\n  ')
        P = papers.get(paper(b), {})
        r = {'subject': b.get('sub') or SUBJECT[b['nodes'][0].split('.')[0]], 'steps': b['answers'],
             'verification': b['v'], 'sources': b['src'].split() if 'src' in b else [u for u in (P.get('url'), P.get('solUrl')) if u] or keyed(s)}
        if 'elo' in b and not a.followups_only:
            n, why = b['elo'].split(' ; ', 1); r['ratingReview'] = {'elo': int(n), 'reason': f'First rating, {n}: {why}.'}
        if s in reg: raise SystemExit('already reviewed: ' + s)
        reg[s] = r
    f.write_text(t + '\n};\n'); g.write_text(json.dumps(reg, indent=2, ensure_ascii=False) + '\n')
    print('added', len(fresh) or len(blocks), 'follow-ups' if a.followups_only else 'problems')


if __name__ == '__main__': main()
