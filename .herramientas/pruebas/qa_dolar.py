# Total en dólares y planilla para el arquitecto o la IA. Uso: qa_dolar.py [web]. Necesita openpyxl.
import sys, re, json, openpyxl
from playwright.sync_api import sync_playwright as P
B=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8811').rstrip('/')+'/'; mal=0
def v(n,ok,x=''):
    global mal; mal+=not ok; print('ok ' if ok else 'MAL',n,'' if ok else x)
def baja(g,w,k):
    g.get_by_text('Planilla para tu arquitecto o IA').click(); g.locator('.ia__t').wait_for(timeout=8000)
    msg=g.locator('.ia__t').input_value(); v(f'{w} {k} no se corta',g.evaluate("(d=>d.scrollWidth<=d.clientWidth+1)(document.querySelector('dialog[open]'))"))
    with g.expect_download() as dl: g.get_by_role('button',name='Bajar la planilla').click()
    f=f'/tmp/dolar-{k}.xlsx'; dl.value.save_as(f); g.locator('.sol__x').click(); g.wait_for_timeout(200)
    s=openpyxl.load_workbook(f); R=list(s['Datos'].iter_rows(values_only=True)); v(f'{w} {k} títulos en la fila 1',R[0][0]=='fecha' and R[0][-1]=='importe_usd' and not s['Datos'].merged_cells.ranges,R[0])
    a=round(sum(x[12] for x in R[1:])); u=round(sum(x[14] for x in R[1:])); v(f'{w} {k} el mensaje dice el total',f'${a:,}'.replace(',','.') in msg and f'US$ {u}' in msg,(a,u,msg[-120:]))
    v(f'{w} {k} cada renglón a su dólar',all(abs(x[12]/x[13]-x[14])<.01 for x in R[1:])); return R[1:],a,u
with P() as p:
    b=p.chromium.launch()
    for w,h in ((390,844),(1440,900)):
        c=b.new_context(viewport={'width':w,'height':h},accept_downloads=True); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
        g.add_init_script("window.DONCOCO_API='http://localhost:9'"); g.goto(B+'mi-cuenta.html?ejemplo'); g.wait_for_timeout(1200); g.locator('.ent__form button[type=submit]').click(); g.wait_for_timeout(900)
        k=g.locator('.ent__form input[autocomplete=one-time-code]')
        if k.count():
            if not k.input_value(): k.fill('123456')
            g.locator('.ent__form button[type=submit]').click()
        g.wait_for_timeout(2500)
        t=g.locator('.tot__usd').inner_text(); v(f'{w} se ve en dólares','US$ 530' in t and 'dólar oficial' in t,t)
        R,a,u=baja(g,w,'todo'); v(f'{w} todo suma facturas menos notas',a==782700 and any(x[12]<0 for x in R),a)
        g.get_by_role('button',name='Crear una obra').click()
        for i,x in enumerate(('Casa Santa Ana','Santa Ana I','Mza 5 lote 3')): g.locator('.sol input').nth(i).fill(x)
        for x in ('Factura 0012','Factura 0013'): g.locator('.sol__pap',has_text=x).locator('input').check()
        g.locator('.sol__ir').click(); g.wait_for_timeout(500); g.locator('.tot').screenshot(path=f'/tmp/dol-obra{w}.png')
        n0=g.locator('.tot__n').inner_text(); R,a,u=baja(g,w,'obra'); v(f'{w} la obra da lo mismo que la pantalla',f'${a:,}'.replace(',','.')==n0 and f'US$ {u}' in g.locator('.tot__usd').inner_text(),(a,u,n0,g.locator('.tot__usd').inner_text()))
        v(f'{w} con nombre y dirección de la obra',all(x[4]=='Casa Santa Ana' and 'Mza 5' in x[5] for x in R),R[0]); v(f'{w} sin errores',not er,er); c.close()
    b.close()
print('mal',mal)
