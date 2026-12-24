# Placas del inicio: nada se corta ni se sale, en todos los anchos y en las fechas que vienen; y cambian solas.
import sys
from playwright.sync_api import sync_playwright
B=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8811/'; mal=0
with sync_playwright() as p:
    b=p.chromium.launch()
    for prev in ('','?previa=2026-12-27','?previa=2027-01-05'):
        for w in (360,390,414,768,800,961,1024,1181,1280,1366,1440,1600,1920,2545):
            g=b.new_page(viewport={'width':w,'height':900}); g.goto(B+'index.html'+prev); g.wait_for_timeout(500); g.add_style_tag(content='.lam__texto>*{transform:none!important;transition:none!important}')
            r=g.evaluate("""()=>{const o=[];document.querySelectorAll('.lam').forEach((l,i)=>{const L=l.getBoundingClientRect(),f=l.querySelector('.lam__foto img');if(!L.width)return;if(f&&f.getBoundingClientRect().right>L.right+1)o.push(i+' foto cortada');l.querySelectorAll('.lam__texto > *, .pagos li, .dias li, .dias .d').forEach(e=>{const g=document.createRange();g.selectNodeContents(e);const x=e.matches('.btn,li')?e.getBoundingClientRect():g.getBoundingClientRect();if(x.bottom>L.bottom-3||x.top<L.top+3||x.right>L.right-3)o.push(i+' se sale '+e.textContent.trim().slice(0,24))})});return o}""")
            if r: mal+=1; print(prev,w,r)
            g.close()
    g=b.new_page(viewport={'width':1440,'height':900}); g.goto(B+'index.html'); g.wait_for_timeout(1500); v=lambda:g.evaluate("[...document.querySelectorAll('.lam')].findIndex(e=>e.classList.contains('lam--ve'))"); a=v(); g.wait_for_timeout(6200); c=v(); g.mouse.move(700,350); g.wait_for_timeout(7000); d=v(); g.mouse.move(700,890); g.wait_for_timeout(6500); e=v()
    ok=(a,c,d)==(0,1,1) and e==2; print('cambia sola, espera con el mouse encima y sigue:',(a,c,d,e),'bien' if ok else 'MAL'); mal+=not ok
print('mal',mal)
