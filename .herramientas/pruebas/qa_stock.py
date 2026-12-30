# Stock en vivo en el detalle y el carrito, con el servidor simulado. Uso: qa_stock.py [web]
import sys,json,time
from playwright.sync_api import sync_playwright
B=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8811/'; mal=0; H={'access-control-allow-origin':'*','access-control-allow-headers':'*'}
def v(n,x,d=''):
    global mal; print('ok ' if x else 'MAL',n,'' if x else d); mal+=not x
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (390,1440):
        hay={}; pide=[]; modo=['bien']
        def ruta(r):
            q=r.request
            if q.method=='OPTIONS': return r.fulfill(status=204,headers=H)
            if modo[0]=='caido': return r.abort()
            if modo[0]=='viejo': return r.fulfill(status=404,json={'ok':False},headers=H)
            a=json.loads(q.post_data)['a']; pide.append(a); s={}
            for c,k in a:
                n=hay.get(c,50); s[c]='n' if n<=0 else 'f' if k>n else 'p' if n<=3 else 's'
            r.fulfill(json={'ok':True,'s':s},headers=H)
        g=b.new_context(viewport={'width':w,'height':900}).new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e))); g.route('**/c/stock',ruta)
        g.goto(B+'precios.html'); g.wait_for_timeout(1500)
        A=g.evaluate("()=>{var o=[];DONCOCO_CATALOGO.todos().some(a=>{var q=a.p;if(a.vars.length==1&&q.stock>5&&q.foto&&!q.oportunidad&&q.contado)o.push(q.codigo);return o.length==4});return o}"); a1,a2,a3,a4=A
        hay[a1]=0; hay[a2]=2
        det=lambda c:(g.goto(B+f'precios.html?art={c}'),g.wait_for_timeout(2200),g.locator('.det__info .disp').inner_text())[2]
        v(f'{w} se agotó',det(a1).startswith('Sin stock')); g.screenshot(path=f'/tmp/sk{w}-1.png'); v(f'{w} dos o tres: en stock (29/12)',det(a2)=='En stock'); v(f'{w} sigue en stock',det(a3)=='En stock')
        modo[0]='caido'; v(f'{w} caído: queda el de la noche',det(a1)=='En stock'); modo[0]='viejo'; v(f'{w} servidor viejo: igual',det(a1)=='En stock'); modo[0]='bien'
        g.goto(B+'precios.html'); g.wait_for_timeout(1500)
        g.evaluate("l=>l.forEach(c=>{var a=DONCOCO_CATALOGO.porCodigo(c);DONCOCO_CARRITO.agregar(DONCOCO_TARJETA.item(a.p,a.m),c==l[1]?5:1)})",[a1,a2,a3])
        g.evaluate('DONCOCO_CARRITO.abrir()'); g.wait_for_timeout(800); K=g.locator('.carrito'); s=lambda c:K.locator(f'[data-stock="{c}"]')
        v(f'{w} carrito: sin stock','Sin stock' in s(a1).inner_text()); v(f'{w} carrito: no alcanza','No alcanza' in s(a2).inner_text()); v(f'{w} carrito: el que hay no dice nada',not s(a3).is_visible()); g.screenshot(path=f'/tmp/sk{w}-2.png')
        K.locator('.carrito__item').nth(1).locator('input').fill('2'); K.locator('.carrito__item').nth(1).locator('input').press('Tab'); g.wait_for_timeout(1200); v(f'{w} baja la cantidad y se va el aviso',not s(a2).is_visible())
        K.locator('.carrito__item').nth(1).locator('input').fill('9'); K.locator('.carrito__item').nth(1).locator('input').press('Tab'); g.wait_for_timeout(1200); v(f'{w} la sube y vuelve',s(a2).is_visible())
        sig=K.locator('.carrito__barra .btn').last; sig.click(); g.wait_for_timeout(400); sig.click(); g.wait_for_timeout(400); K.get_by_text('Seguir igual y pasar').click(); g.wait_for_timeout(900)
        r=K.locator('[data-stock-pago]'); v(f'{w} en el pago avisa los dos',r.is_visible() and 'sin stock' in r.inner_text() and 'no alcanza para 9' in r.inner_text()); K.locator('.carrito__cuerpo').evaluate('e=>e.scrollTop=0'); g.screenshot(path=f'/tmp/sk{w}-3.png')
        g.evaluate("()=>{window.W='';document.addEventListener('click',e=>{var a=e.target.closest('a');if(a&&/wa.me/.test(a.href)){window.W=decodeURIComponent(a.href);e.preventDefault()}},true)}"); K.locator('.carrito__barra .btn').last.click(); g.wait_for_timeout(300); m=g.evaluate('W')
        v(f'{w} va en el WhatsApp',m.count('la web lo da sin stock')==1 and m.count('no alcanza el stock')==1,m)
        v(f'{w} pregunta poco',len(pide)<=10,len(pide)); v(f'{w} sin errores',not er,er)
    b.close()
print('mal',mal)
