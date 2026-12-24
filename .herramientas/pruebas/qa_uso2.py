# Segunda parte: calculadora completa, pedido, lista escrita, páginas de rubro, Jadever, Navidad y fechas futuras. Uso: qa_uso2.py [base]
import sys,re,urllib.parse as U
from playwright.sync_api import sync_playwright
B=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8811/'
OK=0; MAL=[]
def ver(c,t,x=''):
    global OK
    if c: OK+=1
    else: MAL.append(t+(' → '+str(x)[:260] if x!='' else '')); print('MAL',t,str(x)[:300])
num=lambda t:int(re.sub(r'\D','',t) or 0)
with sync_playwright() as p:
    b=p.chromium.launch()
    def pag(w=1440,h=900,cel=False):
        c=b.new_context(viewport={'width':w,'height':h},has_touch=cel,is_mobile=cel); g=c.new_page(); g.er=[]; g.on('pageerror',lambda e:g.er.append(str(e)[:200])); g.on('response',lambda r:r.status>=400 and 'localhost:8811' in r.url and g.er.append(str(r.status)+' '+r.url)); return c,g
    # calculadora completa: cada cálculo × cada opción
    c,g=pag(); g.goto(B+'calculadora.html'); g.wait_for_timeout(900)
    ids=g.evaluate("DONCOCO_CALC?DONCOCO_CALC.TIPOS.map(t=>t.id):[]") if g.evaluate("!!window.DONCOCO_CALC") else []
    bts=g.locator('[data-calc-tipos] button'); print('cálculos',bts.count()); ver(bts.count()>=12,'cálculos en la calculadora',bts.count()); n=0
    for i in range(bts.count()):
        bts.nth(i).click(); g.wait_for_timeout(60); nom=g.inner_text('[data-calc-titulo]')
        for s_ in range(g.locator('[data-calc-form] select').count()):
            for k in range(g.locator('[data-calc-form] select').nth(s_).locator('option').count()):
                if s_>=g.locator('[data-calc-form] select').count(): break
                g.locator('[data-calc-form] select').nth(s_).select_option(index=k); g.wait_for_timeout(25); n+=1
                t=g.inner_text('[data-calc]'); ver(not re.search(r'NaN|undefined|null|Infinity',t) and re.search(r'\d',g.inner_text('[data-calc-res]')),f'calculadora {nom} select {s_} op {k}',g.inner_text('[data-calc-res]')[:200])
                g.wait_for_timeout(10)
        g.wait_for_timeout(200); rot=g.evaluate("[...document.querySelectorAll('main img')].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src)"); ver(not rot,'fotos calculadora '+nom,rot)
        for inp in g.locator('[data-calc-form] input[type=number], [data-calc-form] input[inputmode]').all()[:1]:
            inp.fill('0'); g.wait_for_timeout(40); t=g.inner_text('[data-calc]'); ver(not re.search(r'NaN|undefined|Infinity',t),f'calculadora {nom} con 0',t[-200:]); inp.fill(''); g.wait_for_timeout(40); t=g.inner_text('[data-calc]'); ver(not re.search(r'NaN|undefined|Infinity',t),f'calculadora {nom} vacío',t[-200:]); inp.fill('5')
    print('opciones probadas',n); g.goto(B+'calculadora.html?largo=4#bloques'); g.wait_for_timeout(700)
    bt=g.locator('button:has-text("Agregar todo"), button:has-text("Agregar al carrito")').first; ver(bt.count()>0,'botón para llevar el cálculo al carrito')
    if bt.count(): bt.click(); g.wait_for_timeout(400); ver(num(g.inner_text('.nav__carrito'))>0 or g.locator('.carrito').first.is_visible(),'el cálculo va al carrito',g.inner_text('.nav__carrito'))
    ver(not g.er,'errores calculadora',g.er); c.close()
    # pedido: con factura y nombre arma el WhatsApp
    c,g=pag(); g.goto(B+'index.html#pedido'); g.wait_for_timeout(900); ver(g.locator('#pedido').is_visible(),'#pedido abre solo'); 
    print('campos pedido',g.evaluate("[...document.querySelectorAll('#pedido input,#pedido select')].map(e=>e.name||e.id)"))
    g.evaluate("window.open=(u)=>{window.__wa=u;return null}")
    for e in g.locator('#pedido input[type=text], #pedido input:not([type])').all(): 
        try: e.fill('0001-00012345' if 'fact' in ((e.get_attribute('name') or '')+(e.get_attribute('id') or '')).lower() else 'Prueba')
        except Exception as x: print(x)
    c.route('https://wa.me/**',lambda r:r.fulfill(status=200,body='ok'))
    with g.expect_popup() as pp: g.click('#pedido button[type=submit]')
    pp.value.wait_for_load_state(); wa=pp.value.url; ver('wa.me' in wa or 'whatsapp' in wa,'el pedido abre WhatsApp',wa); print(' ',U.unquote(wa)[:260]); c.close()
    # páginas de rubro
    for r in ('obra-gruesa','hierros','chapas-y-techos','construccion-en-seco','pinturas','sanitarios-y-griferias'):
        c,g=pag(); g.goto(B+r+'.html'); g.wait_for_timeout(1000); ver(g.locator('.tarj').count()>=4,'tarjetas en '+r,g.locator('.tarj').count())
        g.locator('.tarj__nombre a').first.click(); g.wait_for_timeout(300); ver(g.evaluate("!!document.querySelector('.det')&&document.querySelector('.det').open") or 'precios.html' in g.url,'el detalle abre en '+r,g.url); ver(not g.er,'errores '+r,g.er); c.close()
    # jadever y navidad
    for u in ('jadever.html','navidad.html'):
        c,g=pag(); g.goto(B+u); g.wait_for_timeout(1200); ver(g.locator('.tarj,.reng').count()>=12,'artículos en '+u,g.locator('.tarj,.reng').count())
        if u=='jadever.html': ver(all('jadever' in x.lower() for x in g.locator('.tarj__marca').all_inner_texts()),'solo Jadever',g.locator('.tarj__marca').all_inner_texts()[:4])
        g.locator('.tarj .carrito-agregar').first.click(); g.wait_for_timeout(200); ver(g.inner_text('.nav__carrito .nav__n')=='1','agregar en '+u); ver(not g.er,'errores '+u,g.er); c.close()
    # black-coco lleva a precios
    c,g=pag(); g.goto(B+'black-coco.html'); g.wait_for_timeout(1500); ver('precios.html' in g.url,'black-coco lleva a precios',g.url); c.close()
    # lista escrita con el ejemplo
    c,g=pag(); g.goto(B+'lista.html?ejemplo'); g.wait_for_timeout(1500); t=g.inner_text('main'); ver('NaN' not in t and 'undefined' not in t,'lista escrita sin textos raros'); ver(not [e for e in g.er if 'localhost' not in e],'errores lista',g.er); c.close()
    # enlaces compartidos y carrito directo
    c,g=pag(); g.goto(B+'precios.html?carrito'); g.wait_for_timeout(900); ver(g.locator('.carrito').first.is_visible(),'?carrito abre el carrito vacío',''); print(' vacío:',g.inner_text('.carrito')[:160].replace('\n',' | ')); c.close()
    c,g=pag(); g.goto(B+'precios.html?art=NOEXISTE'); g.wait_for_timeout(900); ver(g.locator('.tarj').count()>0 and not g.er,'un código que no existe no rompe la página',g.er); c.close()
    c,g=pag(); g.goto(B+'precios.html#polacrin'); g.wait_for_timeout(900); ver(all('polacrin' in x.lower() for x in g.locator('.tarj__marca').all_inner_texts()) and g.locator('.tarj').count()>3,'enlace por marca',g.locator('.tarj__marca').all_inner_texts()[:4]); c.close()
    # fechas que vienen: 27/12 (termina Navidad) y 2/1
    for f in ('2026-12-25','2026-12-27','2027-01-02'):
        for u in ('index.html','precios.html','navidad.html','jadever.html','club.html','calculadora.html'):
            c,g=pag(); g.goto(B+u+'?previa='+f); g.wait_for_timeout(1200); t=g.inner_text('body')
            if f>'2026-12-26':
                ver(not re.search(r'23% menos|precio de navidad|navidad a lo',t,re.I) or u=='index.html' and 'x'=='',f'{u} {f} sin Navidad',re.findall(r'.{30}(?:23% menos|precio de navidad|navidad a lo).{20}',t,re.I)[:3])
                if u=='navidad.html': ver('precios.html' in g.url,'navidad lleva a precios '+f,g.url)
                if u=='precios.html':
                    d=g.evaluate("""()=>{const C=DONCOCO_CATALOGO,m=[];DONCOCO_LISTA.arts.forEach(a=>a.vars.forEach(v=>{const x=C.precioDe(v,a.m);if(v.oportunidad||v.conf||!v.lista)return;if(Math.abs(x.n-(v.contado_normal||v.contado))>1)m.push(v.codigo+' '+x.n+' '+v.contado_normal)}));return m.slice(0,5)}"""); ver(not d,'desde el 27/12 vuelve el contado de siempre',d)
            ver(not g.er,f'errores {u} {f}',g.er); c.close()
print('\nBIEN',OK,'· MAL',len(MAL)); [print(' -',x) for x in MAL[:60]]
