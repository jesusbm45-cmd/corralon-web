"""24/12/2026 noche. Arreglos sobre los tres archivos de productos, después de gen.py (se puede correr más de una vez):
 v    0 a 9: qué tan pedido es (facturas de 60 días al 19/12, por deciles; no son cantidades). Ordena «Recomendados».
 top  1: el más vendido de su familia (con 8 facturas o más)
 y correcciones de grupo, marca, foto y nombre por código (CORR)."""
import json,collections,re,sys,os
RAIZ=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
R=RAIZ+'/assets/js/'
CORR=json.load(open(RAIZ+'/.herramientas/correcciones.json'))
# Facturas de 60 días (código por comprobante; privado, no va al repositorio): python3 arreglos.py ventas.jsonl. Sin el archivo, v y top quedan como están
cta=collections.Counter()
VENTAS=sys.argv[1] if len(sys.argv)>1 else ''
for l in (open(VENTAS) if VENTAS else []):
    for c in {x[0] for x in json.loads(l)['it']}: cta[c]+=1
def leer(f,var):
    t=open(R+f).read(); a=t.index('{',t.index(var)); d,n=json.JSONDecoder().raw_decode(t[a:]); return t,a,n,d
ARCH=[('black-coco-productos.js','window.DONCOCO_BLACKCOCO'),('mostrador-productos.js','window.DONCOCO_MOSTRADOR = '),('completo-productos.js','window.DONCOCO_MOSTRADOR = ')]
D=[(f,)+leer(f,v) for f,v in ARCH]
P=[(m,p) for x in D for m in x[4]['marcas'] for p in m['productos']]

# ---------- correcciones por código: van primero ----------
for m,p in P:
    c=CORR.get(p['codigo'])
    if c:
        if 'med' in p and 'nombre' in c and 'detalle' not in c:   # la corrida anterior le pasó la medida al detalle: vuelve al nombre entero
            d0=p.pop('med'); p.pop('detalle',None)
            if d0: p['detalle']=d0
        p.update({k:v for k,v in c.items() if k!='marca'})
# ---------- nombres en limpio (se puede correr varias veces) ----------
PAL={'ceramico':'cerámico','cesped':'césped','clasico':'clásico','electrico':'eléctrico','espatula':'espátula','floron':'florón','hidrofugo':'hidrófugo','liquida':'líquida','magnetica':'magnética','manometro':'manómetro','monaco':'Mónaco','pulmon':'pulmón',
 'septica':'séptica','sifon':'sifón','succion':'succión','telefonico':'telefónico','teclon':'teclón','maletin':'maletín','bateria':'batería','alineacion':'alineación','fluorecente':'fluorescente','lavarropa':'lavarropas','camara':'cámara','kgs':'kg','mms':'mm','lts':'l','inox.':'inoxidable','rheen':'Rheem','rheem':'Rheem',
 'capea':'Capea','ferrum':'Ferrum','peirano':'Peirano','deca':'Deca','piazza':'Piazza','orbis':'Orbis','longvie':'Longvie','escorial':'Escorial','volcan':'Volcan','ciocca':'Ciocca','kloss':'Kloss','gasnor':'Gasnor','epuyen':'Epuyén','nielsen':'Nielsen','lupum':'Lupum','dibaplast':'Dibaplast','serrplast':'Serrplast',
 'rapiclack':'Rapiclak','rapiclak':'Rapiclak','seeguer':'Seeger','seeger':'Seeger','phillips':'Phillips','durlock':'Durlock','unipox':'Unipox','andina':'Andina','andino':'Andina','bari':'Bari','roca':'Roca','italiana':'Italiana','hdf':'HDF','mdf':'MDF','cctv':'CCTV','rf-100':'RF-100','uv':'UV','sds':'SDS','led':'LED','leds':'LED'}
