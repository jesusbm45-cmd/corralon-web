"""Registro de quien todavía no compró (28/12/2026). Necesita el sitio en 8811 y el módulo de la cuenta en 8896 (con PalJet de mentira)."""
from playwright.sync_api import sync_playwright
H='http://localhost:8811/'; REAL='https://lively-daisy-196886.hostingersite.com'; mal=0
def V(n,c,x=''):
    global mal; print('ok ' if c else 'MAL',n,x if not c else ''); mal+=not c
with sync_playwright() as p:
    b=p.chromium.launch()
    for w,h in((1440,900),(390,844)):
        c=b.new_context(viewport=dict(width=w,height=h)); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
        g.route(REAL+'/**',lambda r:r.fulfill(response=r.fetch(url=r.request.url.replace(REAL,'http://localhost:8896'))))
        g.goto(H+'mi-cuenta.html'); g.click('text=Es mi primera vez'); V(f'{w} elige caso',g.locator('.ent__tipo button').count()==2); V(f'{w} arranca en cliente',g.locator('[name=cod]').is_visible() and not g.locator('[name=nom]').is_visible())
        g.click('text=Todavía no compré'); V(f'{w} cambia campos',g.locator('[name=nom]').is_visible() and not g.locator('[name=cod]').is_visible()); g.screenshot(path=f'/tmp/cn_{w}_1.png',full_page=True)
        g.fill('[name=nom]','Juan Pérez'); g.fill('[name=tel]','387 4123456'); g.fill('[name=doc]','30555666'); g.fill('[name=mail]',f'juan{w}@mail.com'); g.fill('[name=clave]','Zk4-ppq91x'); g.click('text=Crear mi cuenta'); g.wait_for_selector('.sal__cli')
        V(f'{w} entra',f'juan{w}@mail.com' in g.inner_text('.sal__cli')); g.wait_for_timeout(500); g.screenshot(path=f'/tmp/cn_{w}_2.png',full_page=True); V(f'{w} sin desborde',g.evaluate('document.documentElement.scrollWidth')<=w)
        g.goto(H+'precios.html'); g.wait_for_timeout(1200); V(f'{w} completa el pedido',g.evaluate("(()=>{const f=DONCOCO_DATOS.resumen();return f.join('|')})()").startswith('Juan Pérez|DNI 30.555.666|Tel.'),g.evaluate("DONCOCO_DATOS.resumen().join('|')"))
        g.goto(H+'mi-cuenta.html'); g.wait_for_selector('.sal__cli'); g.fill('[name=cod]','1521'); g.fill('[name=doc]','28999888')
        if w==1440: g.click('button:text-is("Sumar")'); g.wait_for_function("document.querySelector('.sal__cli')&&/Cliente/.test(document.querySelector('.sal__cli').textContent)",timeout=15000); V('suma su N.º de cliente','01521' in g.inner_text('.sal__cli'))
        V(f'{w} sin errores',not er,er); c.close()
    print('mal',mal)
