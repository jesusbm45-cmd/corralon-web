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
        v(f'{w} los números',all(x in g.locator('.obra__n').first.inner_text() for x in ('$831.200','$86.900','$48.500')),g.locator('.obra__n').first.inner_text())
        g.locator('.obra').scroll_into_view_if_needed(); g.screenshot(path=f'/tmp/ob{w}-1.png',full_page=True)
        g.locator('#consumos').scroll_into_view_if_needed(); g.wait_for_timeout(2500)
        def filas(): return [x.replace('\n',' ') for x in g.locator('.con__r').all_inner_texts()]
        def toca(t): g.locator('#consumos .con__cab .obra__chip',has_text=t).first.click(); g.wait_for_timeout(120)
        f=filas(); v(f'{w} rubros de mayor a menor','Obra gruesa' in f[0] and '$625.000' in f[0] and '75%' in f[0] and len(f)==5,f); g.locator('#consumos').screenshot(path=f'/tmp/ob{w}-20.png'); v(f'{w} usa el catálogo',g.evaluate("Object.keys(DONCOCO_OBRA.rubros()).length")>3000)
        toca('Menor a mayor'); f=filas(); v(f'{w} de menor a mayor','Obra gruesa' in f[-1] and 'Fletes' in f[0],f)
        toca('Artículo'); toca('Cantidad'); toca('Mayor a menor'); f=filas(); v(f'{w} por cantidad','600 unidades' in f[0] and '30 metros' in f[1] and '14 unidades' in f[2],f); g.locator('#consumos').screenshot(path=f'/tmp/ob{w}-21.png')
        toca('Rubro'); g.locator('.con__r',has_text='Obra gruesa').click(); g.wait_for_timeout(120); f=filas(); v(f'{w} adentro de un rubro',len(f)==3 and 'Ladrillo' in f[0] and '$456.000' in f[0],f); g.locator('.con__r',has_text='Cemento').click(); g.wait_for_timeout(120); f=filas(); v(f'{w} un artículo por mes',len(f)==2 and 'Octubre' in f[0] and '$38.000' in f[0],f); v(f'{w} dos filtros',g.locator('.con__f').count()==2)
        g.locator('.con__f').first.click(); g.locator('.con__f').first.click(); toca('Mes'); f=filas(); v(f'{w} por mes','$530.000' in f[0] and '$301.200' in f[1],f); toca('Compras'); v(f'{w} veces','2 compras' in filas()[1],filas())
        with g.expect_download() as dl: g.get_by_role('button',name='Bajar en Excel').first.click()
        dl.value.save_as('/tmp/obra.xlsx')
        import openpyxl; W=openpyxl.load_workbook('/tmp/obra.xlsx'); v(f'{w} Excel',W.sheetnames==['Resumen','Compras','Cuenta corriente','Contrarreembolsos','Consumos','Por retirar','Acopio','Retiros y entregas','Notas de crédito'] and W['Compras']['E5'].value==214300 and W['Compras']['A5'].is_date and W['Acopio']['A5'].value=='B 0005-00000012' and str(W['Acopio']['D5'].value)[:10]=='2027-04-27',W.sheetnames)
        g.get_by_role('button',name='Cómo se usa').click(); ti=[]
        for k in range(12):
            if not g.locator('.guia').count(): break
            ti.append(g.locator('.guia h2').inner_text()); g.wait_for_timeout(500); q=g.locator('.guia').bounding_box(); l=g.locator('.guia__luz').bounding_box(); v(f'{w} guía {ti[-1]}: entra en pantalla y marca algo',q['y']>=0 and q['y']+q['height']<=h and l['width']>40 and l['y']<h-60 and l['y']+l['height']>60,(q,l))
            if k in (0,3): g.screenshot(path=f'/tmp/gu{w}-{k}.png')
            g.locator('.guia .btn--amarillo').click()
        v(f'{w} guía completa',len(ti)==10,ti)
        g.locator('.nove input[type=email]').fill('ana@ejemplo.com'); g.locator('.nove input[type=checkbox]').check(); g.locator('.nove .btn').click(); g.wait_for_timeout(300); v(f'{w} correo',"ana@ejemplo.com" in g.locator('.nove').inner_text())
        v(f'{w} acopio',all(x in g.locator('#acopio').inner_text() for x in ('27/04/2027','27/01/2027','18/06/2027','18/03/2027')),g.locator('#acopio').inner_text())
        g.locator('.aco__c .res__cam').first.click(); g.wait_for_timeout(300); v(f'{w} envío: marca solo lo de esa factura',[c.is_checked() for c in g.locator('.sol__art label input').all()]==[True,False])
        g.locator('.sol__art > input').first.fill('150'); g.locator('.sol .ent__campo input').nth(0).fill('31 de octubre'); v(f'{w} flete','$15.000' in g.locator('.sol__flete').inner_text()); g.screenshot(path=f'/tmp/ob{w}-5.png'); q=g.locator('.sol .ent__campo input'); q.nth(1).fill('Mza 1 casa 2'); g.locator('.sol .ent__campo input[autocomplete=name]').fill('Ana Prueba'); g.locator('.sol .ent__campo input[type=tel]').fill('3871234567'); g.locator('.sol__pie').scroll_into_view_if_needed(); g.screenshot(path=f'/tmp/ob{w}-6.png'); g.locator('.sol__ir').click(); g.wait_for_timeout(300)
        u=urllib.parse.unquote(g.evaluate('window.__u||""')); v(f'{w} envío armado',all(x in u for x in ('150 Ladrillo hueco','B 0005-00000012','31 de octubre','Mza 1 casa 2','Ana Prueba')) and 'Cemento' not in u,u); print(u) if w==390 else 0
        x=g.locator('#cuenta').inner_text(); v(f'{w} cuenta corriente y CR',all(q in x for q in ('$86.900','$1.500.000','11/12/2026','Vencido','CR N.º 1203','$64.000')),x); g.locator('#cuenta').screenshot(path=f'/tmp/ob{w}-13.png')
        x=g.locator('#envios').inner_text(); v(f'{w} queda en estado de mis envíos',all(q in x for q in ('Solicitud del','Solicitado','150 Ladrillo hueco','Próximamente','Seguimiento en tiempo real')),x)
        g.locator('.env__ven .obra__chip',has_text='Dante').click(); g.wait_for_timeout(200); v(f'{w} vendedor elegido',g.evaluate("localStorage.getItem('doncoco-vendedor')")=='5493874452416')
        g.locator('#etapa').scroll_into_view_if_needed(); g.wait_for_timeout(2500); v(f'{w} siguiente etapa: techo con precio',g.locator('#etapa [aria-pressed=true]').inner_text().upper()=='TECHO' and g.locator('.eta__a').count()>=4 and '$' in g.locator('.eta__a').first.inner_text(),g.locator('#etapa').inner_text())
        for e in g.locator('#etapa .obra__chip').all(): e.click(); g.wait_for_timeout(350); print('   ',e.inner_text(),'|',' / '.join(g.locator('.eta__t').all_inner_texts())); v(f'{w} etapa {e.inner_text()}',g.locator('.eta__a').count()>=4)
        g.locator('#etapa .obra__chip',has_text='Techo').click(); g.wait_for_timeout(900); g.locator('#envios').screenshot(path=f'/tmp/ob{w}-11.png'); g.locator('#etapa').screenshot(path=f'/tmp/ob{w}-12.png')
        g.locator('.res__filas .res__cam').nth(1).click(); g.wait_for_timeout(300); v(f'{w} abre con esa factura',g.locator('.sol select').first.input_value()=='B 0005-00000013')
        g.locator('.sol input').first.fill('Bolsa de cemento'); g.locator('.sol select').nth(1).select_option('Me sobró'); v(f'{w} avisa que el cemento no vuelve',g.locator('.sol__aviso').is_visible())
        g.locator('.sol input').first.fill('Canilla de cocina'); v(f'{w} se va el aviso',not g.locator('.sol__aviso').is_visible()); g.screenshot(path=f'/tmp/ob{w}-2.png'); g.locator('.sol__ir').click(); g.wait_for_timeout(200)
        u=urllib.parse.unquote(g.evaluate('window.__u||""')); v(f'{w} va a Dante','5493874452416' in u,u); v(f'{w} solicitud armada',all(x in u for x in ('N.º 00000','B 0005-00000013','Canilla de cocina','Me sobró')),u)
        g.evaluate("document.querySelector('.flota--asis, button.barra__op--wa').click()"); g.wait_for_timeout(500); g.screenshot(path=f'/tmp/ob{w}-3.png')
        def di(t):
            g.evaluate("document.querySelectorAll('.asis__log > *').forEach(e=>e.dataset.v=1)"); g.locator('.asis__caja input').fill(t); g.locator('.asis__caja button').click(); g.wait_for_timeout(500); return ' | '.join(g.locator('.asis__log > *:not([data-v]):not(.asis__yo)').all_inner_texts())
        for t,e in (('dame un resumen de mi obra','$831.200'),('cuanto gaste en diciembre','$301.200'),('que me falta retirar','200'),('cuanto debo','$86.900'),('mis notas de credito','$48.500'),('mis entregas','19/12/2026'),('como esta mi cuenta corriente','11/12/2026'),('en que gaste mas','Obra gruesa: $625.000'),('cuanto cemento compre','14 unidades'),('cuantos ladrillos huecos compre','600'),('tengo boletas a cr','$64.000'),('como se usa esta pagina','EMPEZAR LA GUÍA'),('que tengo vencido','$86.900'),('cual es mi limite','$1.500.000'),('cual es mi calificacion','en marcha (3 de 5'),('donde esta mi envio','solicitado'),('cual es la siguiente etapa','techo'),('quiero que me atienda dante','Dante'),('estado de mis envios','tiempo real'),('cuando vence mi acopio','27/04/2027'),('quiero pedir un envio','PEDIR UN ENVÍO'),('me traigan el cemento','PEDIR UN'),('pasame todo a excel','EXCEL'),('quiero devolver una canilla','PEDIR UN CAMBIO')): r=di(t); v(f'{w} {t}',e.lower() in r.lower(),r)
        g.screenshot(path=f'/tmp/ob{w}-4.png'); g.locator('.asis__x').click(); g.wait_for_timeout(300)
        g.get_by_role('button',name='Crear una obra').click(); g.locator('.sol input').first.fill('Casa Santa Ana'); g.locator('.sol input').nth(1).fill('Santa Ana I'); g.locator('.sol input').nth(2).fill('Mza 5 lote 3')
        g.locator('.sol__pap',has_text='00000012').locator('input').check(); g.locator('.sol__pap',has_text='00000013').locator('input').check(); v(f'{w} la nota sin factura se puede elegir',g.locator('.sol__pap',has_text='crédito').count()==1); v(f'{w} total antes de guardar','$580.900' in g.locator('.sol__suma').inner_text(),g.locator('.sol__suma').inner_text()); g.screenshot(path=f'/tmp/ob{w}-7.png')
        g.locator('.sol__ir').click(); g.wait_for_timeout(400); x=g.locator('.obra').inner_text(); v(f'{w} obra: total, debe y nota',all(q in x for q in ('$580.900','$86.900','Nota de crédito B 0005-00000002','−$36.000')) and '00000014' not in x,x)
        g.locator('.obra').screenshot(path=f'/tmp/ob{w}-8.png')
        with g.expect_download() as dl: g.get_by_role('button',name='Excel de esta obra').click()
        dl.value.save_as('/tmp/obra1.xlsx'); W=openpyxl.load_workbook('/tmp/obra1.xlsx'); v(f'{w} Excel de la obra','Casa Santa Ana' in dl.value.suggested_filename and [r[4].value for r in W['Compras'].iter_rows(min_row=5,max_row=7)]==[86900,530000,-36000] and W['Por retirar']['B5'].value==200,[[c.value for c in r] for r in W['Compras'].iter_rows()])
        g.get_by_role('button',name='Pedir un envío').click(); g.wait_for_timeout(300); v(f'{w} envío con la dirección de la obra',g.locator('.sol .ent__campo input').first.input_value()=='Santa Ana I' and '$15.000' in g.locator('.sol__flete').inner_text() and g.locator('.sol__art').count()==1); g.locator('.sol__x').click(); g.wait_for_timeout(300)
        g.get_by_role('button',name='Todas',exact=True).click(); g.wait_for_timeout(300); x=g.locator('.obra').inner_text(); v(f'{w} todas: por obra y sin obra',all(q.lower() in x.lower() for q in ('Sin obra','2 comprobantes sin obra')),x)
        g.locator('#consumos').scroll_into_view_if_needed(); g.locator('#consumos .con__cab .obra__chip',has_text='Obra').last.click(); g.wait_for_timeout(200); x=g.locator('#consumos').inner_text(); v(f'{w} gráfico por obra','$616.900' in x and '$214.300' in x,x); g.locator('.con__r',has_text='Casa').click(); g.wait_for_timeout(150); v(f'{w} artículos de una obra','Ladrillo hueco' in g.locator('.con__r').first.inner_text()); s1=g.locator('.obra__asig select').first; s1.select_option(label='Casa Santa Ana'); g.wait_for_timeout(300); v(f'{w} asignar desde la compra','1 comprobante sin obra' in g.locator('.obra').inner_text())
        g.locator('.obra').screenshot(path=f'/tmp/ob{w}-9.png')
        with g.expect_download() as dl: g.get_by_role('button',name='Bajar en Excel').first.click()
        dl.value.save_as('/tmp/obra2.xlsx'); W=openpyxl.load_workbook('/tmp/obra2.xlsx'); v(f'{w} Excel con hoja Obras',W.sheetnames[1]=='Obras' and W['Obras']['F5'].value==795200,W.sheetnames)
        g.evaluate("document.querySelector('.flota--asis, button.barra__op--wa').click()"); g.wait_for_timeout(400)
        for t,e in (('cuanto llevo gastado en la obra santa ana','$795.200'),('cuanto debo de casa santa ana','$86.900'),('total por obra','Sin obra'),('quiero crear una obra nueva','CREAR UNA OBRA'),('como asigno una factura a una obra','ASIGNAR FACTURAS'),('no me coincide el total','sin obra'),('no aparece una factura','desde el'),('excel de casa santa ana','EXCEL DE ESTA OBRA'),('que falta retirar de la obra santa ana','200'),('cuanto debo','$86.900')): r=di(t); v(f'{w} {t}',e.lower() in r.lower(),r)
        g.screenshot(path=f'/tmp/ob{w}-10.png'); g.locator('.asis__x').click(); g.wait_for_timeout(300)
        g.locator('.obra__chip',has_text='Casa').click(); g.get_by_role('button',name='Editar obra').click(); g.locator('.sol__borra').click(); g.locator('.sol__borra').click(); g.wait_for_timeout(300); v(f'{w} borrar la obra deja las facturas',g.locator('.obra__ini').count()==1 and '$831.200' in g.locator('.obra__n').first.inner_text())
        v(f'{w} sin errores',not er,er); c.close()
        c=b.new_context(viewport={'width':w,'height':h}); g=c.new_page(); g.add_init_script("window.DONCOCO_API='http://localhost:9'"); g.goto(B+'index.html'); g.wait_for_timeout(1000); g.evaluate("document.querySelector(innerWidth>760?'.flota--asis':'button.barra__op--wa').click()"); g.wait_for_timeout(400)
        for t,e in (('como creo una cuenta','N.º de cliente'),('donde esta el numero de factura','arriba a la derecha'),('no se mi numero de cliente','vendedor'),('puedo separar mis facturas por obra','creás tus obras'),('como se usa la pagina','Agregar'),('como hago una devolucion','Mi cuenta'),('me vino roto un inodoro','Pedir un cambio'),('cuanto debo','Mi cuenta'),('cuanto tiempo me guardan el acopio','6 meses'),('quiero que me manden lo que ya compre','Pedir un envío'),('cuanto sale el envio a santa ana','$'),('que acopio tiene otro cliente','interna'),('cuanto debe otro cliente','interna'),('quiero cambiar la canilla del baño','')): r=di(t); v(f'{w} afuera: {t}',e.lower() in r.lower() and not ('cambiar la' in t and 'Mi cuenta' in r),r)
        c.close()
print('mal',mal)
