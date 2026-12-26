# 24/12 noche: páginas de rubro (SEO) con encabezado negro y los artículos más pedidos con precio. Se puede correr más de una vez.
import re
import os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'; V='20261226b'
P={
'obra-gruesa':('cem lad bloq',[('Ver los precios','precios.html#obra-gruesa')],'Todo lo de la base de la obra en un solo corralón: cemento, cal, áridos, ladrillos y losas. Elegí acá con precio o mandanos la lista. Retirás en el corralón o te lo llevamos a la obra.',[]),
'hierros':('hie',[('Ver los precios','precios.html#hierros')],'Para la estructura de la obra y para herrería: hierro para hormigón, mallas, perfiles y caños. Elegí la medida y la cantidad acá, o mandanos tu lista.',[('Soldadoras y amoladoras Jadever','jadever.html')]),
'chapas-y-techos':('chap',[('Ver las chapas','precios.html?fam=Chapas#hierros')],'Para techos, galpones, quinchos y cierres: chapas acanaladas, trapezoidales y tipo teja, con todo lo que va arriba y abajo del techo. Elegí la chapa y el largo, o decinos qué necesitás.',[('Membranas en rollo','precios.html?fam=Membranas%20en%20rollo#pinturas'),('Canaletas','precios.html?fam=Canaletas#plomeria')]),
'construccion-en-seco':('seco cielo',[('Ver los precios','precios.html#en-seco')],'Para tabiques, cielorrasos, revestimientos y ampliaciones en seco. Placas, perfiles, masillas y cintas con precio, o decinos los metros y te armamos el pedido.',[('Cielorraso de PVC Cielofácil','precios.html#cielofacil')]),
'pinturas':('pint imp pin',[('Ver los precios','precios.html#pinturas')],'Para interior, frente, aberturas, maderas, techos y pisos. Elegí la pintura, el color y la presentación con el precio a la vista.',[('Polacrin','precios.html#polacrin'),('Talento','precios.html#talento'),('Casablanca','precios.html#casablanca'),('Megaflex','precios.html#megaflex')]),
'sanitarios-y-griferias':('san coc lav duc bach tan bio',[('Ver sanitarios','precios.html#sanitarios'),('Ver griferías','precios.html#griferias')],'Todo el baño, la cocina y la instalación de agua en un solo lugar, con el precio a la vista.',[('Roca','precios.html#roca'),('Ferrum','precios.html#ferrum'),('Peirano','precios.html#peirano'),('Mozart','precios.html#mozart'),('FV','precios.html#fv'),('Tinacos','precios.html#tinacos'),('Biodigestores M&amp;M','precios.html#mym'),('Bachas Mi Pileta','precios.html#mipileta')]),
}
for n,(g,ver,baj,marcas) in P.items():
    f=R+n+'.html'; s=open(f).read()
    a=s.index('<main id="contenido">')+len('<main id="contenido">\n'); b=s.index('<section',s.index('</section>',a)) if 'rp-cab' not in s else s.index('<!-- fin:rubro-tienda -->')+len('<!-- fin:rubro-tienda -->\n')
    viejo=s[a:b]
    mig=re.search(r'<nav class="migas".*?</nav>',viejo,re.S)[0]; h1=re.sub('<[^>]+>','',re.search(r'<h1[^>]*>(.*?)</h1>',viejo,re.S)[1])
    wa=re.search(r'href="(https://wa\.me/[^"]+)"',viejo)[1]; calc=re.search(r'<a class="btn btn--linea[^"]*" href="(calculadora\.html[^"]*)">([^<]+)</a>',viejo)
    btn=''.join(f'<a class="btn {"btn--amarillo" if i==0 else "btn--linea"} btn--chico" href="{u}">{t}</a>' for i,(t,u) in enumerate(ver))
    if calc: btn+=f'<a class="btn btn--linea btn--chico" href="{calc[1]}">{calc[2]}</a>'
    btn+=f'<a class="btn btn--linea btn--chico" href="{wa}">Cotizar por WhatsApp</a>'
    links=''.join(f'<a class="ini__link" href="{u}">{t}</a>' for t,u in marcas)
    nuevo=f'''  <section class="rp-cab" aria-labelledby="titulo-rubro">
    <div class="contenedor">
      {mig}
      <h1 class="d rp-cab__titulo" id="titulo-rubro">{h1}</h1>
      <p class="rp-cab__baja">{baj}</p>
      <div class="acciones">{btn}</div>
    </div>
  </section>

  <!-- Los más pedidos del rubro, con precio: los arma v3.js con los archivos *-productos.js (data-grupos = grupos del catálogo) -->
  <section class="ini" aria-labelledby="titulo-pedidos">
    <div class="contenedor">
      <div class="ini__cabeza"><h2 class="d ini__titulo" id="titulo-pedidos">Lo más pedido</h2><p class="ini__links">{links}<a class="ini__link" href="{ver[0][1]}">Ver todos con precio</a></p></div>
      <div class="tarjs" data-vidriera data-grupos="{g}"></div>
      <noscript><p><a href="{ver[0][1]}">Ver los precios</a></p></noscript>
    </div>
  </section>
  <!-- fin:rubro-tienda -->
'''
    s=s[:a]+nuevo+s[b:].replace('  <section class="seccion seccion--crema" ','  <section class="seccion seccion--blanco" ')
    # estilos y scripts del carrito y las tarjetas
    if 'carrito.css' not in s: s=re.sub(r'(  <link rel="stylesheet" href="assets/css/v3\.css[^\n]*\n)',r'\1'+f'  <link rel="stylesheet" href="assets/css/carrito.css?v={V}">\n',s,count=1)
    if 'src="assets/js/tarjeta.js' not in s:
        s=re.sub(r'(<script src="assets/js/navidad\.js[^\n]*\n)',lambda m:f'<script src="assets/js/capas.js?v={V}" defer></script>\n'+m[1]+''.join(f'<script src="assets/js/{x}.js?v={v}" defer></script>\n' for x,v in [('black-coco-productos','2026122416'),('mostrador-productos','2026122416'),('completo-productos','2026122416'),('catalogo',V),('fletes-zonas',V),('carrito',V),('tarjeta',V)]),s,count=1)
    open(f,'w').write(s); print(n,'ok')
