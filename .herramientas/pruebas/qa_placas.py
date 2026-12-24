import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch()
    for prev in ('','?previa=2026-12-27','?previa=2027-01-05'):
      for w in (360,390,414,768,800,900,961,980,1024,1100,1180,1181,1280,1366,1440,1600,1920,2545):
        g=b.new_page(viewport={'width':w,'height':900}); g.goto('http://localhost:8811/index.html'+prev); g.wait_for_timeout(500)
        r=g.evaluate("""()=>{const pie=document.querySelector('.carrusel__pie'),bs=[...document.querySelectorAll('.carrusel__btn')].filter(e=>e.offsetWidth).map(e=>e.getBoundingClientRect());const pista=document.querySelector('[data-pista]').getBoundingClientRect();const out=[];document.querySelectorAll('[data-pista] > *').forEach((l,i)=>{if(!l.offsetWidth)return;const L=l.getBoundingClientRect(),dx=L.left-pista.left;l.querySelectorAll('.lam__texto > *, .pagos li, .dias li').forEach(e=>{const rg=document.createRange();rg.selectNodeContents(e);let rs=e.classList.contains('btn')?[e.getBoundingClientRect()]:[...rg.getClientRects()];rs.forEach(x=>{const a={l:x.left-dx,r:x.right-dx,t:x.top,b:x.bottom};bs.forEach(k=>{if(a.l<k.right-1&&a.r>k.left+1&&a.t<k.bottom-1&&a.b>k.top+1)out.push(i+' '+e.className+' '+e.textContent.trim().slice(0,24))});if(a.b>L.bottom-3||a.t<L.top+3)out.push(i+' SE SALE '+e.className+' '+e.textContent.trim().slice(0,20))})})});return [...new Set(out)]}""")
        if r: print(prev,w,r)
        g.close()
print('fin')
