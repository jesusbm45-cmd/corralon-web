#!/usr/bin/env python3
"""Dólar oficial por día → assets/js/dolar.js (Jesús, 26/12/2026: total de Mi cuenta en dólares, al valor del día de cada compra).
Fuente: API pública de Estadísticas Cambiarias del BCRA. Lo corre sync_precios.py cada noche; si el BCRA no contesta, queda el archivo anterior."""
import json, os, re, datetime, urllib.request
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); ARCH = os.path.join(RAIZ, 'assets/js/dolar.js')
URL = 'https://api.bcra.gob.ar/estadisticascambiarias/v1.0/Cotizaciones/USD?fechadesde=%s&fechahasta=%s&limit=1000'
def leer(a, b):
    q = urllib.request.Request(URL % (a, b), headers={'User-Agent': 'DonCoco/1.0 (+https://cdoncoco.com)', 'Accept': 'application/json'})
    r = json.load(urllib.request.urlopen(q, timeout=40)); return {x['fecha']: round(x['detalle'][0]['tipoCotizacion'], 2) for x in r['results'] if x.get('detalle')}
def main():
    viejo = {}
    if os.path.exists(ARCH): viejo = json.loads(re.search(r'= (\{.*\});', open(ARCH).read(), re.S)[1])['d']
    hoy = datetime.date.today(); y0 = 2023 if not viejo else max(2023, int(max(viejo)[:4])); d = dict(viejo)
    for y in range(y0, hoy.year + 1): d.update(leer('%d-01-01' % y, min(hoy, datetime.date(y, 12, 31))))
    d = {k: v for k, v in sorted(d.items()) if 1 < v < 1e6}
    for a, b in zip(list(d)[:-1], list(d)[1:]):
        if b not in viejo and viejo and not .5 < d[b] / d[a] < 2: raise SystemExit('dólar: salto raro el %s (%s → %s); no se escribe' % (b, d[a], d[b]))
    if d == viejo: return print('dólar: sin cambios, último', max(d), d[max(d)])
    d = {k: int(v) if v == int(v) else v for k, v in d.items()}
    open(ARCH, 'w').write('/* Dólar oficial por día, del Banco Central (API de Estadísticas Cambiarias). Lo escribe .herramientas/dolar.py: no editar. */\nwindow.DONCOCO_DOLAR = ' + json.dumps({'fuente': 'BCRA', 'd': d}, separators=(',', ':')) + ';\n')
    p = os.path.join(RAIZ, 'mi-cuenta.html'); h = open(p).read(); open(p, 'w').write(re.sub(r'dolar\.js\?v=\w+', 'dolar.js?v=' + max(d).replace('-', ''), h)); print('dólar:', len(d), 'días, último', max(d), d[max(d)])
if __name__ == '__main__': main()
