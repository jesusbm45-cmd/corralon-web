# Áridos: solo con envío, incluido en el precio de su zona. Uso: qa_aridos.py [web]
import sys, urllib.parse
from playwright.sync_api import sync_playwright as P
B=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8811').rstrip('/')+'/'; mal=0
def v(n,ok,x=''):
    global mal; mal+=not ok; print('ok ' if ok else 'MAL',n,'' if ok else x)
with P() as p:
    b=p.chromium.launch()
    for w,h in ((390,844),(1440,900)):
        c=b.new_context(viewport={'width':w,'height':h}); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
        g.add_init_script("window.DONCOCO_API='http://localhost:9'")
        def mete(cod): g.goto(B+f'precios.html?art={cod}'); g.wait_for_timeout(1500); x=g.locator('.det__info').inner_text(); g.locator('.det__agregar:visible').first.click(); g.wait_for_timeout(200); return x
        def datos(barrio,modo=None):
            g.evaluate('DONCOCO_CARRITO.abrir()'); g.wait_for_timeout(200); g.get_by_role('button',name='Continuar').click(); g.wait_for_timeout(200)
            if modo: g.locator(f'input[name=carrito-envio][value={modo}]').check(); g.wait_for_timeout(100)
            i=g.locator('#carrito-barrio, .carrito__barrio').first; i.fill(barrio); i.dispatch_event('change'); g.wait_for_timeout(150); return g.locator('.carrito__envio').inner_text()
        def pago():
            g.get_by_role('button',name='Continuar').click(); g.wait_for_timeout(400); s=g.get_by_role('button',name='Seguir igual y pasar'); 
            if s.count() and s.is_visible(): s.click(); g.wait_for_timeout(200)
            g.screenshot(path='/tmp/ar-x.png'); t=g.locator('.carrito').inner_text(); g.evaluate("HTMLAnchorElement.prototype.click=function(){window.__w=this.href}"); g.locator('.carrito__enviar').click(); return t,urllib.parse.unquote(g.evaluate('__w').split('text=')[1])
        x=mete('ARI007'); g.screenshot(path=f'/tmp/ar{w}-1.png'); v(f'{w} detalle',all(q in x.lower() for q in ('$175.523','envío incluido','zona norte','vereda')) and 'retirás' not in x.lower(),x)
        t=datos('Santa Ana'); g.screenshot(path=f'/tmp/ar{w}-2.png'); v(f'{w} solo áridos: sin retiro ni flete','envío incluido' in t and 'Retiro' not in t and '$15.000' not in t and 'confirma tu asesor' not in t,t)
        t,m=pago(); g.screenshot(path=f'/tmp/ar{w}-3.png'); v(f'{w} total sin flete','Incluido' in t and '$175.523' in t and 'flete' not in g.locator('.carrito__barra').inner_text(),t); v(f'{w} mensaje','envío incluido en el precio' in m and 'Flete:' not in m and 'Envío a: Santa Ana' in m,m)
        g.goto(B+'precios.html'); g.wait_for_timeout(800); t=datos('Tres Cerritos'); v(f'{w} zona sur pedida en el norte: avisa','te lo confirma tu asesor' in t,t); t,m=pago(); v(f'{w} avisa en el mensaje','Me confirman el precio para mi barrio' in m,m)
        mete('CEM017'); t=datos('Santa Ana','envio'); v(f'{w} con cemento: flete solo por el resto','$15.000' in t and 'Áridos' not in t.split('\n')[0],t); t,m=pago(); v(f'{w} renglones','Envío del resto' in t and 'Incluido' in t and 'Total con flete' in m,(t,m))
        g.goto(B+'precios.html'); g.wait_for_timeout(800); t=datos('Santa Ana','retiro'); v(f'{w} retira el resto, igual pide la dirección',g.locator('.carrito__barrio').is_visible() and 'Retiro el resto' in t and 'flete $' not in t,t); t,m=pago(); g.screenshot(path=f'/tmp/ar{w}-4.png'); v(f'{w} mensaje mixto','El resto lo retiro' in m and 'Áridos a: Santa Ana' in m and 'Total con flete' not in m,m)
        g.evaluate("localStorage.clear();sessionStorage.clear()"); mete('CEM017'); t=datos('Santa Ana','envio'); v(f'{w} sin áridos, como siempre','flete $15.000' in t and 'ridos' not in t,t)
        g.goto(B+'precios.html?q=ripiosa'); g.wait_for_timeout(1500); g.screenshot(path=f'/tmp/ar{w}-5.png'); v(f'{w} sin errores',not er,er); c.close()
    b.close()
print('mal',mal)
