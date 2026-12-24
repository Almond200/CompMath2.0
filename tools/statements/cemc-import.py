#!/usr/bin/env python3
"""Transcribe a year of the CEMC's Pascal, Cayley and Fermat Contests from the official web pages.

python3 -I tools/statements/cemc-import.py 2026 FOLDER

FOLDER holds the downloaded pages <year>PascalContest.html and so on, from
https://cemc.uwaterloo.ca/sites/default/files/documents/<year>/. The script writes
js/data/problems/statements/cemc/<year>.js and the figures in js/data/problems/figures/cemc/<year>/, and prints
the key read from <year>PascalSolution.html when those pages are there too. Look at every figure and at each
question that has a table: the script reports those it cannot transcribe. Figures of one row are joined side by side,
with their captions. The statements are CC BY-NC 4.0; keep the credit the file opens with.
"""
import base64, io, re, sys
from html import unescape
from html.parser import HTMLParser
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
ROOT = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(ROOT / 'tools'))
import choice_layout
VOID = {'img', 'br', 'hr', 'meta', 'link', 'input'}

class Node:
    def __init__(s, tag, attrs=None): s.tag, s.attrs, s.kids = tag, dict(attrs or []), []
class Tree(HTMLParser):
    def __init__(s): super().__init__(convert_charrefs=True); s.stack = [Node('root')]
    def handle_starttag(s, tag, attrs):
        if tag == 'li' or tag == 'p':   # both may be left open
            if s.stack[-1].tag == tag: s.stack.pop()
        n = Node(tag, attrs); s.stack[-1].kids.append(n)
        if tag not in VOID: s.stack.append(n)
    def handle_startendtag(s, tag, attrs): s.stack[-1].kids.append(Node(tag, attrs))
    def handle_endtag(s, tag):
        for i in range(len(s.stack) - 1, 0, -1):
            if s.stack[i].tag == tag: del s.stack[i:]; return
    def handle_data(s, d): s.stack[-1].kids.append(d)

def walk(n):
    yield n
    for k in n.kids:
        if isinstance(k, Node): yield from walk(k)
def text(n): return ''.join(k if isinstance(k, str) else text(k) for k in n.kids)
def picture(n):
    b = base64.b64decode(re.sub(r'\s', '', n.attrs['src'].split(',', 1)[1]))
    im = Image.open(io.BytesIO(b)).convert('RGBA'); bg = Image.new('RGBA', im.size, 'white'); bg.alpha_composite(im)
    return bg.convert('RGB')
