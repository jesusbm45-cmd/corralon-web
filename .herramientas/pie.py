# el pie de todas las páginas sale del de index.html (24/12). Se corre después de cambiarlo.
import glob,re,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
def foot(s): i=s.index('<footer class="footer">'); return i,s.index('</footer>',i)+9
s=open(R+'index.html').read(); i,j=foot(s); F=s[i:j].replace('href="#','href="index.html#')
for f in sorted(glob.glob(R+'*.html')):
    t=open(f).read()
    if f.endswith(('index.html','404.html')) or '<footer class="footer">' not in t: continue
    a,b=foot(t); n=t[:a]+F+t[b:]
    if n!=t: open(f,'w').write(n); print('pie',f.split('/')[-1])
