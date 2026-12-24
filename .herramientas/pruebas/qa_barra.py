# el total y el botón de abajo nunca se tocan: totales grandes, pantallas chicas, las cuatro formas de pago
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); mal=0
    for w in (320,360,390,430,480,560,768,1440):
        c=b.new_context(viewport={'width':w,'height':800},is_mobile=w<700,has_touch=w<700); g=c.new_page(); g.goto('http://localhost:8811/precios.html?art=APT009'); g.wait_for_timeout(700); g.fill('.cant input','40'); g.click('.det__agregar'); g.goto('http://localhost:8811/precios.html?carrito'); g.wait_for_timeout(600)
        def ver(q):
            global mal
            r=g.evaluate("()=>{const t=document.querySelector('.carrito__barra-tot'),b=document.querySelector('.carrito__barra .btn'),B=document.querySelector('.carrito__barra').getBoundingClientRect();const rg=document.createRange();rg.selectNodeContents(t);const a=rg.getBoundingClientRect(),c=b.getBoundingClientRect();const toca=a.left<c.right-1&&a.right>c.left+1&&a.top<c.bottom-1&&a.bottom>c.top+1;return [toca,b.scrollWidth>b.clientWidth+1,c.right>B.right,Math.round(B.height)]}")
            if any(r[:3]): mal+=1; print(w,q,r)
            return r[3]
        ver('1'); g.click('.carrito__sigue'); g.wait_for_timeout(150); g.click('.carrito__envio input[value=envio]'); g.fill('.carrito__barrio','Vaqueros'); g.press('.carrito__barrio','Tab'); g.fill('#c-dir','x 123'); g.fill('#c-nom','Ana Paz'); g.fill('#c-doc','32165498'); g.fill('#c-tel','3874742440'); ver('2'); g.click('.carrito__sigue'); g.wait_for_timeout(200)
        for v in ('contado','mp3','mp6','efectivo'): g.click(f'input[name=carrito-pago][value={v}]'); g.wait_for_timeout(80); h=ver('3 '+v)
        print(w,'alto de la barra',h,g.inner_text('.carrito__barra').replace('\n',' ')); c.close()
    print('encimados',mal)
