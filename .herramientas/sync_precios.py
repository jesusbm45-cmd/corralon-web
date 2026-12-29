#!/usr/bin/env python3
"""Don Coco — actualiza precios y stock de la web desde el web service de PalJet (solo lectura, GET).

Uso:  python3 .herramientas/sync_precios.py WA_CONF.json [--seco]
  WA_CONF.json: {"url": ..., "token": ...} del servidor de WhatsApp (privado/wa_conf.json del tablero).
  El servidor de WhatsApp reenvía GET /api/pj?r=<ruta> al web service por Tailscale.

Qué hace con assets/js/black-coco-productos.js:
  - lista = precio final de la LISTA CONSUMIDOR FINAL (lista 0) de PalJet.
  - contado y contado_normal: mantienen la misma proporción sobre la lista que tenían (0,8265, 0,77...).
  - iva: alícuota de cada artículo (24/12/2026), para discriminarla en el carrito y mostrar el precio sin impuestos nacionales.
    El archivo lleva "iva": 21 y cada artículo solo si es otra (10.5, 0…) o null si PalJet no la informa.
  - stock = disponible sumando depósitos activos. Los sin stock quedan en la web con «Sin stock · consultá»;
    los que habían salido antes (.herramientas/sin_stock.json) vuelven cuando tienen stock.
  - Sube la versión ?v= de black-coco-productos.js en todos los .html para que no quede en la caché.
No toca nada en PalJet. Imprime un resumen; con --seco no escribe nada.
"""
import json, sys, os, re, time, datetime, urllib.request, urllib.parse

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATOS = os.path.join(RAIZ, 'assets/js/black-coco-productos.js')
MOSTRADOR = [os.path.join(RAIZ, 'assets/js/' + x) for x in ('mostrador-productos.js', 'completo-productos.js')]   # artículos sin foto (24/12)
VIGENTE = (datetime.date.today() - datetime.timedelta(days=145)).isoformat()   # un `conf` toma precio cuando en PalJet se actualiza
GUARDA = os.path.join(RAIZ, '.herramientas/sin_stock.json')

conf = json.load(open(sys.argv[1]))
SECO = '--seco' in sys.argv

def pj(ruta):
    u = conf['url'].rstrip('/') + '/api/pj?r=' + urllib.parse.quote(ruta, safe='')
    q = urllib.request.Request(u, headers={'x-k': conf['token']})
    r = json.load(urllib.request.urlopen(q, timeout=180))
    if r.get('st') != 200: raise RuntimeError('web service %s: %s' % (r.get('st'), str(r.get('t'))[:200]))
    return json.loads(r['t'])

