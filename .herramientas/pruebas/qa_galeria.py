"""Fotos y videos de cada artículo (galeria.js): archivos que existen, códigos publicados y la página del artículo. python3 qa_galeria.py [http://localhost:8811/]"""
import sys, os
from playwright.sync_api import sync_playwright
U = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8811/'; RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); mal = 0
def ver(ok, t):
    global mal
    if not ok: mal += 1
    print('ok ' if ok else 'MAL', t)
with sync_playwright() as p:
    b = p.chromium.launch()
    for w, h in ((1440, 900), (390, 800)):
        g = b.new_page(viewport=dict(width=w, height=h)); er = []; yt = []
        g.on('pageerror', lambda e: er.append(str(e)[:150])); g.on('request', lambda r: yt.append(r.url) if 'youtube' in r.url else None)
        for x in ('google-analytics', 'googletagmanager', 'facebook'): g.route(f'**/*{x}*/**', lambda r: r.abort())
        g.route('**/c/stock*', lambda r: r.abort())
        for cod in ('FER017', 'BAM005', 'PMP007', 'GPR028', 'HAJ001', 'HUT002'):
            g.goto(f'{U}precios.html?art={cod}'); g.wait_for_selector('.det__foto img'); g.wait_for_timeout(900)
            if w == 1440 and cod == 'FER017':
                G = g.evaluate('DONCOCO_GALERIA'); f = {n for l in G['fotos'].values() for n in l} | {f'yt-{v}.webp' for v in G['videos']}
                ver(all(os.path.exists(f'{RAIZ}/assets/img/galeria/{n}') for n in f), f'{len(f)} fotos en la carpeta'); ver(set(G['de'].values()) <= set(G['videos']), 'videos con título')
                sob = set(os.listdir(f'{RAIZ}/assets/img/galeria')) - f; ver(not sob, f'sin fotos de más {list(sob)[:3]}')
            fo, vi = len(G['fotos'].get(cod, [])), cod in G['de']; m = g.locator('.det__mini'); ver(m.count() == 1 + fo + vi, f'{w} {cod}: {m.count()} miniaturas')
            for i in range(1, 1 + fo):
                m.nth(i).click(); g.wait_for_timeout(350); ver(g.evaluate("(()=>{const i=document.querySelector('.det__foto>img');return i.complete&&i.naturalWidth>300})()"), f'{w} {cod} foto {i + 1}')
            g.screenshot(path=f'/tmp/ga_{cod}_{w}.png')
            if vi:
                ver(not yt, 'YouTube no se baja hasta tocar'); m.last.click(); g.wait_for_timeout(2500); ver(g.locator('.det__foto iframe').count() == 1 and bool(yt), f'{w} {cod} video'); g.screenshot(path=f'/tmp/ga_{cod}_{w}v.png')
                m.first.click(); g.wait_for_timeout(300); ver(g.locator('.det__foto iframe').count() == 0, 'vuelve a la foto'); g.goto('about:blank'); yt.clear()
            ver(g.evaluate('document.documentElement.scrollWidth') <= w, f'{w} {cod} sin corrimiento')
        ver(not er, f'{w} sin errores {er}')
print('mal', mal)
