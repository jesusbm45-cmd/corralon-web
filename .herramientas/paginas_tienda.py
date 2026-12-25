# 24/12 noche: encabezado, estilos y scripts nuevos en todas las páginas v3 (se puede correr más de una vez)
import re,glob,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'; V='20261225e'
CARR='<a class="nav__carrito" href="precios.html?carrito" data-carrito>Tu carrito <span class="nav__n" data-carrito-n hidden></span></a>'
for f in sorted(glob.glob(R+'*.html')):
    n=os.path.basename(f); s=open(f).read()
    if n=='404.html' or 'data-busca' not in s: continue
    s=re.sub(r'\?v=202612\d\d[a-z]',f'?v={V}',s)
    # estilos: v3, carrito, navidad, tienda y recién después los de la página
    links=re.findall(r'[ \t]*<link rel="stylesheet" href="assets/css/[^"]+">\n',s)
    noms=[re.search(r'css/([a-z0-9-]+)\.css',l).group(1) for l in links]
    base=[x for x in ('v3','carrito','navidad','tienda') if x in noms or x=='tienda' or (x=='carrito' and n in ('club.html',)) and False]
    resto=[x for x in noms if x not in ('v3','carrito','navidad','tienda')]
    i=s.index(links[0])
    for l in links: s=s.replace(l,'',1)
    s=s[:i]+''.join(f'  <link rel="stylesheet" href="assets/css/{x}.css?v={V}">\n' for x in base+resto)+s[i:]
    # encabezado
    s=re.sub(r'<a class="btn btn--amarillo btn--chico btn--sin-flecha" (href="https://wa\.me/[^"]+")>Pedir por WhatsApp</a>',r'<a class="btn btn--negro btn--chico btn--sin-flecha" \1>Pedir por WhatsApp</a>',s)
    if 'nav__carrito' not in s:
        s,k=re.subn(r'(<a href="mi-cuenta\.html"[^>]*>Mi cuenta</a>)(\s*)(<a class="btn btn--negro btn--chico btn--sin-flecha")',r'\1\2'+CARR+r'\2\3',s,count=1); assert k==1,n
    s=s.replace('<meta name="theme-color" content="#E30613">','<meta name="theme-color" content="#141414">')
    # scripts
    if 'carrito.js' in s and 'capas.js' not in s:
        s=re.sub(r'(<script src="assets/js/vigencia\.js[^\n]*\n)',r'\1'+f'<script src="assets/js/capas.js?v={V}" defer></script>\n',s,count=1)
    if 'carrito.js' in s and 'pedido-datos.js' not in s:
        s=re.sub(r'(<script src="assets/js/carrito\.js[^\n]*\n)',f'<script src="assets/js/pedido-datos.js?v={V}" defer></script>\n<script src="assets/js/ubicacion.js?v={V}" defer></script>\n'+r'\1',s,count=1)
    if n in ('index.html','precios.html','navidad.html','jadever.html') and 'tarjeta.js' not in s:
        s=re.sub(r'(<script src="assets/js/carrito\.js[^\n]*\n)',r'\1'+f'<script src="assets/js/tarjeta.js?v={V}" defer></script>\n',s,count=1)
    open(f,'w').write(s)
    print(n,[re.search(r'css/([a-z0-9-]+)',l).group(1) for l in re.findall(r'<link rel="stylesheet" href="assets/css/[^"]+">',s)],'theme' , re.findall(r'theme-color" content="([^"]+)',s))
