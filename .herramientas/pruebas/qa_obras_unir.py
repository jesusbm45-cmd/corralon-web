# Obras: marcar todas, pasar compras de una a otra y unir las que son la misma. Uso: qa_obras_unir.py [web]
import sys
from playwright.sync_api import sync_playwright
B=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8811/'; mal=0
def v(n,x,d=''):
    global mal; print('ok ' if x else 'MAL',n,'' if x else str(d)[:400]); mal+=not x
with sync_playwright() as p:
    b=p.chromium.launch()
    for w,h in ((390,844),(1440,900)):
        c=b.new_context(viewport={'width':w,'height':h},has_touch=w<500); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
        g.add_init_script("window.DONCOCO_API='http://localhost:9'"); g.goto(B+'mi-cuenta.html?ejemplo'); g.wait_for_timeout(1000); g.locator('.ent__form button[type=submit]').click(); g.wait_for_timeout(900)
        for _ in range(3):
            if g.locator('.guia').count(): g.keyboard.press('Escape'); g.wait_for_timeout(200)
        toca=lambda l: (l.tap() if w<500 else l.click(), g.wait_for_timeout(350))
        O=g.locator('.obra'); S=g.locator('dialog.sol')
        def crear(n,boton): toca(g.get_by_role('button',name=boton)); S.locator('input').first.fill(n)
        crear('Eko Distrito Mza B2 Lote 3','Crear una obra'); T=S.locator('.sol__todas'); v(f'{w} marcar todas está',T.count()==1); toca(T); P=S.locator('.pap__fila input'); v(f'{w} marca todas',P.count()==4 and all(x.is_checked() for x in P.all()),P.count())
        toca(S.locator('.pap__fila .sol__pap').first); v(f'{w} se destilda una sola',[x.is_checked() for x in P.all()].count(False)==1 and T.locator('input').evaluate('e=>e.indeterminate')); toca(T); v(f'{w} vuelve a marcar todas',all(x.is_checked() for x in P.all())); toca(T); v(f'{w} desmarca todas',not any(x.is_checked() for x in P.all()))
        toca(S.locator('.pap__fila .sol__pap').nth(0)); toca(S.locator('.pap__fila .sol__pap').nth(1)); toca(S.locator('.sol__ir')); v(f'{w} con una sola obra no avisa',g.locator('.igu').count()==0)
        crear('Eko Distrito Mza B 2 Lote B3','+ Nueva obra'); toca(S.locator('.sol__todas')); v(f'{w} marcar todas no toca las de otra obra',[x.is_checked() for x in P.all()].count(True)==2 and 'no están en otra obra' in S.inner_text(),[x.is_checked() for x in P.all()]); toca(S.locator('.sol__ir'))
        v(f'{w} avisa que parecen la misma',g.locator('.igu').is_visible() and 'Lote B3' in g.locator('.igu').inner_text(),O.inner_text()[:300]); g.locator('.igu').scroll_into_view_if_needed(); g.screenshot(path=f'/tmp/un{w}-1.png')
        toca(g.get_by_role('button',name='Pasar compras a otra obra')); v(f'{w} pasar: destino sugerido','Eko Distrito Mza B2 Lote 3' in S.locator('select').evaluate('e=>e.selectedOptions[0].text')); toca(S.locator('.pap__fila .sol__pap').first); g.screenshot(path=f'/tmp/un{w}-2.png'); toca(S.locator('.sol__ir')); v(f'{w} pasó una y queda abierta','Pasó 1 comprobante' in S.inner_text() and S.locator('.pap__fila').count()==1,S.inner_text())
        S.locator('select').select_option('-'); toca(S.locator('.pap__fila .sol__pap').first); toca(S.locator('.sol__ir')); v(f'{w} sacar de la obra','sin obra' in S.inner_text() and 'No quedan compras' in S.inner_text(),S.inner_text()); toca(S.locator('.sol__x'))
        toca(g.locator('.igu').get_by_role('button',name='Unirlas')); g.screenshot(path=f'/tmp/un{w}-3.png'); v(f'{w} unir muestra las dos',S.locator('input[type=radio]').count()==2,S.inner_text()); toca(S.locator('.sol__pap').nth(0)); toca(S.locator('.sol__ir'))
        x=g.locator('.obra__chips').first.inner_text(); v(f'{w} queda una sola obra',x.lower().count('eko')==1 and g.locator('.igu').count()==0 and not S.count(),x)
        crear('Eko Distrito Mza B2 Lote 4','+ Nueva obra'); toca(S.locator('.sol__ir')); v(f'{w} otro lote no se confunde',g.locator('.igu').count()==0); toca(g.get_by_role('button',name='Editar obra')); toca(S.get_by_role('button',name='Unir con otra obra')); v(f'{w} unir a mano desde Editar',S.locator('select').count()==1,S.count()); toca(S.locator('.sol__x'))
        toca(g.locator('.obra__chip',has_text='Lote 3').first); toca(g.locator('.solapa',has_text='Compras')); Q=g.locator('#papeles .pap__q'); n=Q.count(); q0=g.locator('#papeles tfoot').inner_text(); fi=g.locator('#papeles tbody tr').count(); v(f'{w} quitar: un botón por boleta y no en sus notas',0<n<fi,(n,fi))
        g.locator('#papeles').scroll_into_view_if_needed(); g.screenshot(path=f'/tmp/un{w}-4.png'); toca(Q.first); v(f'{w} quitar: sale, avisa y baja el total',g.locator('.pap__ya').is_visible() and Q.count()==n-1 and q0 not in g.locator('#papeles').inner_text(),g.locator('#papeles').inner_text()); g.screenshot(path=f'/tmp/un{w}-5.png')
        toca(g.locator('.pap__ya .res__cam')); v(f'{w} deshacer la devuelve',Q.count()==n and g.locator('#papeles tfoot').inner_text()==q0 and not g.locator('.pap__ya').count())
        while Q.count(): toca(Q.first)
        v(f'{w} quitar todas: obra vacía con deshacer','todavía no tiene facturas' in g.locator('#papeles').inner_text() and g.locator('.pap__ya').is_visible())
        v(f'{w} sin errores ni desborde',not er and g.evaluate('document.documentElement.scrollWidth<=innerWidth'),er)
print('mal',mal); sys.exit(mal>0)
