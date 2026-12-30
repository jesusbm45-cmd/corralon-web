# Liquidación no suma otros descuentos en el carrito. Uso: qa_liquidacion.py [web]
import sys,json,re,urllib.parse
from playwright.sync_api import sync_playwright
B=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8811/'; mal=0
def v(n,x,d=''):
    global mal; print('ok ' if x else 'MAL',n,'' if x else d); mal+=not x
BUSCA='''()=>{const C=DONCOCO_CATALOGO;let liq=null,club=null;DONCOCO_BLACKCOCO.marcas.forEach(m=>m.productos.forEach(p=>{const x=C.precioDe(p,m);
 const o={codigo:p.codigo,nombre:p.nombre,detalle:p.detalle||'',marca:'',precio:x.n,lista:x.lista,club:p.club||0,foto:'',cant:1};
 if(x.tipo==='liq'&&p.stock>0&&!liq){liq=o;o.club=Math.round(x.n*.9)} if(x.tipo==='contado'&&p.club&&p.club<x.n&&p.stock!==0&&!C.arido(p)&&!club)club=o;}));return[liq,club]}'''
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (390,1440):
        def abrir(car):
            c=b.new_context(viewport={'width':w,'height':1000}); g=c.new_page(); g.er=[]; g.on('pageerror',lambda e:g.er.append(str(e)))
            g.add_init_script("window.open=u=>{window.__wa=u};document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href*=\"wa.me\"]');if(a){window.__wa=a.href;e.preventDefault()}},true);")
            g.goto(B+'precios.html'); g.wait_for_timeout(1200)
            if car:
                g.evaluate("c=>localStorage.setItem('doncoco-carrito',JSON.stringify(c))",car); g.reload(); g.wait_for_timeout(1500); g.evaluate('DONCOCO_CARRITO.abrir()'); g.wait_for_timeout(400)
            return g
        L,C=abrir(None).evaluate(BUSCA); L['cant']=int(700000/L['precio'])+1; C['cant']=int(700000/C['precio'])+1
        def caso(car):
            g=abrir(car); K=g.locator('.carrito'); t0=K.inner_text(); g.screenshot(path=f'/tmp/liq{w}-{len(car)}.png')
            for _ in range(4):
                if g.get_by_text('Elegí cómo pagás').count() or K.locator('input[name*=pago]').count(): break
                s=K.get_by_text('Seguir igual')
                (s if s.count() and s.first.is_visible() else K.locator('.carrito__barra .btn')).last.click(); g.wait_for_timeout(500)
            return g,K,t0,K.inner_text()
        g,K,t0,t=caso([L]); v(f'{w} solo liquidación: aviso en el artículo','no suma otros descuentos' in t0,t0[:300])
        v(f'{w} solo liquidación: llega al pago','Mercado Pago' in t,t[:300]); v(f'{w} sin Lista Club','Lista Club' not in t0+t,t); v(f'{w} sin precio por efectivo','efectivo' not in t.lower(),t); v(f'{w} sin errores',not g.er,g.er)
        g,K,t0,t=caso([L,C]); v(f'{w} mezclado: Lista Club solo en lo común','Lista Club' in t,t)
        ah=round((C['precio']-C['club'])*C['cant']); v(f'{w} mezclado: el ahorro no incluye liquidación','−$'+f'{ah:,}'.replace(',','.') in t0+t,(ah,t0[-400:]))
        v(f'{w} mezclado: efectivo aclara que no la incluye','No incluye Liquidación' in t,t)
        K.get_by_text('Quiero un precio mejor').click(); g.wait_for_timeout(300); K.locator('.carrito__enviar').click(); g.wait_for_timeout(400)
        m=urllib.parse.unquote(g.evaluate('window.__wa')or''); v(f'{w} el WhatsApp le avisa al vendedor',m.count('[Liquidación, sin otro descuento]')==1 and '(no incluye Liquidación)' in m,m[:600]); v(f'{w} sin errores',not g.er,g.er)
print('MAL',mal); sys.exit(mal>0)
