# place.py G2.1 blockfile [--st item,item] : append the figure block to the chapter's script, run it, and place each new figure (named by its item) in the item
import sys,re,subprocess,pathlib,json
ch,blk=sys.argv[1:3]; st=set(sys.argv[sys.argv.index("--st")+1].split(",")) if "--st" in sys.argv else set()
R=pathlib.Path(__file__).resolve().parents[4]; bk={"A":"algebra","G":"geometry","N":"number-theory","C":"combinatorics"}[ch[0]]+"-"+ch[1]; n=int(ch.split(".")[1])
fs=R/f"tools/curriculum/figures/{ch[0].lower()}{ch[1]}_{n:02d}.py"; dj=R/f"js/data/curriculum/{bk}/{ch[0].lower()}{ch[1]}.{n:02d}.js"
code=pathlib.Path(blk).read_text().strip()+"\n"; t=fs.read_text(); M="# ---- problems drawn in the figure pass (2026-12-23) ----\n"
if M in t: t=t[:t.index(M)]+t[t.index("# ---- end of the figure pass ----\n")+len("# ---- end of the figure pass ----\n"):]
i=max(t.rfind(m) for m in ("\njs = (","\nout = (","\ndone()","\ngallery.write()","\nbook.write()"))+1; assert i,"no place for the block"
gal=re.match(r"(\w+)\.write\(\)",t[i:])  # Geometry III keeps its figures in a Gallery
if gal: code="def keep(f):\n    assert f.name not in %s.figs, f.name\n    %s.figs[f.name] = f.svg()\n"%(gal[1],gal[1])+code
fs.write_text(t[:i]+M+"from quick import *  # noqa: F401,F403,E402\n"+code+"# ---- end of the figure pass ----\n"+t[i:])
r=subprocess.run([sys.executable,str(fs)],capture_output=True,text=True); print((r.stdout+r.stderr).strip()[-900:])
if r.returncode: sys.exit(1)
d=dj.read_text(); names=re.findall(r'(?:draw|keep\(\w+)\("([\w-]+)"',code); done=0
def cite(s,f):
    # after the first sentence, outside math
    for m in re.finditer(r"\.(?=\s|$)",s):
        a=s[:m.start()]
        if a.replace(r"\$","").count("$")%2==0 and not a.endswith("$$") and not re.search(r"(?:^|\s)__[^_]*$",a): return a+" ({{ref:fig:%s}})"%f+s[m.start():]
    raise SystemExit("no sentence end for "+f)
for f in names:
    if "{{fig:%s}}"%f in d: continue
    m=re.search(r'\n    "?%s"?: \{'%re.escape(f),d)
    if not m: raise SystemExit("no item "+f)
    e=d.index("\n    }",m.end()); it=d[m.end():e]; key=r"(?:problem|q)" if f in st else "solution"
    k=re.search(r'\n      %s: String\.raw`'%key,it); 
    if not k: raise SystemExit("no field for "+f)
    z=it.index("`",k.end()); s=it[k.end():z]
    s=(s if "{{ref:fig:%s}}"%f in s else cite(s,f))+"\n\n{{fig:%s}}"%f; it=it[:k.end()]+s+it[z:]; d=d[:m.end()]+it+d[e:]; done+=1
dj.write_text(d); print(done,"placed of",len(names))
