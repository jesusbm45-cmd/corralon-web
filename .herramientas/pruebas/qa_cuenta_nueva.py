"""Registro de quien todavía no compró (28/12/2026). Necesita el sitio en 8811 y el módulo de la cuenta en 8896 (con PalJet de mentira)."""
import time
from playwright.sync_api import sync_playwright
H='http://localhost:8811/'; REAL='https://lively-daisy-196886.hostingersite.com'; mal=0
def V(n,c,x=''):
    global mal; print('ok ' if c else 'MAL',n,x if not c else ''); mal+=not c
with sync_playwright() as p:
    b=p.chromium.launch()
    for w,h in((1440,900),(390,844)):
        c=b.new_context(viewport=dict(width=w,height=h)); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
        g.route(REAL+'/**',lambda r:r.fulfill(response=r.fetch(url=r.request.url.replace(REAL,'http://localhost:8896'))))
        g.goto(H+'mi-cuenta.html'); g.click('text=Es mi primera vez'); V(f'{w} pide solo correo y clave',g.eval_on_selector_all('.ent__form input:not([type=checkbox])','l=>l.map(x=>x.name).join()')=='mail,clave'); g.screenshot(path=f'/tmp/cn_{w}_1.png',full_page=True)
        g.fill('[name=mail]',f'juan{w}-{int(time.time())}@mail.com'); g.fill('[name=clave]','Zk4-ppq91x'); g.click('text=Crear mi cuenta'); g.wait_for_selector('.sal__cli')
        V(f'{w} entra',f'juan{w}' in g.inner_text('.sal__cli')); g.wait_for_timeout(500); g.screenshot(path=f'/tmp/cn_{w}_2.png',full_page=True); V(f'{w} sin desborde',g.evaluate('document.documentElement.scrollWidth')<=w)
        g.goto(H+'precios.html'); g.wait_for_timeout(1000); g.evaluate("(()=>{const d=DONCOCO_DATOS.d;d.nom='Juan Pérez';d.doc='30555666';d.tel='387 412 3456';DONCOCO_DATOS.guardarPerfil()})()"); g.wait_for_timeout(700)
        g.evaluate("sessionStorage.clear()"); g.reload(); g.wait_for_timeout(1000); x=g.evaluate("DONCOCO_DATOS.resumen().join('|')"); V(f'{w} el segundo pedido se completa solo',x.startswith('Juan Pérez|DNI 30.555.666|Tel.'),x)
        g.goto(H+'mi-cuenta.html'); g.wait_for_selector('.sal__cli'); g.fill('[name=cod]','1521'); g.fill('[name=doc]','28999888')
        if w==1440: g.click('button:text-is("Sumar")'); g.wait_for_function("document.querySelector('.sal__cli')&&/Cliente/.test(document.querySelector('.sal__cli').textContent)",timeout=15000); V('suma su N.º de cliente','01521' in g.inner_text('.sal__cli'))
        g.goto(H+'mi-cuenta.html?ejemplo'); g.fill('[name=mail]','a@a.com'); g.fill('[name=clave]','12345678x'); g.click('.ent__form button[type=submit]'); g.wait_for_selector('.sal__cli'); g.wait_for_timeout(500); g.click('text=Mis datos'); g.wait_for_timeout(300)
        g.click('#numero button'); g.wait_for_timeout(200); V(f'{w} se puede cambiar el número',g.locator('#numero [name=cod]').is_visible()); g.screenshot(path=f'/tmp/cn_{w}_3.png'); V(f'{w} datos sin desborde',g.evaluate('document.documentElement.scrollWidth')<=w)
        V(f'{w} sin errores',not er,er); c.close()
    print('mal',mal)
