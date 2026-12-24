# Servidor de PalJet de mentira, armado con los datos de la web, para probar sync_precios.py sin tocar nada.
# 1) copiar el repo a /tmp/copia (sin .git)  2) python3 falso_paljet.py &  3) echo '{"url":"http://127.0.0.1:8899","token":"x"}' > /tmp/falso.json
# 4) cd /tmp/copia && python3 .herramientas/sync_precios.py /tmp/falso.json
import json,re,http.server,urllib.parse as U
arts={}
for f,v in (('black-coco-productos.js','window.DONCOCO_BLACKCOCO'),('mostrador-productos.js','window.DONCOCO_MOSTRADOR = '),('completo-productos.js','window.DONCOCO_MOSTRADOR')):
    t=open('/tmp/copia/assets/js/'+f).read(); a=t.index('{',t.index(v)); d,_=json.JSONDecoder().raw_decode(t[a:])
    for m in d['marcas']:
        for p in m['productos']:
            iva=10.5 if re.search('bomba|soldadora|compresor',p['nombre'],re.I) else 21; pf=p.get('lista') or 0
            arts[p['codigo']]={'codigo':p['codigo'],'impuestos':[{'id':1,'descripcion':'IVA %s%%'%iva,'alicuota':iva}] if p['codigo']!='APT009' else [],
             'listas':[{'lista':{'id':0},'pr_final':pf,'fh_pr_vta_modif':'2026-12-20T10:00:00' if not p.get('conf') else '2026-01-02T10:00:00'}]+([{'lista':{'id':2},'pr_final':p['club']}] if p.get('club') else []),
             'stock':[{'disponible':p.get('stock',3),'deposito':{'activo':'S'}}]}
L=list(arts.values()); print(len(L),'artículos',flush=True)
class H(http.server.BaseHTTPRequestHandler):
    def log_message(s,*a): pass
    def do_GET(s):
        r=U.parse_qs(U.urlparse(s.path).query)['r'][0]; q=U.parse_qs(U.urlparse(r).query); pg,sz=int(q['page'][0]),int(q['size'][0])
        b=json.dumps({'st':200,'t':json.dumps({'totalElements':len(L),'content':L[pg*sz:(pg+1)*sz]})}).encode(); s.send_response(200); s.send_header('Content-Length',str(len(b))); s.end_headers(); s.wfile.write(b)
http.server.ThreadingHTTPServer(('127.0.0.1',8899),H).serve_forever()