def pagina(page, size):
    for intento in range(3):
        try: return pj('/articulos?include=listas,stock&page=%d&size=%d' % (page, size))['content']
        except json.JSONDecodeError: break            # respuesta cortada: se pide en páginas más chicas
        except Exception: time.sleep(5)
    if size <= 5: raise RuntimeError('no se pudo leer la página %d' % page)
    sub = size // 6 if size % 6 == 0 else 10
    out = []
    for k in range(size // sub): out += pagina(page * (size // sub) + k, sub)
    return out

def alicuota(a, l):
    """IVA del artículo: de impuestos[] («IVA 21%», alicuota) o, si no viene, de precio final ÷ precio sin IVA. None si no se reconoce."""
    validas = (0, 2.5, 5, 10.5, 21, 27)
    try:
        for x in a.get('impuestos') or []:
            t = x.get('impuesto') if isinstance(x.get('impuesto'), dict) else x
            d = str(t.get('descripcion') or t.get('nombre') or '')
            if 'IVA' not in d.upper(): continue
            v = t.get('alicuota') if t.get('alicuota') is not None else x.get('alicuota')
            if v is None:
                m = re.search(r'(\d+(?:[.,]\d+)?)\s*%', d); v = m and m[1].replace(',', '.')
            if v is None: continue
            v = float(v); v = v * 100 if 0 < v < 1 else v
            if v in validas: return int(v) if v == int(v) else v
        if l and l.get('pr_vta') and l.get('pr_final'):
            r = (l['pr_final'] / l['pr_vta'] - 1) * 100
            for v in validas:
                if abs(r - v) < 0.15: return v
    except Exception: pass
    return None

total = pj('/articulos?page=0&size=1')['totalElements']
arts = {}
for p in range((total + 59) // 60):
    for a in pagina(p, 60):
        l = [x for x in (a.get('listas') or []) if x['lista']['id'] == 0]
        k = [x for x in (a.get('listas') or []) if x['lista']['id'] == 2]   # Lista Club: la usa el carrito desde $600.000
        disp = sum(s['disponible'] for s in (a.get('stock') or []) if s['deposito']['activo'] == 'S')
        arts[a['codigo']] = {'pf': l[0]['pr_final'] if l else None, 'f': (l[0].get('fh_pr_vta_modif') or '')[:10] if l else '', 'disp': disp, 'liq': 'LIQUIDACION' in (a.get('descripcion') or '').upper(), 'club': round(k[0]['pr_final'], 2) if k and k[0]['pr_final'] else None, 'iva': alicuota(a, l[0] if l else None)}
if len(arts) < total * 0.95: raise SystemExit('Lectura incompleta (%d de %d): no se cambia nada' % (len(arts), total))

s = open(DATOS).read()
i = s.find('{', s.find('window.DONCOCO_BLACKCOCO')); j = s.rfind('}')
d = json.loads(s[i:j + 1])
guardados = json.load(open(GUARDA)) if os.path.exists(GUARDA) else {}
cambios, salen, vuelven, nohay = [], [], [], []

extras = []
for ruta in MOSTRADOR:
    t = open(ruta).read(); a0 = t.index('{', t.index('window.DONCOCO_MOSTRADOR = '))
    dato, largo = json.JSONDecoder().raw_decode(t[a0:]); extras.append((ruta, t, a0, largo, dato))
otras = [m for x in extras for m in x[4]['marcas']]

for m in d['marcas'] + otras:
    quedan = []
    for p in m['productos']:
        a = arts.get(p['codigo'])
        if not a or not a['pf']:
            nohay.append(p['codigo']); quedan.append(p); continue
        if m['id'][:4] != 'mos-' or 'stock' in p: p['stock'] = max(0, int(a['disp']))   # obra gruesa va sin stock (acopios)
        if p.get('conf'):
            if a['f'] < VIGENTE: continue_conf = True
            else:
                p.pop('conf'); p['lista'] = round(a['pf'], 2); p['contado'] = p['contado_normal'] = round(a['pf'] * 0.8265, 2); continue_conf = False
            if continue_conf: quedan.append(p); continue
        if a['liq'] and p.get('lista'): p['liq'] = 1   # sección Liquidación (29/12)
        else: p.pop('liq', None)
        if a['club']: p['club'] = a['club']
        else: p.pop('club', None)
        nueva = round(a['pf'], 2)
        if abs(nueva - p['lista']) >= 1:
            for k in ('contado', 'contado_normal', 'oportunidad'):
                if p.get(k): p[k] = round(nueva * p[k] / p['lista'], 2)
            cambios.append((p['codigo'], p['lista'], nueva)); p['lista'] = nueva
        # Desde el 19/12 los sin stock NO salen: la web muestra «Sin stock · consultá» (campo stock)
        quedan.append(p)
    m['productos'] = quedan

for cod, g in list(guardados.items()):
    a = arts.get(cod)
    if a and a['pf'] and a['disp'] >= 1 and cod not in salen:
        p = g['p']; nueva = round(a['pf'], 2)
        for k in ('contado', 'contado_normal', 'oportunidad'):
            if p.get(k): p[k] = round(nueva * p[k] / p['lista'], 2)
        p['lista'] = nueva
        for m in d['marcas']:
            if m['id'] == g['marca']: m['productos'].append(p); vuelven.append(cod); del guardados[cod]; break

# IVA: solo si PalJet lo informó en casi todos; si no, la web sigue diciendo «los precios incluyen IVA» y no discrimina
con_iva = sum(1 for a in arts.values() if a['iva'] is not None)
otras_ali = {}
if con_iva >= len(arts) * 0.9:
    d['iva'] = 21
    for m in d['marcas'] + otras:
        for p in m['productos']:
            v = arts[p['codigo']]['iva'] if p['codigo'] in arts else None
            if v == 21: p.pop('iva', None)
            else: p['iva'] = v; otras_ali.setdefault(v, []).append(p['codigo'])
hoy = datetime.date.today().strftime('%d/%m/%Y')
for m in d['marcas'] + otras:
    if m.get('pres', '').startswith('Lista consumidor final de PalJet'):
        m['pres'] = 'Lista consumidor final de PalJet al %s (web service)' % hoy

print('Artículos leídos: %d · cambios de precio: %d · salen sin stock: %d · vuelven: %d · no están en PalJet: %d'
      % (len(arts), len(cambios), len(salen), len(vuelven), len(nohay)))
print('IVA informado en %d de %d · distintos de 21 %%: %s' % (con_iva, len(arts), ', '.join('%s → %d' % (k, len(v)) for k, v in otras_ali.items()) or 'ninguno'))
for c in cambios[:40]: print('  precio %s: %s -> %s (%+.1f %%)' % (c[0], c[1], c[2], (c[2] / c[1] - 1) * 100))
if salen: print('  salen: ' + ', '.join(salen))
if vuelven: print('  vuelven: ' + ', '.join(vuelven))
if nohay: print('  no están en PalJet (se dejan como estaban): ' + ', '.join(nohay))
if SECO: sys.exit(0)

s = s[:i] + json.dumps(d, ensure_ascii=False, indent=1) + s[j + 1:]
open(DATOS, 'w').write(s)
for ruta, t, a0, largo, dato in extras:
    open(ruta, 'w').write(t[:a0] + json.dumps(dato, ensure_ascii=False, separators=(',', ':')).replace('{"codigo"', '\n{"codigo"') + t[a0 + largo:])
json.dump(guardados, open(GUARDA, 'w'), ensure_ascii=False, indent=1)
v = datetime.datetime.now().strftime('%Y%m%d%H')
for f in os.listdir(RAIZ):
    if f.endswith('.html'):
        h = open(os.path.join(RAIZ, f)).read()
        h2 = re.sub(r'(black-coco|mostrador|completo)-productos\.js\?v=[0-9a-z]+', r'\1-productos.js?v=' + v, h)
        if h2 != h: open(os.path.join(RAIZ, f), 'w').write(h2)
try:   # dólar oficial del día, para Mi cuenta (26/12/2026); si falla, queda el de ayer
    import subprocess; print(subprocess.run([sys.executable, os.path.join(RAIZ, '.herramientas/dolar.py')], capture_output=True, text=True, timeout=120).stdout.strip() or 'dólar: no se pudo leer')
except Exception as e: print('dólar:', e)
