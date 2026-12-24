#!/usr/bin/env python3
"""Don Coco — actualiza precios y stock de la web desde el web service de PalJet (solo lectura, GET).

Uso:  python3 .herramientas/sync_precios.py WA_CONF.json [--seco]
  WA_CONF.json: {"url": ..., "token": ...} del servidor de WhatsApp (privado/wa_conf.json del tablero).
  El servidor de WhatsApp reenvía GET /api/pj?r=<ruta> al web service por Tailscale.

Qué hace con assets/js/black-coco-productos.js:
  - lista = precio final de la LISTA CONSUMIDOR FINAL (lista 0) de PalJet.
  - contado y contado_normal: mantienen la misma proporción sobre la lista que tenían (0,8265, 0,77...).
  - stock = disponible sumando depósitos activos. Los sin stock quedan en la web con «Sin stock · consultá»;
    los que habían salido antes (.herramientas/sin_stock.json) vuelven cuando tienen stock.
  - Sube la versión ?v= de black-coco-productos.js en todos los .html para que no quede en la caché.
No toca nada en PalJet. Imprime un resumen; con --seco no escribe nada.
"""
import json, sys, os, re, time, datetime, urllib.request, urllib.parse

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATOS = os.path.join(RAIZ, 'assets/js/black-coco-productos.js')
MOSTRADOR = os.path.join(RAIZ, 'assets/js/mostrador-productos.js')   # artículos de mostrador (24/12): mismo tratamiento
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

total = pj('/articulos?page=0&size=1')['totalElements']
arts = {}
for p in range((total + 59) // 60):
    for a in pagina(p, 60):
        l = [x for x in (a.get('listas') or []) if x['lista']['id'] == 0]
        k = [x for x in (a.get('listas') or []) if x['lista']['id'] == 2]   # Lista Club: la usa el carrito desde $600.000
        disp = sum(s['disponible'] for s in (a.get('stock') or []) if s['deposito']['activo'] == 'S')
        arts[a['codigo']] = {'pf': l[0]['pr_final'] if l else None, 'disp': disp, 'club': round(k[0]['pr_final'], 2) if k and k[0]['pr_final'] else None}
if len(arts) < total * 0.95: raise SystemExit('Lectura incompleta (%d de %d): no se cambia nada' % (len(arts), total))

s = open(DATOS).read()
i = s.find('{', s.find('window.DONCOCO_BLACKCOCO')); j = s.rfind('}')
d = json.loads(s[i:j + 1])
guardados = json.load(open(GUARDA)) if os.path.exists(GUARDA) else {}
cambios, salen, vuelven, nohay = [], [], [], []

sm = open(MOSTRADOR).read()
im = sm.index('{', sm.index('window.DONCOCO_MOSTRADOR = '))
dm, largo = json.JSONDecoder().raw_decode(sm[im:])

for m in d['marcas'] + dm['marcas']:
    quedan = []
    for p in m['productos']:
        a = arts.get(p['codigo'])
        if not a or not a['pf']:
            nohay.append(p['codigo']); quedan.append(p); continue
        if m['id'][:4] != 'mos-' or 'stock' in p: p['stock'] = max(0, int(a['disp']))   # obra gruesa va sin stock (acopios)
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

hoy = datetime.date.today().strftime('%d/%m/%Y')
for m in d['marcas'] + dm['marcas']:
    if m.get('pres', '').startswith('Lista consumidor final de PalJet'):
        m['pres'] = 'Lista consumidor final de PalJet al %s (web service)' % hoy

print('Artículos leídos: %d · cambios de precio: %d · salen sin stock: %d · vuelven: %d · no están en PalJet: %d'
      % (len(arts), len(cambios), len(salen), len(vuelven), len(nohay)))
for c in cambios[:40]: print('  precio %s: %s -> %s (%+.1f %%)' % (c[0], c[1], c[2], (c[2] / c[1] - 1) * 100))
if salen: print('  salen: ' + ', '.join(salen))
if vuelven: print('  vuelven: ' + ', '.join(vuelven))
if nohay: print('  no están en PalJet (se dejan como estaban): ' + ', '.join(nohay))
if SECO: sys.exit(0)

s = s[:i] + json.dumps(d, ensure_ascii=False, indent=1) + s[j + 1:]
open(DATOS, 'w').write(s)
open(MOSTRADOR, 'w').write(sm[:im] + json.dumps(dm, ensure_ascii=False, separators=(',', ':')).replace('{"codigo"', '\n{"codigo"') + sm[im + largo:])
json.dump(guardados, open(GUARDA, 'w'), ensure_ascii=False, indent=1)
v = datetime.datetime.now().strftime('%Y%m%d%H')
for f in os.listdir(RAIZ):
    if f.endswith('.html'):
        h = open(os.path.join(RAIZ, f)).read()
        h2 = re.sub(r'(black-coco|mostrador)-productos\.js\?v=[0-9a-z]+', r'\1-productos.js?v=' + v, h)
        if h2 != h: open(os.path.join(RAIZ, f), 'w').write(h2)
