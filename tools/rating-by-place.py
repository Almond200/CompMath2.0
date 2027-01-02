#!/usr/bin/env python3
"""Test how well a PUMaC estimate fits the official results, and how much better its place in the round makes it.

  python3 tools/rating-by-place.py      print the three tests behind the changes of 2027-01-02

PUMaC publishes solve counts from 2015 on (tools/data/pumac-solve-counts.json, which also keeps every rating from
before them). So each old estimate of 2015 to 2025 can be compared with the real rating. "place" is the median real
rating at the same division and question number in the OTHER years, so no problem helps to predict itself.
DIFFICULTY-RATINGS.md, "Odd ratings settled by their place", says what was changed with it;
tools/data/rating-by-place.json lists each old and new number.
"""
import json, math
from pathlib import Path
from statistics import mean, median

D = json.loads((Path(__file__).resolve().parent / 'data/pumac-solve-counts.json').read_text())
rows = []      # year, division, number, old estimate, real rating
for name, v in D['rounds'].items():
    y, d = name[:4], name.split('Division ')[1][0]
    a = D['constants'].get(f'{y} {d}', D['constants'][d])
    for i, s in enumerate(v['solved'], 1):
        ref = f'{name}, Problem {i}'
        if s is not None and ref not in D['kept'] and ref in D['before']:
            rows.append((int(y), d, i, D['before'][ref][0], a + 295 * math.log((v['n'] - s + .5) / (s + .5))))
place = lambda y, d, i: median(r[4] for r in rows if r[0] != y and r[1] == d and r[2] == i)


def line(name, errors, before=None):
    closer = f', closer in {sum(abs(x) < abs(b) for x, b in zip(errors, before))} of {len(errors)}' if before else ''
    print(f'  {name:34s} off by {mean(map(abs, errors)):4.0f}, lean {mean(errors):+5.0f}{closer}')


print('1. Estimates of 3000 or more that stand 400 or more above their place (2015 to 2020)')
high = [(r, place(*r[:3])) for r in rows if r[0] <= 2020 and r[3] >= 3000 and r[3] - place(*r[:3]) >= 400]
old = [r[3] - r[4] for r, _ in high]
line('the estimate', old)
line('place + 0.3 of the distance', [p + .3 * (r[3] - p) - r[4] for r, p in high], old)
for fit, test in (((2015, 2016, 2017), (2018, 2019, 2020)), ((2018, 2019, 2020), (2015, 2016, 2017))):
    F, T = ([x for x in high if x[0][0] in ys] for ys in (fit, test))
    w = sum((r[3] - p) * (r[4] - p) for r, p in F) / sum((r[3] - p) ** 2 for r, p in F)
    line(f'share fitted on {fit[0]}-{fit[-1]}: {w:.2f}', [p + w * (r[3] - p) - r[4] for r, p in T], [r[3] - r[4] for r, _ in T])

print('2. Papers estimated by judgment when they were new')
for y in (2022, 2023, 2024, 2025):
    new = [r for r in rows if r[0] == y]
    by = {d: mean(place(*r[:3]) - r[3] for r in new if r[1] == d) for d in 'AB'}
    print(f' {y}')
    old = [r[3] - r[4] for r in new]
    line('the estimate', old)
    line('whole paper moved to its place', [r[3] + by[r[1]] - r[4] for r in new], old)