def limpio(t):
    if not t: return t
    t=re.sub(r'(?i)a°i°','acero inoxidable',t)
    t=re.sub(r'[x×]\s*×',' ×',t); t=re.sub(r'\s+×',' ×',t)
    t=re.sub(r'(\d) ?pulgadas?\b',r'\1"',t); t=re.sub(r'(?<![\d.,])(\d{1,3})\.(\d{1,2})(?![\d.])',r'\1,\2',t)
    t=t.replace('º','°'); t=re.sub(r'(?<=[\d"”])\s*[xX]\s*(?=\d)',' × ',t); t=re.sub(r'(?<=[a-z])\s+x\s*(?=\d)',' × ',t)
    t=re.sub(r'(\d)\s*[wW]\b',r'\1 W',t); t=re.sub(r'(\d)\s*[vV]\b',r'\1 V',t); t=re.sub(r'(\d)\s*[aA][hH]\b',r'\1 Ah',t); t=re.sub(r'(\d)(mm|cm|kg|kw|rpm)\b',r'\1 \2',t); t=re.sub(r'(\d)u\b',r'\1 u',t)
    def pal(x):
        w=x[0]; k=w.lower(); r=PAL.get(k)
        if not r: return w
        return r[:1].upper()+r[1:] if w[:1].isupper() else r
    t=re.sub(r"[A-Za-zÁÉÍÓÚáéíóúñÑ][\w-]*",pal,t)
    return re.sub(r'\s+',' ',t).strip()
for m,p in P:
    p['nombre']=limpio(p['nombre'])
    if p.get('detalle'): p['detalle']=limpio(p['detalle'])
    if p.get('sub'): p['sub']=p['sub'].strip()
MARCA={'Total':'TOTAL','Distincion':'Distinción','Jp':'JP','M Y S':'M y S','Tubofusion':'Tubofusión'}
for x in D:
    for m in x[4]['marcas']: m['nombre']=MARCA.get(m['nombre'],m['nombre'])
# ---------- lo que PalJet tiene en otra clasificación: (grupo, sub, palabras del nombre) -> cambios; sub None: la decide catalogo.js ----------
import unicodedata
def norm(t): return unicodedata.normalize('NFD',t or '').encode('ascii','ignore').decode().lower()
MOVER=[('des',None,r'^(2 baterias|bateria )',('bat',None)),('fus',None,r'^martillo demoledor',('elec',None)),('rep',None,r'^(inodoro|lavatorio) ',('san',None)),('rep',None,r'^biodigestor',('bio',None)),('rep',None,r'^tanque ',('tan',None)),
 ('acb',None,r'^canilla ',('can','Canillas')),('hog',None,r'^cinta de advertencia',('fer','Varios de ferretería')),('inal',None,r'^cargador',('bat',None)),('luz','Portalámparas, spots y accesorios',r'^proyector',('luz','Tortugas y proyectores')),
 ('luz','Varios de electricidad',r'^resorte',('luz','Cablecanal y caños')),('luz','Varios de electricidad',r'^riel',('luz','Térmicas, disyuntores y jabalinas')),
 ('gas','Conexiones de gas',r'^(regulador|manguera para gas|valvula de? ?seguridad|puntera)',('gas','Flexibles, llaves y reguladores')),('imp','Aislantes',r'.',('cem','Hidrófugos y aditivos')),('pint',None,r'^(hidrofugo|ligante)',('cem','Hidrófugos y aditivos')),
 ('imp','Membranas e impermeabilizantes',r'.',('imp','Membranas en rollo')),('pin','Vendas',r'.',('imp','Membranas líquidas')),
 ('fer','Varios de ferretería',r'^espatula',('pin','Espátulas')),('fer','Varios de ferretería',r'^(bulon|tarugo|abrazadera)',('fer','Tornillos y fijaciones')),('fer','Varios de ferretería',r'^(soga|media sombra)',('fer','Sogas y media sombra')),
 ('fer','Varios de ferretería',r'^(cabo|rueda)',('fer','Cabos y ruedas')),('fer','Varios de ferretería',r'^cepillo',('cons',None)),('fer','Varios de ferretería',r'^cartucho de gas',('hog',None)),('fer','Herrajes',r'^candado',('cand',None)),('fer','Herrajes',r'^rueda',('fer','Cabos y ruedas')),
 ('cons',None,r'^pack silicona',('fer','Adhesivos y selladores')),('cons',None,r'^mezclador de pintura',('pin','Rodillos')),('cons',None,r'^mecha',('cons','Mechas y brocas')),('man',None,r'^cincel',('cons',None)),
 ('des','Rejillas',r'.',('des','Rejillas y tapas')),('des','Sifones y sopapas',r'^receptaculo',('des','Rejillas y tapas')),('duc',None,r'^receptaculo',('des','Rejillas y tapas')),('des',None,r'^ramal 45. mh 50$',('des','Desagüe Duratop')),
 ('fus','Válvulas',r'.',('fus','Llaves y válvulas')),('fus',None,r'^cano fusion',('fus','Tubofusión')),('fus',None,r'^lluvia bidet',('fus','Conexiones de agua'))]
