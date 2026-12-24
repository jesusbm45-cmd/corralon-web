# 24/12: características por línea (DONCOCO_LINEAS) y palabras que ayudan a elegir (DONCOCO_TERMINOS). Se escriben al final de fichas.js.
# Datos: sitios oficiales de Oblak, Polacrin/Talento, Tinacos, Ferrum y Mi Pileta (24/12/2026), dichos con palabras propias. No inventar.
import json,re,os
AQUI=os.path.dirname(os.path.abspath(__file__)); R=os.path.dirname(AQUI)+'/assets/js/fichas.js'
F=json.load(open(AQUI+'/ferrum.json')); F={v[1]:v[2] for v in F.values()}
def c(x): return re.sub(r',0$','',re.sub(r'\s*(cm|CM|KG|Kg)$','',x).strip())
def san(sku,extra=()):
    d=F[sku]; o=[]
    if 'Altura / Largo' in d: o.append('Medidas: %s cm de alto × %s de ancho × %s de fondo'%(c(d['Altura / Largo']),c(d['Ancho']),c(d['Profundidad'])))
    if 'Descarga Total' in d: o.append('Descarga: %s litros%s'%(d['Descarga Total'],' (%s la parcial)'%d['Descarga Parcial'] if 'Descarga Parcial' in d else ''))
    if d.get('Material')=='Porcelana Sanitaria': o.append('Material: porcelana sanitaria')
    if d.get('Tipo Funcionamiento'): o.append('Funcionamiento: '+d['Tipo Funcionamiento'].lower())
    if d.get('Tipo De Instalación')=='Sobre columna': o.append('Se instala: sobre columna')
    if d.get('Peso'): o.append('Peso: %s kg'%c(d['Peso']))
    o+=list(extra); g=d.get('Garantia'); gm=d.get('Garantia Mecanismo')
    if g: o.append('Garantía: %s de fábrica%s'%(g,' (mecanismo, %s)'%gm if gm else ''))
    return {'c':o}
POR={'FER001':san('AND-BI-300-BL'),'FER010':san('AND-BI-100-BL'),'FER002':san('AND-CL-001-BL'),'FER004':san('AND-DP-004-BL'),'FER005':san('AND-IN-006-BL'),'FER006':san('AND-IN-010-BL'),'FER007':san('AND-LV-300-BL'),'FER009':san('AND-LV-100-BL'),'FER025':san('AND-DP-008-BL'),
 'FER011':san('BAR-BI-300-BL'),'FER012':san('BAR-BI-102-BL'),'FER013':san('BAR-CL-001-BL'),'FER014':san('BAR-LV-300-BL'),'FER015':san('BAR-LV-100-BL'),'FER016':san('BAR-IN-004-BL'),'FER017':san('BAR-IN-011-BL'),'FER018':san('BAR-DP-009-BL')}
def bacha(ext,inte,prof,sobre,acab,gal,extra=()):
    o=['Medida exterior: '+ext] if ext else []; o+=['Medida interior: '+inte,'Profundidad: '+prof,'Material: acero inoxidable AISI 304','Se instala: '+('sobre la mesada' if sobre else 'bajo la mesada')]
    if acab: o.append('Acabado: '+acab)
    return {'c':o+list(extra),'g':gal}
GAL={"BAM001": ["BAM001-2.webp", "BAM001-3.webp", "BAM001-4.webp"], "BAM004": ["BAM004-2.webp", "BAM004-3.webp", "BAM004-4.webp"], "BAM006": ["BAM006-2.webp", "BAM006-3.webp", "BAM006-4.webp"], "BAM007": ["BAM007-2.webp"], "BAM008": ["BAM008-2.webp"], "BAM009": ["BAM009-2.webp", "BAM009-3.webp", "BAM009-4.webp"], "BAM010": ["BAM010-2.webp", "BAM010-3.webp", "BAM010-4.webp"], "BAM011": ["BAM011-2.webp", "BAM011-3.webp"], "BAM013": ["BAM013-2.webp", "BAM013-3.webp", "BAM013-4.webp"], "BAM014": ["BAM014-2.webp", "BAM014-3.webp", "BAM014-4.webp"], "BAM016": ["BAM016-2.webp", "BAM016-3.webp", "BAM016-4.webp"], "BAM022": ["BAM022-2.webp", "BAM022-3.webp", "BAM022-4.webp"], "BAM003": ["BAM003-2.webp", "BAM003-3.webp", "BAM003-4.webp"]}
G=lambda cod,n: GAL[cod]
POR.update({'BAM001':bacha('78,5 × 43,5 cm','74 × 39 cm','18 cm',1,'satinado',G('BAM001',3),['Espesor: 0,7 mm']),'BAM004':bacha('40 × 40 cm','37 × 37 cm','20 cm',1,'',G('BAM004',3)),'BAM006':bacha('69 × 42 cm','64 × 37 cm','18 cm',0,'',G('BAM006',3)),
 'BAM007':bacha('42 × 32 cm','37 × 27 cm','18 cm',0,'',G('BAM007',2)),'BAM008':bacha('56 × 36 cm','52 × 32 cm','15 cm',0,'',G('BAM008',2)),'BAM009':bacha('48 × 38 cm','44 × 34 cm','15 cm',0,'',G('BAM009',3)),'BAM010':bacha('62 × 42 cm','57 × 37 cm','15 cm',0,'',G('BAM010',3)),
 'BAM011':bacha('41 × 38 cm','37 × 34 cm','15 cm',0,'',G('BAM011',3)),'BAM013':bacha('30 × 30 cm','26 × 26 cm','15 cm',1,'brillante',G('BAM013',3),['Espesor: 0,7 mm']),'BAM014':bacha('34 × 34 cm','30 × 30 cm','15 cm',1,'brillante',G('BAM014',3),['Espesor: 0,7 mm']),
 'BAM016':bacha('','40 × 29 cm','15 cm',1,'brillante',G('BAM016',3),['Espesor: 0,7 mm']),'BAM022':bacha('66,5 × 43,5 cm','60 × 37 cm','20 cm',1,'',G('BAM022',3)),'BAM003':bacha('57 × 40 cm','54 × 37 cm','20 cm',1,'',G('BAM003',3),['Trae un agujero para la grifería'])})
