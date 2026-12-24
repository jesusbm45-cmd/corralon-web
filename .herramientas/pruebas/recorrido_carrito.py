import sys,json
from playwright.sync_api import sync_playwright
W=int(sys.argv[1]); H=int(sys.argv[2]); out=sys.argv[3]
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':W,'height':H},is_mobile=W<700,has_touch=W<700,geolocation={'latitude':-24.846053,'longitude':-65.431602,'accuracy':18},permissions=['geolocation']); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e))); g.on('console',lambda m:er.append(m.text) if m.type=='error' else None)
    for a in ('PLP003','APT009'):
        g.goto('http://localhost:8811/precios.html?art='+a); g.wait_for_timeout(700); g.click('.det__agregar')
    g.goto('http://localhost:8811/precios.html?carrito'); g.wait_for_timeout(700); D=g.locator('dialog.carrito').first
    D.screenshot(path=out+'1.png')
    g.click('.carrito__sigue'); g.wait_for_timeout(300); g.click('.carrito__envio input[value=envio]'); g.fill('.carrito__barrio','Loteo El Prado'); g.press('.carrito__barrio','Tab'); g.wait_for_timeout(200)
    print('foco después de Tab:',g.evaluate("document.activeElement.id")); D.screenshot(path=out+'2.png')
    g.click('.carrito__sigue'); g.wait_for_timeout(700); D.screenshot(path=out+'3.png'); print('errores a la vista',g.locator('.campo__err:visible').all_inner_texts())
    g.fill('#c-dir','Mza. 5, Lote 12'); g.click('text=Usar mi ubicación'); g.wait_for_timeout(1800)
    g.evaluate("document.querySelector('.ubi').scrollIntoView({block:'center'})"); g.wait_for_timeout(600); D.screenshot(path=out+'4.png')
    g.click('.pdatos__fac input[value=ri]'); g.fill('#c-nom','Constructora del Valle SRL'); g.fill('#c-doc','30500010912'); g.press('#c-doc','Tab'); g.fill('#c-tel','0387 154742440'); g.press('#c-tel','Tab'); g.wait_for_timeout(200)
    g.evaluate("document.querySelector('.pdatos').scrollIntoView({block:'start'})"); g.wait_for_timeout(300); D.screenshot(path=out+'5.png'); print(g.input_value('#c-doc'),g.input_value('#c-tel'))
    g.click('.carrito__sigue'); g.wait_for_timeout(400); D.screenshot(path=out+'6.png')
    c.route('https://wa.me/**',lambda r:r.fulfill(status=200,body='ok'))
    with g.expect_popup() as pp: g.click('.carrito__enviar')
    import urllib.parse as U
    pp.value.wait_for_load_state(); print(U.unquote(pp.value.url.split('text=')[1])); g.bring_to_front(); g.wait_for_timeout(300); D.screenshot(path=out+'7.png')
    print('historial',g.evaluate("DONCOCO_CAPA.abiertas()")); g.go_back(); g.wait_for_timeout(300); print('atrás 1',g.inner_text('.carrito__titulo')); g.go_back(); g.wait_for_timeout(300); print('atrás 2',g.inner_text('.carrito__titulo')); g.go_back(); g.wait_for_timeout(300); print('atrás 3 abierto',g.evaluate("document.querySelector('dialog.carrito').open"),g.url)
    print('errores',er)
