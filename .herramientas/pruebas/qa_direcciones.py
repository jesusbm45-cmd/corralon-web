# Direcciones guardadas en el carrito, con el servidor simulado. Uso: qa_direcciones.py [web]
import sys,json
from playwright.sync_api import sync_playwright
B=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8811/'; mal=0
def v(n,x,d=''):
    global mal; print('ok ' if x else 'MAL',n,'' if x else d); mal+=not x
S={'l':[{'id':'d00001','nom':'Casa','lugar':'San Silvestre','dir':'Mza 3 lote 4','ref':'','punto':None},{'id':'obraob01','nom':'Obra Pérez','lugar':'Limache','dir':'Calle 1','ref':'','punto':None,'obra':True}],'tel':'3874742440'}; env=[]; S0=json.dumps(S)
def ruta(r):
    q=r.request; H={'access-control-allow-origin':'*','access-control-allow-headers':'*'}
    if q.method=='OPTIONS': return r.fulfill(status=204,headers=H)
    if q.url.endswith('/c/dir'):
        if q.method=='POST':
            b=json.loads(q.post_data); env.append(b)
            if b.get('dir'): x=dict(b['dir']); x['id']=x.get('id') or 'dnueva1'; S['l']=[x]+[y for y in S['l'] if y['nom'].lower()!=x['nom'].lower()]
            if b.get('tel'): S['tel']=b['tel']
        return r.fulfill(json={'ok':True,**S},headers=H)
    r.fulfill(status=400,json={'ok':False},headers=H)
CAR=json.dumps([{'codigo':'ADN003','nombre':'Hierro ADN (barra de 12 m)','detalle':'8 mm','marca':'Acerbrag','precio':10750,'lista':13007,'club':0,'foto':'','cant':80}])
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (390,1440):
        S.update(json.loads(S0)); env.clear()
        c=b.new_context(viewport={'width':w,'height':1000}); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e))); g.route('**/lively-daisy*/**',ruta)
        g.add_init_script(f"if(!localStorage.pr){{localStorage.pr=1;localStorage.setItem('doncoco-carrito',{json.dumps(CAR)});localStorage.setItem('doncoco-cuenta','x');localStorage.setItem('doncoco-cliente','{{\"cod\":\"1520\",\"nom\":\"Cliente Prueba\"}}')}}")
        g.goto(B+'precios.html'); g.wait_for_timeout(1500); K=g.locator('.carrito'); g.evaluate('DONCOCO_CARRITO.abrir()'); g.wait_for_timeout(300)
        go=lambda: (K.locator('.carrito__barra .btn').last.click(),g.wait_for_timeout(400))
        go(); K.locator('input[value=envio]').check(); g.wait_for_timeout(600); t=K.inner_text()
        v(f'{w} aparecen sus direcciones','Casa' in t and 'Obra Pérez' in t and 'Otra dirección' in t,t[:300]); v(f'{w} no pide nada más',not K.locator('#c-dir').is_visible() and not K.locator('#c-carrito-barrio').is_visible())
        v(f'{w} calcula el flete','Zona' in t,t[:500]); v(f'{w} trae el teléfono','474' in K.locator('#c-tel').input_value(),K.locator('#c-tel').input_value()); g.screenshot(path=f'/tmp/di{w}-1.png')
        K.get_by_text('Obra Pérez').click(); g.wait_for_timeout(200); go(); t=K.inner_text(); v(f'{w} pasa al pago con la obra','Calle 1' in t,t[:400])
        g.go_back(); g.wait_for_timeout(400); K.get_by_text('Otra dirección').click(); g.wait_for_timeout(300); v(f'{w} la otra empieza vacía',K.locator('#c-dir').input_value()==''); g.screenshot(path=f'/tmp/di{w}-2.png')
        K.locator('#c-carrito-barrio').fill('Santa Ana'); K.locator('#c-dir').fill('Nueva 55'); K.locator('#c-dirnom').fill('Galpón'); go(); g.wait_for_timeout(300)
        v(f'{w} guarda la nueva',any((e.get('dir') or {}).get('nom')=='Galpón' for e in env),env)
        g.go_back(); g.wait_for_timeout(500); v(f'{w} queda elegida',K.locator('.entrega__dirs input:checked').evaluate("e=>e.closest('label').innerText").startswith('Galpón'))
        v(f'{w} sin errores',not er,er); c.close()
    c=b.new_context(viewport={'width':390,'height':1000}); g=c.new_page(); g.goto(B+'precios.html'); g.evaluate(f"localStorage.setItem('doncoco-carrito',{json.dumps(CAR)})"); g.reload(); g.wait_for_timeout(1200); g.evaluate('DONCOCO_CARRITO.abrir()'); K=g.locator('.carrito'); K.locator('.carrito__barra .btn').last.click(); K.locator('input[value=envio]').check(); g.wait_for_timeout(300)
    v('sin cuenta: carga a mano y se le ofrece entrar',K.locator('#c-dir').is_visible() and not K.locator('#c-dirnom').is_visible() and 'Ya sos cliente' in K.inner_text()); g.screenshot(path='/tmp/di0.png',full_page=False)
    K.locator('.carrito__cuerpo').evaluate('e=>e.scrollTop=560'); g.screenshot(path='/tmp/di0.png')
    b.close()
print('mal',mal)
