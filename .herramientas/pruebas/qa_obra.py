# Tu obra (Mi cuenta de ejemplo), Excel, pedido de cambio y lo que contesta el asistente. Uso: qa_obra.py [web]
import sys,zipfile,urllib.parse,re
from playwright.sync_api import sync_playwright
B=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8811/'; mal=0
def v(n,x,d=''):
    global mal; print('ok ' if x else 'MAL',n,'' if x else str(d)[:300]); mal+=not x
with sync_playwright() as p:
    b=p.chromium.launch()
    for w,h in ((1440,900),(390,844)):
        c=b.new_context(viewport={'width':w,'height':h},accept_downloads=True); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
        g.add_init_script("window.DONCOCO_API='http://localhost:9';window.open=function(u){window.__u=u}"); g.goto(B+'mi-cuenta.html?ejemplo'); g.wait_for_timeout(1200)
        g.screenshot(path=f'/tmp/ob{w}-0.png'); g.locator('.ent__form button[type=submit]').click(); g.wait_for_timeout(500); g.locator('.ent__form button[type=submit]').click(); g.wait_for_timeout(900)
        v(f'{w} los números',all(x in g.locator('.obra__n').inner_text() for x in ('$831.200','$86.900','$48.500')),g.locator('.obra__n').inner_text())
        g.locator('.obra').scroll_into_view_if_needed(); g.screenshot(path=f'/tmp/ob{w}-1.png',full_page=True)
        with g.expect_download() as dl: g.get_by_role('button',name='Bajar en Excel').first.click()
        dl.value.save_as('/tmp/obra.xlsx')
        import openpyxl; W=openpyxl.load_workbook('/tmp/obra.xlsx'); v(f'{w} Excel',W.sheetnames==['Resumen','Compras','Por retirar','Retiros y entregas','Notas de crédito'] and W['Compras']['C2'].value==214300 and W['Compras']['A2'].is_date,W.sheetnames)
        g.locator('.res__cam').nth(1).click(); g.wait_for_timeout(300); v(f'{w} abre con esa factura',g.locator('.sol select').first.input_value()=='B 0005-00000013')
        g.locator('.sol input').first.fill('Bolsa de cemento'); g.locator('.sol select').nth(1).select_option('Me sobró'); v(f'{w} avisa que el cemento no vuelve',g.locator('.sol__aviso').is_visible())
        g.locator('.sol input').first.fill('Canilla de cocina'); v(f'{w} se va el aviso',not g.locator('.sol__aviso').is_visible()); g.screenshot(path=f'/tmp/ob{w}-2.png'); g.locator('.sol__ir').click(); g.wait_for_timeout(200)
        u=urllib.parse.unquote(g.evaluate('window.__u||""')); v(f'{w} solicitud armada',all(x in u for x in ('N.º 00000','B 0005-00000013','Canilla de cocina','Me sobró')),u)
        g.evaluate("document.querySelector('.flota--asis, button.barra__op--wa').click()"); g.wait_for_timeout(500); g.screenshot(path=f'/tmp/ob{w}-3.png')
        def di(t):
            g.evaluate("document.querySelectorAll('.asis__log > *').forEach(e=>e.dataset.v=1)"); g.locator('.asis__caja input').fill(t); g.locator('.asis__caja button').click(); g.wait_for_timeout(500); return ' | '.join(g.locator('.asis__log > *:not([data-v]):not(.asis__yo)').all_inner_texts())
        for t,e in (('dame un resumen de mi obra','$831.200'),('cuanto gaste en diciembre','$301.200'),('que me falta retirar','200'),('cuanto debo','$86.900'),('mis notas de credito','$48.500'),('mis entregas','19/12/2026'),('pasame todo a excel','EXCEL'),('quiero devolver una canilla','PEDIR UN CAMBIO')): r=di(t); v(f'{w} {t}',e.lower() in r.lower(),r)
        g.screenshot(path=f'/tmp/ob{w}-4.png'); v(f'{w} sin errores',not er,er); c.close()
        c=b.new_context(viewport={'width':w,'height':h}); g=c.new_page(); g.add_init_script("window.DONCOCO_API='http://localhost:9'"); g.goto(B+'index.html'); g.wait_for_timeout(1000); g.evaluate("document.querySelector(innerWidth>760?'.flota--asis':'button.barra__op--wa').click()"); g.wait_for_timeout(400)
        for t,e in (('como creo una cuenta','N.º de cliente'),('donde esta el numero de factura','arriba a la derecha'),('no se mi numero de cliente','vendedor'),('como hago una devolucion','Mi cuenta'),('me vino roto un inodoro','Pedir un cambio'),('cuanto debo','Mi cuenta'),('cuanto debe otro cliente','interna'),('quiero cambiar la canilla del baño','')): r=di(t); v(f'{w} afuera: {t}',e.lower() in r.lower() and not ('cambiar la' in t and 'Mi cuenta' in r),r)
        c.close()
print('mal',mal)