def join(pics, caps):
    """Several figures become one picture, in rows of at most three, each over its caption."""
    if len(pics) == 1 and not caps: return pics[0]
    gap = 36
    size = max(30, max(p.height for p in pics) // 9)
    try: font = ImageFont.truetype('DejaVuSans.ttf', size)
    except OSError: font = ImageFont.load_default(size)
    per = 3 if len(pics) != 4 else 2; foot = size * 2 if caps else 0
    rows = [list(zip(pics, caps or [''] * len(pics)))[i:i + per] for i in range(0, len(pics), per)]
    wide = [sum(p.width for p, _ in r) + gap * (len(r) - 1) for r in rows]; tall = [max(p.height for p, _ in r) + foot for r in rows]
    out = Image.new('RGB', (max(wide), sum(tall) + gap * (len(rows) - 1)), 'white'); d = ImageDraw.Draw(out); y = 0
    for r, w, h in zip(rows, wide, tall):
        x = (out.width - w) // 2
        for p, c in r:
            out.paste(p, (x, y + h - foot - p.height))
            if c: d.text((x + p.width / 2, y + h - size * .8), c, fill='black', font=font, anchor='mm')
            x += p.width + gap
        y += h + gap
    return out
def tidy(s):
    s = re.sub(r'\\\((.*?)\\\)', lambda m: '$' + m.group(1).replace('\n', ' ').strip() + '$', s, flags=re.S)
    s = re.sub(r'\\\[(.*?)\\\]', lambda m: '\n\n$$' + m.group(1).replace('\n', ' ').strip() + '$$\n\n', s, flags=re.S)
    s = s.replace('\\degree', '^\\circ').replace('\xa0', ' ')
    s = re.sub(r'[ \t]*\n[ \t]*(?!\n)', lambda m: '\n', s)
    return re.sub(r'(?<!\n)\n(?!\n)', ' ', s)

def question(li, year, name, num, figdir):
    blocks, choices, notes, figs = [], [], [], 0
    def figure(node):
        nonlocal figs
        im = [n for n in walk(node) if n.tag == 'img']; caps = [text(n).strip() for n in walk(node) if n.tag == 'figcaption']
        figs += 1; pics.append((join([picture(n) for n in im], caps if len(caps) == len(im) else []), len(blocks)))
        blocks.append(None)
    pics = []
    for k in li.kids:
        if isinstance(k, str):
            if k.strip(): blocks.append(k)
            continue
        if any(n.tag == 'table' for n in walk(k)): notes.append('has a table')
        if k.tag == 'ol' and ('horizontal' in k.attrs.get('class', '') or num <= 20):
            choices = [tidy(text(c)).strip() for c in k.kids if isinstance(c, Node)]
        elif k.tag == 'ul': blocks.append('\n'.join('- ' + ' '.join(tidy(text(c)).split()) for c in k.kids if isinstance(c, Node)))
        elif k.tag == 'button' or k.attrs.get('id', '').startswith('longdesc'): continue
        elif any(n.tag == 'img' for n in walk(k)):
            t = ''.join(text(n) for n in walk(k) if n.tag == 'p' and not any(m.tag == 'img' for m in walk(n)))
            figure(k)
            if t.strip(): blocks.append(t)
        else: blocks.append(text(k))
    short, n = name.lower(), 0
    for im, at in pics:
        n += 1; file = f'{short}-{num}' + (f'-{n}' if len(pics) > 1 else '') + '.png'
        im.save(figdir / file, optimize=True); blocks[at] = f'@@fig:cemc/{year}/{file}@@'
    body = '\n\n'.join(b if b.startswith(('@@', '- ')) else re.sub(r' {2,}', ' ', tidy(b)).strip() for b in blocks if b and b.strip())
    if num <= 20:
        if len(choices) != 5: notes.append(f'{len(choices)} choices')
        body += '\n\n' + '  '.join(f'({"ABCDE"[i]}) {c}' for i, c in enumerate(choices))
    return re.sub(r'\n{3,}', '\n\n', body), notes

def main():
    year, folder = sys.argv[1], Path(sys.argv[2]); figdir = ROOT / f'js/data/problems/figures/cemc/{year}'; figdir.mkdir(parents=True, exist_ok=True)
    out = [f'// Problems and diagrams © {year} University of Waterloo, Centre for Education in Mathematics and Computing (CEMC).',
           '// CC BY-NC 4.0: https://creativecommons.org/licenses/by-nc/4.0/',
           '// Transcribed from the official online papers and reformatted for this app.',
           'Object.assign(window.MATH_STATEMENTS = window.MATH_STATEMENTS || {}, {']
    for name in ('Pascal', 'Cayley', 'Fermat'):
        t = Tree(); t.feed((folder / f'{year}{name}Contest.html').read_text(encoding='utf-8'))
        lists = [n for n in walk(t.stack[0]) if n.tag == 'ol' and n.attrs.get('start') and n.attrs.get('type') == '1']
        qs = [k for l in lists for k in l.kids if isinstance(k, Node) and k.tag == 'li']
        if len(qs) != 25: sys.exit(f'{name}: found {len(qs)} questions, not 25')
        url = f'https://cemc.uwaterloo.ca/sites/default/files/documents/{year}/{year}{name}Contest.html'
        for i, li in enumerate(qs, 1):
            body, notes = question(li, year, name, i, figdir)
            body = choice_layout.layout(body)
            if notes: print(f'{name} {i}: {", ".join(notes)}: check by hand')
            out.append(f'"{year}-{name.lower()}-contest-{i}": {{ s: String.raw`{body}`, u: "{url}" }},')
        sol = folder / f'{year}{name}Solution.html'
        if sol.exists():
            t = Tree(); t.feed(sol.read_text(encoding='utf-8'))
            print(name, 'key:', ' '.join(re.findall(r'Answer:\s*(?:\\\()?\(?([A-E]\b|\d+)', text(t.stack[0]))))
    (ROOT / f'js/data/problems/statements/cemc/{year}.js').write_text('\n'.join(out) + '\n});\n', encoding='utf-8')
if __name__ == '__main__': main()