for m,p in P:
    for g,sb,rx,(ng,ns) in MOVER:
        if p['grupo']==g and (sb is None or p.get('sub')==sb) and re.search(rx,norm(p['nombre'])):
            p['grupo']=ng; p.pop('sub',None)
            if ns: p['sub']=ns
            break
# ---------- un artículo con sus medidas: «Codo 90° MH 110» y «… 63» son el mismo codo; la medida pasa al detalle y se elige en la tarjeta ----------
U=r'(?:mm|cm|m|"|l|kg|g|W|A|u)'; NUM=r'(?:\d+(?:,\d+)?(?: \d/\d+)?|\d/\d+)'; T1=r'(?:N° ?\d+(?:/\d+)?|Ø ?'+NUM+'(?: ?'+U+')?|'+NUM+'(?: ?'+U+')?)'
MED=T1+r'(?: [×-] '+T1+r')*'
COLS=r'(?:celeste|marrón|negro|blanco|rojo|verde/amarillo|azul)'
for m,p in P:   # «Caño 63» del desagüe tipo Awaduct
    if p['grupo']=='des' and 'med' not in p: p['nombre']=re.sub(r'^Caño (\d{2,3})$',r'Caño de desagüe \1 mm',p['nombre'])
RXS=[(re.compile(r'^Cable (\d × '+NUM+r' mm) ('+COLS+r') por m$'),lambda k:('Cable unipolar por metro',k[1].replace('1 × ','')+' · '+k[2])),
 (re.compile(r'^Rollo × 100 m cable (económico )?('+COLS+r') (\d × '+NUM+r' mm)$'),lambda k:('Cable unipolar%s, rollo de 100 m'%(' económico' if k[1] else ''),k[3].replace('1 × ','')+' · '+k[2])),
 (re.compile(r'^Rollo × 100 m cable (tipo taller) (\d × '+NUM+r' mm)$'),lambda k:('Cable tipo taller, rollo de 100 m',k[2])),
 (re.compile(r'^(.*?\S)[ ,]+(?:de |x |× )?('+MED+r') por (m|kg)$'),lambda k:(k[1]+' por '+('metro' if k[3]=='m' else 'kg'),k[2])),
 (re.compile(r'^(.*?\S)[ ,]+(?:de |x |× )?('+MED+r')$'),lambda k:(k[1],k[2]))]
SINPARTIR={'elec','inal','sold','bat','agua','chap','tan','bio','abe','cielo','bach'}
gr=collections.defaultdict(list)
for m,p in P:
    d0=p.get('detalle') or ''
    if p['grupo'] in SINPARTIR or 'med' in p or d0 and not re.fullmatch(r'[\d,]+ (?:m|kg|l|g|cc|cm|mm)',d0): continue
    for rx,f in RXS:
        k=rx.match(p['nombre'])
        if k:
            b,md=f(k); gr[(m['id'],p['grupo'],p.get('sub'),re.sub(r'\s+(x|de|por|con)$','',b),bool(d0))].append((p,md)); break
