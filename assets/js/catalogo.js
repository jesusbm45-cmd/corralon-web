/* ==========================================================
   Don Coco — clasificación fina del catálogo y artículos que van bien juntos.
   Lo usa black-coco.js (black-coco.html, precios.html y jadever.html). Va ANTES que black-coco.js.

   SUBS: dentro de cada grupo de black-coco-productos.js, subcategorías por palabras del nombre.
         [id, nombre que se ve, expresión]. Gana la primera que coincide; si ninguna, "Otros".
   VAN_CON: para cada subcategoría, las que la complementan («familia» o «familia:palabras»); las lee vaCon()
            (en orden de importancia). Se buscan en todas las marcas visibles en la página.
   Solo se sugieren artículos reales de la lista (con foto, precio y stock). No inventar.
   ========================================================== */
(function () {
  'use strict';

  var SUBS = {
    pint: [
      ['latex-color', 'Látex para paredes', /latex premium .*(amarillo|azul|beige|bermellon|borgona|celeste|gris|marron|naranja|negro|ocre|rojo|rosa|verde|violeta)/],
      ['latex', 'Látex para paredes', /latex/],
      ['esmalte', 'Esmaltes sintéticos', /esmalte|sintetico/],
      ['revest', 'Revestimientos plásticos', /revestimiento|casadeco/],
      ['prep', 'Enduidos y fijadores', /enduido|fijador|sellador/],
      ['masilla', 'Masillas para placas de yeso', /masilla/]
    ],
    imp: [
      ['memb-liq', 'Membranas líquidas', /membrana liquida|tapagoteras/],
      ['memb-asf', 'Membranas en rollo', /membrana asfaltica|rollo.*membrana|membrana.*rollo/],
      ['asf', 'Emulsión y pintura asfáltica', /emulsion|pintura asfaltica/]
    ],
    elec: [
      ['taladro', 'Taladros y rotomartillos', /taladro|rotomartillo|demoledor|atornillador|mandril/],
      ['amoladora', 'Amoladoras', /amoladora|sensitiva/],
      ['sierra', 'Sierras y caladoras', /sierra|caladora|router/],
      ['lijadora', 'Lijadoras y pulidoras', /lijadora|pulidora|lustra|cepillo/],
      ['pintar', 'Pistolas de pintar', /pistola de pintar|pistola para pintar|pistola.*(tolva|revo)/],
      ['calor', 'Pistolas de calor y encoladoras', /pistola|encoladora/],
      ['termo', 'Termofusoras', /termofusora/],
      ['hormigonera', 'Hormigoneras', /hormigonera/],
      ['taller', 'Aspiradoras, compresores y más', /aspiradora|compresor|mezclador|minitorno/]
    ],
    inal: [
      ['taladro', 'Taladros y atornilladores', /taladro|rotomartillo|atornillador|llave de impacto|llave de/],
      ['amoladora', 'Amoladoras', /amoladora/],
      ['sierra', 'Sierras', /sierra(?! podadora)|caladora|multiherramienta/],
      ['lijadora', 'Lijadoras y pulidoras', /lijadora|pulidora/],
      ['jar-inal', 'Jardín y limpieza a batería', /bordeadora|cortacerco|podadora|soplador|hidrolavadora|lava tapizados/],
      ['taller', 'Compresores y clavadoras', /compresor|clavadora|caja/]
    ],
    bat: [['bateria', 'Baterías y cargadores', /./]],
    man: [
      ['llaves', 'Llaves y pinzas', /llave|pinza|alicate|tenaza/],
      ['destorn', 'Destornilladores y puntas', /destornillador|punta|lima|boquilla/],
      ['medicion', 'Medición y nivel', /nivel|medidor|calibre|escuadra|cinta metrica|plomada|chocla|lapiz/],
      ['corte-man', 'Serruchos, sierras y corte', /serrucho|sierra|cortaperno|cortavidrio|corta cano|tijera|machete|cortafierro|ingletes|cutter/],
      ['golpe', 'Martillos, mazas y hachas', /maza|martillo|hacha/],
      ['albanil', 'Albañilería y placas de yeso', /llana|espatula|ceramicos|fratach|fieltro|balde|cuchara|cruceta|plato para masilla|carretilla|pala/],
      ['fijacion', 'Pistolas, remaches y grapas', /silicona|remachadora|engrapadora|pistola/],
      ['morsa', 'Morsas y prensas', /morsa|prensa|mandril/]
    ],
    jar: [
      ['jar-corte', 'Bordeadoras, motosierras y tijeras', /bordeadora|desmalezadora|motosierra|cortadora|tijera|sierra|arco/],
      ['jar-mano', 'Palas, rastrillos y azadas', /pala|rastrillo|azada/],
      ['riego', 'Riego y pulverizado', /regadora|pulverizador/],
      ['soplador', 'Sopladores', /soplador/]
    ],
    agua: [
      ['bomba', 'Bombas', /bomba|regulador/],
      ['hidro', 'Hidrolavadoras y accesorios', /hidrolavadora|lanza|manguera/]
    ],
    sold: [
      ['soldadora', 'Soldadoras y accesorios', /soldad|combo|escuadra/],
      ['proteccion', 'Protección', /capa|protector/]
    ],
    cons: [
      ['disco', 'Discos', /disco/],
      ['cepillo', 'Cepillos de alambre', /cepillo/],
      ['consum', 'Puntas, cinceles y accesorios', /./]
    ],
    coc: [
      ['coc-pared', 'De pared', /pared/],
      ['coc-mesada', 'Para mesada', /./]
    ],
    lav: [
      ['bidet', 'Bidet', /bidet/],
      ['lavatorio', 'Lavatorio', /./]
    ],
    duc: [
      ['brazo', 'Brazos para lluvia', /^brazo/],
      ['duc-grif', 'Griferías de ducha', /grif|transferencia|\bset\b/],
      ['duchador', 'Duchadores', /duchador|movil|manguera/],
      ['flor', 'Flores y lluvias', /flor|ducha/]
    ],
    acb: [
      ['rejilla', 'Rejillas de piso', /reja/],
      ['acc-bano', 'Accesorios de baño', /./]
    ],
    san: [
      ['asiento', 'Asientos para inodoro', /asiento/],
      ['lav-loza', 'Lavatorios y columnas', /lavatorio|columna/],
      ['valvula', 'Mingitorios y válvulas', /valvula|mingitorio/],
      ['inodoro', 'Inodoros, bidets y depósitos', /inodoro|bidet|deposito/]
    ],
    tan: [
      ['tanque', 'Tanques de agua', /tanque/],
      ['cisterna', 'Cisternas', /cisterna/]
    ],
    agro: [['tanque-agro', 'Tanques agroindustriales', /./]],
    sept: [['septica', 'Cámaras sépticas', /./]],
    abe: [
      ['puerta-tek', 'Puertas placa Tekstura', /tekstura/],
      ['puerta-pino', 'Puertas placa de pino', /pino/],
      ['puerta-chapa', 'Puertas de chapa', /puerta de chapa/],
      ['puerta', 'Puertas placa Practika', /./]
    ],
    cielo: [
      ['cielo-placa', 'Cielorraso de PVC: placas', /placa/],
      ['cielo-perfil', 'Cielorraso de PVC: perfiles', /./]
    ],
    bio: [['biodigestor', 'Biodigestores', /./]],
    fus: [
      ['fus-cano', 'Caños', /\bcano\b|caño/],
      ['fus-valv', 'Llaves y válvulas', /llave|valvula/],
      ['fus-acc', 'Conexiones y accesorios', /./]
    ],
    des: [
      ['des-reja', 'Rejillas y tapas', /reja|tapa/],
      ['des-acc', 'Desagüe Duratop', /./]
    ],
    bloq: [
      ['bloque', 'Bloques de hormigón', /bloque/],
      ['adoquin', 'Adoquines y baldosas', /./]
    ],
    rep: [['rep-dep', 'Flotantes y repuestos', /./]],
    can: [['canilla', 'Canillas', /./]],
    pluv: [['canaleta', 'Canaletas', /./]],
    term: [['term', 'Termotanques, calefones y duchas', /./]],
    bach: [
      ['bacha-coc', 'Bachas de cocina', /cocina/],
      ['bacha-bano', 'Bachas de baño', /./]
    ],
    caj: [['caja', 'Cajas, bolsos y cartucheras', /./]],
    cand: [['candado', 'Candados', /./]],
    hog: [
      ['escalera', 'Escaleras', /escalera/],
      ['luz', 'Linternas y faroles', /linterna|farol/],
      ['camping', 'Anafes, calefactores y camping', /./]
    ]
  };

  var VAN_CON = {
    // Jesús, 27/12/2026: «al toque sugerirle más artículos que vayan con ese». «familia:palabras» busca adentro de la familia, así una soldadora lleva a la máscara y a los electrodos.
    'soldador-estano': ['sold-electrodos-y-estano:estano'],
    'soldadora': ['proteccion:mascara|careta', 'sold-electrodos-y-estano:electrodo', 'proteccion:guante|delantal|polaina', 'morsa:escuadra|prensa', 'cepillo', 'amoladora'],
    'sold-electrodos-y-estano': ['proteccion:mascara|careta', 'soldadora:inverter', 'cepillo', 'proteccion:guante'],
    'amoladora': ['disco:corte|desbaste|flap|diamant', 'proteccion:anteojo|protector|facial', 'cepillo', 'proteccion:guante'],
    'taladro': ['cons-mechas-y-brocas', 'fer-tornillos-y-fijaciones:tarugo', 'proteccion:anteojo', 'medicion:cinta|nivel', 'caja'],
    'cons-mechas-y-brocas': ['fer-tornillos-y-fijaciones:tarugo', 'taladro', 'proteccion:anteojo', 'medicion:cinta'],
    'cons-lijas': ['prep', 'pin-pinceles', 'lijadora', 'esmalte'],
    'cem-cemento-cal-y-mezclas': ['cem-hidrofugos-y-aditivos:hidrofugo', 'hie-mallas', 'albanil:cuchara|fratacho|balde', 'lad-ladrillos-y-ladrillones', 'medicion:nivel'],
    'cem-hidrofugos-y-aditivos': ['cem-cemento-cal-y-mezclas:^cemento (?!blanco)|plasticor|^cal ', 'albanil:cuchara|fratacho|balde', 'memb-asf'],
    'cem-aridos': ['cem-cemento-cal-y-mezclas:^cemento (?!blanco)|plasticor|^cal ', 'hie-mallas', 'cem-hidrofugos-y-aditivos:hidrofugo'],
    'cem-pegamentos-y-pastinas': ['cem-pegamentos-y-pastinas:pastina', 'albanil:cuna|separador|llana', 'cem-guardacantos', 'corte-man:ceramic', 'medicion:nivel'],
    'cem-guardacantos': ['cem-pegamentos-y-pastinas:pegamento', 'cem-pegamentos-y-pastinas:pastina', 'albanil:cuna|separador|llana'],
    'piso-ceramicos': ['cem-pegamentos-y-pastinas:pegamento', 'cem-pegamentos-y-pastinas:pastina', 'albanil:cuna|separador|llana', 'cem-guardacantos'],
    'piso-porcellanatos': ['cem-pegamentos-y-pastinas:porcel', 'cem-pegamentos-y-pastinas:pastina', 'albanil:cuna|separador|llana', 'cem-guardacantos'],
    'piso-zocalos-y-molduras': ['fer-adhesivos-y-selladores:montaje|telgopor|clavos|moldura', 'fijacion:silicona', 'pin-cintas-de-enmascarar'],
    'lad-ladrillos-y-ladrillones': ['cem-cemento-cal-y-mezclas:^cemento (?!blanco)|plasticor|^cal ', 'cem-hidrofugos-y-aditivos:hidrofugo', 'hie-hierro-adn', 'albanil:cuchara|balde'],
    'lad-viguetas-y-bovedillas': ['hie-mallas', 'cem-cemento-cal-y-mezclas:^cemento (?!blanco)', 'hie-hierro-adn', 'hie-clavos-y-alambres:alambre'],
    'lad-refractarios': ['cem-pegamentos-y-pastinas:refractario', 'albanil:cuchara'],
    'bloque': ['cem-cemento-cal-y-mezclas:^cemento (?!blanco)|plasticor|^cal ', 'hie-hierro-adn', 'cem-hidrofugos-y-aditivos:hidrofugo'],
    'adoquin': ['cem-cemento-cal-y-mezclas:^cemento (?!blanco)', 'golpe:maza', 'medicion:nivel'],
    'hie-hierro-adn': ['hie-clavos-y-alambres:alambre', 'llaves:tenaza', 'hie-mallas', 'disco:^(?!.*(madera|diamant|flap))', 'cem-cemento-cal-y-mezclas:^cemento (?!blanco)'],
    'hie-mallas': ['hie-clavos-y-alambres:alambre', 'llaves:tenaza', 'cem-cemento-cal-y-mezclas:^cemento (?!blanco)', 'hie-hierro-adn'],
    'hie-canos-estructurales': ['disco:^(?!.*(madera|diamant|flap))', 'sold-electrodos-y-estano:electrodo', 'esmalte', 'proteccion:mascara', 'soldadora:inverter'],
    'hie-angulos-y-planchuelas': ['disco:^(?!.*(madera|diamant|flap))', 'sold-electrodos-y-estano:electrodo', 'esmalte', 'proteccion:mascara'],
    'hie-hierro-liso': ['disco:^(?!.*(madera|diamant|flap))', 'sold-electrodos-y-estano:electrodo', 'esmalte'],
    'hie-perfiles-c': ['fer-tornillos-y-fijaciones:autoperforante', 'imp-aislantes-para-techo', 'esmalte', 'sold-electrodos-y-estano:electrodo', 'disco:^(?!.*(madera|diamant|flap))'],
    'hie-metal-desplegado': ['disco:^(?!.*(madera|diamant|flap))', 'sold-electrodos-y-estano:electrodo', 'esmalte'],
    'hie-clavos-y-alambres': ['golpe:martillo', 'llaves:tenaza', 'corte-man:serrucho'],
    'hie-cercos': ['hie-clavos-y-alambres:alambre', 'llaves:tenaza', 'cem-cemento-cal-y-mezclas:^cemento (?!blanco)'],
    'chap-chapas': ['imp-aislantes-para-techo', 'fer-tornillos-y-fijaciones:autoperforante', 'hie-perfiles-c', 'canaleta:^canaleta', 'fer-adhesivos-y-selladores:sellador|silicona'],
    'chap-cumbreras': ['fer-tornillos-y-fijaciones:autoperforante', 'imp-aislantes-para-techo', 'fer-adhesivos-y-selladores:sellador|silicona'],
    'chap-tejas': ['imp-aislantes-para-techo', 'fer-tornillos-y-fijaciones:autoperforante'],
    'imp-aislantes-para-techo': ['fer-tornillos-y-fijaciones:autoperforante', 'hie-perfiles-c', 'chap-chapas:cincalum'],
    'canaleta': ['fer-adhesivos-y-selladores:sellador|silicona', 'fer-tornillos-y-fijaciones:autoperforante', 'escalera'],
    'seco-placas-de-yeso': ['seco-perfiles', 'fer-tornillos-y-fijaciones:tornillo t', 'seco-masillas-y-cintas', 'masilla', 'albanil:espatula|llana'],
    'seco-perfiles': ['seco-placas-de-yeso', 'fer-tornillos-y-fijaciones:tornillo t', 'fer-tornillos-y-fijaciones:tarugo', 'corte-man:tijera'],
    'seco-masillas-y-cintas': ['masilla', 'seco-placas-de-yeso', 'albanil:espatula|llana', 'cons-lijas'],
    'luz-cables': ['luz-cablecanal-y-canos', 'luz-llaves-tomas-y-modulos', 'luz-cajas-y-tapas', 'luz-fichas-zapatillas-y-cintas:cinta', 'luz-termicas-disyuntores-y-jabalinas'],
    'luz-cablecanal-y-canos': ['luz-cables', 'luz-cajas-y-tapas', 'fer-tornillos-y-fijaciones:tarugo'],
    'luz-termicas-disyuntores-y-jabalinas': ['luz-cajas-y-tapas', 'luz-cables', 'luz-termicas-disyuntores-y-jabalinas:disyuntor|termica'],
    'luz-llaves-tomas-y-modulos': ['luz-llaves-tomas-y-modulos:bastidor|tapa ', 'luz-cajas-y-tapas', 'luz-cables', 'destorn'],
    'luz-cajas-y-tapas': ['luz-llaves-tomas-y-modulos', 'luz-cablecanal-y-canos', 'luz-cables'],
    'luz-portalamparas-spots-y-accesorios': ['luz-lamparas-y-tubos-led', 'luz-cables', 'luz-fichas-zapatillas-y-cintas:cinta'],
    'luz-lamparas-y-tubos-led': ['luz-portalamparas-spots-y-accesorios', 'luz-plafones-y-apliques'],
    'luz-plafones-y-apliques': ['fer-tornillos-y-fijaciones:tarugo', 'luz-cables', 'luz-llaves-tomas-y-modulos'],
    'luz-tortugas-y-proyectores': ['luz-lamparas-y-tubos-led', 'luz-cables', 'fer-tornillos-y-fijaciones:tarugo'],
    'fus-tubofusion': ['fus-tubofusion', 'termo', 'corte-man:cano|pvc', 'fus-valv', 'fus-adhesivos-teflon-y-canamo:teflon'],
    'fus-fusion-h3': ['fus-fusion-h3', 'termo', 'corte-man:cano|pvc', 'fus-valv'],
    'fus-roscado-ips': ['fus-roscado-ips', 'fus-adhesivos-teflon-y-canamo:teflon|sellador', 'fus-valv', 'llaves:cano|stillson'],
    'fus-flexibles': ['fus-adhesivos-teflon-y-canamo:teflon', 'canilla', 'llaves:ajustable'],
    'fus-espigas': ['fus-roscado-y-polietileno', 'fus-adhesivos-teflon-y-canamo:teflon'],
    'des-desague-tipo-awaduct': ['des-desague-tipo-awaduct', 'des-reja', 'corte-man:cano|pvc'],
    'des-desague-pvc-blanco': ['des-desague-pvc-blanco', 'fus-adhesivos-teflon-y-canamo:adhesivo|pegamento', 'des-reja'],
    'canilla': ['fus-adhesivos-teflon-y-canamo:teflon', 'fus-flexibles', 'llaves:ajustable'],
    'gas-flexibles-llaves-y-reguladores': ['gas-selladores', 'llaves:ajustable', 'gas-ventilacion-y-gabinetes'],
    'term': ['fus-flexibles', 'gas-flexibles-llaves-y-reguladores:flexible', 'gas-ventilacion-y-gabinetes', 'fus-adhesivos-teflon-y-canamo:teflon'],
    'pint-aerosoles': ['cons-lijas', 'pint-antioxidos-y-convertidores', 'pin-cintas-de-enmascarar'],
    'pint-barnices-e-impregnantes': ['pin-pinceles', 'cons-lijas', 'pin-diluyentes-y-removedores'],
    'pin-rodillos': ['latex', 'pin-cintas-de-enmascarar', 'pin-pinceles'],
    'puerta-pino': ['fer-herrajes:cerradura', 'fer-herrajes:^bisagra(?!.*(cazoleta|codo|soldar))', 'fer-adhesivos-y-selladores:espuma', 'pint-barnices-e-impregnantes'],
    'puerta-chapa': ['fer-adhesivos-y-selladores:espuma', 'fer-herrajes:cerradura', 'esmalte'],
    'cielo-placa': ['cielo-perfil', 'escalera', 'medicion', 'corte-man'],
    'cielo-perfil': ['cielo-placa', 'corte-man', 'medicion'],
    'biodigestor': ['tanque', 'cisterna', 'bomba'],
    'latex-color': ['prep:fijador|enduido', 'pin-rodillos', 'pin-cintas-de-enmascarar', 'pin-pinceles', 'escalera'],
    'latex': ['prep:fijador|enduido', 'pin-rodillos', 'pin-cintas-de-enmascarar', 'pin-pinceles', 'escalera'],
    'esmalte': ['cons-lijas', 'pin-pinceles', 'pin-diluyentes-y-removedores', 'pint-antioxidos-y-convertidores', 'pintar'],
    'revest': ['prep', 'albanil', 'latex', 'escalera'],
    'prep': ['latex', 'latex-color', 'revest', 'albanil'],
    'masilla': ['albanil', 'prep', 'latex', 'lijadora'],
    'memb-liq': ['memb-liq:venda', 'pin-rodillos', 'escalera', 'pin-pinceles'],
    'memb-asf': ['asf', 'camping:garrafa|soplete', 'albanil:cuchara', 'memb-liq'],
    'asf': ['memb-asf', 'memb-liq', 'escalera'],
    'sierra': ['medicion', 'morsa', 'corte-man', 'caja'],
    'lijadora': ['esmalte', 'latex', 'masilla', 'taller'],
    'pintar': ['esmalte', 'latex-color', 'latex', 'escalera'],
    'calor': ['consum', 'fijacion', 'esmalte', 'medicion'],
    'termo': ['fus-tubofusion', 'corte-man:cano|pvc', 'fus-valv', 'fus-fusion-h3'],
    'taller': ['caja', 'consum', 'llaves'],
    'jar-inal': ['bateria', 'jar-mano', 'riego'],
    'bateria': ['taladro', 'amoladora', 'sierra', 'jar-inal'],
    'llaves': ['destorn', 'caja', 'medicion', 'morsa'],
    'destorn': ['llaves', 'caja', 'taladro'],
    'medicion': ['taladro', 'sierra', 'corte-man', 'albanil'],
    'corte-man': ['medicion', 'morsa', 'caja'],
    'golpe': ['corte-man', 'albanil', 'proteccion'],
    'albanil': ['masilla', 'medicion', 'corte-man', 'golpe'],
    'fijacion': ['consum', 'taladro', 'caja'],
    'morsa': ['corte-man', 'llaves', 'soldadora'],
    'jar-corte': ['jar-mano', 'riego', 'soplador', 'hidro'],
    'jar-mano': ['jar-corte', 'riego', 'soplador'],
    'riego': ['jar-mano', 'bomba', 'tanque'],
    'soplador': ['jar-corte', 'jar-mano'],
    'bomba': ['tanque', 'cisterna', 'termo', 'llaves'],
    'hidro': ['bomba', 'tanque', 'escalera'],
    'proteccion': ['amoladora', 'soldadora:inverter', 'disco'],
    'disco': ['amoladora', 'proteccion'],
    'cepillo': ['amoladora', 'taladro', 'esmalte'],
    'consum': ['fijacion', 'taladro'],
    'coc-mesada': ['fus-flexibles', 'fus-adhesivos-teflon-y-canamo:teflon', 'bacha-coc', 'llaves:ajustable'],
    'coc-pared': ['coc-mesada', 'bomba', 'llaves'],
    'bidet': ['inodoro', 'lavatorio', 'acc-bano', 'duc-grif'],
    'lavatorio': ['fus-flexibles', 'duc-grif', 'bidet', 'acc-bano', 'des-sifones-y-sopapas'],
    'duc-grif': ['flor', 'brazo', 'lavatorio', 'rejilla'],
    'flor': ['brazo', 'duc-grif', 'rejilla'],
    'brazo': ['flor', 'duc-grif'],
    'duchador': ['duc-grif', 'flor', 'rejilla'],
    'hormigonera': ['albanil', 'golpe', 'medicion'],
    'rejilla': ['duc-grif', 'acc-bano', 'inodoro'],
    'acc-bano': ['lavatorio', 'duc-grif', 'rejilla'],
    'inodoro': ['asiento', 'fus-flexibles', 'des-fuelles-y-bases-de-inodoro', 'fus-grampas-y-bulones:inodoro', 'acc-bano'],
    'valvula': ['inodoro', 'bidet'],
    'asiento': ['inodoro', 'acc-bano'],
    'lav-loza': ['lavatorio', 'inodoro', 'acc-bano'],
    'bacha-coc': ['coc-mesada', 'coc-pared'],
    'fus-cano': ['fus-acc', 'fus-valv', 'termo'],
    'fus-valv': ['fus-acc', 'fus-cano'],
    'fus-acc': ['fus-cano', 'fus-valv', 'termo'],
    'des-reja': ['des-acc', 'rejilla'],
    'des-acc': ['des-reja'],
    'rep-dep': ['inodoro', 'asiento'],
    'bacha-bano': ['lavatorio', 'acc-bano'],
    'tanque': ['bomba', 'cisterna', 'termo'],
    'cisterna': ['bomba', 'tanque', 'termo'],
    'tanque-agro': ['bomba', 'tanque'],
    'septica': ['inodoro', 'tanque', 'termo'],
    'puerta-tek': ['fer-herrajes:cerradura', 'fer-herrajes:^bisagra(?!.*(cazoleta|codo|soldar))', 'fer-adhesivos-y-selladores:espuma', 'medicion:nivel'],
    'puerta': ['fer-herrajes:cerradura', 'fer-herrajes:^bisagra(?!.*(cazoleta|codo|soldar))', 'fer-adhesivos-y-selladores:espuma', 'medicion:nivel'],
    'caja': ['llaves', 'destorn', 'medicion'],
    'candado': ['caja', 'corte-man'],
    'escalera': ['latex', 'memb-liq', 'luz'],
    'luz': ['camping', 'escalera'],
    'camping': ['luz', 'escalera']
  };

  function normal(t) { return (t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

  // Medida o presentación al final del nombre (1 l, 4 l, 20 kg, 1/4 l, 1 1/2...) para juntar presentaciones
  var MEDIDA = /\s*(\d+([,.]\d+)?(\s*\d\/\d)?|\d\/\d)\s*(l|lts|litros|kg|kgs|ml|cm|mm|m)?\.?$/i;

  function subDe(p) {
    var reglas = SUBS[p.grupo] || [];
    if (p.sub) {   // familia puesta en el artículo (mostrador y completo): si es una de las de arriba, es la misma
      var igual = reglas.filter(function (r) { return r[1] === p.sub; })[0];
      return { id: igual ? igual[0] : p.grupo + '-' + normal(p.sub).replace(/[^a-z0-9]+/g, '-'), nombre: p.sub };
    }
    var t = normal(p.nombre + ' ' + (p.detalle || ''));
    for (var i = 0; i < reglas.length; i++) if (reglas[i][2].test(t)) return { id: reglas[i][0], nombre: reglas[i][1] };
    return { id: p.grupo + '-otros', nombre: 'Otros' };
  }

  function base(p) { return normal(p.nombre).replace(MEDIDA, '').trim(); }

  /* Colores (19/12, Jesús: «como en ML, un solo artículo con el muestrario de colores»).
     Solo en pinturas y membranas. El color sale del nombre (o del detalle «Color · 25 kg» de Casadeco).
     El tono de cada muestra es orientativo: lo que vale es el nombre del color. */
  // Puertas y cielorrasos (24/12, Jesús: «cada artículo se debe lucir»): el color también se elige, pero cada uno tiene su tarjeta.
  var GRUPOS_COLOR = { pint: 1, imp: 1, abe: 1, cielo: 1 }, COLOR_APARTE = { abe: 1, cielo: 1 };
  var COLORES = [
    ['roble natural', '#C9A26A'], ['roble gris', '#B4B5B3'], ['wengue', '#3B2C25'], ['nevada', '#CDC8BF'], ['nogal', '#7B6552'], ['grafito', '#45474A'], ['cedro', '#9B5439'],
    ['savia de ancarado', '#A39E7A'], ['carton postal', '#C9B79C'], ['rosa rubor', '#D9A7A0'], ['piedra paris', '#CFC6B5'],
    ['marfil champagne', '#EFE3C8'], ['marron tinaja', '#8A4B2A'], ['verde ingles', '#1F4D2E'], ['verde manzana', '#8DC63F'],
    ['verde foresta', '#2E5E3A'], ['azul traful', '#2C6E9B'], ['azul marino', '#1B2A4A'], ['gris espacial', '#5F6B75'],
    ['gris cemento', '#9E9B94'], ['gris niquel', '#A7A9AC'], ['celeste oscuro', '#4F8FBF'], ['rojo teja', '#A8442E'],
    ['terracota', '#C0613F'], ['bermellon', '#D7321F'], ['borgona', '#6D1A2B'], ['amarillo', '#F2C230'], ['naranja', '#E87722'],
    ['violeta', '#6A3D9A'], ['marron', '#6B4226'], ['blanca', '#FFFFFF'], ['blanco', '#FFFFFF'], ['negro', '#1A1A1A'],
    ['beige', '#D9C3A0'], ['arena', '#D6C29B'], ['terra', '#9C5B3E'], ['teja', '#B5523B'], ['gris', '#8A8D8F'],
    ['azul', '#1F4FA0'], ['rojo', '#C8102E'], ['ocre', '#C68E17'], ['rosa', '#E8A0B4'], ['oveja', '#E9E4D8']
  ];
  function capital(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  // Devuelve { id, nombre, hex, enDetalle, resto } o null
  function colorDe(p) {
    if (!GRUPOS_COLOR[p.grupo]) return null;
    if (p.color) { var pc = normal(p.color), hc = COLORES.filter(function (x) { return x[0] === pc; })[0]; return { id: pc, nombre: p.color, hex: hc ? hc[1] : '#ccc', aparte: true }; }   // el color no está en el nombre de PalJet
    var det = p.detalle || '';
    var partes = det.split(' · ');
    if (partes.length > 1) {
      var dn = normal(partes[0]);
      for (var i = 0; i < COLORES.length; i++) if (dn === COLORES[i][0]) return { id: COLORES[i][0], nombre: partes[0], hex: COLORES[i][1], enDetalle: true, resto: partes.slice(1).join(' · ') };
    } else if (det && COLOR_APARTE[p.grupo]) {   // perfiles de cielorraso: el detalle es solo el color
      for (var h = 0; h < COLORES.length; h++) if (normal(det) === COLORES[h][0]) return { id: COLORES[h][0], nombre: capital(det), hex: COLORES[h][1], enDetalle: true, resto: '' };
    }
    var n = ' ' + normal(p.nombre) + ' ';
    for (var j = 0; j < COLORES.length; j++) {
      var k = n.indexOf(' ' + COLORES[j][0] + ' ');
      if (k >= 0) {
        // mismo largo en el original (normal() solo cambia acentos y mayúsculas)
        var orig = p.nombre.substr(k, COLORES[j][0].length);
        var fem = COLORES[j][0] === 'blanca';   // «membrana blanca» y «látex blanco» son el mismo color en el filtro
        return { id: fem ? 'blanco' : COLORES[j][0], nombre: fem ? 'Blanco' : capital(orig), hex: COLORES[j][1], enDetalle: false, pos: k, largo: COLORES[j][0].length };
      }
    }
    return null;
  }
  // Nombre sin el color (para la fila que junta todos los colores)
  function sinColor(p, c) {
    c = c || colorDe(p);
    if (!c || c.enDetalle || c.aparte) return p.nombre;
    return (p.nombre.substr(0, c.pos) + p.nombre.substr(c.pos + c.largo)).replace(/\s+/g, ' ').trim();
  }

  // Rubros del catálogo (precios.html y buscador): cada uno junta varios grupos de los archivos de productos
  var RUBROS = [
    { id: 'obra-gruesa', foto: 'assets/img/calc/ladrillones.webp', nombre: 'Obra gruesa', tambien: 'cemento ladrillo material', grupos: ['cem', 'lad', 'bloq'] },
    { id: 'hierros', foto: 'assets/img/obra/hierro-adn.webp', nombre: 'Hierros y chapas', tambien: 'techo perfil cano malla', grupos: ['hie', 'chap'] },
    { id: 'en-seco', foto: 'assets/img/calc/seco.webp', nombre: 'Construcción en seco', tambien: 'durlock', grupos: ['seco'] },
    { id: 'herramientas-electricas', foto: 'assets/img/black-coco/NTJ001.webp', nombre: 'Herramientas eléctricas', grupos: ['inal', 'elec', 'bat', 'sold'] },
    { id: 'herramientas-manuales', foto: 'assets/img/black-coco/MPJ001.webp', nombre: 'Herramientas manuales', grupos: ['man', 'caj'] },
    { id: 'ferreteria', foto: 'assets/img/black-coco/HCO007.webp', nombre: 'Ferretería', grupos: ['fer', 'cons', 'cand', 'hog'] },
    { id: 'electricidad', foto: 'assets/img/luz/1467809.webp', nombre: 'Electricidad e iluminación', tambien: 'luz foco cable enchufe', grupos: ['luz'] },
    { id: 'jardin', foto: 'assets/img/black-coco/IOJ001.webp', nombre: 'Jardín', grupos: ['jar'] },
    { id: 'griferias', foto: 'assets/img/black-coco/GMZ042.webp', nombre: 'Griferías', grupos: ['coc', 'lav', 'duc'] },
    { id: 'sanitarios', foto: 'assets/img/black-coco/LRM006.webp', nombre: 'Sanitarios y baño', tambien: 'inodoro bacha', grupos: ['san', 'acb', 'bach', 'term'] },
    { id: 'plomeria', foto: 'assets/img/black-coco/SFW125.webp', nombre: 'Plomería y canaletas', tambien: 'agua cano termofusion desague', grupos: ['fus', 'des', 'can', 'rep', 'pluv'] },
    { id: 'gas', foto: 'assets/img/luz/1449206.webp', nombre: 'Gas', grupos: ['gas'] },
    { id: 'pinturas', foto: 'assets/img/black-coco/PLP001.webp', nombre: 'Pinturas y membranas', grupos: ['pint', 'pin', 'imp'] },
    { id: 'agua', foto: 'assets/img/black-coco/TNQ003.webp', nombre: 'Tanques, bombas y agua', tambien: 'cisterna biodigestor bomba', grupos: ['tan', 'agro', 'sept', 'bio', 'agua'] },
    { id: 'aberturas', foto: 'assets/img/black-coco/APT005.webp', nombre: 'Aberturas, pisos y cielorrasos', tambien: 'ventana puerta ceramico porcellanato zocalo', grupos: ['abe', 'cielo', 'piso'] }
  ];

  // Cómo lo pide la gente -> cómo está cargado (24/12). Se busca la palabra o cualquiera de sus equivalentes.
  var IGUALES = { luz: ['lampara', 'plafon', 'aplique', 'proyector', 'tortuga', 'llave y toma'], luces: ['lampara', 'plafon', 'aplique', 'proyector'], foco: ['lampara'], focos: ['lampara'], bombita: ['lampara'], lamparita: ['lampara'], enchufe: ['toma', 'ficha'], enchufes: ['toma', 'ficha'], interruptor: ['llave', 'modulo'], alargue: ['prolongacion', 'zapatilla'], alargador: ['prolongacion'],
    durlock: ['placa de yeso', 'placa yeso'], portland: ['cemento'], canilla: ['griferia', 'canilla'], inodoro: ['inodoro'], bidet: ['bidet', 'bide'], pileta: ['pileta', 'bacha'], termofusion: ['fusion'], tarugo: ['taco'], klaukol: ['pegamento'], ladrillo: ['ladrill'], ladrillos: ['ladrill'], cano: ['cano', 'tubo'], canos: ['cano', 'tubo'], disyuntor: ['disyuntor', 'diferencial'], cinta: ['cinta'] };
  // Palabras de la búsqueda, sin las que no dicen nada («hierro del 8» → hierro, 8)
  var MUDAS = { de: 1, del: 1, la: 1, el: 1, los: 1, las: 1, para: 1, con: 1, un: 1, una: 1, y: 1, en: 1 };
  function palabras(q) {
    var ps = normal(q).split(/\s+/).filter(Boolean), sin = ps.filter(function (w) { return !MUDAS[w]; });
    return sin.length ? sin : ps;
  }
  function equivale(t, w) {
    // un número suelto es una medida: «8» no trae «18» ni «0,8»
    if (/^\d+([.,]\d+)?$/.test(w) && w.length < 4) return new RegExp('(^|[^\\d.,/a-z])' + w.replace(/[.,]/, '[.,]') + '(?![\\d/]|[.,]\\d)').test(t);
    // palabra corta: tiene que empezar una palabra («roca» no trae «broca»)
    if (w.length < 5 ? (' ' + t.replace(/[^a-z0-9ñ.,/]+/g, ' ')).indexOf(' ' + w) !== -1 : t.indexOf(w) !== -1) return true;
    var a = IGUALES[w]; if (a && a.some(function (x) { return t.indexOf(x) !== -1; })) return true;
    // plural: «cables» encuentra «cable»
    return w.length > 4 && /s$/.test(w) && t.indexOf(w.replace(/(?:es|s)$/, '')) !== -1;
  }

  /* ---------- Precio que se muestra: ÚNICA regla (24/12). La usan las tarjetas, el detalle, el buscador, la lista escrita y el carrito ----------
     conf    sin precio al día en PalJet: «Precio a confirmar»
     opor    Oportunidad (lista × 0,75), mientras haya stock
     nav     Precio de Navidad (lista × 0,77), del 14 al 26/12, según navidad.js
     liq     liquidación (marca «liq» o campo p.liq, que sync_precios.py lee de PalJet): el contado de siempre, hasta agotar stock
     contado contado o transferencia (lista × 0,8265)
     El «23% menos» y el «25% menos» son sobre el precio de lista; «antes» es el contado de siempre. Por eso la lista va siempre a la vista. */
  var CUOTAS = [[3, 0.9006], [6, 0.948]];   // Mercado Pago, sobre el precio de lista
  // Áridos por m³ y por viaje (Jesús, 26/12/2026: «tienen que incluir el envío, aunque estén sectorizadas»): se venden solo con envío,
  // ya incluido en el precio de su zona. Devuelve 'sur', 'norte' o ''. Las bolsas no entran acá.
  function arido(p) { return /^ARI/.test(p.codigo || '') && /m³/.test(p.nombre || '') ? (/norte/i.test((p.nombre || '') + ' ' + (p.detalle || '')) ? 'norte' : 'sur') : ''; }
  function precioDe(p, m) {
    var base_ = p.contado_normal || p.contado || 0, N = window.DONCOCO_NAVIDAD;
    if (!base_) return { tipo: 'conf', n: 0, antes: 0, lista: 0, chip: '', rotulo: 'Precio a confirmar' };
    if (p.oportunidad && p.stock !== 0) return { tipo: 'opor', n: p.oportunidad, antes: base_, lista: p.lista, chip: '25% menos', rotulo: 'Oportunidad · hasta agotar stock' };
    var nav = N && N.activa() ? N.precio(p, m.id) : null;
    if (nav != null) return { tipo: 'nav', n: nav, antes: base_, lista: p.lista, chip: '23% menos', rotulo: 'Precio de Navidad · hasta el 26/12' };
    if (m.tipo === 'liq' || p.liq) return { tipo: 'liq', n: base_, antes: 0, lista: p.lista, chip: 'Liquidación', rotulo: 'Hasta agotar stock' };
    return { tipo: 'contado', n: base_, antes: 0, lista: p.lista, chip: p.pedido ? 'A pedido' : '', rotulo: 'Contado o transferencia' };
  }
  // Alícuota de IVA del artículo: la escribe sync_precios.py desde PalJet (21 para todo, salvo los que llevan p.iva).
  // Mientras el archivo no la traiga da undefined, y ni el carrito ni el detalle discriminan nada
  function ivaDe(p) { var D = window.DONCOCO_BLACKCOCO; return !D || !D.iva || p.iva === null ? undefined : p.iva === undefined ? D.iva : p.iva; }
  function cuota(lista, i) { return Math.ceil(lista * CUOTAS[i][1] / CUOTAS[i][0]); }

  // Logos de marca en blanco, para la placa negra de las tarjetas. Sin logo oficial, va el nombre.
  var LOGOS = { jadever: 'jadever-blanco.svg', lusqtoff: 'lusqtoff-blanco.svg', 'lusqtoff-liq': 'lusqtoff-blanco.svg', mozart: 'mozart-blanco.png', total: 'total-blanco.png', 'mos-total': 'total-blanco.png', fv: 'fv-blanco.png', 'mos-fv': 'fv-blanco.png',
    polacrin: 'polacrin-blanco.png', 'polacrin-liq': 'polacrin-blanco.png', talento: 'talento-blanco.png', peirano: 'peirano-blanco.png', roca: 'roca-blanco.svg', oblak: 'oblak-blanco.png', cielofacil: 'cielofacil.png', mym: 'mym-blanco.svg' };
  // 28/12 (Jesús: «a lo que puedas, subilo con el logo»): archivo → marcas. Los «-claro» son logos a color, van en placa blanca; el resto, en la negra. Solo logos oficiales.
  var LOGOS_28 = {
    'casablanca-claro.webp': 'casablanca mos-casablanca-liq',
    'ferrum-claro.webp': 'ferrum',
    'capea-claro.webp': 'capea',
    'mipileta-claro.webp': 'mipileta',
    'duratop-claro.webp': 'duratop',
    'ips-claro.webp': 'ips',
    'tubofusion-blanco.webp': 'tubofusion',
    'valforte-blanco.webp': 'valforte',
    'casal-claro.webp': 'casal',
    'pluvius-blanco.webp': 'pluvius',
    'blockpro-blanco.webp': 'blockpro',
    'hamilton-blanco.webp': 'hamilton mos-hamilton',
    'johnson-claro.webp': 'johnson',
    'sinteplast-claro.webp': 'sinteplast mos-sinteplast',
    'awaduct-blanco.webp': 'mos-awaduct',
    'genrod-claro.webp': 'mos-genrod',
    'weber-claro.webp': 'mos-weber',
    'kloss-claro.webp': 'mos-kloss',
    'sica-blanco.webp': 'mos-sica',
    'doblea-claro.webp': 'mos-doble-a',
    'jeluz-claro.webp': 'mos-jeluz mos-verona-jeluz',
    'poxipol-blanco.webp': 'mos-poxipol',
    'gardex-claro.webp': 'mos-gardex',
    'acerbrag-claro.webp': 'mos-acerbrag',
    'kalop-blanco.webp': 'mos-kalop',
    'pluvitubo-blanco.webp': 'mos-pluvitubo',
    'kuwait-claro.webp': 'mos-kuwait',
    'tacsa-claro.webp': 'mos-tacsa',
    'richi-claro.webp': 'mos-richi',
    'cioccamini-claro.webp': 'mos-ciocca-mini mos-ciocca',
    'tubohogar-blanco.webp': 'mos-tubohogar',
    'sigas-claro.webp': 'mos-sigas',
    'sifolimp-blanco.webp': 'mos-sifolimp',
    'latynflex-blanco.webp': 'mos-latynflex',
    'merclin-blanco.webp': 'mos-merclin',
    'sinpar-claro.webp': 'mos-sin-par',
    'biassoni-blanco.webp': 'mos-biassoni',
    'alic-blanco.webp': 'mos-alic',
    'energizer-claro.webp': 'mos-energizer',
    'lomanegra-blanco.webp': 'mos-loma-negra',
    'interelec-blanco.webp': 'mos-interelec',
    'atrim-claro.webp': 'mos-atrim',
    'pado-claro.webp': 'mos-pado mos-pado-liq',
    'gherardi-claro.webp': 'mos-gherardi',
    'latyn-blanco.webp': 'mos-latyn',
    'aliafor-blanco.webp': 'mos-aliafor',
    'quimex-claro.webp': 'mos-quimex-liq mos-quimex',
    'amancowavin-claro.webp': 'mos-amanco-wavin',
    'crecchio-claro.webp': 'mos-crecchio',
    'acquasystem-claro.webp': 'mos-acqua-system',
    'teclastar-claro.webp': 'mos-teclastar',
    'sika-claro.webp': 'mos-sika',
    'sanagustin-claro.webp': 'mos-san-agustin-liq mos-san-agustin',
    'cetol-claro.webp': 'mos-cetol',
    'fravida-blanco.webp': 'mos-fravida',
    'evel-claro.webp': 'mos-evel',
    'bellota-claro.webp': 'mos-bellota',
    'aligas-claro.webp': 'mos-aligas',
    'ricchezze-blanco.webp': 'mos-ricchezze mos-ricchezze-liq',
    'ingco-claro.webp': 'mos-ingco-liq',
    'truper-claro.webp': 'mos-truper-liq mos-truper',
    'holcim-blanco.webp': 'mos-holcim',
    'escorial-blanco.webp': 'mos-escorial',
    'cerronegro-blanco.webp': 'mos-cerro-negro'
  };
  Object.keys(LOGOS_28).forEach(function (f) { LOGOS_28[f].split(' ').forEach(function (id) { LOGOS[id] = f; }); });
  function marcaVisible(m) { return /otras marcas/i.test(m.nombre) ? '' : m.nombre; }

  /* ---------- Un artículo con sus variantes ----------
     Junta lo que es el mismo artículo en distinto color, medida o apertura. Cada parte del detalle («0,70 m · apertura derecha»)
     es un eje que se elige por separado. Devuelve [{ nombre, valores: [...], de: function (p) → valor }] solo con lo que cambia. */
  var NOMBRE_EJE = [[/^apertura/i, 'Apertura'], [/^zona /i, 'Zona de entrega'], [/^grano/i, 'Grano'], [/^N°/, 'Número'], [/^\d+([.,]\d+)?\s*(l|cc|ml|lts?)$/i, 'Presentación'], [/^\d+([.,]\d+)?\s*(kg|g|gr)$/i, 'Presentación'], [/^\d+([.,]\d+)?\s*W$/, 'Potencia'], [/^\d.*A$/, 'Corriente'], [/^(para tubo|\d(.*(mm|cm|m|"|\d))?$)/i, 'Medida'], [/^(blanc|negr|gris|roble|nogal|cromad|celeste|rojo|verde|marr|azul|amarill)/i, 'Color']];
  function partes(p) {
    var c = colorDe(p), d = c && c.enDetalle ? c.resto : (p.detalle || '');
    return d ? d.split(' · ') : [];
  }
  function ejesDe(vars) {
    if (vars.length < 2) return [];
    var ps = vars.map(partes), n = ps[0].length, iguales = ps.every(function (x) { return x.length === n; }), ejes = [];
    if (!iguales || !n) return [{ nombre: 'Presentación', valores: vars.map(function (p) { return p.detalle || p.codigo; }), de: function (p) { return p.detalle || p.codigo; } }];
    for (var i = 0; i < n; i++) (function (k) {
      var vals = []; ps.forEach(function (x) { if (vals.indexOf(x[k]) < 0) vals.push(x[k]); });
      if (vals.length < 2) return;
      var nom = NOMBRE_EJE.filter(function (r) { return r[0].test(vals[0]); })[0];
      var rot = vars[0].grupo === 'abe' && k === 0 ? 'Ancho' : vars[0].grupo === 'chap' ? 'Largo' : vars[0].grupo === 'luz' && nom && nom[1] === 'Medida' && /^Cable/.test(vars[0].nombre) ? 'Sección' : nom ? nom[1] : 'Presentación';
      if (rot === 'Medida' && ejes.some(function (e) { return e.nombre === 'Medida'; })) rot = 'Largo';   // «63 mm · 2 m»
      ejes.push({ nombre: rot, valores: vals, de: function (p) { return partes(p)[k]; } });
    })(i);
    return ejes;
  }

  // La variante que se muestra primero: con stock, precio y foto. Si son muchas medidas (chapas, cables), la que más se pide.
  function preferida(vars) {
    var ok = vars.filter(function (p) { return p.stock !== 0 && (p.contado || p.contado_normal); }); if (!ok.length) return vars[0];
    var cf = ok.filter(function (p) { return p.foto; }); if (cf.length) ok = cf;
    if (ok[0].grupo === 'chap') return ok.filter(function (p) { return p.detalle === '1 m'; })[0] || ok[0];   // el precio del metro es el que se compara
    return ok.length > 6 && !GRUPOS_COLOR[ok[0].grupo] ? ok.slice().sort(function (a, b) { return (b.v || 0) - (a.v || 0); })[0] : ok[0];
  }
  // Números de una medida, para ordenar: «1 1/2 × 3/4» → [1.5, 0.75]
  function medida(t) {
    return ((t || '').match(/(?:\d+ \d+\/\d+|\d+\/\d+|\d+(?:,\d+)?)(?: ?(?:mm|cm|m|cc|ml|l|kg|g)\b)?/g) || []).map(function (x) {
      var q = x.match(/^(?:(\d+) )?(\d+)\/(\d+)/), n = q ? (+q[1] || 0) + q[2] / q[3] : parseFloat(x.replace(',', '.')), u = (x.match(/[a-z]+$/) || [''])[0];
      return n * ({ l: 1000, kg: 1000, m: 1000, cm: 10 }[u] || 1);
    });
  }

  // Todos los artículos de una marca, juntando variantes: [{ m, grupo, sub, nombre, vars, colores }] en el orden de la lista
  function agrupar(m) {
    var arts = [], por = {};
    m.productos.forEach(function (p) {
      var c = colorDe(p), k = p.grupo + '|' + normal(c ? sinColor(p, c) : p.nombre).replace(/\s+/g, ' ').trim();   // la medida va en el detalle (arreglos.py)
      if (!por[k]) { por[k] = []; arts.push(por[k]); }
      if (!por[k].some(function (x) { return x.codigo === p.codigo; })) por[k].push(p);
    });
    var salen = [];
    arts.forEach(function (vars) {
      var porColor = {}, orden = [], sirve = function (l) { var v = {}; return l.length < 2 || l.every(function (p) { var d = p.detalle || ''; if (!d || v[d]) return false; v[d] = 1; return true; }); };
      vars.forEach(function (p) { var c = colorDe(p), id = c ? c.id : ''; if (!porColor[id]) { porColor[id] = []; orden.push(id); } porColor[id].push(p); });
      var todosBien = orden.every(function (id) { return sirve(porColor[id]); });
      // de menor a mayor: por la medida («1/2» antes que «3/4») y, si no hay número, por precio
      var juntar = function (l) { return l.map(function (p) { return { p: p, m: medida(p.detalle) }; }).sort(function (a, b) { for (var i = 0; i < 3; i++) { var d = (a.m[i] || 0) - (b.m[i] || 0); if (d) return d; } return (a.p.lista || 0) - (b.p.lista || 0); }).map(function (x) { return x.p; }); };
      if (todosBien && orden.length > 1 && !COLOR_APARTE[vars[0].grupo]) salen.push({ vars: orden.reduce(function (r, id) { return r.concat(juntar(porColor[id])); }, []), colores: orden });
      else orden.forEach(function (id) {
        if (sirve(porColor[id])) salen.push({ vars: juntar(porColor[id]), colores: orden.length > 1 && todosBien ? orden : [], hermanos: orden.length > 1 && todosBien ? vars : null });
        else porColor[id].forEach(function (p) { salen.push({ vars: [p], colores: [] }); });
      });
    });
    salen.forEach(function (a) { a.m = m; a.grupo = a.vars[0].grupo; a.sub = subDe(a.vars[0]); a.p = a.vars[0]; a.v = Math.max.apply(null, a.vars.map(function (p) { return p.v || 0; })); a.top = a.vars.some(function (p) { return p.top; }); a.p = a.pref = preferida(a.vars); });   // v: qué tan pedido es, 0 a 9
    return salen;
  }

  /* Artículos que acompañan a uno (27/12/2026): los reales de VAN_CON, con stock y precio; primero los más pedidos.
     Los usan el detalle y el aviso de «Agregado». no: códigos que no van (lo que ya está en el carrito). */
  var TODOS = null;
  function todos() {
    if (!TODOS) { TODOS = []; ((window.DONCOCO_BLACKCOCO || {}).marcas || []).forEach(function (m) { if (window.DONCOCO_VIGENTE && !window.DONCOCO_VIGENTE(m.desde || null, m.hasta || null)) return; agrupar(m).forEach(function (a) { TODOS.push(a); }); }); }
    return TODOS;
  }
  function porCodigo(c) { return todos().filter(function (a) { return a.vars.some(function (q) { return q.codigo === c; }); })[0]; }
  function vaCon(p, m, n, no) {
    var suyo = /soldador (electrico )?(tipo lapiz|recto|estano)|estano/.test(normal(p.nombre)) ? 'soldador-estano' : subDe(p).id, reglas = VAN_CON[suyo] || [], usados = {}, sale = [], yo = porCodigo(p.codigo); no = no || {};
    var colas = reglas.filter(function (r) { return r !== 'bateria' || p.grupo !== 'elec'; }).map(function (r) {   // a una herramienta con cable no se le ofrece batería
      var c = r.split(':'), re = c[1] ? new RegExp(c[1]) : null;
      return todos().filter(function (a) {
        if (a === yo || a.sub.id !== c[0] || (c[0] === 'bateria' && a.m !== m)) return false;
        var q = a.p; if (q.stock === 0 || q.pedido || q.conf || (!q.foto && !re) || no[q.codigo] || !precioDe(q, a.m).n) return false;
        return !re || re.test(normal(q.nombre) + ' ');
      }).sort(function (x, y) { return (y.p.foto ? 1 : 0) - (x.p.foto ? 1 : 0) || (y.p.v || 0) - (x.p.v || 0) || (x.m === m ? 0 : 1) - (y.m === m ? 0 : 1) || precioDe(x.p, x.m).n - precioDe(y.p, y.m).n; });
    });
    for (var k = 0; k < 3 && sale.length < n; k++) colas.forEach(function (c) { while (c.length && usados[c[0].p.codigo]) c.shift(); if (c.length && sale.length < n) { usados[c[0].p.codigo] = 1; sale.push(c.shift()); } });
    return sale;
  }
  window.DONCOCO_CATALOGO = { IGUALES: IGUALES, agrupar: agrupar, todos: todos, porCodigo: porCodigo, vaCon: vaCon, precioDe: precioDe, arido: arido, ivaDe: ivaDe, cuota: cuota, LOGOS: LOGOS, marcaVisible: marcaVisible, partes: partes, ejesDe: ejesDe, RUBROS: RUBROS, equivale: equivale, palabras: palabras, SUBS: SUBS, VAN_CON: VAN_CON, subDe: subDe, base: base, normal: normal, colorDe: colorDe, sinColor: sinColor };
})();