HOJA=['Hoja: bastidor de madera estabilizada con relleno de panal','Marco: de madera, para paredes de 15 cm']
def tek(t): return ['Terminación: '+t]+HOJA+['Contramarco: regulable, incluido (hasta 2 cm de ajuste)','Burlete: en todo el marco; aísla mejor el ruido y el aire','Cerradura: Kallay 504 con frente de acero','Bisagras: acero inoxidable','Cantos: todos protegidos','Alto: 2,00 m','Medida con marco: 75 × 203,5 cm (hoja de 0,70) u 85 × 203,5 cm (hoja de 0,80)','No se pinta ni se barniza: viene terminada','La manija de la foto no viene incluida']
L=[
 ('oblak','tekstura (blanco|grafito)',tek('melamina lisa')),
 ('oblak','tekstura',tek('melamina con textura de madera')),
 ('oblak','practika',['Terminación: foil decorativo blanco sobre MDF']+HOJA+['Cerradura: Prive 102 con frente de acero','Bisagras: zincadas','Alto: 2,00 m','Medida con marco: 75,1 × 203,5 cm (hoja de 0,70)','Vano: dejá 7 mm más por lado y arriba','No se pinta: viene terminada y se limpia fácil','La manija de la foto no viene incluida']),
 ('polacrin','latex premium',['Rinde: 10 a 12 m² por litro y por mano','Terminación: mate','Uso: interior y exterior','Cubre muy bien y aguanta la intemperie']),
 ('polacrin','triple accion',['Rinde: 10 a 15 m² por litro','Uso: interior y exterior','Se aplica directo sobre el metal','Deja una película pareja y de mucha adherencia']),
 ('polacrin','revestimiento',['Rinde: 1,6 a 2 kg por m²','Uso: interior y exterior','Reemplaza al revoque fino','Flexible e impermeable al agua de lluvia','Se aplica con llana metálica; con llana plástica queda tipo travertino o rulato']),
 ('polacrin','fibrada',['Uso: techos y terrazas','Al secar forma una película elástica y transitable','Se diluye con agua; la primera mano, con 25% de agua','Aguanta sol, lluvia y granizo']),
 ('polacrin','membrana liquida en pasta',['Rinde: 1 m² por litro y por mano','Uso: losa, tejas, chapa, ladrillo, madera y fibrocemento','100% transitable','Sirve en superficies horizontales y verticales','No va sobre superficies esmaltadas']),
 ('talento','latex',['Rinde: 10 a 12 m² por litro y por mano','Terminación: mate','Uso: interior y exterior','Lavable y antihongos','No cuartea ni amarillea']),
 ('talento','enduido',['Rinde: 10 a 20 m² por litro y por mano','Uso: interior y exterior','Empareja la pared y tapa imperfecciones chicas','No sirve para rellenar pozos ni grietas','Después lleva pintura de terminación']),
 ('talento','fijador',['Rinde: 10 a 20 m² por litro y por mano','Uso: interior y exterior','Prepara la pared antes de pintar o empapelar','Empareja la absorción de las paredes nuevas']),
 ('talento','masilla',['Uso: juntas, cintas, tornillos y perfiles de placas de yeso','Rinde: entre 0,8 y 1,65 kg, según hagas juntas o toda la placa','Reemplaza al enduido en las placas']),
 ('talento','membrana liquida frentes',['Rinde: 3 m² por litro y por mano','Uso: frentes y medianeras de revoque, hormigón o ladrillo','Acompaña los movimientos de la pared','Protege de la humedad y los hongos']),
 ('talento','membrana liquida techos',['Uso: techos, terrazas, tejas, chapa, losa, ladrillo y madera','100% transitable','Para filtraciones, goteras y humedad','No va sobre superficies esmaltadas']),
 ('tinacos','tanque.*multicapa',['Capas: 4, con antibacteriana, antiadherente, filtro de luz y protección UV','Material: polietileno virgen, de una sola pieza','Incluye: flotante, aireador y brida','Tapa que no deja entrar insectos','Viene perforado de fábrica']),
 ('tinacos','cisterna',['Capas: multicapa, con una antibacteriana','Incluye: brida, aireador, válvula y flotante']),
]
T=[ # [grupos, expresión (sin acentos), texto]
 ['abe','.','Apertura: si no sabés si es derecha o izquierda, mandanos una foto del lugar por WhatsApp y te decimos.'],
 ['coc lav duc','monocomando','Monocomando: con una sola palanca manejás el caudal y la temperatura.'],
 ['coc lav duc','con transferencia','Con transferencia: pasás el agua de la lluvia al pico o al duchador.'],
 ['coc lav duc','sin transferencia','Sin transferencia: el agua sale por un solo lugar.'],
 ['coc lav duc','ceramico','Cierre cerámico: no lleva cueritos.'],
 ['coc lav duc','embutir','De embutir: el cuerpo va dentro de la pared y queda a la vista solo el comando.'],
 ['coc lav duc','exterior','Exterior: va por fuera de la pared, sin romper.'],
 ['coc','mesada','De mesada: se apoya en la mesada o en la bacha.'],
 ['coc lav','pared','De pared: las conexiones salen de la pared.'],
 ['coc','extraible','Rociador extraíble: el pico se saca y llega a toda la bacha.'],
 ['lav','(pico alto|\\balt[ao]\\b)','Alta: para usar con bachas de apoyo.'],
 ['coc lav duc san','(temporizad|\\bpress\\b|cierre automatico)','Temporizada: se corta sola. Ideal para baños de uso público.'],
 ['coc lav duc','\\babs\\b','ABS: plástico resistente, más liviano y económico que el metal.'],
 ['san','inodoro largo','Inodoro largo: lleva el depósito (mochila) apoyado encima.'],
 ['san','inodoro corto','Inodoro corto: va con depósito de colgar o de embutir en la pared.'],
 ['san','(1 agujero|1ag)','1 agujero: para grifería monocomando.'],
 ['san','3 agujeros','3 agujeros: para grifería de llaves separadas.'],
 ['san','deposito (de )?(apoyar|apoyo)','De apoyar: va encima del inodoro largo.'],
 ['san','deposito de colgar','De colgar: va en la pared, con inodoro corto.'],
 ['san','doble descarga','Doble descarga: elegís media o completa y gastás menos agua.'],
 ['inal elec','brushless','Brushless: motor sin carbones. Le saca más a la batería y dura más.'],
 ['inal elec','percutor','Percutor: además de girar, golpea. Sirve para perforar pared.'],
 ['inal elec','sds','SDS Plus: encastre rápido de mechas para rotomartillo.'],
 ['chap','cincalum','Cincalum: acero recubierto con aluminio y zinc.'],
 ['chap','n° ?2[57]','Espesor: la N° 25 es más gruesa que la N° 27.'],
 ['luz','^cable (1|unipolar)','Guía rápida: 1,5 mm para luces, 2,5 mm para tomas, 4 o 6 mm para aire o termotanque. Lo define tu electricista.'],
 ['lad','vigueta','El largo de la vigueta y el cálculo de la losa los define tu profesional.'],
]
s=open(R).read(); i=s.find('\n/* 24/12: características por línea'); s=(s[:i] if i>0 else s).rstrip()+'\n'
def js(l): return '{m:%s,re:/%s/,c:%s}'%(json.dumps(l[0]),l[1],json.dumps(l[2],ensure_ascii=False))
s+='\n/* 24/12: características por línea, para los artículos que no tienen ficha propia. m: marca · re: sobre el nombre sin acentos · c: características.\n   Datos de los sitios oficiales de cada marca, con palabras propias. No inventar ni nombrar la fuente. Generador: .herramientas/lineas.py */\n'
s+='window.DONCOCO_LINEAS = [\n '+',\n '.join(js(l) for l in L)+'\n];\n'
s+='/* Palabras del nombre que ayudan a elegir («Para elegir bien» en el detalle): [grupos, expresión, texto] */\nwindow.DONCOCO_TERMINOS = [\n '+',\n '.join('[%s,/%s/,%s]'%(json.dumps(g),e,json.dumps(t,ensure_ascii=False)) for g,e,t in T)+'\n];\n'
s+='/* Fichas por código sumadas el 24/12 (sanitarios Ferrum y bachas Mi Pileta); g: más fotos */\nObject.assign(window.DONCOCO_FICHAS, '+json.dumps(POR,ensure_ascii=False,separators=(',',':')).replace('},"','},\n "')+');\n'
open(R,'w').write(s); print(len(s))