np=0
for (mid,g,sb,b,cd),l in gr.items():
    ms=[x[1]+(' · '+x[0]['detalle'] if cd else '') for x in l]
    # si ya hay uno partido con ese nombre (segunda corrida), se suma a ese
    ya=[p for m,p in P if m['id']==mid and p['grupo']==g and p['nombre']==b and 'med' in p and p not in [x[0] for x in l]]
    if len(l)+len(ya)<2 or len(set(ms))<len(ms): continue
    for (p,md),x in zip(l,ms): p['med']=p.get('detalle') or ''; p['nombre']=b; p['detalle']=re.sub(r'(\d),0(?= ?(?:mm|cm|m|l|kg)\b)',r'\1',x); np+=1
print('medidas al detalle',np)
# conexiones que quedaron sin familia: van con las de su línea
for m,p in P:
    if p['grupo']=='fus' and not p.get('sub') and re.match(r'(codo|cupla|te|tee|union|brida)\b',norm(p['nombre'])): p['sub']='Roscado IPS' if p['codigo'].startswith('IPS') else 'Tubofusión'
cs=sorted(n for n in (cta[p['codigo'].rstrip('*')] for m,p in P) if n); q=[cs[int(len(cs)*k/9)] for k in range(1,9)] if cs else []
fam={}
for m,p in P:
    n=cta[p['codigo'].rstrip('*')]; v=0 if not n else 1+sum(n>=x for x in q)
    if VENTAS: p.pop('v',None); p.pop('top',None)
    if v: p['v']=v
    p['_n']=n
# el más vendido por familia: la familia la decide catalogo.js, así que se la pide a node
import subprocess,tempfile
def escribir():
    for f,t,a,n,d in D:
        if f.startswith('black'): s=json.dumps(d,ensure_ascii=False,indent=1)
        else: s=json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('{"codigo"','\n{"codigo"')
        open(R+f,'w').write(t[:a]+s+t[a+n:])
N={p['codigo']:p.pop('_n') for m,p in P}
# marcas mal cargadas en PalJet: pasan a «Otras marcas»
for f,t,a,n,d in D:
    for m in list(d['marcas']):
        if m['nombre'] in ('Prueba',):
            dst=next((x for y in D for x in y[4]['marcas'] if x['id']=='otrasmarcas'),None); dst['productos']+=m['productos']; d['marcas'].remove(m); print('marca',m['nombre'],'->',dst['id'])
escribir()
if not VENTAS: print('sin archivo de ventas: v y top quedan como estaban'); sys.exit()
js="const W=require('./.herramientas/pruebas/datos.js'),C=W.DONCOCO_CATALOGO,g={};W.DONCOCO_BLACKCOCO.grupos.forEach(x=>g[x.id]=x.nombre);const o={};W.DONCOCO_BLACKCOCO.marcas.forEach(m=>C.agrupar(m).forEach(a=>{const f=a.sub.nombre!=='Otros'?a.sub.nombre:(g[a.grupo]||'');(o[a.grupo+'|'+f]=o[a.grupo+'|'+f]||[]).push(a.vars.map(p=>p.codigo))}));console.log(JSON.stringify(o))"
o=json.loads(subprocess.run(['node','-e',js],capture_output=True,text=True,cwd=RAIZ).stdout)
tops=set(); por={p['codigo']:p for m,p in P}
for f,arts in o.items():
    if len(arts)<5: continue
    s=sorted(arts,key=lambda vs:-max(N[c] for c in vs)); b=s[0]; k=max(N[c] for c in b)
    ok=[c for c in b if por[c].get('contado') and por[c].get('stock')!=0]
    if k>=8 and ok: tops.update(b)
for c in tops: por[c]['top']=1
escribir(); print('con venta',sum(1 for n in N.values() if n),'cortes',q,'más vendidos',len(tops),'correcciones',sum(1 for m,p in P if p['codigo'] in CORR))
