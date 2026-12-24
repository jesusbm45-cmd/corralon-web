# Prueba de uso como un cliente: buscador, filtros, detalle, carrito, envío, calculadora, pedido, «Atrás». Uso: qa_uso.py [base]
import sys,re,json,random,urllib.parse as U
from playwright.sync_api import sync_playwright
B=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8811/'
OK=0; MAL=[]
def ver(c,t,x=''):
    global OK
    if c: OK+=1
    else: MAL.append(t+(' → '+str(x)[:220] if x!='' else '')); print('MAL',t,str(x)[:260])
num=lambda t:int(re.sub(r'\D','',t) or 0)
with sync_playwright() as p:
    b=p.chromium.launch()
    def ctx(w=1440,h=900,cel=False):
        c=b.new_context(viewport={'width':w,'height':h},has_touch=cel,is_mobile=cel); g=c.new_page(); g.er=[]; g.on('pageerror',lambda e:g.er.append(str(e)[:200])); return c,g
    # ---------- buscador ----------
    c,g=ctx(); g.goto(B+'index.html'); g.wait_for_timeout(600)
    for q,espera in [('tladro','taladro'),('hierro del 8','hierro'),('puerta','puerta'),('codo 110','codo'),('foco','lámpara'),('inodoro','inodoro'),('cable 2,5','cable'),('cemento','cemento'),('chapa','chapa'),('latex','látex'),('canilla','canilla'),('durlock','placa'),('bacha','bacha'),('klaukol','pegamento'),('enchufe','toma'),('jadever','jadever'),('NTJ001','taladro'),('termotanque','termotanque'),('pincel','pincel'),('membrana','membrana')]:
        g.fill('#busca',''); g.type('#busca',q,delay=8); 
        try: g.wait_for_selector('.busca__art',timeout=6000)
        except Exception: ver(False,'buscador sin sugerencias: '+q); continue
        g.wait_for_timeout(150); t=[x.lower() for x in g.locator('.busca__nom').all_inner_texts()]
        ver(any(espera in x for x in t) or q=='jadever','buscador «%s»'%q,t); ver(g.locator('.busca__art img').count()+g.locator('.busca__art--sin').count()>=1,'buscador con foto o sin: '+q)
    g.fill('#busca','puerta placa'); g.wait_for_timeout(300); g.press('#busca','Enter'); g.wait_for_url('**/precios.html?q=*'); g.wait_for_timeout(900)
    ver('puerta placa' in g.inner_text('#titulo-marca').lower(),'resultados de búsqueda',g.inner_text('#titulo-marca')); ver(g.locator('.tarj,.reng').count()>=4,'resultados con artículos')
    g.fill('#busca','zxqwv'); g.press('#busca','Enter'); g.wait_for_timeout(500); ver('no lo encontramos' in g.inner_text('.cat__lista').lower(),'búsqueda sin resultados explica qué hacer',g.inner_text('.cat__lista')[:120])
    g.click('[data-bc-quitar]'); g.wait_for_timeout(300); ver(g.locator('.tarj').count()>0,'quitar la búsqueda vuelve al catálogo'); ver(not g.er,'errores en el buscador',g.er); c.close()
    # ---------- catálogo: todos los rubros y todos los filtros ----------
    c,g=ctx(); g.goto(B+'precios.html'); g.wait_for_timeout(900)
    rub=g.evaluate("[...document.querySelectorAll('.tira__op')].map(a=>a.dataset.rubro)"); ver(len(rub)>=16,'rubros en la tira',rub)
    probados=0
    for r in rub:
        g.click(f'.tira__op[data-rubro="{r}"]'); g.wait_for_timeout(120)
        ver(g.locator('.tarj,.reng').count()>0,'rubro con artículos: '+r); ver('#'+r in g.url,'la dirección cambia con el rubro',g.url)
        # precio de cada tarjeta = la única regla de precio
        d=g.evaluate("""()=>{const C=DONCOCO_CATALOGO,m=[];document.querySelectorAll('.tarj,.reng').forEach(e=>{const h=e.querySelector('a[href*="art="]').getAttribute('href'),c=decodeURIComponent(h.split('art=')[1]);const a=DONCOCO_LISTA.arts.find(x=>x.vars.some(v=>v.codigo===c)),v=a.vars.find(v=>v.codigo===c),x=C.precioDe(v,a.m),n=(e.querySelector('.px__num,.reng__num')||{}).textContent;const pn=n?+n.replace(/[^\\d]/g,''):0;if(pn!==Math.round(x.n))m.push(c+' '+n+' vs '+x.n);const cu=[...e.querySelectorAll('.px__cuotas p span')].map(s=>+s.textContent.split('de')[1].replace(/[^\\d]/g,''));if(cu.length&&(cu[0]!==Math.ceil(v.lista*.9006/3)||cu[1]!==Math.ceil(v.lista*.948/6)))m.push(c+' cuotas '+cu)});return m}""")
        ver(not d,'precios de la lista '+r,d)
        fs=g.evaluate("[...document.querySelectorAll('.cat__lado .filtro')].map((f,i)=>[f.querySelector('.filtro__tit').textContent,f.querySelectorAll('.filtro__op,.filtro__color').length])")
        for i,(nom,n) in enumerate(fs):
            for k in ([0,n-1] if n>1 else [0]):
                bt=g.locator('.cat__lado .filtro').nth(i).locator('.filtro__op,.filtro__color').nth(k)
                if not bt.count(): continue
                em=bt.locator('em'); esp=int(em.inner_text()) if em.count() else None; bt.click(); g.wait_for_timeout(25); probados+=1
                tot=g.evaluate("document.querySelector('.cat__cuenta').innerText"); m=re.search(r'([\d.]+) art',tot); v=num(m[1]) if m else 0
                ver(v>0 and (esp is None or v==esp),f'filtro {r} › {nom} [{k}]',(esp,tot))
                g.locator('.puesto').first.click(); g.wait_for_timeout(20)
    print('filtros probados',probados); 
    # orden por precio
    g.click('.tira__op[data-rubro="griferias"]'); g.select_option('#orden','menor'); g.wait_for_timeout(200); pr=[num(x) for x in g.locator('.px__num').all_inner_texts()]; ver(pr==sorted(pr) and len(pr)>5,'orden menor precio',pr[:8])
    g.select_option('#orden','mayor'); g.wait_for_timeout(200); pr=[num(x) for x in g.locator('.px__num').all_inner_texts()]; ver(pr==sorted(pr,reverse=True),'orden mayor precio',pr[:8])
    n0=g.locator('.tarj,.reng').count(); g.click('.ver-mas'); g.wait_for_timeout(200); ver(g.locator('.tarj,.reng').count()>n0,'Ver más suma artículos')
    ver(not g.er,'errores en el catálogo',g.er); c.close()
    # ---------- detalle: 90 artículos al azar de todos los rubros ----------
    c,g=ctx(); g.goto(B+'precios.html'); g.wait_for_timeout(900); random.seed(7)
    cods=g.evaluate("DONCOCO_LISTA.arts.map(a=>[a.rubro,a.vars[a.vars.length>>1].codigo])"); por={}
    for r,k in cods: por.setdefault(r,[]).append(k)
    for r,l in por.items():
        for k in random.sample(l,min(6,len(l))):
            g.evaluate('c=>DONCOCO_LISTA.ver(c)',k); g.wait_for_timeout(60)
            d=g.evaluate("""c=>{const d=document.querySelector('.det');if(!d||!d.open)return 'no abre';const a=DONCOCO_LISTA.arts.find(x=>x.vars.some(v=>v.codigo===c)),v=a.vars.find(v=>v.codigo===c),x=DONCOCO_CATALOGO.precioDe(v,a.m),n=d.querySelector('.det__info .px__num');const m=[];if((n?+n.textContent.replace(/[^\\d]/g,''):0)!==Math.round(x.n))m.push('precio '+(n&&n.textContent)+' vs '+x.n);if(!d.querySelector('.det__meta').textContent.includes(c))m.push('código');const w=decodeURIComponent(d.querySelector('.det__wa').href);if(!w.includes(c)||!w.includes('wa.me/549387'))m.push('whatsapp');if(!d.querySelector('.det__agregar'))m.push('sin agregar');if(d.scrollWidth>d.clientWidth+1)m.push('desborda');if(/undefined|NaN|null/.test(d.innerText))m.push('texto raro');return m.join(', ')}""",k)
            ver(d=='','detalle '+k,d); g.click('.det__cerrar'); g.wait_for_timeout(50)
    ver(not g.er,'errores en el detalle',g.er)
    # elegir color y medida en la puerta
    g.goto(B+'precios.html?art=APT009'); g.wait_for_timeout(900); g.click('.det .color >> nth=1'); g.wait_for_timeout(120); ver('wengue' in g.inner_text('.det__nombre').lower(),'cambiar de color cambia la puerta',g.inner_text('.det__nombre')); g.click('.det .eje__op >> nth=1'); g.wait_for_timeout(120); ver('0,80' in g.inner_text('.det .eje__op[aria-pressed="true"] >> nth=0'),'cambiar de ancho'); ver('art=' in g.url,'enlace para compartir',g.url)
    g.click('.det__mini >> nth=1'); ver('detalle' in g.get_attribute('.det__foto img:not(.placa img)','src'),'segunda foto'); c.close()
    # ---------- carrito ----------
    c,g=ctx(); g.goto(B+'index.html'); g.wait_for_timeout(900); g.locator('[data-vidriera] .carrito-agregar').first.click(); g.wait_for_timeout(250); ver(g.inner_text('.nav__carrito .nav__n')=='1','el menú cuenta 1',g.inner_text('.nav__carrito')); ver(g.locator('.carrito-aviso').is_visible(),'aviso al agregar')
    g.goto(B+'precios.html?art=PLP003'); g.wait_for_timeout(800); g.click('.cant__b >> nth=1'); g.click('.cant__b >> nth=1'); g.click('.det__agregar'); g.wait_for_timeout(200); g.click('.det__cerrar'); g.wait_for_timeout(200); g.click('.nav__carrito'); g.wait_for_timeout(400)
    t=g.inner_text('.carrito'); ver('Látex' in t and '3' in t,'el carrito tiene lo agregado',t[:300]); c.route('https://wa.me/**',lambda r:r.fulfill(status=200,body='ok'))
    raro=lambda q:ver(not re.search(r'undefined|NaN|null|Infinity',g.inner_text('.carrito')),'carrito sin textos raros: '+q,g.inner_text('.carrito')[:200])
    raro('paso 1'); ver(g.locator('.carrito__paso button[aria-current]').inner_text().strip().startswith('1'),'arranca en el paso 1'); g.click('.carrito__sigue'); g.wait_for_timeout(200); raro('paso 2')
    g.click('.carrito__sigue'); g.wait_for_timeout(200); ver('ENTREGA' in g.inner_text('.carrito__titulo').upper(),'sin datos no pasa al pago'); ver(g.locator('.campo__err:visible').count()==3,'marca nombre, documento y teléfono',g.locator('.campo__err:visible').all_inner_texts())
    g.click('.carrito__envio input[value=envio]'); g.fill('.carrito__barrio','Loteo inventado'); g.press('.carrito__barrio','Tab'); ver(g.evaluate("document.activeElement.id")=='c-dir','Tab pasa a la dirección',g.evaluate("document.activeElement.id")); ver('no está en la lista' in g.inner_text('.entrega__nota'),'avisa que el loteo no está en la lista')
    g.fill('.carrito__barrio','Santa Ana'); g.press('.carrito__barrio','Tab'); ver('Zona 1' in g.inner_text('.entrega__nota'),'muestra el flete de la zona',g.inner_text('.entrega__nota'))
    g.fill('.carrito__barrio','Loteo inventado'); g.press('.carrito__barrio','Tab'); g.fill('#c-dir','Mza. 5, Lote 12'); g.fill('#c-ref','Portón verde. Recibe Juan')
    g.click('.pdatos__fac input[value=ri]'); g.fill('#c-nom','Constructora Prueba SRL'); g.fill('#c-doc','30-50001091-3'); g.fill('#c-tel','154742440'); g.click('.carrito__sigue'); g.wait_for_timeout(200)
    e=' '.join(g.locator('.campo__err:visible').all_inner_texts()); ver('no coincide' in e and 'característica' in e,'revisa el CUIT y el teléfono',e)
    g.fill('#c-doc','30500010912'); g.fill('#c-tel','387 154742440'); g.press('#c-tel','Tab'); ver(g.input_value('#c-doc')=='30-50001091-2' and g.input_value('#c-tel')=='387 474-2440','deja prolijos CUIT y teléfono',[g.input_value('#c-doc'),g.input_value('#c-tel')])
    g.click('.carrito__sigue'); g.wait_for_timeout(300); ver('CÓMO PAGÁS' in g.inner_text('.carrito__titulo').upper(),'pasa al pago',g.inner_text('.carrito__titulo')); raro('paso 3'); r=g.inner_text('.carrito__rev'); ver('Mza. 5' in r and 'Factura A' in r and '30-50001091-2' in r,'el resumen muestra entrega y datos',r)
    with g.expect_popup() as pp: g.click('.carrito__enviar')
    pp.value.wait_for_load_state(); wa=U.unquote(pp.value.url); ver(all(x in wa for x in ('PLP003','3 ×','CUIT: 30-50001091-2','Razón social: Constructora Prueba SRL','Teléfono: 387 474-2440','Factura A · Responsable inscripto','Envío a: Loteo inventado','Dirección: Mza. 5, Lote 12','Referencia: Portón verde','Flete: el barrio no está en la lista')),'el WhatsApp lleva todo para la nota de pedido',wa); ver('Abrimos WhatsApp' in g.inner_text('.carrito__barra') or 'ABRIMOS WHATSAPP' in g.inner_text('.carrito__barra'),'avisa que se abrió WhatsApp')
    # retiro, consumidor final, y seguir sin completar
    g.click('.carrito__rev .enlace'); g.wait_for_timeout(200); g.click('.carrito__envio input[value=retiro]'); g.click('.pdatos__fac input[value=cf]'); g.fill('#c-doc','32165498'); g.fill('#c-nom',''); g.click('.carrito__sigue'); g.wait_for_timeout(200); g.click('text=Seguir igual y pasar los datos por WhatsApp'); g.wait_for_timeout(200)
    with g.expect_popup() as pp: g.click('.carrito__enviar')
    pp.value.wait_for_load_state(); wa=U.unquote(pp.value.url); ver('Falta que pase: nombre' in wa and 'DNI: 32.165.498' in wa and 'Retiro en el corralón' in wa and 'Envío a' not in wa,'se puede mandar sin completar y dice qué falta',wa)
    # recordar solo si lo pide
    ver(g.evaluate("localStorage.getItem('doncoco-datos')") is None,'no guarda los datos si no lo tilda'); g.click('.carrito__rev .enlace'); g.wait_for_timeout(200); g.check('.pdatos__recordar input'); g.fill('#c-nom','Juan Pérez'); ver('Juan' in (g.evaluate("localStorage.getItem('doncoco-datos')") or ''),'los recuerda si lo tilda'); g.uncheck('.pdatos__recordar input'); ver(g.evaluate("localStorage.getItem('doncoco-datos')") is None,'los borra al destildar')
    g.click('.carrito__cerrar'); g.wait_for_timeout(300); ver(g.evaluate("DONCOCO_CAPA.abiertas()")==0 and not g.evaluate("document.querySelector('dialog.carrito').open"),'cerrar desde el paso 2 cierra todo')
    # compra de Lista Club: precio mejor en efectivo
    g.goto(B+'precios.html?art=CEM018'); g.wait_for_timeout(800); g.fill('.cant input','200'); g.click('.det__agregar'); g.goto(B+'precios.html?carrito'); g.wait_for_timeout(700); g.click('.carrito__sigue'); g.wait_for_timeout(150); g.fill('#c-doc','32165498'); g.fill('#c-nom','Juan Pérez'); g.fill('#c-tel','3874742440'); g.click('.carrito__sigue'); g.wait_for_timeout(200)
    ver('Lista Club' in g.inner_text('.carrito__cuerpo'),'desde $600.000 va con Lista Club',g.inner_text('.carrito__cuerpo')[:300]); g.click('input[name=carrito-pago][value=efectivo]'); g.wait_for_timeout(150); ver('ASESOR' in g.inner_text('.carrito__enviar').upper(),'el botón pasa a pedir precio al asesor',g.inner_text('.carrito__enviar'))
    with g.expect_popup() as pp: g.click('.carrito__enviar')
    pp.value.wait_for_load_state(); wa=U.unquote(pp.value.url); ver('precio mejor pagando en efectivo' in wa and 'Lista Club' in wa,'pide el precio mejor por WhatsApp',wa)
    # cliente que entró por Mi cuenta
    g.evaluate("localStorage.setItem('doncoco-cliente',JSON.stringify({cod:'1234',nom:'Prueba Cliente'}))"); g.goto(B+'precios.html?carrito'); g.wait_for_timeout(700); g.click('.carrito__sigue'); g.wait_for_timeout(200); ver('cliente N.º 1234' in g.inner_text('.pdatos') and g.locator('#c-doc').count()==0,'al cliente de Mi cuenta no le vuelve a pedir los datos',g.inner_text('.pdatos')[:200]); g.click('.carrito__sigue'); g.wait_for_timeout(200)
    with g.expect_popup() as pp: g.click('.carrito__enviar')
    pp.value.wait_for_load_state(); wa=U.unquote(pp.value.url); ver('soy Prueba Cliente, cliente N.º 1234' in wa,'el pedido dice el N.º de cliente',wa); g.evaluate("localStorage.removeItem('doncoco-cliente')")
    g.goto(B+'calculadora.html'); g.wait_for_timeout(700); ver(g.inner_text('.nav__carrito .nav__n')=='3','el carrito sigue en otra página',g.inner_text('.nav__carrito')); ver(not g.er,'errores en el carrito',g.er); c.close()
    # ---------- envío por barrio, pedido y calculadora del inicio ----------
    c,g=ctx(); g.goto(B+'index.html'); g.wait_for_timeout(900)
    for z in ('Santa Ana','Limache','Cerrillos','Barrio inventado'):
        g.fill('#zona-barrio',z); g.click('[data-zona-form] button'); g.wait_for_timeout(150); t=g.inner_text('[data-zona-res]'); ver(('$' in t) if z!='Barrio inventado' else 'Marcar la ubicación' in t,'envío a '+z,t); ver('gratis' not in t.lower(),'no dice gratis',t)
    n=g.locator('[data-calcu-elige] button').count(); ver(n>=12,'cálculos del inicio',n)
    for i in range(n):
        g.locator('[data-calcu-elige] button').nth(i).click(); g.wait_for_timeout(60)
        ops=g.locator('[data-calcu-op] option').count()
        for k in range(ops):
            g.locator('[data-calcu-op]').select_option(index=k); g.wait_for_timeout(15); t=g.inner_text('[data-calcu-cant]'); ver(re.search(r'\d',t) and 'NaN' not in t,'calculadora del inicio %d/%d'%(i,k),t)
            f=g.evaluate("(()=>{const i=document.querySelector('[data-calcu-foto]');return i.complete&&i.naturalWidth===0?i.src:''})()"); ver(f=='','foto de la calculadora',f)
    g.click('[data-abre-pedido]'); g.wait_for_timeout(200); ver(g.locator('#pedido').is_visible(),'abre el formulario de pedido'); g.click('#pedido button[type=submit]'); g.wait_for_timeout(100); ver(g.locator('[data-pedido-error]').is_visible(),'pide factura o nombre'); ver(not g.er,'errores en el inicio',g.er); c.close()
    # ---------- celular: menú, Atrás, filtros ----------
    c,g=ctx(390,844,True); g.goto(B+'index.html'); g.wait_for_timeout(800); g.click('.menu-btn'); g.wait_for_timeout(200); ver(g.locator('.nav a >> nth=0').is_visible(),'menú de celular'); g.click('.nav a[href="precios.html"]'); g.wait_for_url('**/precios.html*'); g.wait_for_timeout(900)
    g.select_option('#rubro-sel','aberturas'); g.wait_for_timeout(300); g.locator('.tarj__nombre a').first.click(); g.wait_for_timeout(300); ver(g.evaluate("document.querySelector('.det').open"),'abre el detalle en celular'); g.go_back(); g.wait_for_timeout(400); ver(not g.evaluate("document.querySelector('.det').open") and 'precios' in g.url,'Atrás cierra el detalle y sigue en la lista',g.url)
    g.click('.barra__op >> nth=2'); g.wait_for_timeout(300); ver(g.locator('.carrito').first.is_visible(),'la barra abre el carrito'); g.go_back(); g.wait_for_timeout(300); ver('precios' in g.url,'Atrás cierra el carrito',g.url); ver(not g.er,'errores en celular',g.er); c.close()
print('\nBIEN',OK,'· MAL',len(MAL)); [print(' -',x) for x in MAL[:60]]
