/* ==========================================================
   Don Coco — Black Coco (jueves 26 al sábado 28/11/2026): precios por marca
   ÚNICA fuente de los artículos de black-coco.html (la arma black-coco.js).

   Precios: Lista consumidor final de PalJet (Casablanca, Ferrum, Capea y Mi Pileta: web service, 19/12/2026), consultada el 15/12/2026 (Inventario › Lista de precios - Consulta).
   El 25/11 subieron Jadever y TOTAL (+2,19 %); Lusqtoff con 2 cambios sueltos; Mozart y FV sin cambios.
   Stock: Inventario › Stock › Existencias de artículos (Disponible sumando depósitos), 25/11/2026.
   "lista" = precio de lista (precio final con IVA) · "contado" = contado o transferencia.
   - Jadever, Lusqtoff y Mozart: todos los artículos de la marca con precio, contado con el 23% de Black Coco.
     No entran los que en PalJet ya figuran como LIQUIDACION (para no sumar dos descuentos).
   - TOTAL y FV: solo los artículos en LIQUIDACION, contado o transferencia (lista −17,35 %), hasta agotar stock.
   Van con centavos tal cual el sistema: el sitio los redondea a pesos.

   "contado_normal" = contado o transferencia fuera del evento (lista −17,35 %): es el que muestra precios.html desde el 29/11.
   "destacado" (0 a 11) = los 12 de cada marca que van arriba con foto, en ese orden.
   "vidriera" (0 a 7) = los 8 de las 5 marcas que muestra el inicio, en ese orden (los más atractivos por precio).
   "foto" = assets/img/black-coco/<CÓDIGO>.webp, cuadrada de 800 px. Fotos oficiales de cada marca. Nada de IA.
   En la web van solo los que tienen foto, cuestan $5.000 o más de contado y tienen stock (decisión del 22/11).
   Los que quedan afuera se listan en bc_fuera_web_<marca>.txt (carpeta de trabajo, no se publica).
   Rubros nuevos (desde el 29/11, solo en precios.html): Polacrin, Talento, Megaflex, Tinacos, Peirano y Roca, tipo "contado"
   (lista × 0,8265, sin %), Lista consumidor final de PalJet al 23/11/2026. Los agrega /home/claude/hist/gen_rubros.py,
   que se corre después de gen_bc_datos.py. "desde" = fecha en que aparece la marca.
   ========================================================== */
window.DONCOCO_BLACKCOCO = {
 "promo": {
  "nombre": "Black Coco",
  "fechas": "Jueves 26 al sábado 28 de noviembre"
 },
 "grupos": [
  {
   "id": "inal",
   "nombre": "Inalámbricas"
  },
  {
   "id": "elec",
   "nombre": "Eléctricas"
  },
  {
   "id": "sold",
   "nombre": "Soldadura y protección"
  },
  {
   "id": "jar",
   "nombre": "Jardín"
  },
  {
   "id": "agua",
   "nombre": "Bombas, agua e hidrolavado"
  },
  {
   "id": "man",
   "nombre": "Manuales y medición"
  },
  {
   "id": "coc",
   "nombre": "Grifería de cocina"
  },
  {
   "id": "lav",
   "nombre": "Grifería de lavatorio y bidet"
  },
  {
   "id": "duc",
   "nombre": "Duchas y sets"
  },
  {
   "id": "acb",
   "nombre": "Accesorios de baño"
  },
  {
   "id": "caj",
   "nombre": "Cajas y bolsos"
  },
  {
   "id": "cons",
   "nombre": "Discos, cepillos y consumibles"
  },
  {
   "id": "cand",
   "nombre": "Candados"
  },
  {
   "id": "hog",
   "nombre": "Hogar y camping"
  },
  {
   "id": "bat",
   "nombre": "Baterías y cargadores"
  },
  {
   "id": "pint",
   "nombre": "Pinturas, esmaltes y enduidos"
  },
  {
   "id": "imp",
   "nombre": "Membranas e impermeabilizantes"
  },
  {
   "id": "tan",
   "nombre": "Tanques y cisternas"
  },
  {
   "id": "agro",
   "nombre": "Tanques agroindustriales"
  },
  {
   "id": "sept",
   "nombre": "Cámaras sépticas"
  },
  {
   "id": "san",
   "nombre": "Sanitarios"
  },
  {
   "id": "abe",
   "nombre": "Puertas placa"
  },
  {
   "id": "cielo",
   "nombre": "Cielorrasos de PVC"
  },
  {
   "id": "bio",
   "nombre": "Biodigestores"
  },
  {
   "id": "bach",
   "nombre": "Bachas de acero inoxidable"
  },
  {
   "id": "fus",
   "nombre": "Agua fría y caliente: fusión, roscado y válvulas"
  },
  {
   "id": "des",
   "nombre": "Desagües, rejillas y cámaras"
  },
  {
   "id": "pluv",
   "nombre": "Canaletas y zinguería"
  },
  {
   "id": "rep",
   "nombre": "Repuestos de depósito y flotantes"
  },
  {
   "id": "can",
   "nombre": "Canillas"
  },
  {
   "id": "term",
   "nombre": "Termotanques, calefones y duchas"
  }
 ],
 "marcas": [
  {
   "id": "jadever",
   "nombre": "Jadever",
   "rubro": "Herramientas",
   "tipo": "23",
   "chip": "23% OFF",
   "rotulo": "Contado o transf. · 23% OFF",
   "pres": "Lista consumidor final de PalJet al 15/12/2026",
   "productos": [
    {
     "codigo": "FCJ002",
     "nombre": "Cepillo copa trenzado acerado 75 mm",
     "detalle": "",
     "grupo": "cons",
     "lista": 8693.52,
     "contado": 6694.01,
     "contado_normal": 7185.2,
     "foto": "FCJ002.webp"
    },
    {
     "codigo": "FCP009",
     "nombre": "Cepillo copa ondulado bronceado 100 mm",
     "detalle": "",
     "grupo": "cons",
     "lista": 10173.27,
     "contado": 7833.42,
     "contado_normal": 8408.21,
     "foto": "FCP009.webp"
    },
    {
     "codigo": "FCP010",
     "nombre": "Cepillo copa ondulado bronceado 75 mm",
     "detalle": "",
     "grupo": "cons",
     "lista": 7375.62,
     "contado": 5679.22,
     "contado_normal": 6095.94,
     "foto": "FCP010.webp"
    },
    {
     "codigo": "FCJ001",
     "nombre": "Cepillo copa trenzado acerado 100 mm",
     "detalle": "",
     "grupo": "cons",
     "lista": 11907.35,
     "contado": 9168.66,
     "contado_normal": 9841.43,
     "foto": "FCJ001.webp"
    },
    {
     "codigo": "FPJ001",
     "nombre": "Kit de cepillos copa de alambre para taladro 5 piezas",
     "detalle": "",
     "grupo": "cons",
     "lista": 13958.86,
     "contado": 10748.32,
     "contado_normal": 11537.0,
     "foto": "FPJ001.webp"
    },
    {
     "codigo": "FEH002",
     "nombre": "Espátula para panel yeso 200 mm",
     "detalle": "",
     "grupo": "man",
     "lista": 8625.6,
     "contado": 6641.71,
     "contado_normal": 7129.05,
     "foto": "FEH002.webp"
    },
    {
     "codigo": "HCO002",
     "nombre": "Candado aro largo de 50 mm",
     "detalle": "",
     "grupo": "cand",
     "lista": 20483.82,
     "contado": 15772.54,
     "contado_normal": 16929.87,
     "foto": "HCO002.webp"
    },
    {
     "codigo": "HCO001",
     "nombre": "Candado aro largo de 40 mm",
     "detalle": "",
     "grupo": "cand",
     "lista": 13634.2,
     "contado": 10498.34,
     "contado_normal": 11268.67,
     "foto": "HCO001.webp"
    },
    {
     "codigo": "HCO007",
     "nombre": "Candado latón bronceado 50 mm",
     "detalle": "",
     "grupo": "cand",
     "lista": 19226.61,
     "contado": 14804.5,
     "contado_normal": 15890.79,
     "foto": "HCO007.webp"
    },
    {
     "codigo": "HCO008",
     "nombre": "Candado latón bronceado 60 mm",
     "detalle": "",
     "grupo": "cand",
     "lista": 26943.27,
     "contado": 20746.31,
     "contado_normal": 22268.6,
     "foto": "HCO008.webp"
    },
    {
     "codigo": "CNJ001",
     "nombre": "Candado de hierro para exterior funda goma 45 mm",
     "detalle": "",
     "grupo": "cand",
     "lista": 11994.05,
     "contado": 9235.42,
     "contado_normal": 9913.08,
     "foto": "CNJ001.webp"
    },
    {
     "codigo": "CNJ002",
     "nombre": "Candado de hierro para exterior funda goma 70 mm",
     "detalle": "",
     "grupo": "cand",
     "lista": 20137.0,
     "contado": 15505.5,
     "contado_normal": 16643.23,
     "foto": "CNJ002.webp"
    },
    {
     "codigo": "FLJ001",
     "nombre": "Linterna recargable batería Li-ion 1500 mAh 4 h",
     "detalle": "",
     "grupo": "hog",
     "lista": 65046.06,
     "contado": 50085.46,
     "contado_normal": 53760.56,
     "foto": "FLJ001.webp"
    },
    {
     "codigo": "ADH081",
     "nombre": "Pack silicona barra gruesa x 7 unidades",
     "detalle": "",
     "grupo": "cons",
     "lista": 6743.64,
     "contado": 5192.61,
     "contado_normal": 5573.62,
     "foto": "ADH081.webp"
    },
    {
     "codigo": "HXM001",
     "nombre": "Motosierra 16\"",
     "detalle": "1,8 kW · Motor 2T",
     "grupo": "jar",
     "lista": 326106.55,
     "contado": 251102.05,
     "destacado": 8,
     "foto": "HXM001.webp",
     "contado_normal": 269527.07
    },
    {
     "codigo": "HXM002",
     "nombre": "Motosierra Oregon cilindrada 1,8 kW · 18\" motor 2T",
     "detalle": "",
     "grupo": "jar",
     "lista": 434249.41,
     "contado": 334372.04,
     "contado_normal": 358907.14,
     "foto": "HXM002.webp"
    },
    {
     "codigo": "HAJ001",
     "nombre": "Amoladora angular 1800 W 180 mm",
     "detalle": "",
     "grupo": "elec",
     "lista": 298856.75,
     "contado": 230119.7,
     "contado_normal": 247005.11,
     "foto": "HAJ001.webp"
    },
    {
     "codigo": "HEG002",
     "nombre": "Amoladora angular 710 W 115 mm",
     "detalle": "",
     "grupo": "elec",
     "lista": 112092.48,
     "contado": 86311.2,
     "contado_normal": 92644.43,
     "foto": "HEG002.webp"
    },
    {
     "codigo": "HSJ001",
     "nombre": "Aspiradora 1200 W",
     "detalle": "25 litros",
     "grupo": "elec",
     "lista": 297177.97,
     "contado": 228827.04,
     "destacado": 10,
     "foto": "HSJ001.webp",
     "contado_normal": 245617.59
    },
    {
     "codigo": "HSJ002",
     "nombre": "Aspiradora 1600 W 1,8 L",
     "detalle": "",
     "grupo": "elec",
     "lista": 309063.64,
     "contado": 237979.0,
     "contado_normal": 255441.1,
     "foto": "HSJ002.webp"
    },
    {
     "codigo": "IOJ001",
     "nombre": "Bordeadora 350 W",
     "detalle": "250 mm · Eje telescópico",
     "grupo": "jar",
     "lista": 113184.85,
     "contado": 87152.33,
     "destacado": 9,
     "foto": "IOJ001.webp",
     "contado_normal": 93547.27
    },
    {
     "codigo": "HCJ001",
     "nombre": "Lijadora de banda 920 W",
     "detalle": "",
     "grupo": "elec",
     "lista": 236759.73,
     "contado": 182305.0,
     "contado_normal": 195681.92,
     "foto": "HCJ001.webp"
    },
    {
     "codigo": "HPJ001",
     "nombre": "Pistola pintar 550 W · 0,1-0,2 bar · 700 ml/min · 800 ml",
     "detalle": "",
     "grupo": "elec",
     "lista": 118372.86,
     "contado": 91147.1,
     "contado_normal": 97835.17,
     "foto": "HPJ001.webp"
    },
    {
     "codigo": "HPJ002",
     "nombre": "Pistola pintar 450 W · 0,1-0,2 bar · 700 ml/min · 800 ml",
     "detalle": "",
     "grupo": "elec",
     "lista": 94305.93,
     "contado": 72615.57,
     "contado_normal": 77943.85,
     "foto": "HPJ002.webp"
    },
    {
     "codigo": "HLJ001",
     "nombre": "Lijadora de palma 240 W · 110 x 100 mm",
     "detalle": "",
     "grupo": "elec",
     "lista": 157674.84,
     "contado": 121409.63,
     "contado_normal": 130318.25,
     "foto": "HLJ001.webp"
    },
    {
     "codigo": "HLJ002",
     "nombre": "Lijadora orbital 320 W · 180 x 90 mm",
     "detalle": "",
     "grupo": "elec",
     "lista": 136576.87,
     "contado": 105164.19,
     "contado_normal": 112880.78,
     "foto": "HLJ002.webp"
    },
    {
     "codigo": "HMJ001",
     "nombre": "Mezclador 1200 W",
     "detalle": "",
     "grupo": "elec",
     "lista": 339717.12,
     "contado": 261582.18,
     "destacado": 5,
     "foto": "HMJ001.webp",
     "contado_normal": 280776.2
    },
    {
     "codigo": "HIJ001",
     "nombre": "Pistola de calor 2000 W 50-600°C",
     "detalle": "",
     "grupo": "elec",
     "lista": 154236.79,
     "contado": 118762.33,
     "contado_normal": 127476.71,
     "foto": "HIJ001.webp"
    },
    {
     "codigo": "HIJ002",
     "nombre": "Pistola de calor 1800 W 480-560°C",
     "detalle": "",
     "grupo": "elec",
     "lista": 67326.84,
     "contado": 51841.67,
     "contado_normal": 55645.63,
     "foto": "HIJ002.webp"
    },
    {
     "codigo": "HKJ001",
     "nombre": "Pistola encoladora silicona barra gruesa 45 W",
     "detalle": "",
     "grupo": "elec",
     "lista": 41220.53,
     "contado": 31739.81,
     "contado_normal": 34068.77,
     "foto": "HKJ001.webp"
    },
    {
     "codigo": "HRJ002",
     "nombre": "Rotomartillo SDS Plus 800 W",
     "detalle": "2,5 J · Mandril intercambiable",
     "grupo": "elec",
     "lista": 204944.49,
     "contado": 157807.26,
     "destacado": 3,
     "foto": "HRJ002.webp",
     "contado_normal": 169386.62
    },
    {
     "codigo": "HRJ003",
     "nombre": "Rotomartillo 1050 W 4,5 J SDS Plus",
     "detalle": "",
     "grupo": "elec",
     "lista": 222248.65,
     "contado": 171131.46,
     "contado_normal": 183688.51,
     "foto": "HRJ003.webp"
    },
    {
     "codigo": "HRJ004",
     "nombre": "Rotomartillo SDS Plus 1500 W",
     "detalle": "5,5 J",
     "grupo": "elec",
     "lista": 268321.57,
     "contado": 206607.61,
     "destacado": 2,
     "foto": "HRJ004.webp",
     "contado_normal": 221767.78
    },
    {
     "codigo": "HRJ005",
     "nombre": "Rotomartillo 1600 W 10 J SDS Plus",
     "detalle": "",
     "grupo": "elec",
     "lista": 422623.79,
     "contado": 325420.32,
     "contado_normal": 349298.56,
     "foto": "HRJ005.webp"
    },
    {
     "codigo": "HRJ001",
     "nombre": "Rotomartillo 800 W 2,5 J SDS Plus",
     "detalle": "",
     "grupo": "elec",
     "lista": 177083.0,
     "contado": 136353.91,
     "contado_normal": 146359.1,
     "foto": "HRJ001.webp"
    },
    {
     "codigo": "HNJ001",
     "nombre": "Sierra ingletadora 1200 W 6000 rpm 255 x 25,4 mm",
     "detalle": "",
     "grupo": "elec",
     "lista": 452448.29,
     "contado": 348385.18,
     "contado_normal": 373948.51,
     "foto": "HNJ001.webp"
    },
    {
     "codigo": "HNJ002",
     "nombre": "Sierra ingletadora 1400 W 5000 rpm 210 x 25,4 mm",
     "detalle": "",
     "grupo": "elec",
     "lista": 321223.77,
     "contado": 247342.3,
     "contado_normal": 265491.44,
     "foto": "HNJ002.webp"
    },
    {
     "codigo": "HOJ002",
     "nombre": "Soldadora inverter MMA 20-160 A",
     "detalle": "Electrodos de 1,6 a 4 mm",
     "grupo": "sold",
     "lista": 376697.4,
     "contado": 290057.0,
     "destacado": 4,
     "foto": "HOJ002.webp",
     "contado_normal": 311340.41
    },
    {
     "codigo": "HJE001",
     "nombre": "Soldador eléctrico recto 60 W",
     "detalle": "",
     "grupo": "sold",
     "lista": 18636.16,
     "contado": 14349.84,
     "contado_normal": 15402.79,
     "foto": "HJE001.webp"
    },
    {
     "codigo": "ESJ001",
     "nombre": "Soplador 600 W",
     "detalle": "",
     "grupo": "jar",
     "lista": 75030.49,
     "contado": 57773.48,
     "contado_normal": 62012.71,
     "foto": "ESJ001.webp"
    },
    {
     "codigo": "TAL001",
     "nombre": "Taladro percutor 13 mm 850 W",
     "detalle": "",
     "grupo": "elec",
     "lista": 112736.78,
     "contado": 86807.32,
     "contado_normal": 93176.94,
     "foto": "TAL001.webp"
    },
    {
     "codigo": "IAJ001",
     "nombre": "Amoladora brushless 20 V (850 W) 115 mm con batería 4 Ah, cargador y maletín",
     "detalle": "",
     "grupo": "inal",
     "lista": 262243.48,
     "contado": 201927.49,
     "contado_normal": 216744.23,
     "foto": "IAJ001.webp"
    },
    {
     "codigo": "ITJ001",
     "nombre": "Atornillador durlero brushless 20 V",
     "detalle": "",
     "grupo": "inal",
     "lista": 227543.82,
     "contado": 175208.74,
     "contado_normal": 188064.97,
     "foto": "ITJ001.webp"
    },
    {
     "codigo": "IJT001",
     "nombre": "Batería Li-ion 20 V 4,0 Ah",
     "detalle": "",
     "grupo": "bat",
     "lista": 110945.0,
     "contado": 85427.65,
     "contado_normal": 91696.05,
     "foto": "IJT001.webp"
    },
    {
     "codigo": "IBJ001",
     "nombre": "Bordeadora 20 V · 300 mm con cargador y batería 2 Ah",
     "detalle": "",
     "grupo": "inal",
     "lista": 254963.96,
     "contado": 196322.24,
     "contado_normal": 210727.71,
     "foto": "IBJ001.webp"
    },
    {
     "codigo": "ICT007",
     "nombre": "Cargador de batería P20S 20 V 4,0 Ah",
     "detalle": "",
     "grupo": "bat",
     "lista": 57838.79,
     "contado": 44535.87,
     "contado_normal": 47803.76,
     "foto": "ICT007.webp"
    },
    {
     "codigo": "ICJ001",
     "nombre": "Clavadora 20 V",
     "detalle": "",
     "grupo": "inal",
     "lista": 401421.47,
     "contado": 309094.53,
     "contado_normal": 331774.84,
     "foto": "ICJ001.webp"
    },
    {
     "codigo": "IXJ001",
     "nombre": "Cortacerco inalámbrico 20 V · 480 mm con batería y cargador",
     "detalle": "",
     "grupo": "inal",
     "lista": 232261.63,
     "contado": 178841.46,
     "contado_normal": 191964.24,
     "foto": "IXJ001.webp"
    },
    {
     "codigo": "IKJ001",
     "nombre": "Caja de herramientas 119 piezas + taladro atornillador 20 V",
     "detalle": "",
     "grupo": "inal",
     "lista": 373983.26,
     "contado": 287967.11,
     "contado_normal": 309097.16,
     "foto": "IKJ001.webp"
    },
    {
     "codigo": "ILJ001",
     "nombre": "Lava tapizados 12 V · 90 W",
     "detalle": "",
     "grupo": "inal",
     "lista": 301206.09,
     "contado": 231928.69,
     "contado_normal": 248946.83,
     "foto": "ILJ001.webp"
    },
    {
     "codigo": "IRJ001",
     "nombre": "Lijadora roto orbital brushless 20 V 125 mm",
     "detalle": "",
     "grupo": "inal",
     "lista": 194361.47,
     "contado": 149658.33,
     "contado_normal": 160639.76,
     "foto": "IRJ001.webp"
    },
    {
     "codigo": "IRJ002",
     "nombre": "Lijadora orbital de palma 20 V",
     "detalle": "",
     "grupo": "inal",
     "lista": 127581.33,
     "contado": 98237.63,
     "contado_normal": 105445.97,
     "foto": "IRJ002.webp"
    },
    {
     "codigo": "IRJ003",
     "nombre": "Lijadora orbital 20 V · 110 x 100 mm",
     "detalle": "",
     "grupo": "inal",
     "lista": 121566.24,
     "contado": 93606.0,
     "contado_normal": 100474.49,
     "foto": "IRJ003.webp"
    },
    {
     "codigo": "IMJ001",
     "nombre": "Medidor de distancia láser · 100 m",
     "detalle": "",
     "grupo": "man",
     "lista": 96277.57,
     "contado": 74133.73,
     "contado_normal": 79573.41,
     "foto": "IMJ001.webp"
    },
    {
     "codigo": "NCJ001",
     "nombre": "Compresor de aire para auto 20 V · 150 PSI/10,5 bar",
     "detalle": "",
     "grupo": "inal",
     "lista": 89016.11,
     "contado": 68542.41,
     "contado_normal": 73571.82,
     "foto": "NCJ001.webp"
    },
    {
     "codigo": "NMJ001",
     "nombre": "Multiherramienta 20 V 5000-20000 rpm",
     "detalle": "",
     "grupo": "inal",
     "lista": 141833.3,
     "contado": 109211.65,
     "contado_normal": 117225.23,
     "foto": "NMJ001.webp"
    },
    {
     "codigo": "NNJ001",
     "nombre": "Nivel láser verde 30 m",
     "detalle": "Pilas AA",
     "grupo": "man",
     "lista": 135315.49,
     "contado": 104192.93,
     "destacado": 7,
     "foto": "NNJ001.webp",
     "contado_normal": 111838.25
    },
    {
     "codigo": "NRJ001",
     "nombre": "Rotomartillo brushless 20 V 2 J SDS Plus con batería 3 Ah y cargador",
     "detalle": "",
     "grupo": "inal",
     "lista": 299564.72,
     "contado": 230664.83,
     "contado_normal": 247590.25,
     "foto": "NRJ001.webp"
    },
    {
     "codigo": "NRJ002",
     "nombre": "Rotomartillo inalámbrico SDS Plus",
     "detalle": "20 V · Brushless · 4,5 J",
     "grupo": "inal",
     "lista": 292207.56,
     "contado": 224999.81,
     "destacado": 1,
     "foto": "NRJ002.webp",
     "contado_normal": 241509.55
    },
    {
     "codigo": "SAH001",
     "nombre": "Soplador aspirador 20 V",
     "detalle": "",
     "grupo": "inal",
     "lista": 64337.52,
     "contado": 49539.89,
     "contado_normal": 53174.95,
     "foto": "SAH001.webp"
    },
    {
     "codigo": "NTJ001",
     "nombre": "Taladro percutor inalámbrico 20 V",
     "detalle": "Brushless · 52 Nm · 2 baterías + cargador",
     "grupo": "inal",
     "lista": 262893.76,
     "contado": 202428.19,
     "destacado": 0,
     "foto": "NTJ001.webp",
     "contado_normal": 217281.69,
     "vidriera": 2
    },
    {
     "codigo": "HAS001",
     "nombre": "Arco de sierra para troncos 53 cm",
     "detalle": "",
     "grupo": "jar",
     "lista": 18704.65,
     "contado": 14402.57,
     "contado_normal": 15459.39,
     "foto": "HAS001.webp"
    },
    {
     "codigo": "HAS003",
     "nombre": "Sierra de mano 6",
     "detalle": "",
     "grupo": "man",
     "lista": 9454.2,
     "contado": 7279.73,
     "contado_normal": 7813.89,
     "foto": "HAS003.webp"
    },
    {
     "codigo": "HAS005",
     "nombre": "Sierra de podar 11",
     "detalle": "",
     "grupo": "jar",
     "lista": 17685.88,
     "contado": 13618.13,
     "contado_normal": 14617.38,
     "foto": "HAS005.webp"
    },
    {
     "codigo": "HZD003",
     "nombre": "Azada de mano jardinería 245 mm",
     "detalle": "",
     "grupo": "jar",
     "lista": 7966.8,
     "contado": 6134.44,
     "contado_normal": 6584.57,
     "foto": "HZD003.webp"
    },
    {
     "codigo": "MOT007",
     "nombre": "Bolsa para herramientas 16\" · 41 x 23 x 33 cm",
     "detalle": "",
     "grupo": "caj",
     "lista": 64865.43,
     "contado": 49946.38,
     "contado_normal": 53611.28,
     "foto": "MOT007.webp"
    },
    {
     "codigo": "MOT008",
     "nombre": "Bolso para herramientas 19\"",
     "detalle": "",
     "grupo": "caj",
     "lista": 48373.61,
     "contado": 37247.68,
     "contado_normal": 39980.79,
     "foto": "MOT008.webp"
    },
    {
     "codigo": "HCH004",
     "nombre": "Caja de herramienta metálica 404 x 205 x 160 mm",
     "detalle": "",
     "grupo": "caj",
     "lista": 89467.69,
     "contado": 68890.12,
     "contado_normal": 73945.05,
     "foto": "HCH004.webp"
    },
    {
     "codigo": "HCH005",
     "nombre": "Caja herramienta plástico reforzado hebilla metálica 15,5\"",
     "detalle": "",
     "grupo": "caj",
     "lista": 61668.22,
     "contado": 47484.53,
     "contado_normal": 50968.78,
     "foto": "HCH005.webp"
    },
    {
     "codigo": "HCH006",
     "nombre": "Caja de herramientas 18,5\"",
     "detalle": "Plástico reforzado · Hebilla metálica",
     "grupo": "caj",
     "lista": 88311.64,
     "contado": 67999.96,
     "destacado": 11,
     "foto": "HCH006.webp",
     "contado_normal": 72989.57
    },
    {
     "codigo": "HCH007",
     "nombre": "Caja herramienta plástico hebilla metálica 16\"",
     "detalle": "",
     "grupo": "caj",
     "lista": 45230.59,
     "contado": 34827.56,
     "contado_normal": 37383.08,
     "foto": "HCH007.webp"
    },
    {
     "codigo": "HRO001",
     "nombre": "Cortavidrios de alta resistencia",
     "detalle": "",
     "grupo": "man",
     "lista": 9698.71,
     "contado": 7468.01,
     "contado_normal": 8015.99,
     "foto": "HRO001.webp"
    },
    {
     "codigo": "HCB002",
     "nombre": "Cortadora de cerámicos 60 cm",
     "detalle": "",
     "grupo": "man",
     "lista": 87702.52,
     "contado": 67530.94,
     "contado_normal": 72486.13,
     "foto": "HCB002.webp"
    },
    {
     "codigo": "HRH003",
     "nombre": "Cortafierro 19 x 305 mm con recubrimiento",
     "detalle": "",
     "grupo": "man",
     "lista": 13221.4,
     "contado": 10180.47,
     "contado_normal": 10927.48,
     "foto": "HRH003.webp"
    },
    {
     "codigo": "HTM003",
     "nombre": "Cortaperno 12",
     "detalle": "",
     "grupo": "man",
     "lista": 22657.49,
     "contado": 17446.26,
     "contado_normal": 18726.41,
     "foto": "HTM003.webp"
    },
    {
     "codigo": "MDJ001",
     "nombre": "Kit de destornilladores · 4 piezas estándar",
     "detalle": "",
     "grupo": "man",
     "lista": 13460.8,
     "contado": 10364.82,
     "contado_normal": 11125.35,
     "foto": "MDJ001.webp"
    },
    {
     "codigo": "MDJ002",
     "nombre": "Kit de destornilladores · 6 piezas estándar",
     "detalle": "",
     "grupo": "man",
     "lista": 20093.65,
     "contado": 15472.11,
     "contado_normal": 16607.4,
     "foto": "MDJ002.webp"
    },
    {
     "codigo": "MDJ003",
     "nombre": "Kit de destornilladores · 4 piezas acero Cr-V",
     "detalle": "",
     "grupo": "man",
     "lista": 10314.16,
     "contado": 7941.91,
     "contado_normal": 8524.65,
     "foto": "MDJ003.webp"
    },
    {
     "codigo": "MDJ004",
     "nombre": "Kit de destornilladores · 6 piezas acero Cr-V",
     "detalle": "",
     "grupo": "man",
     "lista": 14089.4,
     "contado": 10848.83,
     "contado_normal": 11644.89,
     "foto": "MDJ004.webp"
    },
    {
     "codigo": "MDJ005",
     "nombre": "Destornillador de 12 piezas",
     "detalle": "",
     "grupo": "man",
     "lista": 7026.64,
     "contado": 5410.51,
     "contado_normal": 5807.52,
     "foto": "MDJ005.webp"
    },
    {
     "codigo": "FDA005",
     "nombre": "Disco diamantado turbo 115 mm",
     "detalle": "",
     "grupo": "cons",
     "lista": 6608.77,
     "contado": 5088.75,
     "contado_normal": 5462.14,
     "foto": "FDA005.webp"
    },
    {
     "codigo": "FDA006",
     "nombre": "Disco diamantado turbo 180 mm",
     "detalle": "",
     "grupo": "cons",
     "lista": 17706.88,
     "contado": 13634.3,
     "contado_normal": 14634.74,
     "foto": "FDA006.webp"
    },
    {
     "codigo": "FSP001",
     "nombre": "Disco corte sensitiva 355 x 3 mm",
     "detalle": "",
     "grupo": "cons",
     "lista": 17294.56,
     "contado": 13316.81,
     "contado_normal": 14293.95,
     "foto": "FSP001.webp"
    },
    {
     "codigo": "JPZ001",
     "nombre": "Pulverizador jardín 1.5 l",
     "detalle": "",
     "grupo": "jar",
     "lista": 15242.18,
     "contado": 11736.48,
     "contado_normal": 12597.67,
     "foto": "JPZ001.webp"
    },
    {
     "codigo": "SCL001",
     "nombre": "Capa para lluvia 125x200 cm 100% PVC",
     "detalle": "",
     "grupo": "sold",
     "lista": 23250.55,
     "contado": 17902.93,
     "contado_normal": 19216.58,
     "foto": "SCL001.webp"
    },
    {
     "codigo": "FST001",
     "nombre": "Sierra copa bimetálica 1 1/2 (38 mm)",
     "detalle": "",
     "grupo": "man",
     "lista": 15722.33,
     "contado": 12106.19,
     "contado_normal": 12994.51,
     "foto": "FST001.webp"
    },
    {
     "codigo": "FST003",
     "nombre": "Sierra copa bimetálica 2 (50 mm)",
     "detalle": "",
     "grupo": "man",
     "lista": 20383.53,
     "contado": 15695.32,
     "contado_normal": 16846.99,
     "foto": "FST003.webp"
    },
    {
     "codigo": "HTM001",
     "nombre": "Cortaperno 14",
     "detalle": "",
     "grupo": "man",
     "lista": 27086.54,
     "contado": 20856.63,
     "contado_normal": 22387.03,
     "foto": "HTM001.webp"
    },
    {
     "codigo": "HSH001",
     "nombre": "Serrucho carpintero 20",
     "detalle": "",
     "grupo": "man",
     "lista": 13264.92,
     "contado": 10213.99,
     "contado_normal": 10963.45,
     "foto": "HSH001.webp"
    },
    {
     "codigo": "HSH002",
     "nombre": "Serrucho carpintero 18",
     "detalle": "",
     "grupo": "man",
     "lista": 16535.8,
     "contado": 12732.57,
     "contado_normal": 13666.84,
     "foto": "HSH002.webp"
    },
    {
     "codigo": "HLM001",
     "nombre": "Set 3 limas para madera 200 mm",
     "detalle": "",
     "grupo": "man",
     "lista": 24654.28,
     "contado": 18983.79,
     "contado_normal": 20376.77,
     "foto": "HLM001.webp"
    },
    {
     "codigo": "HPT003",
     "nombre": "Pistola para cartucho silicona estándar",
     "detalle": "",
     "grupo": "man",
     "lista": 8464.51,
     "contado": 6517.68,
     "contado_normal": 6995.92,
     "foto": "HPT003.webp"
    },
    {
     "codigo": "HLV001",
     "nombre": "Llave ajustable 8",
     "detalle": "",
     "grupo": "man",
     "lista": 11777.0,
     "contado": 9068.28,
     "contado_normal": 9733.69,
     "foto": "HLV001.webp"
    },
    {
     "codigo": "HLV002",
     "nombre": "Llave ajustable 10",
     "detalle": "",
     "grupo": "man",
     "lista": 16789.36,
     "contado": 12927.81,
     "contado_normal": 13876.41,
     "foto": "HLV002.webp"
    },
    {
     "codigo": "HPS002",
     "nombre": "Punta hexagonal 19 x 300 con recubrimiento",
     "detalle": "",
     "grupo": "man",
     "lista": 19460.23,
     "contado": 14984.38,
     "contado_normal": 16083.88,
     "foto": "HPS002.webp"
    },
    {
     "codigo": "MOT001",
     "nombre": "Mochila para herramientas 34x17x45 cm industrial",
     "detalle": "",
     "grupo": "caj",
     "lista": 67592.99,
     "contado": 52046.6,
     "contado_normal": 55865.6,
     "foto": "MOT001.webp"
    },
    {
     "codigo": "MOT002",
     "nombre": "Cartuchera porta herramientas 3 bolsillos",
     "detalle": "",
     "grupo": "caj",
     "lista": 12957.43,
     "contado": 9977.22,
     "contado_normal": 10709.31,
     "foto": "MOT002.webp"
    },
    {
     "codigo": "MOT003",
     "nombre": "Cartuchera porta taladro",
     "detalle": "",
     "grupo": "caj",
     "lista": 27290.08,
     "contado": 21013.36,
     "contado_normal": 22555.25,
     "foto": "MOT003.webp"
    },
    {
     "codigo": "MOT004",
     "nombre": "Delantal porta herramientas 52x55 cm",
     "detalle": "",
     "grupo": "caj",
     "lista": 18879.8,
     "contado": 14537.44,
     "contado_normal": 15604.15,
     "foto": "MOT004.webp"
    },
    {
     "codigo": "HOJ001",
     "nombre": "Soldadora inverter MMA 10-160 A",
     "detalle": "Electrodos de 1,6 a 3,2 mm · Antiadherente",
     "grupo": "sold",
     "lista": 296567.13,
     "contado": 228356.69,
     "contado_normal": 245112.73,
     "foto": "HOJ001.webp"
    },
    {
     "codigo": "HOJ003",
     "nombre": "Soldadora inverter MMA 20-200 A",
     "detalle": "Electrodos de 1,6 a 4 mm · Antiadherente",
     "grupo": "sold",
     "lista": 453483.09,
     "contado": 349181.98,
     "contado_normal": 374803.77,
     "foto": "HOJ003.webp"
    },
    {
     "codigo": "ITJ002",
     "nombre": "Atornillador de impacto brushless 20 V",
     "detalle": "210 Nm · Con 2 baterías de 2 Ah, cargador y maletín",
     "grupo": "inal",
     "lista": 267590.23,
     "contado": 206044.48,
     "contado_normal": 221163.33,
     "foto": "ITJ002.webp"
    },
    {
     "codigo": "MTJ001",
     "nombre": "Llave Stillson",
     "detalle": "Para tubo de 8 a 27 mm",
     "grupo": "man",
     "lista": 11307.65,
     "contado": 8706.88,
     "contado_normal": 9345.77,
     "foto": "MTJ001.webp"
    },
    {
     "codigo": "MTJ002",
     "nombre": "Llave Stillson",
     "detalle": "Para tubo de 18 a 60 mm",
     "grupo": "man",
     "lista": 32134.67,
     "contado": 24743.7,
     "contado_normal": 26559.3,
     "foto": "MTJ002.webp"
    },
    {
     "codigo": "MPJ001",
     "nombre": "Kit pinzas y alicates 4 piezas de 6",
     "detalle": "",
     "grupo": "man",
     "lista": 31059.3,
     "contado": 23915.67,
     "contado_normal": 25670.51,
     "foto": "MPJ001.webp"
    },
    {
     "codigo": "MPJ002",
     "nombre": "Kit de pinzas mango ranurado 3 piezas 6",
     "detalle": "",
     "grupo": "man",
     "lista": 27937.96,
     "contado": 21512.24,
     "contado_normal": 23090.73,
     "foto": "MPJ002.webp"
    },
    {
     "codigo": "MPJ003",
     "nombre": "Pinza de fuerza curva CR-V 10",
     "detalle": "",
     "grupo": "man",
     "lista": 22042.08,
     "contado": 16972.4,
     "contado_normal": 18217.78,
     "foto": "MPJ003.webp"
    },
    {
     "codigo": "GCC001",
     "nombre": "Engrapadora metálica 4-14 mm",
     "detalle": "",
     "grupo": "man",
     "lista": 20440.47,
     "contado": 15739.16,
     "contado_normal": 16894.05,
     "foto": "GCC001.webp"
    },
    {
     "codigo": "HMG001",
     "nombre": "Maza 3 kg cabo fibra",
     "detalle": "",
     "grupo": "man",
     "lista": 61866.92,
     "contado": 47637.53,
     "contado_normal": 51133.01,
     "foto": "HMG001.webp"
    },
    {
     "codigo": "HLD007",
     "nombre": "Llana de yeso 230x100 mm",
     "detalle": "",
     "grupo": "man",
     "lista": 8273.78,
     "contado": 6370.82,
     "contado_normal": 6838.28,
     "foto": "HLD007.webp"
    },
    {
     "codigo": "HSH004",
     "nombre": "Serrucho costilla 12",
     "detalle": "",
     "grupo": "man",
     "lista": 13094.62,
     "contado": 10082.86,
     "contado_normal": 10822.7,
     "foto": "HSH004.webp"
    },
    {
     "codigo": "FST002",
     "nombre": "Sierra copa bimetálica 1 (25 mm)",
     "detalle": "",
     "grupo": "man",
     "lista": 11024.12,
     "contado": 8488.57,
     "contado_normal": 9111.44,
     "foto": "FST002.webp"
    },
    {
     "codigo": "HMG002",
     "nombre": "Maza 5 kg cabo fibra",
     "detalle": "",
     "grupo": "man",
     "lista": 71043.09,
     "contado": 54703.18,
     "contado_normal": 58717.11,
     "foto": "HMG002.webp"
    },
    {
     "codigo": "HTW002",
     "nombre": "Tijera corta cerco extensible 550-750 mm",
     "detalle": "",
     "grupo": "jar",
     "lista": 50500.26,
     "contado": 38885.2,
     "contado_normal": 41738.46,
     "foto": "HTW002.webp"
    },
    {
     "codigo": "HPL009",
     "nombre": "Pala pocera cabo metal corto",
     "detalle": "",
     "grupo": "jar",
     "lista": 23951.98,
     "contado": 18443.03,
     "contado_normal": 19796.32,
     "foto": "HPL009.webp"
    },
    {
     "codigo": "HPL010",
     "nombre": "Pala cuadrada cabo metal corto",
     "detalle": "",
     "grupo": "jar",
     "lista": 24891.27,
     "contado": 19166.28,
     "contado_normal": 20572.64,
     "foto": "HPL010.webp"
    },
    {
     "codigo": "HPL011",
     "nombre": "Pala corazón cabo metal corto",
     "detalle": "",
     "grupo": "jar",
     "lista": 25704.12,
     "contado": 19792.17,
     "contado_normal": 21244.46,
     "foto": "HPL011.webp"
    },
    {
     "codigo": "ERJ001",
     "nombre": "Escalera extensible de aluminio",
     "detalle": "3 tramos · Altura máxima 5,08 m",
     "grupo": "hog",
     "lista": 597832.4,
     "contado": 460330.95,
     "contado_normal": 494108.48,
     "foto": "ERJ001.webp"
    },
    {
     "codigo": "ERJ002",
     "nombre": "Escalera multipropósito andamio",
     "detalle": "Altura máxima 3,37 m",
     "grupo": "hog",
     "lista": 402126.3,
     "contado": 309637.25,
     "contado_normal": 332357.39,
     "foto": "ERJ002.webp"
    },
    {
     "codigo": "ERJ003",
     "nombre": "Escalera multipropósito andamio",
     "detalle": "Altura máxima 4,45 m",
     "grupo": "hog",
     "lista": 497958.79,
     "contado": 383428.27,
     "contado_normal": 411562.94,
     "foto": "ERJ003.webp"
    },
    {
     "codigo": "HTW003",
     "nombre": "Tijera corta cerco metálica 550 mm",
     "detalle": "",
     "grupo": "jar",
     "lista": 30939.36,
     "contado": 23823.31,
     "contado_normal": 25571.38,
     "foto": "HTW003.webp"
    },
    {
     "codigo": "MTJ003",
     "nombre": "Llave Stillson",
     "detalle": "Para tubo de 10 a 33 mm",
     "grupo": "man",
     "lista": 13421.06,
     "contado": 10334.21,
     "contado_normal": 11092.51,
     "foto": "MTJ003.webp"
    },
    {
     "codigo": "MTJ004",
     "nombre": "Llave Stillson",
     "detalle": "Para tubo de 12 a 42 mm",
     "grupo": "man",
     "lista": 19508.4,
     "contado": 15021.47,
     "contado_normal": 16123.7,
     "foto": "MTJ004.webp"
    },
    {
     "codigo": "MTJ005",
     "nombre": "Llave Stillson",
     "detalle": "Para tubo de 14 a 48 mm",
     "grupo": "man",
     "lista": 24295.18,
     "contado": 18707.29,
     "contado_normal": 20079.96,
     "foto": "MTJ005.webp"
    },
    {
     "codigo": "HRE004",
     "nombre": "Rastrillo 14 dientes con cabo 1.25 m",
     "detalle": "",
     "grupo": "jar",
     "lista": 30093.51,
     "contado": 23172.0,
     "contado_normal": 24872.28,
     "foto": "HRE004.webp"
    },
    {
     "codigo": "HRE005",
     "nombre": "Rastrillo 14 dientes con rienda con cabo 1.38 m",
     "detalle": "",
     "grupo": "jar",
     "lista": 26191.83,
     "contado": 20167.71,
     "contado_normal": 21647.55,
     "foto": "HRE005.webp"
    },
    {
     "codigo": "HRE006",
     "nombre": "Rastrillo de mano jardinería 240 mm",
     "detalle": "",
     "grupo": "jar",
     "lista": 8258.56,
     "contado": 6359.09,
     "contado_normal": 6825.7,
     "foto": "HRE006.webp"
    },
    {
     "codigo": "HRE007",
     "nombre": "Rastrillo de mano jardinería 380 mm",
     "detalle": "",
     "grupo": "jar",
     "lista": 8150.18,
     "contado": 6275.64,
     "contado_normal": 6736.13,
     "foto": "HRE007.webp"
    },
    {
     "codigo": "HLD008",
     "nombre": "Llana de goma fina 280x140 mm",
     "detalle": "",
     "grupo": "man",
     "lista": 9828.71,
     "contado": 7568.12,
     "contado_normal": 8123.43,
     "foto": "HLD008.webp"
    },
    {
     "codigo": "PHA011",
     "nombre": "Prensa de esquina 90° de aluminio",
     "detalle": "Sujeción máx. 75 mm",
     "grupo": "man",
     "lista": 10289.43,
     "contado": 7922.87,
     "contado_normal": 8504.22,
     "foto": "PHA011.webp"
    },
    {
     "codigo": "FST004",
     "nombre": "Sierra copa bimetálica 3/4 (19 mm)",
     "detalle": "",
     "grupo": "man",
     "lista": 8730.51,
     "contado": 6722.49,
     "contado_normal": 7215.76,
     "foto": "FST004.webp"
    },
    {
     "codigo": "ECJ001",
     "nombre": "Escuadra acero inoxidable 300 mm mango aluminio",
     "detalle": "",
     "grupo": "man",
     "lista": 14531.9,
     "contado": 11189.56,
     "contado_normal": 12010.62,
     "foto": "ECJ001.webp"
    },
    {
     "codigo": "SEÑ005",
     "nombre": "Cinta de advertencia antideslizante",
     "detalle": "5 m",
     "grupo": "hog",
     "lista": 9103.92,
     "contado": 7010.02,
     "contado_normal": 7524.39,
     "foto": "SEÑ005.webp"
    },
    {
     "codigo": "HPT007",
     "nombre": "Pistola aplicadora de silicona industrial",
     "detalle": "Manga de aluminio",
     "grupo": "man",
     "lista": 24168.64,
     "contado": 18609.85,
     "contado_normal": 19975.37,
     "foto": "HPT007.webp"
    },
    {
     "codigo": "HOJ004",
     "nombre": "Soldadora inverter MMA 10-130 A",
     "detalle": "Electrodos de 1,6 a 3,2 mm · Antiadherente",
     "grupo": "sold",
     "lista": 258073.64,
     "contado": 198716.71,
     "contado_normal": 213297.87,
     "foto": "HOJ004.webp"
    },
    {
     "codigo": "HSH006",
     "nombre": "Caja de ingletes plástico 30x14x8 cm",
     "detalle": "",
     "grupo": "man",
     "lista": 13188.13,
     "contado": 10154.86,
     "contado_normal": 10899.99,
     "foto": "HSH006.webp"
    },
    {
     "codigo": "HMH005",
     "nombre": "Machete de acero al carbono 20\"",
     "detalle": "",
     "grupo": "man",
     "lista": 12066.79,
     "contado": 9291.42,
     "contado_normal": 9973.2,
     "foto": "HMH005.webp"
    },
    {
     "codigo": "HMH006",
     "nombre": "Machete de acero al carbono 22\"",
     "detalle": "",
     "grupo": "man",
     "lista": 12610.13,
     "contado": 9709.79,
     "contado_normal": 10422.27,
     "foto": "HMH006.webp"
    },
    {
     "codigo": "HTK002",
     "nombre": "Tijera corta caño PVC 3-35 mm",
     "detalle": "",
     "grupo": "man",
     "lista": 12816.15,
     "contado": 9868.43,
     "contado_normal": 10592.54,
     "foto": "HTK002.webp"
    },
    {
     "codigo": "HMG003",
     "nombre": "Maza 1 kg cabo fibra",
     "detalle": "",
     "grupo": "man",
     "lista": 18179.27,
     "contado": 13998.04,
     "contado_normal": 15025.17,
     "foto": "HMG003.webp"
    },
    {
     "codigo": "HMG004",
     "nombre": "Maza 2 kg cabo fibra",
     "detalle": "",
     "grupo": "man",
     "lista": 28871.83,
     "contado": 22231.31,
     "contado_normal": 23862.57,
     "foto": "HMG004.webp"
    },
    {
     "codigo": "JRJ001",
     "nombre": "Regadora plástica 5 l",
     "detalle": "",
     "grupo": "jar",
     "lista": 35974.61,
     "contado": 27700.45,
     "contado_normal": 29733.02,
     "foto": "JRJ001.webp"
    },
    {
     "codigo": "JRJ002",
     "nombre": "Regadora plástica 9 l",
     "detalle": "",
     "grupo": "jar",
     "lista": 50295.34,
     "contado": 38727.42,
     "contado_normal": 41569.1,
     "foto": "JRJ002.webp"
    }
   ]
  },
  {
   "id": "lusqtoff",
   "nombre": "Lusqtoff",
   "rubro": "Herramientas",
   "tipo": "23",
   "chip": "23% OFF",
   "rotulo": "Contado o transf. · 23% OFF",
   "pres": "Lista consumidor final de PalJet al 15/12/2026",
   "productos": [
    {
     "codigo": "CCE001",
     "nombre": "Calefactor exterior tipo hongo negro gas JK-1008N",
     "detalle": "",
     "grupo": "hog",
     "lista": 511304.78,
     "contado": 393704.69,
     "contado_normal": 422593.4,
     "foto": "CCE001.webp"
    },
    {
     "codigo": "CAS002",
     "nombre": "Anafe eléctrico 1 hornalla",
     "detalle": "",
     "grupo": "hog",
     "lista": 49289.84,
     "contado": 37953.18,
     "contado_normal": 40738.05,
     "foto": "CAS002.webp"
    },
    {
     "codigo": "CAS005",
     "nombre": "Anafe portátil a gas butano 2493 kcal",
     "detalle": "",
     "grupo": "hog",
     "lista": 52940.94,
     "contado": 40764.52,
     "contado_normal": 43755.69,
     "foto": "CAS005.webp"
    },
    {
     "codigo": "FCC010",
     "nombre": "Lanza universal para hidrolavadora",
     "detalle": "",
     "grupo": "agua",
     "lista": 43813.19,
     "contado": 33736.16,
     "contado_normal": 36211.61,
     "foto": "FCC010.webp"
    },
    {
     "codigo": "FLL001",
     "nombre": "Linterna LED recargable anti impacto multiposición",
     "detalle": "",
     "grupo": "hog",
     "lista": 50290.62,
     "contado": 38723.78,
     "contado_normal": 41565.2,
     "foto": "FLL001.webp"
    },
    {
     "codigo": "HBU002",
     "nombre": "Bordeadora profesional 1200 W",
     "detalle": "",
     "grupo": "jar",
     "lista": 334052.46,
     "contado": 257220.39,
     "destacado": 8,
     "foto": "HBU002.webp",
     "contado_normal": 276094.35
    },
    {
     "codigo": "CPR001",
     "nombre": "Calibre analógico",
     "detalle": "",
     "grupo": "man",
     "lista": 43813.19,
     "contado": 33736.16,
     "contado_normal": 36211.61,
     "foto": "CPR001.webp"
    },
    {
     "codigo": "MZH001",
     "nombre": "Mezclador de pintura 100 x 600 mm",
     "detalle": "",
     "grupo": "cons",
     "lista": 13143.96,
     "contado": 10120.85,
     "contado_normal": 10863.48,
     "foto": "MZH001.webp"
    },
    {
     "codigo": "HML001",
     "nombre": "Morsa de banco base giratoria 4\"",
     "detalle": "",
     "grupo": "man",
     "lista": 112453.86,
     "contado": 86589.48,
     "contado_normal": 92943.12,
     "foto": "HML001.webp"
    },
    {
     "codigo": "HML002",
     "nombre": "Morsa de banco base giratoria 5\"",
     "detalle": "",
     "grupo": "man",
     "lista": 187423.1,
     "contado": 144315.79,
     "contado_normal": 154905.2,
     "foto": "HML002.webp"
    },
    {
     "codigo": "HPQ001",
     "nombre": "Pistola de pintar por succión estándar",
     "detalle": "",
     "grupo": "elec",
     "lista": 48235.75,
     "contado": 37141.53,
     "contado_normal": 39866.85,
     "foto": "HPQ001.webp"
    },
    {
     "codigo": "HPQ003",
     "nombre": "Pistola de pintar látex o texturado profesional",
     "detalle": "",
     "grupo": "elec",
     "lista": 74687.61,
     "contado": 57509.46,
     "contado_normal": 61729.31,
     "foto": "HPQ003.webp"
    },
    {
     "codigo": "MOT009",
     "nombre": "Cartuchera porta herramientas con cinto 8 bolsillos",
     "detalle": "",
     "grupo": "caj",
     "lista": 37343.81,
     "contado": 28754.74,
     "contado_normal": 30864.66,
     "foto": "MOT009.webp"
    },
    {
     "codigo": "MOT010",
     "nombre": "Cartuchera porta herramientas con cinto 4 bolsillos",
     "detalle": "",
     "grupo": "caj",
     "lista": 34076.93,
     "contado": 26239.24,
     "contado_normal": 28164.58,
     "foto": "MOT010.webp"
    },
    {
     "codigo": "MOT011",
     "nombre": "Cartuchera porta taladro con cinto 6 compartimientos",
     "detalle": "",
     "grupo": "caj",
     "lista": 40892.31,
     "contado": 31487.07,
     "contado_normal": 33797.49,
     "foto": "MOT011.webp"
    },
    {
     "codigo": "HRS003",
     "nombre": "Remachadora manual profesional",
     "detalle": "",
     "grupo": "man",
     "lista": 32859.89,
     "contado": 25302.12,
     "contado_normal": 27158.7,
     "foto": "HRS003.webp"
    },
    {
     "codigo": "HTZ001",
     "nombre": "Tenaza armador 12",
     "detalle": "",
     "grupo": "man",
     "lista": 19350.83,
     "contado": 14900.14,
     "contado_normal": 15993.45,
     "foto": "HTZ001.webp"
    },
    {
     "codigo": "HTZ002",
     "nombre": "Tenaza armador 9",
     "detalle": "",
     "grupo": "man",
     "lista": 17525.28,
     "contado": 13494.47,
     "contado_normal": 14484.65,
     "foto": "HTZ002.webp"
    },
    {
     "codigo": "CAM004",
     "nombre": "Canasta térmica 38 L",
     "detalle": "",
     "grupo": "hog",
     "lista": 58417.59,
     "contado": 44981.54,
     "contado_normal": 48282.13,
     "foto": "CAM004.webp"
    },
    {
     "codigo": "CAM005",
     "nombre": "Farol LED recargable con energía solar 360°",
     "detalle": "",
     "grupo": "hog",
     "lista": 29208.79,
     "contado": 22490.77,
     "contado_normal": 24141.06,
     "foto": "CAM005.webp"
    },
    {
     "codigo": "SRI001",
     "nombre": "Regulador automático de presión",
     "detalle": "",
     "grupo": "agua",
     "lista": 62239.68,
     "contado": 47924.55,
     "contado_normal": 51441.1,
     "foto": "SRI001.webp"
    },
    {
     "codigo": "BCQ001",
     "nombre": "Bomba centrífuga 3/4 HP",
     "detalle": "",
     "grupo": "agua",
     "lista": 197159.37,
     "contado": 151812.71,
     "contado_normal": 162952.22,
     "foto": "BCQ001.webp"
    },
    {
     "codigo": "BCQ002",
     "nombre": "Electrobomba centrífuga 750 W",
     "detalle": "",
     "grupo": "agua",
     "lista": 186206.07,
     "contado": 143378.68,
     "destacado": 10,
     "foto": "BCQ002.webp",
     "contado_normal": 153899.32
    },
    {
     "codigo": "SBQ001",
     "nombre": "Bomba periférica 220 V 1/2 HP",
     "detalle": "",
     "grupo": "agua",
     "lista": 80324.19,
     "contado": 61849.63,
     "contado_normal": 66387.94,
     "foto": "SBQ001.webp"
    },
    {
     "codigo": "SBQ002",
     "nombre": "Electrobomba periférica con regulador 220 V",
     "detalle": "",
     "grupo": "agua",
     "lista": 131439.58,
     "contado": 101208.48,
     "contado_normal": 108634.81,
     "foto": "SBQ002.webp"
    },
    {
     "codigo": "SBZ002",
     "nombre": "Bomba presurizadora 260 W",
     "detalle": "Hasta 13 m",
     "grupo": "agua",
     "lista": 182554.97,
     "contado": 140567.33,
     "destacado": 11,
     "foto": "SBZ002.webp",
     "contado_normal": 150881.68
    },
    {
     "codigo": "SPR005",
     "nombre": "Protector facial",
     "detalle": "",
     "grupo": "sold",
     "lista": 24895.87,
     "contado": 19169.82,
     "contado_normal": 20576.43,
     "foto": "SPR005.webp"
    },
    {
     "codigo": "FDA008",
     "nombre": "Disco diamantado corte madera 115 mm",
     "detalle": "",
     "grupo": "cons",
     "lista": 9223.83,
     "contado": 7102.35,
     "contado_normal": 7623.49,
     "foto": "FDA008.webp"
    },
    {
     "codigo": "FDA004",
     "nombre": "Disco diamantado segmentado 180 mm",
     "detalle": "",
     "grupo": "cons",
     "lista": 16040.43,
     "contado": 12351.13,
     "contado_normal": 13257.42,
     "foto": "FDA004.webp"
    },
    {
     "codigo": "FDH001",
     "nombre": "Disco diamantado porcellanato turbo fino 4,5",
     "detalle": "",
     "grupo": "cons",
     "lista": 10862.77,
     "contado": 8364.34,
     "contado_normal": 8978.08,
     "foto": "FDH001.webp"
    },
    {
     "codigo": "ABQ001",
     "nombre": "Amoladora de banco 375 W",
     "detalle": "6\"",
     "grupo": "elec",
     "lista": 124516.1,
     "contado": 95877.4,
     "destacado": 5,
     "foto": "ABQ001.webp",
     "contado_normal": 102912.56
    },
    {
     "codigo": "ABQ002",
     "nombre": "Amoladora de banco 550 W 8\"",
     "detalle": "",
     "grupo": "elec",
     "lista": 171209.63,
     "contado": 131831.41,
     "contado_normal": 141504.75,
     "foto": "ABQ002.webp"
    },
    {
     "codigo": "ALQ001",
     "nombre": "Atornillador con tope 710 W",
     "detalle": "",
     "grupo": "elec",
     "lista": 163617.53,
     "contado": 125985.5,
     "contado_normal": 135229.89,
     "foto": "ALQ001.webp"
    },
    {
     "codigo": "HCQ001",
     "nombre": "Cepillo de carpintero 620 W",
     "detalle": "",
     "grupo": "elec",
     "lista": 136347.94,
     "contado": 104987.91,
     "destacado": 3,
     "foto": "HCQ001.webp",
     "contado_normal": 112691.58
    },
    {
     "codigo": "HCQ002",
     "nombre": "Cepillo de carpintero 1050 W",
     "detalle": "",
     "grupo": "elec",
     "lista": 340869.86,
     "contado": 262469.79,
     "contado_normal": 281728.94,
     "foto": "HCQ002.webp"
    },
    {
     "codigo": "CSL001",
     "nombre": "Cortadora de césped eléctrica 16 1600 W",
     "detalle": "",
     "grupo": "jar",
     "lista": 374956.84,
     "contado": 288716.77,
     "contado_normal": 309901.83,
     "foto": "CSL001.webp",
     "destacado": 9
    },
    {
     "codigo": "HHL001",
     "nombre": "Hidrolavadora máx. 105 bar 1200 W",
     "detalle": "",
     "grupo": "agua",
     "lista": 186719.03,
     "contado": 143773.65,
     "contado_normal": 154323.28,
     "foto": "HHL001.webp"
    },
    {
     "codigo": "XXC003",
     "nombre": "Hidrolavadora 1200 W + manguera de regalo",
     "detalle": "Manguera 1/2\" de 15 m con acople",
     "grupo": "agua",
     "lista": 171942.84,
     "contado": 132395.99,
     "destacado": 7,
     "foto": "XXC003.webp",
     "contado_normal": 142110.75
    },
    {
     "codigo": "HBF001",
     "nombre": "Lijadora de banda 810 W",
     "detalle": "",
     "grupo": "elec",
     "lista": 221565.41,
     "contado": 170605.36,
     "contado_normal": 183123.81,
     "foto": "HBF001.webp"
    },
    {
     "codigo": "HEJ001",
     "nombre": "Lijadora roto orbital 300 W",
     "detalle": "",
     "grupo": "elec",
     "lista": 115895.75,
     "contado": 89239.73,
     "contado_normal": 95787.84,
     "foto": "HEJ001.webp"
    },
    {
     "codigo": "HLQ001",
     "nombre": "Lustra pulidora 1300 W",
     "detalle": "",
     "grupo": "elec",
     "lista": 272695.89,
     "contado": 209975.84,
     "contado_normal": 225383.15,
     "foto": "HLQ001.webp"
    },
    {
     "codigo": "SCQ001",
     "nombre": "Sierra caladora 450 W",
     "detalle": "",
     "grupo": "elec",
     "lista": 109078.35,
     "contado": 83990.33,
     "contado_normal": 90153.26,
     "foto": "SCQ001.webp"
    },
    {
     "codigo": "SCQ002",
     "nombre": "Sierra caladora 710 W",
     "detalle": "",
     "grupo": "elec",
     "lista": 177252.33,
     "contado": 136484.29,
     "destacado": 2,
     "foto": "SCQ002.webp",
     "contado_normal": 146499.05
    },
    {
     "codigo": "SIL002",
     "nombre": "Soldadora inverter Iron-140",
     "detalle": "120 A · Con máscara y 2 escuadras",
     "grupo": "sold",
     "lista": 326854.75,
     "contado": 251678.16,
     "destacado": 4,
     "foto": "SIL002.webp",
     "contado_normal": 270145.45
    },
    {
     "codigo": "SIL003",
     "nombre": "Soldador inverter Iron-180 (160 A)",
     "detalle": "",
     "grupo": "sold",
     "lista": 342419.26,
     "contado": 263662.83,
     "contado_normal": 283009.52,
     "foto": "SIL003.webp"
    },
    {
     "codigo": "TAQ001",
     "nombre": "Taladro atornillador 10 mm con torque 300 W",
     "detalle": "",
     "grupo": "elec",
     "lista": 85217.46,
     "contado": 65617.44,
     "contado_normal": 70432.23,
     "foto": "TAQ001.webp"
    },
    {
     "codigo": "TAQ002",
     "nombre": "Taladro percutor atornillador 450 W",
     "detalle": "13 mm",
     "grupo": "elec",
     "lista": 153391.44,
     "contado": 118111.41,
     "destacado": 1,
     "foto": "TAQ002.webp",
     "contado_normal": 126778.02
    },
    {
     "codigo": "TAQ003",
     "nombre": "Taladro percutor 13 mm · 600 W",
     "detalle": "",
     "grupo": "elec",
     "lista": 88626.16,
     "contado": 68242.14,
     "contado_normal": 73249.52,
     "foto": "TAQ003.webp"
    },
    {
     "codigo": "CTQ001",
     "nombre": "Termofusora 220 V-50 Hz · 800 W",
     "detalle": "",
     "grupo": "elec",
     "lista": 74687.61,
     "contado": 57509.46,
     "contado_normal": 61729.31,
     "foto": "CTQ001.webp"
    },
    {
     "codigo": "CAS003",
     "nombre": "Anafe eléctrico 2 hornallas",
     "detalle": "",
     "grupo": "hog",
     "lista": 87626.38,
     "contado": 67472.32,
     "contado_normal": 72423.21,
     "foto": "CAS003.webp"
    },
    {
     "codigo": "FCQ001",
     "nombre": "Compresor de aire 1/3 HP 4 l",
     "detalle": "Sin aceite",
     "grupo": "elec",
     "lista": 66685.37,
     "contado": 51347.74,
     "contado_normal": 55115.47,
     "foto": "FCQ001.webp"
    },
    {
     "codigo": "FCC007",
     "nombre": "Mandril para taladro 13 mm con llave",
     "detalle": "",
     "grupo": "man",
     "lista": 12851.87,
     "contado": 9895.94,
     "contado_normal": 10622.07,
     "foto": "FCC007.webp"
    },
    {
     "codigo": "HPQ002",
     "nombre": "Pistola de pintar por gravedad STD",
     "detalle": "",
     "grupo": "elec",
     "lista": 46679.76,
     "contado": 35943.41,
     "contado_normal": 38580.82,
     "foto": "HPQ002.webp"
    },
    {
     "codigo": "HEL002",
     "nombre": "Escalera aluminio 5 escalones",
     "detalle": "",
     "grupo": "hog",
     "lista": 170384.64,
     "contado": 131196.17,
     "contado_normal": 140822.91,
     "foto": "HEL002.webp"
    },
    {
     "codigo": "HEL003",
     "nombre": "Escalera aluminio 6 escalones",
     "detalle": "",
     "grupo": "hog",
     "lista": 197646.18,
     "contado": 152187.55,
     "contado_normal": 163354.57,
     "foto": "HEL003.webp"
    },
    {
     "codigo": "HEL001",
     "nombre": "Escalera aluminio 4 escalones",
     "detalle": "",
     "grupo": "hog",
     "lista": 149938.48,
     "contado": 115452.63,
     "contado_normal": 123924.15,
     "foto": "HEL001.webp"
    }
   ]
  },
  {
   "id": "mozart",
   "nombre": "Mozart",
   "rubro": "Griferías",
   "tipo": "23",
   "chip": "23% OFF",
   "rotulo": "Contado o transf. · 23% OFF",
   "pres": "Lista consumidor final de PalJet al 15/12/2026",
   "productos": [
    {
     "codigo": "GMZ001",
     "nombre": "Grifería bidet 3 llaves cromado Boston",
     "detalle": "",
     "grupo": "lav",
     "lista": 178865.36,
     "contado": 137726.33,
     "contado_normal": 147832.22,
     "foto": "GMZ001.webp"
    },
    {
     "codigo": "GMZ002",
     "nombre": "Grifería bidet 3 llaves negro Boston",
     "detalle": "",
     "grupo": "lav",
     "lista": 176273.04,
     "contado": 135730.24,
     "contado_normal": 145689.67,
     "foto": "GMZ002.webp"
    },
    {
     "codigo": "GMZ003",
     "nombre": "Grifería bidet ABS sin transferencia negro",
     "detalle": "",
     "grupo": "lav",
     "lista": 66980.61,
     "contado": 51575.07,
     "contado_normal": 55359.47,
     "foto": "GMZ003.webp"
    },
    {
     "codigo": "GMZ004",
     "nombre": "Grifería bidet sin transferencia cromado Oslo",
     "detalle": "",
     "grupo": "lav",
     "lista": 105192.89,
     "contado": 80998.53,
     "contado_normal": 86941.93,
     "foto": "GMZ004.webp"
    },
    {
     "codigo": "GMZ005",
     "nombre": "Ducha con transferencia Oslo",
     "detalle": "Cromado",
     "grupo": "duc",
     "lista": 155346.07,
     "contado": 119616.48,
     "destacado": 9,
     "foto": "GMZ005.webp",
     "contado_normal": 128393.53
    },
    {
     "codigo": "GMZ006",
     "nombre": "Grifería ducha con transferencia cromado Utah",
     "detalle": "",
     "grupo": "duc",
     "lista": 154083.3,
     "contado": 118644.14,
     "contado_normal": 127349.85,
     "foto": "GMZ006.webp"
    },
    {
     "codigo": "GMZ007",
     "nombre": "Grifería ducha mezcladora compresión con transferencia con duchador Boston",
     "detalle": "",
     "grupo": "duc",
     "lista": 102469.41,
     "contado": 78901.44,
     "contado_normal": 84690.96,
     "foto": "GMZ007.webp"
    },
    {
     "codigo": "GMZ008",
     "nombre": "Grifería ducha monocomando con transferencia Kabul",
     "detalle": "",
     "grupo": "duc",
     "lista": 112728.99,
     "contado": 86801.32,
     "contado_normal": 93170.51,
     "foto": "GMZ008.webp"
    },
    {
     "codigo": "GMZ009",
     "nombre": "Grifería lavatorio monocomando bajo cuerpo tubo cobre Dakar",
     "detalle": "",
     "grupo": "lav",
     "lista": 64017.44,
     "contado": 49293.43,
     "contado_normal": 52910.42,
     "foto": "GMZ009.webp"
    },
    {
     "codigo": "GMZ010",
     "nombre": "Grifería lavatorio ABS pico alto 28 cm recto blanco Doha",
     "detalle": "",
     "grupo": "lav",
     "lista": 58680.17,
     "contado": 45183.73,
     "contado_normal": 48499.16,
     "foto": "GMZ010.webp"
    },
    {
     "codigo": "GMZ011",
     "nombre": "Grifería lavatorio ABS pico alto 28 cm recto cromado Doha",
     "detalle": "",
     "grupo": "lav",
     "lista": 71657.28,
     "contado": 55176.1,
     "contado_normal": 59224.74,
     "foto": "GMZ011.webp"
    },
    {
     "codigo": "GMZ012",
     "nombre": "Grifería lavatorio ABS pico alto 28 cm recto negro Doha",
     "detalle": "",
     "grupo": "lav",
     "lista": 61357.16,
     "contado": 47245.01,
     "contado_normal": 50711.69,
     "foto": "GMZ012.webp"
    },
    {
     "codigo": "GMZ013",
     "nombre": "Grifería lavatorio bimando cromado Boston",
     "detalle": "",
     "grupo": "lav",
     "lista": 153701.73,
     "contado": 118350.33,
     "contado_normal": 127034.48,
     "foto": "GMZ013.webp"
    },
    {
     "codigo": "GMZ017",
     "nombre": "Grifería lavatorio pico J cromado Boston",
     "detalle": "",
     "grupo": "lav",
     "lista": 111439.98,
     "contado": 85808.79,
     "contado_normal": 92105.14,
     "foto": "GMZ017.webp"
    },
    {
     "codigo": "GMZ018",
     "nombre": "Grifería lavatorio press alto pico curvo Nepal",
     "detalle": "",
     "grupo": "lav",
     "lista": 56643.52,
     "contado": 43615.51,
     "contado_normal": 46815.87,
     "foto": "GMZ018.webp"
    },
    {
     "codigo": "GMZ019",
     "nombre": "Grifería lavatorio press cierre automático metálica",
     "detalle": "",
     "grupo": "lav",
     "lista": 42577.74,
     "contado": 32784.86,
     "contado_normal": 35190.5,
     "foto": "GMZ019.webp"
    },
    {
     "codigo": "GMZ020",
     "nombre": "Grifería lavatorio press shalto pico recto Shanghai",
     "detalle": "",
     "grupo": "lav",
     "lista": 63228.06,
     "contado": 48685.61,
     "contado_normal": 52257.99,
     "foto": "GMZ020.webp"
    },
    {
     "codigo": "GMZ026",
     "nombre": "Grifería monocomando ABS pared pico J negro Doha",
     "detalle": "",
     "grupo": "coc",
     "lista": 49886.08,
     "contado": 38412.28,
     "contado_normal": 41230.84,
     "foto": "GMZ026.webp"
    },
    {
     "codigo": "GMZ027",
     "nombre": "Grifería monocomando bidet sin transferencia Kabul",
     "detalle": "",
     "grupo": "lav",
     "lista": 70239.49,
     "contado": 54084.41,
     "contado_normal": 58052.94,
     "foto": "GMZ027.webp"
    },
    {
     "codigo": "GMZ028",
     "nombre": "Grifería monocomando bidet sin transferencia negro Manhattan",
     "detalle": "",
     "grupo": "lav",
     "lista": 70793.97,
     "contado": 54511.35,
     "contado_normal": 58511.21,
     "foto": "GMZ028.webp"
    },
    {
     "codigo": "GMZ029",
     "nombre": "Grifería monocomando cocina mesada caño 27 cm Madrid",
     "detalle": "",
     "grupo": "coc",
     "lista": 56846.23,
     "contado": 43771.6,
     "contado_normal": 46983.41,
     "foto": "GMZ029.webp"
    },
    {
     "codigo": "GMZ030",
     "nombre": "Monocomando de cocina Milán",
     "detalle": "De mesada · Cromado",
     "grupo": "coc",
     "lista": 231234.06,
     "contado": 178050.22,
     "destacado": 2,
     "foto": "GMZ030.webp",
     "contado_normal": 191114.95
    },
    {
     "codigo": "GMZ031",
     "nombre": "Grifería monocomando cocina mesada extra alto Madrid",
     "detalle": "",
     "grupo": "coc",
     "lista": 86685.35,
     "contado": 66747.72,
     "contado_normal": 71645.44,
     "foto": "GMZ031.webp"
    },
    {
     "codigo": "GMZ032",
     "nombre": "Grifería monocomando cocina mesada Madrid cisne",
     "detalle": "",
     "grupo": "coc",
     "lista": 67016.38,
     "contado": 51602.61,
     "contado_normal": 55389.04,
     "foto": "GMZ032.webp"
    },
    {
     "codigo": "GMZ033",
     "nombre": "Grifería monocomando cocina mesada negro Madrid cisne",
     "detalle": "",
     "grupo": "coc",
     "lista": 73810.79,
     "contado": 56834.31,
     "contado_normal": 61004.62,
     "foto": "GMZ033.webp"
    },
    {
     "codigo": "GMZ034",
     "nombre": "Grifería monocomando cocina mesada negro Milán",
     "detalle": "",
     "grupo": "coc",
     "lista": 246119.03,
     "contado": 189511.66,
     "contado_normal": 203417.38,
     "foto": "GMZ034.webp"
    },
    {
     "codigo": "GMZ035",
     "nombre": "Monocomando de cocina Miami",
     "detalle": "De mesada · Pico flexible de color",
     "grupo": "coc",
     "lista": 113512.41,
     "contado": 87404.55,
     "destacado": 3,
     "foto": "GMZ035.webp",
     "contado_normal": 93818
    },
    {
     "codigo": "GMZ036",
     "nombre": "Grifería monocomando cocina mesada pico fino J Madrid",
     "detalle": "",
     "grupo": "coc",
     "lista": 62568.65,
     "contado": 48177.86,
     "contado_normal": 51712.99,
     "foto": "GMZ036.webp"
    },
    {
     "codigo": "GMZ038",
     "nombre": "Grifería monocomando cocina mesada pico L 46 cm Madrid",
     "detalle": "",
     "grupo": "coc",
     "lista": 71541.61,
     "contado": 55087.04,
     "contado_normal": 59129.14,
     "foto": "GMZ038.webp"
    },
    {
     "codigo": "GMZ040",
     "nombre": "Grifería monocomando cocina pared pico bajo caño 25 cm Madrid",
     "detalle": "",
     "grupo": "coc",
     "lista": 75817.63,
     "contado": 58379.58,
     "contado_normal": 62663.27,
     "foto": "GMZ040.webp"
    },
    {
     "codigo": "GMZ041",
     "nombre": "Grifería monocomando cocina rociador extraíble acero Daytona",
     "detalle": "",
     "grupo": "coc",
     "lista": 189245.38,
     "contado": 145718.94,
     "contado_normal": 156411.3,
     "foto": "GMZ041.webp"
    },
    {
     "codigo": "GMZ042",
     "nombre": "Monocomando de cocina Daytona",
     "detalle": "Rociador extraíble · Cromado",
     "grupo": "coc",
     "lista": 214746.47,
     "contado": 165354.78,
     "destacado": 0,
     "foto": "GMZ042.webp",
     "contado_normal": 177487.96,
     "vidriera": 1
    },
    {
     "codigo": "GMZ043",
     "nombre": "Grifería monocomando cocina rociador extraíble negro Daytona",
     "detalle": "",
     "grupo": "coc",
     "lista": 209574.94,
     "contado": 161372.71,
     "contado_normal": 173213.69,
     "foto": "GMZ043.webp"
    },
    {
     "codigo": "GMZ044",
     "nombre": "Monocomando de cocina Río",
     "detalle": "Rociador extraíble · Negro",
     "grupo": "coc",
     "lista": 223426.09,
     "contado": 172038.09,
     "destacado": 1,
     "foto": "GMZ044.webp",
     "contado_normal": 184661.66
    },
    {
     "codigo": "GMZ045",
     "nombre": "Grifería monocomando ducha ABS con transferencia negro Doha",
     "detalle": "",
     "grupo": "duc",
     "lista": 79782.43,
     "contado": 61432.47,
     "contado_normal": 65940.18,
     "foto": "GMZ045.webp"
    },
    {
     "codigo": "GMZ047",
     "nombre": "Grifería monocomando lavatorio acero baja Turín",
     "detalle": "",
     "grupo": "lav",
     "lista": 123758.87,
     "contado": 95294.33,
     "contado_normal": 102286.71,
     "foto": "GMZ047.webp"
    },
    {
     "codigo": "GMZ048",
     "nombre": "Grifería monocomando lavatorio alta acero Turín",
     "detalle": "",
     "grupo": "lav",
     "lista": 157044.08,
     "contado": 120923.94,
     "contado_normal": 129796.93,
     "foto": "GMZ048.webp"
    },
    {
     "codigo": "GMZ049",
     "nombre": "Grifería monocomando lavatorio alta blanco Hawái",
     "detalle": "",
     "grupo": "lav",
     "lista": 189803.43,
     "contado": 146148.64,
     "contado_normal": 156872.53,
     "foto": "GMZ049.webp"
    },
    {
     "codigo": "GMZ050",
     "nombre": "Grifería monocomando lavatorio alta cromado Kabul",
     "detalle": "",
     "grupo": "lav",
     "lista": 109042.03,
     "contado": 83962.36,
     "contado_normal": 90123.23,
     "foto": "GMZ050.webp"
    },
    {
     "codigo": "GMZ051",
     "nombre": "Monocomando de lavatorio alto Manhattan",
     "detalle": "Cromado",
     "grupo": "lav",
     "lista": 109042.03,
     "contado": 83962.36,
     "destacado": 7,
     "foto": "GMZ051.webp",
     "contado_normal": 90123.23
    },
    {
     "codigo": "GMZ052",
     "nombre": "Grifería monocomando lavatorio alta negro Hawái",
     "detalle": "",
     "grupo": "lav",
     "lista": 189803.43,
     "contado": 146148.64,
     "contado_normal": 156872.53,
     "foto": "GMZ052.webp"
    },
    {
     "codigo": "GMZ054",
     "nombre": "Grifería monocomando lavatorio alto Venecia",
     "detalle": "",
     "grupo": "lav",
     "lista": 173887.01,
     "contado": 133893,
     "contado_normal": 143717.61,
     "foto": "GMZ054.webp"
    },
    {
     "codigo": "GMZ055",
     "nombre": "Grifería monocomando lavatorio bajo cromado Oslo",
     "detalle": "",
     "grupo": "lav",
     "lista": 110497.97,
     "contado": 85083.44,
     "contado_normal": 91326.57,
     "foto": "GMZ055.webp"
    },
    {
     "codigo": "GMZ056",
     "nombre": "Grifería monocomando lavatorio bajo Venecia",
     "detalle": "",
     "grupo": "lav",
     "lista": 136188.66,
     "contado": 104865.26,
     "contado_normal": 112559.92,
     "foto": "GMZ056.webp"
    },
    {
     "codigo": "GMZ057",
     "nombre": "Grifería monocomando lavatorio cromo Utah",
     "detalle": "",
     "grupo": "lav",
     "lista": 84358.93,
     "contado": 64956.38,
     "contado_normal": 69722.66,
     "foto": "GMZ057.webp"
    },
    {
     "codigo": "GMZ058",
     "nombre": "Grifería monocomando lavatorio Eco",
     "detalle": "",
     "grupo": "lav",
     "lista": 59399.2,
     "contado": 45737.39,
     "contado_normal": 49093.44,
     "foto": "GMZ058.webp"
    },
    {
     "codigo": "GMZ059",
     "nombre": "Grifería monocomando lavatorio negro Manhattan",
     "detalle": "",
     "grupo": "lav",
     "lista": 88596.79,
     "contado": 68219.53,
     "contado_normal": 73225.25,
     "foto": "GMZ059.webp"
    },
    {
     "codigo": "GMZ060",
     "nombre": "Grifería monocomando lavatorio negro Utah",
     "detalle": "",
     "grupo": "lav",
     "lista": 90299.57,
     "contado": 69530.67,
     "contado_normal": 74632.59,
     "foto": "GMZ060.webp"
    },
    {
     "codigo": "GMZ061",
     "nombre": "Grifería monocomando mesada ABS pico J grueso negro Doha",
     "detalle": "",
     "grupo": "coc",
     "lista": 48085.52,
     "contado": 37025.85,
     "contado_normal": 39742.68,
     "foto": "GMZ061.webp"
    },
    {
     "codigo": "GMZ062",
     "nombre": "Grifería monocomando mesada cisne ABS negro Doha",
     "detalle": "",
     "grupo": "coc",
     "lista": 55699.12,
     "contado": 42888.33,
     "contado_normal": 46035.33,
     "foto": "GMZ062.webp"
    },
    {
     "codigo": "GMZ063",
     "nombre": "Grifería monocomando mesada pico 360º acero 304 Roma",
     "detalle": "",
     "grupo": "coc",
     "lista": 141302.94,
     "contado": 108803.27,
     "contado_normal": 116786.88,
     "foto": "GMZ063.webp"
    },
    {
     "codigo": "GMZ064",
     "nombre": "Grifería monocomando mesada pico bar volante palito cobre Praga",
     "detalle": "",
     "grupo": "coc",
     "lista": 135653.26,
     "contado": 104453.01,
     "contado_normal": 112117.42,
     "foto": "GMZ064.webp"
    },
    {
     "codigo": "GMZ066",
     "nombre": "Grifería monocomando mesada pico bar volante palito negro Praga",
     "detalle": "",
     "grupo": "coc",
     "lista": 121523.08,
     "contado": 93572.77,
     "contado_normal": 100438.83,
     "foto": "GMZ066.webp"
    },
    {
     "codigo": "GMZ067",
     "nombre": "Grifería monocomando mesada pico gira L cobre Tokio",
     "detalle": "",
     "grupo": "coc",
     "lista": 163626.24,
     "contado": 125992.2,
     "contado_normal": 135237.08,
     "foto": "GMZ067.webp"
    },
    {
     "codigo": "GMZ069",
     "nombre": "Grifería monocomando mesada pico gira L negro Tokio",
     "detalle": "",
     "grupo": "coc",
     "lista": 144925.52,
     "contado": 111592.65,
     "contado_normal": 119780.94,
     "foto": "GMZ069.webp"
    },
    {
     "codigo": "GMZ070",
     "nombre": "Monocomando de cocina Tokio",
     "detalle": "Pico L · Acero 304",
     "grupo": "coc",
     "lista": 126710.11,
     "contado": 97566.78,
     "destacado": 5,
     "foto": "GMZ070.webp",
     "contado_normal": 104725.91
    },
    {
     "codigo": "GMZ071",
     "nombre": "Grifería monocomando pared pico bajo negro Doha",
     "detalle": "",
     "grupo": "coc",
     "lista": 60223.16,
     "contado": 46371.84,
     "contado_normal": 49774.45,
     "foto": "GMZ071.webp"
    },
    {
     "codigo": "GMZ072",
     "nombre": "Monocomando de lavatorio alto Oslo",
     "detalle": "Cromado",
     "grupo": "lav",
     "lista": 158800.51,
     "contado": 122276.4,
     "destacado": 6,
     "foto": "GMZ072.webp",
     "contado_normal": 131248.62
    },
    {
     "codigo": "GMZ073",
     "nombre": "Grifería lavatorio monocomando bajo plano Frankfurt",
     "detalle": "",
     "grupo": "lav",
     "lista": 128448.66,
     "contado": 98905.47,
     "contado_normal": 106162.82,
     "foto": "GMZ073.webp"
    },
    {
     "codigo": "GMZ074",
     "nombre": "Grifería lavatorio monocomando alto plano Frankfurt",
     "detalle": "",
     "grupo": "lav",
     "lista": 158913.79,
     "contado": 122363.62,
     "contado_normal": 131342.25,
     "foto": "GMZ074.webp"
    },
    {
     "codigo": "SDZ001",
     "nombre": "Brazo para lluvia 40 cm roseta curvo alto acero inox.",
     "detalle": "",
     "grupo": "duc",
     "lista": 12358.15,
     "contado": 9515.78,
     "contado_normal": 10214.01,
     "foto": "SDZ001.webp"
    },
    {
     "codigo": "SDZ002",
     "nombre": "Brazo para lluvia 45° 15 cm acero inox.",
     "detalle": "",
     "grupo": "duc",
     "lista": 7072.75,
     "contado": 5446.02,
     "contado_normal": 5845.63,
     "foto": "SDZ002.webp"
    },
    {
     "codigo": "SDZ003",
     "nombre": "Brazo para lluvia 45° 15 cm acero inox.",
     "detalle": "",
     "grupo": "duc",
     "lista": 7072.75,
     "contado": 5446.02,
     "contado_normal": 5845.63,
     "foto": "SDZ003.webp"
    },
    {
     "codigo": "SDZ004",
     "nombre": "Brazo para lluvia 45° 25 cm acero inox.",
     "detalle": "",
     "grupo": "duc",
     "lista": 7983.68,
     "contado": 6147.43,
     "contado_normal": 6598.51,
     "foto": "SDZ004.webp"
    },
    {
     "codigo": "SDZ005",
     "nombre": "Brazo para lluvia 90° 30 cm negro",
     "detalle": "",
     "grupo": "duc",
     "lista": 8433.39,
     "contado": 6493.71,
     "contado_normal": 6970.2,
     "foto": "SDZ005.webp"
    },
    {
     "codigo": "SDZ006",
     "nombre": "Brazo para lluvia 90° 35 cm negro",
     "detalle": "",
     "grupo": "duc",
     "lista": 9773.58,
     "contado": 7525.66,
     "contado_normal": 8077.87,
     "foto": "SDZ006.webp"
    },
    {
     "codigo": "SDZ007",
     "nombre": "Brazo para lluvia 90° 40 cm negro",
     "detalle": "",
     "grupo": "duc",
     "lista": 11115.06,
     "contado": 8558.59,
     "contado_normal": 9186.59,
     "foto": "SDZ007.webp"
    },
    {
     "codigo": "SDZ008",
     "nombre": "Brazo para lluvia rectangular 42 cm recto-roseta cuadrada acero inox.",
     "detalle": "",
     "grupo": "duc",
     "lista": 29387.19,
     "contado": 22628.13,
     "contado_normal": 24288.51,
     "foto": "SDZ008.webp"
    },
    {
     "codigo": "SDZ009",
     "nombre": "Ducha con brazo cuadrada 10 x 10 cm baja-roseta y anticalcáreo plástico",
     "detalle": "",
     "grupo": "duc",
     "lista": 13140.04,
     "contado": 10117.83,
     "contado_normal": 10860.24,
     "foto": "SDZ009.webp"
    },
    {
     "codigo": "SDZ010",
     "nombre": "Ducha con brazo cuadrada 10 x 10 cm con marco-roseta anticalcáreo plástico",
     "detalle": "",
     "grupo": "duc",
     "lista": 15601.96,
     "contado": 12013.51,
     "contado_normal": 12895.02,
     "foto": "SDZ010.webp"
    },
    {
     "codigo": "SDZ012",
     "nombre": "Ducha con brazo cuadrada 20 x 20 cm curvo alto-roseta acero inox.",
     "detalle": "",
     "grupo": "duc",
     "lista": 76761.6,
     "contado": 59106.43,
     "contado_normal": 63443.46,
     "foto": "SDZ012.webp"
    },
    {
     "codigo": "SDZ013",
     "nombre": "Ducha con brazo redonda 10 cm cromada plástico",
     "detalle": "",
     "grupo": "duc",
     "lista": 23634.19,
     "contado": 18198.32,
     "contado_normal": 19533.66,
     "foto": "SDZ013.webp"
    },
    {
     "codigo": "SDZ014",
     "nombre": "Ducha con brazo redonda 10 cm cromada plástico",
     "detalle": "",
     "grupo": "duc",
     "lista": 18099.66,
     "contado": 13936.73,
     "contado_normal": 14959.37,
     "foto": "SDZ014.webp"
    },
    {
     "codigo": "SDZ016",
     "nombre": "Ducha con brazo redonda 11,5 cm cromada campana plástico",
     "detalle": "",
     "grupo": "duc",
     "lista": 24547.67,
     "contado": 18901.7,
     "contado_normal": 20288.65,
     "foto": "SDZ016.webp"
    },
    {
     "codigo": "SDZ018",
     "nombre": "Ducha con brazo redonda 8 cm campana-roseta y anticalcáreo plástico",
     "detalle": "",
     "grupo": "duc",
     "lista": 19528,
     "contado": 15036.56,
     "contado_normal": 16139.9,
     "foto": "SDZ018.webp"
    },
    {
     "codigo": "SDZ019",
     "nombre": "Ducha con brazo redonda 9,5 cm gris-roseta y anticalcáreo plástico",
     "detalle": "",
     "grupo": "duc",
     "lista": 14857.13,
     "contado": 11439.99,
     "contado_normal": 12279.41,
     "foto": "SDZ019.webp"
    },
    {
     "codigo": "SDZ020",
     "nombre": "Flor de ducha o lluvia cuadrada 15 x 15 cm anticalcárea negra",
     "detalle": "",
     "grupo": "duc",
     "lista": 27530.85,
     "contado": 21198.75,
     "contado_normal": 22754.24,
     "foto": "SDZ020.webp"
    },
    {
     "codigo": "SDZ021",
     "nombre": "Flor de ducha o lluvia cuadrada 20 x 20 cm anticalcárea acero inox.",
     "detalle": "",
     "grupo": "duc",
     "lista": 37599.55,
     "contado": 28951.66,
     "contado_normal": 31076.03,
     "foto": "SDZ021.webp"
    },
    {
     "codigo": "SDZ022",
     "nombre": "Flor de ducha o lluvia cuadrada 20 x 20 cm anticalcárea negro",
     "detalle": "",
     "grupo": "duc",
     "lista": 33651.79,
     "contado": 25911.88,
     "contado_normal": 27813.21,
     "foto": "SDZ022.webp"
    },
    {
     "codigo": "SDZ024",
     "nombre": "Flor de ducha o lluvia redonda 20 cm anticalcárea acero inox.",
     "detalle": "",
     "grupo": "duc",
     "lista": 37798.86,
     "contado": 29105.12,
     "contado_normal": 31240.76,
     "foto": "SDZ024.webp"
    },
    {
     "codigo": "SDZ025",
     "nombre": "Flor de ducha o lluvia redonda 20 cm anticalcárea negro",
     "detalle": "",
     "grupo": "duc",
     "lista": 33651.79,
     "contado": 25911.88,
     "contado_normal": 27813.21,
     "foto": "SDZ025.webp"
    },
    {
     "codigo": "SDZ026",
     "nombre": "Flor ducha redonda ABS 20 x 20 cm",
     "detalle": "",
     "grupo": "duc",
     "lista": 20131.03,
     "contado": 15500.89,
     "contado_normal": 16638.29,
     "foto": "SDZ026.webp"
    },
    {
     "codigo": "SDZ027",
     "nombre": "Flor ducha cuadrada ABS cromado 20 x 20",
     "detalle": "",
     "grupo": "duc",
     "lista": 26705.52,
     "contado": 20563.25,
     "contado_normal": 22072.11,
     "foto": "SDZ027.webp"
    },
    {
     "codigo": "SCZ001",
     "nombre": "Set de baño Panamá, 5 piezas",
     "detalle": "Acero inoxidable cromado",
     "grupo": "acb",
     "lista": 139577,
     "contado": 107474.29,
     "destacado": 11,
     "foto": "SCZ001.webp",
     "contado_normal": 115360.39
    },
    {
     "codigo": "SCZ002",
     "nombre": "Set baño 6 piezas cromado Niza",
     "detalle": "",
     "grupo": "acb",
     "lista": 104857.14,
     "contado": 80740,
     "contado_normal": 86664.43,
     "foto": "SCZ002.webp"
    },
    {
     "codigo": "SCZ003",
     "nombre": "Set ducha mezcladora con duchador clásica",
     "detalle": "",
     "grupo": "duc",
     "lista": 221972.79,
     "contado": 170919.05,
     "contado_normal": 183460.51,
     "foto": "SCZ003.webp"
    },
    {
     "codigo": "SCZ004",
     "nombre": "Set ducha vintage mezcladora cromado Boston",
     "detalle": "",
     "grupo": "duc",
     "lista": 365846.33,
     "contado": 281701.68,
     "contado_normal": 302371.99,
     "foto": "SCZ004.webp"
    },
    {
     "codigo": "SCZ005",
     "nombre": "Set de ducha vintage Oslo",
     "detalle": "Mezcladora · Cromado",
     "grupo": "duc",
     "lista": 359671.73,
     "contado": 276947.23,
     "destacado": 10,
     "foto": "SCZ005.webp",
     "contado_normal": 297268.68,
     "vidriera": 4
    },
    {
     "codigo": "SCZ006",
     "nombre": "Set ducha vintage mezcladora negro Boston",
     "detalle": "",
     "grupo": "duc",
     "lista": 340320.03,
     "contado": 262046.42,
     "contado_normal": 281274.51,
     "foto": "SCZ006.webp"
    },
    {
     "codigo": "SDZ011",
     "nombre": "Ducha con brazo cuadrada 10x10 cm",
     "detalle": "Gris · Antisarro",
     "grupo": "duc",
     "lista": 13341.9,
     "contado": 10273.26,
     "contado_normal": 11027.08,
     "foto": "SDZ011.webp"
    },
    {
     "codigo": "SDZ023",
     "nombre": "Flor de ducha lluvia rectangular",
     "detalle": "Acero inoxidable · Anticalcárea",
     "grupo": "duc",
     "lista": 32054.8,
     "contado": 24682.2,
     "contado_normal": 26493.29,
     "foto": "SDZ023.webp"
    },
    {
     "codigo": "GMZ015",
     "nombre": "Grifería de lavatorio lluvia extensible Atenas",
     "detalle": "Cromada",
     "grupo": "lav",
     "lista": 179407.91,
     "contado": 138144.09,
     "contado_normal": 148280.64,
     "foto": "GMZ015.webp"
    },
    {
     "codigo": "GMZ016",
     "nombre": "Grifería de lavatorio monocomando alta Dakar",
     "detalle": "240 mm",
     "grupo": "lav",
     "lista": 77032.71,
     "contado": 59315.18,
     "contado_normal": 63667.53,
     "foto": "GMZ016.webp"
    },
    {
     "codigo": "GMZ021",
     "nombre": "Grifería mezcladora de mesada Texas",
     "detalle": "Volante cruz · Difusor móvil · Negra",
     "grupo": "coc",
     "lista": 139978.17,
     "contado": 107783.19,
     "contado_normal": 115691.95,
     "foto": "GMZ021.webp"
    },
    {
     "codigo": "GMZ022",
     "nombre": "Grifería mezcladora monocomando de mesada Madrid",
     "detalle": "Pico prolongado",
     "grupo": "coc",
     "lista": 96668.28,
     "contado": 74434.58,
     "contado_normal": 79896.34,
     "foto": "GMZ022.webp"
    },
    {
     "codigo": "GMZ024",
     "nombre": "Grifería mezcladora de pared Texas",
     "detalle": "Volante cruz · Difusor móvil · Negra",
     "grupo": "coc",
     "lista": 144286.38,
     "contado": 111100.51,
     "contado_normal": 119252.69,
     "foto": "GMZ024.webp"
    },
    {
     "codigo": "GMZ025",
     "nombre": "Grifería monocomando de mesada pico bar",
     "detalle": "Acero 304 · Volante palito",
     "grupo": "coc",
     "lista": 110524.2,
     "contado": 85103.64,
     "contado_normal": 91348.25,
     "foto": "GMZ025.webp"
    },
    {
     "codigo": "GMZ046",
     "nombre": "Grifería monocomando de ducha Manhattan",
     "detalle": "Con transferencia y duchador · Negra",
     "grupo": "duc",
     "lista": 152345.94,
     "contado": 117306.38,
     "contado_normal": 125913.92,
     "foto": "GMZ046.webp"
    },
    {
     "codigo": "GMZ065",
     "nombre": "Grifería monocomando de mesada pico bar Praga",
     "detalle": "Volante palito · Cromada",
     "grupo": "coc",
     "lista": 115570.52,
     "contado": 88989.3,
     "contado_normal": 95519.04,
     "foto": "GMZ065.webp"
    },
    {
     "codigo": "SRJ017",
     "nombre": "Reja piso acero inox. 10 cm",
     "detalle": "",
     "grupo": "acb",
     "lista": 15985.24,
     "contado": 12308.63,
     "contado_normal": 13211.8,
     "foto": "SRJ017.webp"
    },
    {
     "codigo": "SRJ018",
     "nombre": "Reja piso acero inox. 12 cm",
     "detalle": "",
     "grupo": "acb",
     "lista": 18655.41,
     "contado": 14364.66,
     "contado_normal": 15418.7,
     "foto": "SRJ018.webp"
    },
    {
     "codigo": "SRJ019",
     "nombre": "Reja piso acero inox. 15 cm",
     "detalle": "",
     "grupo": "acb",
     "lista": 25265.67,
     "contado": 19454.57,
     "contado_normal": 20882.08,
     "foto": "SRJ019.webp"
    },
    {
     "codigo": "SRJ020",
     "nombre": "Reja piso acero inox. 20 cm",
     "detalle": "",
     "grupo": "acb",
     "lista": 35867.14,
     "contado": 27617.7,
     "contado_normal": 29644.19,
     "foto": "SRJ020.webp"
    },
    {
     "codigo": "SNL026",
     "nombre": "Canilla para lavarropas 1/2",
     "detalle": "Esférica · Pico adaptable",
     "grupo": "acb",
     "lista": 15705.87,
     "contado": 12093.52,
     "contado_normal": 12980.9,
     "foto": "SNL026.webp"
    }
   ]
  },
  {
   "id": "total",
   "nombre": "TOTAL",
   "rubro": "Herramientas",
   "tipo": "liq",
   "chip": "Liquidación",
   "rotulo": "Liquidación · contado o transf.",
   "pres": "Lista consumidor final de PalJet al 15/12/2026",
   "productos": [
    {
     "codigo": "IHT002",
     "nombre": "Hidrolavadora inalámbrica 20 V",
     "detalle": "24,8 bar · Con batería y cargador",
     "grupo": "inal",
     "lista": 182450.75,
     "contado": 150795.54,
     "destacado": 8,
     "foto": "IHT002.webp",
     "contado_normal": 150795.54
    },
    {
     "codigo": "ERT002",
     "nombre": "Lijadora orbital de palma 240 W",
     "detalle": "Industrial",
     "grupo": "elec",
     "lista": 107173.64,
     "contado": 88579.01,
     "destacado": 9,
     "foto": "ERT002.webp",
     "contado_normal": 88579.01
    },
    {
     "codigo": "ELT001",
     "nombre": "Pulidora 1400 W",
     "detalle": "Industrial",
     "grupo": "elec",
     "lista": 264112.94,
     "contado": 218289.34,
     "destacado": 7,
     "foto": "ELT001.webp",
     "contado_normal": 218289.34
    },
    {
     "codigo": "HNT001",
     "nombre": "Minitorno 130 W",
     "detalle": "",
     "grupo": "elec",
     "lista": 84209.64,
     "contado": 69599.27,
     "contado_normal": 69599.27,
     "foto": "HNT001.webp"
    },
    {
     "codigo": "HNT002",
     "nombre": "Kit minitorno 8 V + 67 accesorios",
     "detalle": "",
     "grupo": "elec",
     "lista": 85489.35,
     "contado": 70656.95,
     "contado_normal": 70656.95,
     "foto": "HNT002.webp"
    },
    {
     "codigo": "HUT002",
     "nombre": "Router 1600 W",
     "detalle": "Industrial",
     "grupo": "elec",
     "lista": 253899.86,
     "contado": 209848.23,
     "destacado": 6,
     "foto": "HUT002.webp",
     "contado_normal": 209848.23
    },
    {
     "codigo": "ETO001",
     "nombre": "Sierra sensitiva 2200 W",
     "detalle": "",
     "grupo": "elec",
     "lista": 251693.13,
     "contado": 208024.37,
     "contado_normal": 208024.37,
     "foto": "ETO001.webp"
    },
    {
     "codigo": "ETT001",
     "nombre": "Taladro percutor 1010 W",
     "detalle": "13 mm · Industrial",
     "grupo": "elec",
     "lista": 127595.0,
     "contado": 105457.27,
     "destacado": 4,
     "foto": "ETT001.webp",
     "contado_normal": 105457.27,
     "vidriera": 3
    },
    {
     "codigo": "HAT001",
     "nombre": "Amoladora inalámbrica brushless 20 V",
     "detalle": "115 mm · Con batería · Cargador aparte",
     "grupo": "inal",
     "lista": 135246.9,
     "contado": 111781.57,
     "destacado": 1,
     "foto": "HAT001.webp",
     "contado_normal": 111781.57
    },
    {
     "codigo": "IBT002",
     "nombre": "Batería 20 V 4 Ah",
     "detalle": "Industrial",
     "grupo": "bat",
     "lista": 100794.76,
     "contado": 83306.87,
     "destacado": 10,
     "foto": "IBT002.webp",
     "contado_normal": 83306.87
    },
    {
     "codigo": "IBT003",
     "nombre": "Batería 20 V 2,0 Ah",
     "detalle": "",
     "grupo": "bat",
     "lista": 58690.97,
     "contado": 48508.09,
     "contado_normal": 48508.09,
     "foto": "IBT003.webp"
    },
    {
     "codigo": "IBT005",
     "nombre": "2 baterías y cargador 4,0 Ah",
     "detalle": "",
     "grupo": "bat",
     "lista": 261559.29,
     "contado": 216178.76,
     "contado_normal": 216178.76,
     "foto": "IBT005.webp"
    },
    {
     "codigo": "IRT001",
     "nombre": "Bordeadora 20 V",
     "detalle": "Con batería · Cargador aparte",
     "grupo": "inal",
     "lista": 123127.41,
     "contado": 101764.8,
     "contado_normal": 101764.8,
     "foto": "IRT001.webp"
    },
    {
     "codigo": "ICT001",
     "nombre": "Cargador de batería 20 V 4 Ah",
     "detalle": "Industrial",
     "grupo": "bat",
     "lista": 70174.69,
     "contado": 57999.38,
     "destacado": 11,
     "foto": "ICT001.webp",
     "contado_normal": 57999.38
    },
    {
     "codigo": "ICT002",
     "nombre": "Cargador de batería 20 V 2,0 Ah",
     "detalle": "",
     "grupo": "bat",
     "lista": 38276.81,
     "contado": 31635.77,
     "contado_normal": 31635.77,
     "foto": "ICT002.webp"
    },
    {
     "codigo": "HAT002",
     "nombre": "Pulidora 20 V brushless 254 mm",
     "detalle": "Con batería · Cargador aparte",
     "grupo": "inal",
     "lista": 267944.16,
     "contado": 221455.85,
     "contado_normal": 221455.85,
     "foto": "HAT002.webp"
    },
    {
     "codigo": "ILT001",
     "nombre": "Rotomartillo SDS Plus 20 V 16 mm",
     "detalle": "Con batería · Cargador aparte",
     "grupo": "inal",
     "lista": 128169.92,
     "contado": 105932.44,
     "contado_normal": 105932.44,
     "foto": "ILT001.webp"
    },
    {
     "codigo": "IST001",
     "nombre": "Sierra caladora 20 V brushless",
     "detalle": "Con batería · Cargador aparte",
     "grupo": "inal",
     "lista": 200314.43,
     "contado": 165559.87,
     "contado_normal": 165559.87,
     "foto": "IST001.webp"
    },
    {
     "codigo": "IST002",
     "nombre": "Sierra circular inalámbrica brushless 20 V",
     "detalle": "165 mm · Con batería · Cargador aparte",
     "grupo": "inal",
     "lista": 227118.58,
     "contado": 187713.51,
     "destacado": 2,
     "foto": "IST002.webp",
     "contado_normal": 187713.51
    },
    {
     "codigo": "IIT001",
     "nombre": "Sierra podadora inalámbrica 20 V",
     "detalle": "5\" · Con batería · Cargador aparte",
     "grupo": "inal",
     "lista": 102073.32,
     "contado": 84363.6,
     "destacado": 3,
     "foto": "IIT001.webp",
     "contado_normal": 84363.6
    },
    {
     "codigo": "MOT005",
     "nombre": "Bolso de tela para herramientas 16\"",
     "detalle": "",
     "grupo": "caj",
     "lista": 23730.8,
     "contado": 19613.51,
     "contado_normal": 19613.51,
     "foto": "MOT005.webp"
    },
    {
     "codigo": "MOT006",
     "nombre": "Bolso de tela para herramientas 13\"",
     "detalle": "",
     "grupo": "caj",
     "lista": 14671.61,
     "contado": 12126.09,
     "contado_normal": 12126.09,
     "foto": "MOT006.webp"
    },
    {
     "codigo": "CPT000",
     "nombre": "Caja plástica para herramientas 14\"",
     "detalle": "",
     "grupo": "caj",
     "lista": 20568.79,
     "contado": 17000.1,
     "contado_normal": 17000.1,
     "foto": "CPT000.webp"
    },
    {
     "codigo": "HKT001",
     "nombre": "Estuche de herramientas de 9 piezas",
     "detalle": "",
     "grupo": "caj",
     "lista": 67621.6,
     "contado": 55889.25,
     "contado_normal": 55889.25,
     "foto": "HKT001.webp"
    },
    {
     "codigo": "HKT006",
     "nombre": "Caja de herramientas de 24 piezas",
     "detalle": "",
     "grupo": "caj",
     "lista": 160768.84,
     "contado": 132875.44,
     "contado_normal": 132875.44,
     "foto": "HKT006.webp"
    },
    {
     "codigo": "HVT002",
     "nombre": "Llave de impacto brushless 20 V",
     "detalle": "500 Nm · Con cargador y 2 baterías de 4 Ah",
     "grupo": "inal",
     "lista": 419795.52,
     "contado": 346961.0,
     "contado_normal": 346961.0,
     "foto": "HVT002.webp"
    }
   ]
  },
  {
   "id": "fv",
   "nombre": "FV",
   "rubro": "Griferías",
   "tipo": "liq",
   "chip": "Liquidación",
   "rotulo": "Liquidación · contado o transf.",
   "pres": "Lista consumidor final de PalJet al 15/12/2026",
   "productos": [
    {
     "codigo": "GFV002",
     "nombre": "Grifería de bidet California",
     "detalle": "Cromo",
     "grupo": "lav",
     "lista": 254098.79,
     "contado": 210012.65,
     "destacado": 9,
     "foto": "GFV002.webp",
     "contado_normal": 210012.65
    },
    {
     "codigo": "GFV005",
     "nombre": "Grifería de lavatorio California",
     "detalle": "Cromo",
     "grupo": "lav",
     "lista": 229898.79,
     "contado": 190011.35,
     "destacado": 8,
     "foto": "GFV005.webp",
     "contado_normal": 190011.35
    },
    {
     "codigo": "GFV006",
     "nombre": "Grifería lavatorio Newport",
     "detalle": "",
     "grupo": "lav",
     "lista": 148828.79,
     "contado": 123006.99,
     "contado_normal": 123006.99,
     "foto": "GFV006.webp"
    },
    {
     "codigo": "GFV008",
     "nombre": "Kit de grifería Newport",
     "detalle": "Ducha + lavatorio + bidet",
     "grupo": "lav",
     "lista": 458588.79,
     "contado": 379023.63,
     "destacado": 11,
     "foto": "GFV008.webp",
     "contado_normal": 379023.63
    },
    {
     "codigo": "GFV012",
     "nombre": "Ducha con transferencia California",
     "detalle": "Cromo",
     "grupo": "duc",
     "lista": 258938.79,
     "contado": 214012.91,
     "destacado": 10,
     "foto": "GFV012.webp",
     "contado_normal": 214012.91
    },
    {
     "codigo": "GFV014",
     "nombre": "Grifería de cocina Arizona",
     "detalle": "De mesada",
     "grupo": "coc",
     "lista": 96798.79,
     "contado": 80004.2,
     "destacado": 3,
     "foto": "GFV014.webp",
     "contado_normal": 80004.2
    },
    {
     "codigo": "GFV015",
     "nombre": "Monocomando de lavatorio Arizona",
     "detalle": "Cromo",
     "grupo": "lav",
     "lista": 108898.79,
     "contado": 90004.85,
     "destacado": 4,
     "foto": "GFV015.webp",
     "contado_normal": 90004.85
    },
    {
     "codigo": "GFV016",
     "nombre": "Monocomando de bidet Arizona",
     "detalle": "Cromo",
     "grupo": "lav",
     "lista": 176658.79,
     "contado": 146008.49,
     "destacado": 5,
     "foto": "GFV016.webp",
     "contado_normal": 146008.49
    },
    {
     "codigo": "GFV017",
     "nombre": "Grifería ducha exterior monocomando Arizona",
     "detalle": "",
     "grupo": "duc",
     "lista": 176658.79,
     "contado": 146008.49,
     "contado_normal": 146008.49,
     "foto": "GFV017.webp"
    },
    {
     "codigo": "GFV018",
     "nombre": "Ducha con transferencia Arizona",
     "detalle": "Monocomando · Cromo",
     "grupo": "duc",
     "lista": 241998.79,
     "contado": 200012,
     "destacado": 6,
     "foto": "GFV018.webp",
     "contado_normal": 200012
    },
    {
     "codigo": "GFV019",
     "nombre": "Grifería cocina mesada Newport",
     "detalle": "",
     "grupo": "coc",
     "lista": 163348.79,
     "contado": 135007.77,
     "contado_normal": 135007.77,
     "foto": "GFV019.webp"
    },
    {
     "codigo": "GFV020",
     "nombre": "Grifería cocina mesada monocomando Arizona Duo CR",
     "detalle": "",
     "grupo": "coc",
     "lista": 181498.79,
     "contado": 150008.75,
     "contado_normal": 150008.75,
     "foto": "GFV020.webp"
    },
    {
     "codigo": "GFV021",
     "nombre": "Grifería cocina mesada monocomando Alabama Duo CR",
     "detalle": "",
     "grupo": "coc",
     "lista": 81068.79,
     "contado": 67003.35,
     "contado_normal": 67003.35,
     "foto": "GFV021.webp"
    },
    {
     "codigo": "GFV022",
     "nombre": "Monocomando de cocina Kansas",
     "detalle": "De mesada · Cromo",
     "grupo": "coc",
     "lista": 94378.79,
     "contado": 78004.07,
     "destacado": 1,
     "foto": "GFV022.webp",
     "contado_normal": 78004.07
    },
    {
     "codigo": "GFV023",
     "nombre": "Monocomando de cocina Swing",
     "detalle": "De mesada · Cromo",
     "grupo": "coc",
     "lista": 176658.79,
     "contado": 146008.49,
     "destacado": 0,
     "foto": "GFV023.webp",
     "contado_normal": 146008.49,
     "vidriera": 6
    },
    {
     "codigo": "GFV024",
     "nombre": "Monocomando de cocina Newport alto",
     "detalle": "De mesada",
     "grupo": "coc",
     "lista": 168188.79,
     "contado": 139008.03,
     "destacado": 2,
     "foto": "GFV024.webp",
     "contado_normal": 139008.03
    },
    {
     "codigo": "SCP001",
     "nombre": "Set accesorios 4 piezas cromo y acrílico Arizona",
     "detalle": "",
     "grupo": "acb",
     "lista": 96798.79,
     "contado": 80004.2,
     "contado_normal": 80004.2,
     "foto": "SCP001.webp"
    },
    {
     "codigo": "SCP002",
     "nombre": "Set de accesorios Arizona",
     "detalle": "5 piezas · Cromo y acrílico",
     "grupo": "acb",
     "lista": 117368.79,
     "contado": 97005.3,
     "destacado": 7,
     "foto": "SCP002.webp",
     "contado_normal": 97005.3
    }
   ]
  },
  {
   "id": "polacrin",
   "nombre": "Polacrin",
   "rubro": "Pinturas",
   "tipo": "contado",
   "chip": "Contado",
   "rotulo": "Contado o transf.",
   "pres": "Lista consumidor final de PalJet al 15/12/2026",
   "desde": "2026-11-29",
   "productos": [
    {
     "codigo": "PRP001",
     "nombre": "Revestimiento plástico textura media interior/exterior beige",
     "detalle": "5 kg",
     "grupo": "pint",
     "lista": 44910.66,
     "contado": 37118.66,
     "contado_normal": 37118.66,
     "foto": "PRP001.webp",
     "destacado": 3
    },
    {
     "codigo": "PRP002",
     "nombre": "Revestimiento plástico textura media interior/exterior beige",
     "detalle": "25 kg",
     "grupo": "pint",
     "lista": 164968.58,
     "contado": 136346.53,
     "contado_normal": 136346.53,
     "foto": "PRP002.webp"
    },
    {
     "codigo": "PRP003",
     "nombre": "Revestimiento plástico textura media interior/exterior arena",
     "detalle": "5 kg",
     "grupo": "pint",
     "lista": 44910.66,
     "contado": 37118.66,
     "contado_normal": 37118.66,
     "foto": "PRP003.webp"
    },
    {
     "codigo": "PRP004",
     "nombre": "Revestimiento plástico textura media interior/exterior arena",
     "detalle": "25 kg",
     "grupo": "pint",
     "lista": 164968.58,
     "contado": 136346.53,
     "contado_normal": 136346.53,
     "foto": "PRP004.webp"
    },
    {
     "codigo": "PRP005",
     "nombre": "Revestimiento plástico textura media interior/exterior gris",
     "detalle": "5 kg",
     "grupo": "pint",
     "lista": 44910.66,
     "contado": 37118.66,
     "contado_normal": 37118.66,
     "foto": "PRP005.webp"
    },
    {
     "codigo": "PRP006",
     "nombre": "Revestimiento plástico textura media interior/exterior gris",
     "detalle": "25 kg",
     "grupo": "pint",
     "lista": 164968.58,
     "contado": 136346.53,
     "contado_normal": 136346.53,
     "foto": "PRP006.webp"
    },
    {
     "codigo": "PRP007",
     "nombre": "Revestimiento plástico textura media interior/exterior teja",
     "detalle": "5 kg",
     "grupo": "pint",
     "lista": 44910.66,
     "contado": 37118.66,
     "contado_normal": 37118.66,
     "foto": "PRP007.webp"
    },
    {
     "codigo": "PRP008",
     "nombre": "Revestimiento plástico textura media interior/exterior teja",
     "detalle": "25 kg",
     "grupo": "pint",
     "lista": 164968.58,
     "contado": 136346.53,
     "contado_normal": 136346.53,
     "foto": "PRP008.webp"
    },
    {
     "codigo": "PRP009",
     "nombre": "Revestimiento plástico textura media interior/exterior terra",
     "detalle": "5 kg",
     "grupo": "pint",
     "lista": 44910.66,
     "contado": 37118.66,
     "contado_normal": 37118.66,
     "foto": "PRP009.webp"
    },
    {
     "codigo": "PRP010",
     "nombre": "Revestimiento plástico textura media interior/exterior terra",
     "detalle": "25 kg",
     "grupo": "pint",
     "lista": 164968.58,
     "contado": 136346.53,
     "contado_normal": 136346.53,
     "foto": "PRP010.webp"
    },
    {
     "codigo": "PRP011",
     "nombre": "Revestimiento plástico textura media interior/exterior terracota",
     "detalle": "5 kg",
     "grupo": "pint",
     "lista": 44910.66,
     "contado": 37118.66,
     "contado_normal": 37118.66,
     "foto": "PRP011.webp"
    },
    {
     "codigo": "PSP001",
     "nombre": "Esmalte sintético blanco brillante Triple Acción",
     "detalle": "1/2 l",
     "grupo": "pint",
     "lista": 17225.64,
     "contado": 14236.99,
     "contado_normal": 14236.99,
     "foto": "PSP001.webp"
    },
    {
     "codigo": "PSP002",
     "nombre": "Esmalte sintético blanco brillante Triple Acción",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 24585.92,
     "contado": 20320.26,
     "contado_normal": 20320.26,
     "foto": "PSP002.webp"
    },
    {
     "codigo": "PSP003",
     "nombre": "Esmalte sintético blanco brillante Triple Acción",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 86134.32,
     "contado": 71190.02,
     "contado_normal": 71190.02,
     "foto": "PSP003.webp"
    },
    {
     "codigo": "PSP004",
     "nombre": "Esmalte sintético blanco satinado Triple Acción",
     "detalle": "1/2 l",
     "grupo": "pint",
     "lista": 17225.64,
     "contado": 14236.99,
     "contado_normal": 14236.99,
     "foto": "PSP004.webp"
    },
    {
     "codigo": "PSP005",
     "nombre": "Esmalte sintético blanco satinado Triple Acción",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 24585.92,
     "contado": 20320.26,
     "contado_normal": 20320.26,
     "foto": "PSP005.webp"
    },
    {
     "codigo": "PSP015",
     "nombre": "Esmalte sintético amarillo Triple Acción",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 86134.32,
     "contado": 71190.02,
     "contado_normal": 71190.02,
     "foto": "PSP015.webp"
    },
    {
     "codigo": "PSP016",
     "nombre": "Esmalte sintético marrón tinaja Triple Acción",
     "detalle": "1/2 l",
     "grupo": "pint",
     "lista": 16078.11,
     "contado": 13288.55,
     "contado_normal": 13288.55,
     "foto": "PSP016.webp",
     "destacado": 2
    },
    {
     "codigo": "PSP017",
     "nombre": "Esmalte sintético marrón tinaja Triple Acción",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 22352.32,
     "contado": 18474.19,
     "contado_normal": 18474.19,
     "foto": "PSP017.webp"
    },
    {
     "codigo": "PSP018",
     "nombre": "Esmalte sintético marrón tinaja Triple Acción",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 73830.28,
     "contado": 61020.73,
     "contado_normal": 61020.73,
     "foto": "PSP018.webp"
    },
    {
     "codigo": "PSP019",
     "nombre": "Esmalte sintético marrón Triple Acción",
     "detalle": "1/2 l",
     "grupo": "pint",
     "lista": 16078.11,
     "contado": 13288.55,
     "contado_normal": 13288.55,
     "foto": "PSP019.webp"
    },
    {
     "codigo": "PSP020",
     "nombre": "Esmalte sintético marrón Triple Acción",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 22352.32,
     "contado": 18474.19,
     "contado_normal": 18474.19,
     "foto": "PSP020.webp"
    },
    {
     "codigo": "PSP021",
     "nombre": "Esmalte sintético marrón Triple Acción",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 73830.28,
     "contado": 61020.73,
     "contado_normal": 61020.73,
     "foto": "PSP021.webp"
    },
    {
     "codigo": "PSP022",
     "nombre": "Esmalte sintético naranja Triple Acción",
     "detalle": "1/2 l",
     "grupo": "pint",
     "lista": 17225.64,
     "contado": 14236.99,
     "contado_normal": 14236.99,
     "foto": "PSP022.webp"
    },
    {
     "codigo": "PSP023",
     "nombre": "Esmalte sintético naranja Triple Acción",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 24585.92,
     "contado": 20320.26,
     "contado_normal": 20320.26,
     "foto": "PSP023.webp"
    },
    {
     "codigo": "PSP024",
     "nombre": "Esmalte sintético naranja Triple Acción",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 86134.32,
     "contado": 71190.02,
     "contado_normal": 71190.02,
     "foto": "PSP024.webp"
    },
    {
     "codigo": "PSP025",
     "nombre": "Esmalte sintético bermellón Triple Acción",
     "detalle": "1/2 l",
     "grupo": "pint",
     "lista": 17225.64,
     "contado": 14236.99,
     "contado_normal": 14236.99,
     "foto": "PSP025.webp"
    },
    {
     "codigo": "PSP006",
     "nombre": "Esmalte sintético blanco satinado Triple Acción",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 86134.32,
     "contado": 71190.02,
     "contado_normal": 71190.02,
     "foto": "PSP006.webp"
    },
    {
     "codigo": "PSP007",
     "nombre": "Esmalte sintético blanco mate Triple Acción",
     "detalle": "1/2 l",
     "grupo": "pint",
     "lista": 17225.64,
     "contado": 14236.99,
     "contado_normal": 14236.99,
     "foto": "PSP007.webp"
    },
    {
     "codigo": "PSP008",
     "nombre": "Esmalte sintético blanco mate Triple Acción",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 24585.92,
     "contado": 20320.26,
     "contado_normal": 20320.26,
     "foto": "PSP008.webp"
    },
    {
     "codigo": "PSP009",
     "nombre": "Esmalte sintético blanco mate Triple Acción",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 86134.32,
     "contado": 71190.02,
     "contado_normal": 71190.02,
     "foto": "PSP009.webp"
    },
    {
     "codigo": "PSP010",
     "nombre": "Esmalte sintético marfil champagne Triple Acción",
     "detalle": "1/2 l",
     "grupo": "pint",
     "lista": 17225.64,
     "contado": 14236.99,
     "contado_normal": 14236.99,
     "foto": "PSP010.webp"
    },
    {
     "codigo": "PSP011",
     "nombre": "Esmalte sintético marfil champagne Triple Acción",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 24585.92,
     "contado": 20320.26,
     "contado_normal": 20320.26,
     "foto": "PSP011.webp"
    },
    {
     "codigo": "PSP012",
     "nombre": "Esmalte sintético marfil champagne Triple Acción",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 86134.32,
     "contado": 71190.02,
     "contado_normal": 71190.02,
     "foto": "PSP012.webp"
    },
    {
     "codigo": "PSP013",
     "nombre": "Esmalte sintético amarillo Triple Acción",
     "detalle": "1/2 l",
     "grupo": "pint",
     "lista": 17225.64,
     "contado": 14236.99,
     "contado_normal": 14236.99,
     "foto": "PSP013.webp"
    },
    {
     "codigo": "PSP014",
     "nombre": "Esmalte sintético amarillo Triple Acción",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 24585.92,
     "contado": 20320.26,
     "contado_normal": 20320.26,
     "foto": "PSP014.webp"
    },
    {
     "codigo": "PSP026",
     "nombre": "Esmalte sintético bermellón Triple Acción",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 24585.92,
     "contado": 20320.26,
     "contado_normal": 20320.26,
     "foto": "PSP026.webp"
    },
    {
     "codigo": "PSP027",
     "nombre": "Esmalte sintético bermellón Triple Acción",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 86134.32,
     "contado": 71190.02,
     "contado_normal": 71190.02,
     "foto": "PSP027.webp"
    },
    {
     "codigo": "PSP028",
     "nombre": "Esmalte sintético verde inglés Triple Acción",
     "detalle": "1/2 l",
     "grupo": "pint",
     "lista": 16078.11,
     "contado": 13288.55,
     "contado_normal": 13288.55,
     "foto": "PSP028.webp"
    },
    {
     "codigo": "PSP029",
     "nombre": "Esmalte sintético verde inglés Triple Acción",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 22352.32,
     "contado": 18474.19,
     "contado_normal": 18474.19,
     "foto": "PSP029.webp"
    },
    {
     "codigo": "PSP030",
     "nombre": "Esmalte sintético verde inglés Triple Acción",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 73830.28,
     "contado": 61020.73,
     "contado_normal": 61020.73,
     "foto": "PSP030.webp"
    },
    {
     "codigo": "PSP031",
     "nombre": "Esmalte sintético azul Traful Triple Acción",
     "detalle": "1/2 l",
     "grupo": "pint",
     "lista": 17225.64,
     "contado": 14236.99,
     "contado_normal": 14236.99,
     "foto": "PSP031.webp"
    },
    {
     "codigo": "PSP032",
     "nombre": "Esmalte sintético azul Traful Triple Acción",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 24585.92,
     "contado": 20320.26,
     "contado_normal": 20320.26,
     "foto": "PSP032.webp"
    },
    {
     "codigo": "PSP033",
     "nombre": "Esmalte sintético azul Traful Triple Acción",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 86134.32,
     "contado": 71190.02,
     "contado_normal": 71190.02,
     "foto": "PSP033.webp"
    },
    {
     "codigo": "PSP034",
     "nombre": "Esmalte sintético azul marino Triple Acción",
     "detalle": "1/2 l",
     "grupo": "pint",
     "lista": 16078.11,
     "contado": 13288.55,
     "contado_normal": 13288.55,
     "foto": "PSP034.webp"
    },
    {
     "codigo": "PSP035",
     "nombre": "Esmalte sintético azul marino Triple Acción",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 22352.32,
     "contado": 18474.19,
     "contado_normal": 18474.19,
     "foto": "PSP035.webp"
    },
    {
     "codigo": "PSP036",
     "nombre": "Esmalte sintético azul marino Triple Acción",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 73830.28,
     "contado": 61020.73,
     "contado_normal": 61020.73,
     "foto": "PSP036.webp"
    },
    {
     "codigo": "PSP037",
     "nombre": "Esmalte sintético negro brillante Triple Acción",
     "detalle": "1/2 l",
     "grupo": "pint",
     "lista": 16078.11,
     "contado": 13288.55,
     "contado_normal": 13288.55,
     "foto": "PSP037.webp"
    },
    {
     "codigo": "PSP038",
     "nombre": "Esmalte sintético negro brillante Triple Acción",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 22352.32,
     "contado": 18474.19,
     "contado_normal": 18474.19,
     "foto": "PSP038.webp"
    },
    {
     "codigo": "PSP039",
     "nombre": "Esmalte sintético negro brillante Triple Acción",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 73830.28,
     "contado": 61020.73,
     "contado_normal": 61020.73,
     "foto": "PSP039.webp"
    },
    {
     "codigo": "PSP040",
     "nombre": "Esmalte sintético negro satinado Triple Acción",
     "detalle": "1/2 l",
     "grupo": "pint",
     "lista": 16078.11,
     "contado": 13288.55,
     "contado_normal": 13288.55,
     "foto": "PSP040.webp"
    },
    {
     "codigo": "PSP041",
     "nombre": "Esmalte sintético negro satinado Triple Acción",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 22352.32,
     "contado": 18474.19,
     "contado_normal": 18474.19,
     "foto": "PSP041.webp"
    },
    {
     "codigo": "PSP042",
     "nombre": "Esmalte sintético negro satinado Triple Acción",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 73830.28,
     "contado": 61020.73,
     "contado_normal": 61020.73,
     "foto": "PSP042.webp"
    },
    {
     "codigo": "PSP043",
     "nombre": "Esmalte sintético negro mate Triple Acción",
     "detalle": "1/2 l",
     "grupo": "pint",
     "lista": 16078.11,
     "contado": 13288.55,
     "contado_normal": 13288.55,
     "foto": "PSP043.webp"
    },
    {
     "codigo": "PSP044",
     "nombre": "Esmalte sintético negro mate Triple Acción",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 22352.32,
     "contado": 18474.19,
     "contado_normal": 18474.19,
     "foto": "PSP044.webp"
    },
    {
     "codigo": "PSP045",
     "nombre": "Esmalte sintético negro mate Triple Acción",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 73830.28,
     "contado": 61020.73,
     "contado_normal": 61020.73,
     "foto": "PSP045.webp"
    },
    {
     "codigo": "PSP046",
     "nombre": "Esmalte sintético gris espacial Triple Acción",
     "detalle": "1/2 l",
     "grupo": "pint",
     "lista": 17225.64,
     "contado": 14236.99,
     "contado_normal": 14236.99,
     "foto": "PSP046.webp"
    },
    {
     "codigo": "PSP047",
     "nombre": "Esmalte sintético gris espacial Triple Acción",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 24585.92,
     "contado": 20320.26,
     "contado_normal": 20320.26,
     "foto": "PSP047.webp"
    },
    {
     "codigo": "PSP048",
     "nombre": "Esmalte sintético gris espacial Triple Acción",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 86134.32,
     "contado": 71190.02,
     "contado_normal": 71190.02,
     "foto": "PSP048.webp"
    },
    {
     "codigo": "PSP049",
     "nombre": "Esmalte sintético gris Triple Acción",
     "detalle": "1/2 l",
     "grupo": "pint",
     "lista": 16078.11,
     "contado": 13288.55,
     "contado_normal": 13288.55,
     "foto": "PSP049.webp"
    },
    {
     "codigo": "PSP050",
     "nombre": "Esmalte sintético gris Triple Acción",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 22352.32,
     "contado": 18474.19,
     "contado_normal": 18474.19,
     "foto": "PSP050.webp"
    },
    {
     "codigo": "PSP051",
     "nombre": "Esmalte sintético gris Triple Acción",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 73830.28,
     "contado": 61020.73,
     "contado_normal": 61020.73,
     "foto": "PSP051.webp"
    },
    {
     "codigo": "PMP001",
     "nombre": "Membrana líquida techos fibrada blanco",
     "detalle": "4 l",
     "grupo": "imp",
     "lista": 47340.37,
     "contado": 39126.82,
     "contado_normal": 39126.82,
     "foto": "PMP001.webp",
     "destacado": 4
    },
    {
     "codigo": "PMP002",
     "nombre": "Membrana líquida techos fibrada blanco",
     "detalle": "10 l",
     "grupo": "imp",
     "lista": 108423.05,
     "contado": 89611.65,
     "contado_normal": 89611.65,
     "foto": "PMP002.webp"
    },
    {
     "codigo": "PMP003",
     "nombre": "Membrana líquida techos fibrada blanco",
     "detalle": "20 l",
     "grupo": "imp",
     "lista": 203385.67,
     "contado": 168098.25,
     "contado_normal": 168098.25,
     "foto": "PMP003.webp"
    },
    {
     "codigo": "PMP004",
     "nombre": "Membrana líquida techos fibrada rojo",
     "detalle": "4 l",
     "grupo": "imp",
     "lista": 47340.37,
     "contado": 39126.82,
     "contado_normal": 39126.82,
     "foto": "PMP004.webp"
    },
    {
     "codigo": "PMP005",
     "nombre": "Membrana líquida techos fibrada rojo",
     "detalle": "10 l",
     "grupo": "imp",
     "lista": 108423.06,
     "contado": 89611.66,
     "contado_normal": 89611.66,
     "foto": "PMP005.webp"
    },
    {
     "codigo": "PMP006",
     "nombre": "Membrana líquida techos fibrada rojo",
     "detalle": "20 l",
     "grupo": "imp",
     "lista": 203385.67,
     "contado": 168098.25,
     "contado_normal": 168098.25,
     "foto": "PMP006.webp"
    },
    {
     "codigo": "PMP007",
     "nombre": "Membrana líquida en pasta blanco",
     "detalle": "4 l",
     "grupo": "imp",
     "lista": 48133.31,
     "contado": 39782.18,
     "contado_normal": 39782.18,
     "foto": "PMP007.webp",
     "destacado": 5
    },
    {
     "codigo": "PMP008",
     "nombre": "Membrana líquida en pasta blanco",
     "detalle": "10 l",
     "grupo": "imp",
     "lista": 113063.43,
     "contado": 93446.92,
     "contado_normal": 93446.92,
     "foto": "PMP008.webp"
    },
    {
     "codigo": "PMP009",
     "nombre": "Membrana líquida en pasta blanco",
     "detalle": "20 l",
     "grupo": "imp",
     "lista": 216665.67,
     "contado": 179074.17,
     "contado_normal": 179074.17,
     "foto": "PMP009.webp"
    },
    {
     "codigo": "PMP010",
     "nombre": "Membrana líquida en pasta rojo",
     "detalle": "4 l",
     "grupo": "imp",
     "lista": 48133.31,
     "contado": 39782.18,
     "contado_normal": 39782.18,
     "foto": "PMP010.webp"
    },
    {
     "codigo": "PMP011",
     "nombre": "Membrana líquida en pasta rojo",
     "detalle": "10 l",
     "grupo": "imp",
     "lista": 113063.43,
     "contado": 93446.92,
     "contado_normal": 93446.92,
     "foto": "PMP011.webp"
    },
    {
     "codigo": "PMP012",
     "nombre": "Membrana líquida en pasta rojo",
     "detalle": "20 l",
     "grupo": "imp",
     "lista": 216665.67,
     "contado": 179074.17,
     "contado_normal": 179074.17,
     "foto": "PMP012.webp"
    },
    {
     "codigo": "PLP001",
     "nombre": "Látex Premium interior/exterior",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 12885.75,
     "contado": 10650.07,
     "contado_normal": 10650.07,
     "foto": "PLP001.webp",
     "destacado": 0
    },
    {
     "codigo": "PLP002",
     "nombre": "Látex Premium interior/exterior",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 42497.66,
     "contado": 35124.31,
     "contado_normal": 35124.31,
     "foto": "PLP002.webp"
    },
    {
     "codigo": "PLP003",
     "nombre": "Látex Premium interior/exterior",
     "detalle": "10 l",
     "grupo": "pint",
     "lista": 96612.94,
     "contado": 79850.6,
     "contado_normal": 79850.6,
     "foto": "PLP003.webp"
    },
    {
     "codigo": "PLP004",
     "nombre": "Látex Premium interior/exterior",
     "detalle": "20 l",
     "grupo": "pint",
     "lista": 179165.85,
     "contado": 148080.58,
     "contado_normal": 148080.58,
     "foto": "PLP004.webp"
    },
    {
     "codigo": "LCP001",
     "nombre": "Látex Premium interior/exterior borgoña",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 15295.85,
     "contado": 12642.02,
     "contado_normal": 12642.02,
     "foto": "LCP001.webp",
     "destacado": 1
    },
    {
     "codigo": "LCP002",
     "nombre": "Látex Premium interior/exterior borgoña",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 52478.67,
     "contado": 43373.62,
     "contado_normal": 43373.62,
     "foto": "LCP002.webp"
    },
    {
     "codigo": "LCP003",
     "nombre": "Látex Premium interior/exterior borgoña",
     "detalle": "10 l",
     "grupo": "pint",
     "lista": 127563.54,
     "contado": 105431.26,
     "contado_normal": 105431.26,
     "foto": "LCP003.webp"
    },
    {
     "codigo": "LCP004",
     "nombre": "Látex Premium interior/exterior borgoña",
     "detalle": "20 l",
     "grupo": "pint",
     "lista": 236609.8,
     "contado": 195558.0,
     "contado_normal": 195558.0,
     "foto": "LCP004.webp"
    },
    {
     "codigo": "LCP005",
     "nombre": "Látex Premium interior/exterior rojo teja",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 15295.85,
     "contado": 12642.02,
     "contado_normal": 12642.02,
     "foto": "LCP005.webp"
    },
    {
     "codigo": "LCP006",
     "nombre": "Látex Premium interior/exterior rojo teja",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 52478.67,
     "contado": 43373.62,
     "contado_normal": 43373.62,
     "foto": "LCP006.webp"
    },
    {
     "codigo": "LCP007",
     "nombre": "Látex Premium interior/exterior rojo teja",
     "detalle": "10 l",
     "grupo": "pint",
     "lista": 127563.54,
     "contado": 105431.26,
     "contado_normal": 105431.26,
     "foto": "LCP007.webp"
    },
    {
     "codigo": "LCP008",
     "nombre": "Látex Premium interior/exterior rojo teja",
     "detalle": "20 l",
     "grupo": "pint",
     "lista": 236609.8,
     "contado": 195558.0,
     "contado_normal": 195558.0,
     "foto": "LCP008.webp"
    },
    {
     "codigo": "LCP009",
     "nombre": "Látex Premium interior/exterior violeta",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 15295.85,
     "contado": 12642.02,
     "contado_normal": 12642.02,
     "foto": "LCP009.webp"
    },
    {
     "codigo": "LCP010",
     "nombre": "Látex Premium interior/exterior violeta",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 52478.67,
     "contado": 43373.62,
     "contado_normal": 43373.62,
     "foto": "LCP010.webp"
    },
    {
     "codigo": "LCP011",
     "nombre": "Látex Premium interior/exterior violeta",
     "detalle": "10 l",
     "grupo": "pint",
     "lista": 127563.54,
     "contado": 105431.26,
     "contado_normal": 105431.26,
     "foto": "LCP011.webp"
    },
    {
     "codigo": "LCP012",
     "nombre": "Látex Premium interior/exterior violeta",
     "detalle": "20 l",
     "grupo": "pint",
     "lista": 236609.8,
     "contado": 195558.0,
     "contado_normal": 195558.0,
     "foto": "LCP012.webp"
    },
    {
     "codigo": "LCP013",
     "nombre": "Látex Premium interior/exterior ocre",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 15295.85,
     "contado": 12642.02,
     "contado_normal": 12642.02,
     "foto": "LCP013.webp"
    },
    {
     "codigo": "LCP014",
     "nombre": "Látex Premium interior/exterior ocre",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 52478.67,
     "contado": 43373.62,
     "contado_normal": 43373.62,
     "foto": "LCP014.webp"
    },
    {
     "codigo": "LCP015",
     "nombre": "Látex Premium interior/exterior ocre",
     "detalle": "10 l",
     "grupo": "pint",
     "lista": 127563.54,
     "contado": 105431.26,
     "contado_normal": 105431.26,
     "foto": "LCP015.webp"
    },
    {
     "codigo": "LCP016",
     "nombre": "Látex Premium interior/exterior ocre",
     "detalle": "20 l",
     "grupo": "pint",
     "lista": 236609.8,
     "contado": 195558.0,
     "contado_normal": 195558.0,
     "foto": "LCP016.webp"
    },
    {
     "codigo": "LCP017",
     "nombre": "Látex Premium interior/exterior amarillo",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 15295.85,
     "contado": 12642.02,
     "contado_normal": 12642.02,
     "foto": "LCP017.webp"
    },
    {
     "codigo": "LCP018",
     "nombre": "Látex Premium interior/exterior amarillo",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 52478.67,
     "contado": 43373.62,
     "contado_normal": 43373.62,
     "foto": "LCP018.webp"
    },
    {
     "codigo": "LCP019",
     "nombre": "Látex Premium interior/exterior amarillo",
     "detalle": "10 l",
     "grupo": "pint",
     "lista": 127563.54,
     "contado": 105431.26,
     "contado_normal": 105431.26,
     "foto": "LCP019.webp"
    },
    {
     "codigo": "LCP020",
     "nombre": "Látex Premium interior/exterior amarillo",
     "detalle": "20 l",
     "grupo": "pint",
     "lista": 236609.8,
     "contado": 195558.0,
     "contado_normal": 195558.0,
     "foto": "LCP020.webp"
    },
    {
     "codigo": "LCP021",
     "nombre": "Látex Premium interior/exterior bermellón",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 15295.85,
     "contado": 12642.02,
     "contado_normal": 12642.02,
     "foto": "LCP021.webp"
    },
    {
     "codigo": "LCP022",
     "nombre": "Látex Premium interior/exterior bermellón",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 52478.67,
     "contado": 43373.62,
     "contado_normal": 43373.62,
     "foto": "LCP022.webp"
    },
    {
     "codigo": "LCP023",
     "nombre": "Látex Premium interior/exterior bermellón",
     "detalle": "10 l",
     "grupo": "pint",
     "lista": 127563.54,
     "contado": 105431.26,
     "contado_normal": 105431.26,
     "foto": "LCP023.webp"
    },
    {
     "codigo": "LCP024",
     "nombre": "Látex Premium interior/exterior bermellón",
     "detalle": "20 l",
     "grupo": "pint",
     "lista": 236609.8,
     "contado": 195558.0,
     "contado_normal": 195558.0,
     "foto": "LCP024.webp"
    },
    {
     "codigo": "LCP025",
     "nombre": "Látex Premium interior/exterior azul",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 15295.85,
     "contado": 12642.02,
     "contado_normal": 12642.02,
     "foto": "LCP025.webp"
    },
    {
     "codigo": "LCP026",
     "nombre": "Látex Premium interior/exterior azul",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 52478.67,
     "contado": 43373.62,
     "contado_normal": 43373.62,
     "foto": "LCP026.webp"
    },
    {
     "codigo": "LCP027",
     "nombre": "Látex Premium interior/exterior azul",
     "detalle": "10 l",
     "grupo": "pint",
     "lista": 127563.54,
     "contado": 105431.26,
     "contado_normal": 105431.26,
     "foto": "LCP027.webp"
    },
    {
     "codigo": "LCP028",
     "nombre": "Látex Premium interior/exterior azul",
     "detalle": "20 l",
     "grupo": "pint",
     "lista": 236609.8,
     "contado": 195558.0,
     "contado_normal": 195558.0,
     "foto": "LCP028.webp"
    },
    {
     "codigo": "LCP029",
     "nombre": "Látex Premium interior/exterior naranja",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 15295.85,
     "contado": 12642.02,
     "contado_normal": 12642.02,
     "foto": "LCP029.webp"
    },
    {
     "codigo": "LCP030",
     "nombre": "Látex Premium interior/exterior naranja",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 52478.67,
     "contado": 43373.62,
     "contado_normal": 43373.62,
     "foto": "LCP030.webp"
    },
    {
     "codigo": "LCP031",
     "nombre": "Látex Premium interior/exterior naranja",
     "detalle": "10 l",
     "grupo": "pint",
     "lista": 127563.54,
     "contado": 105431.26,
     "contado_normal": 105431.26,
     "foto": "LCP031.webp"
    },
    {
     "codigo": "LCP032",
     "nombre": "Látex Premium interior/exterior naranja",
     "detalle": "20 l",
     "grupo": "pint",
     "lista": 236609.8,
     "contado": 195558.0,
     "contado_normal": 195558.0,
     "foto": "LCP032.webp"
    },
    {
     "codigo": "LCP033",
     "nombre": "Látex Premium interior/exterior marrón",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 15295.85,
     "contado": 12642.02,
     "contado_normal": 12642.02,
     "foto": "LCP033.webp"
    },
    {
     "codigo": "LCP034",
     "nombre": "Látex Premium interior/exterior marrón",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 52478.67,
     "contado": 43373.62,
     "contado_normal": 43373.62,
     "foto": "LCP034.webp"
    },
    {
     "codigo": "LCP035",
     "nombre": "Látex Premium interior/exterior marrón",
     "detalle": "10 l",
     "grupo": "pint",
     "lista": 127563.54,
     "contado": 105431.26,
     "contado_normal": 105431.26,
     "foto": "LCP035.webp"
    },
    {
     "codigo": "LCP036",
     "nombre": "Látex Premium interior/exterior marrón",
     "detalle": "20 l",
     "grupo": "pint",
     "lista": 236609.8,
     "contado": 195558.0,
     "contado_normal": 195558.0,
     "foto": "LCP036.webp"
    },
    {
     "codigo": "LCP037",
     "nombre": "Látex Premium interior/exterior verde manzana",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 15295.85,
     "contado": 12642.02,
     "contado_normal": 12642.02,
     "foto": "LCP037.webp"
    },
    {
     "codigo": "LCP038",
     "nombre": "Látex Premium interior/exterior verde manzana",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 52478.67,
     "contado": 43373.62,
     "contado_normal": 43373.62,
     "foto": "LCP038.webp"
    },
    {
     "codigo": "LCP039",
     "nombre": "Látex Premium interior/exterior verde manzana",
     "detalle": "10 l",
     "grupo": "pint",
     "lista": 127563.54,
     "contado": 105431.26,
     "contado_normal": 105431.26,
     "foto": "LCP039.webp"
    },
    {
     "codigo": "LCP040",
     "nombre": "Látex Premium interior/exterior verde manzana",
     "detalle": "20 l",
     "grupo": "pint",
     "lista": 236609.8,
     "contado": 195558.0,
     "contado_normal": 195558.0,
     "foto": "LCP040.webp"
    },
    {
     "codigo": "LCP041",
     "nombre": "Látex Premium interior/exterior verde foresta",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 15295.85,
     "contado": 12642.02,
     "contado_normal": 12642.02,
     "foto": "LCP041.webp"
    },
    {
     "codigo": "LCP042",
     "nombre": "Látex Premium interior/exterior verde foresta",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 52478.67,
     "contado": 43373.62,
     "contado_normal": 43373.62,
     "foto": "LCP042.webp"
    },
    {
     "codigo": "LCP043",
     "nombre": "Látex Premium interior/exterior verde foresta",
     "detalle": "10 l",
     "grupo": "pint",
     "lista": 127563.54,
     "contado": 105431.26,
     "contado_normal": 105431.26,
     "foto": "LCP043.webp"
    },
    {
     "codigo": "LCP044",
     "nombre": "Látex Premium interior/exterior verde foresta",
     "detalle": "20 l",
     "grupo": "pint",
     "lista": 236609.8,
     "contado": 195558.0,
     "contado_normal": 195558.0,
     "foto": "LCP044.webp"
    },
    {
     "codigo": "LCP045",
     "nombre": "Látex Premium interior/exterior gris cemento",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 15295.85,
     "contado": 12642.02,
     "contado_normal": 12642.02,
     "foto": "LCP045.webp"
    },
    {
     "codigo": "LCP046",
     "nombre": "Látex Premium interior/exterior gris cemento",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 52478.67,
     "contado": 43373.62,
     "contado_normal": 43373.62,
     "foto": "LCP046.webp"
    },
    {
     "codigo": "LCP047",
     "nombre": "Látex Premium interior/exterior gris cemento",
     "detalle": "10 l",
     "grupo": "pint",
     "lista": 127563.54,
     "contado": 105431.26,
     "contado_normal": 105431.26,
     "foto": "LCP047.webp"
    },
    {
     "codigo": "LCP049",
     "nombre": "Látex Premium interior/exterior negro",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 15295.85,
     "contado": 12642.02,
     "contado_normal": 12642.02,
     "foto": "LCP049.webp"
    },
    {
     "codigo": "LCP050",
     "nombre": "Látex Premium interior/exterior negro",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 52478.67,
     "contado": 43373.62,
     "contado_normal": 43373.62,
     "foto": "LCP050.webp"
    },
    {
     "codigo": "LCP051",
     "nombre": "Látex Premium interior/exterior negro",
     "detalle": "10 l",
     "grupo": "pint",
     "lista": 127563.54,
     "contado": 105431.26,
     "contado_normal": 105431.26,
     "foto": "LCP051.webp"
    },
    {
     "codigo": "LCP052",
     "nombre": "Látex Premium interior/exterior negro",
     "detalle": "20 l",
     "grupo": "pint",
     "lista": 236609.8,
     "contado": 195558.0,
     "contado_normal": 195558.0,
     "foto": "LCP052.webp"
    },
    {
     "codigo": "PRP012",
     "nombre": "Revestimiento plástico textura media interior/exterior terracota",
     "detalle": "25 kg",
     "grupo": "pint",
     "lista": 164968.58,
     "contado": 136346.53,
     "contado_normal": 136346.53,
     "foto": "PRP012.webp"
    },
    {
     "codigo": "LCP053",
     "nombre": "Látex Premium interior/exterior rosa",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 15295.85,
     "contado": 12642.02,
     "contado_normal": 12642.02,
     "foto": "LCP053.webp"
    },
    {
     "codigo": "LCP054",
     "nombre": "Látex Premium interior/exterior rosa",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 52478.67,
     "contado": 43373.62,
     "contado_normal": 43373.62,
     "foto": "LCP054.webp"
    },
    {
     "codigo": "LCP055",
     "nombre": "Látex Premium interior/exterior rosa",
     "detalle": "10 l",
     "grupo": "pint",
     "lista": 127563.54,
     "contado": 105431.26,
     "contado_normal": 105431.26,
     "foto": "LCP055.webp"
    },
    {
     "codigo": "LCP056",
     "nombre": "Látex Premium interior/exterior rosa",
     "detalle": "20 l",
     "grupo": "pint",
     "lista": 236609.8,
     "contado": 195558.0,
     "contado_normal": 195558.0,
     "foto": "LCP056.webp"
    },
    {
     "codigo": "LCP057",
     "nombre": "Látex Premium interior/exterior beige",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 15295.85,
     "contado": 12642.02,
     "contado_normal": 12642.02,
     "foto": "LCP057.webp"
    },
    {
     "codigo": "LCP058",
     "nombre": "Látex Premium interior/exterior beige",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 52478.67,
     "contado": 43373.62,
     "contado_normal": 43373.62,
     "foto": "LCP058.webp"
    },
    {
     "codigo": "LCP059",
     "nombre": "Látex Premium interior/exterior beige",
     "detalle": "10 l",
     "grupo": "pint",
     "lista": 127563.54,
     "contado": 105431.26,
     "contado_normal": 105431.26,
     "foto": "LCP059.webp"
    },
    {
     "codigo": "LCP060",
     "nombre": "Látex Premium interior/exterior beige",
     "detalle": "20 l",
     "grupo": "pint",
     "lista": 236609.8,
     "contado": 195558.0,
     "contado_normal": 195558.0,
     "foto": "LCP060.webp"
    },
    {
     "codigo": "LCP061",
     "nombre": "Látex Premium interior/exterior celeste oscuro",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 15295.85,
     "contado": 12642.02,
     "contado_normal": 12642.02,
     "foto": "LCP061.webp"
    },
    {
     "codigo": "LCP062",
     "nombre": "Látex Premium interior/exterior celeste oscuro",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 52478.67,
     "contado": 43373.62,
     "contado_normal": 43373.62,
     "foto": "LCP062.webp"
    },
    {
     "codigo": "LCP063",
     "nombre": "Látex Premium interior/exterior celeste oscuro",
     "detalle": "10 l",
     "grupo": "pint",
     "lista": 127563.54,
     "contado": 105431.26,
     "contado_normal": 105431.26,
     "foto": "LCP063.webp"
    },
    {
     "codigo": "LCP064",
     "nombre": "Látex Premium interior/exterior celeste oscuro",
     "detalle": "20 l",
     "grupo": "pint",
     "lista": 236609.8,
     "contado": 195558.0,
     "contado_normal": 195558.0,
     "foto": "LCP064.webp"
    },
    {
     "codigo": "LCP065",
     "nombre": "Látex Premium interior/exterior gris",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 15295.85,
     "contado": 12642.02,
     "contado_normal": 12642.02,
     "foto": "LCP065.webp"
    },
    {
     "codigo": "LCP066",
     "nombre": "Látex Premium interior/exterior gris",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 52478.67,
     "contado": 43373.62,
     "contado_normal": 43373.62,
     "foto": "LCP066.webp"
    },
    {
     "codigo": "LCP067",
     "nombre": "Látex Premium interior/exterior gris",
     "detalle": "10 l",
     "grupo": "pint",
     "lista": 127563.54,
     "contado": 105431.26,
     "contado_normal": 105431.26,
     "foto": "LCP067.webp"
    },
    {
     "codigo": "LCP068",
     "nombre": "Látex Premium interior/exterior gris",
     "detalle": "20 l",
     "grupo": "pint",
     "lista": 236609.8,
     "contado": 195558.0,
     "contado_normal": 195558.0,
     "foto": "LCP068.webp"
    },
    {
     "codigo": "LCP072",
     "nombre": "Látex Premium interior/exterior gris cemento",
     "detalle": "20 l",
     "grupo": "pint",
     "lista": 236609.8,
     "contado": 195558.0,
     "contado_normal": 195558.0,
     "foto": "LCP072.webp"
    }
   ]
  },
  {
   "id": "talento",
   "nombre": "Talento",
   "rubro": "Pinturas",
   "tipo": "contado",
   "chip": "Contado",
   "rotulo": "Contado o transf.",
   "pres": "Lista consumidor final de PalJet al 15/12/2026",
   "desde": "2026-11-29",
   "productos": [
    {
     "codigo": "PFA001",
     "nombre": "Membrana líquida frentes blanca",
     "detalle": "10 l",
     "grupo": "imp",
     "lista": 87249.8,
     "contado": 72111.96,
     "contado_normal": 72111.96,
     "foto": "PFA001.webp",
     "destacado": 5
    },
    {
     "codigo": "PFA002",
     "nombre": "Membrana líquida frentes blanca",
     "detalle": "20 l",
     "grupo": "imp",
     "lista": 170038.05,
     "contado": 140536.45,
     "contado_normal": 140536.45,
     "foto": "PFA002.webp"
    },
    {
     "codigo": "PLT001",
     "nombre": "Látex interior/exterior lavable",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 7664.17,
     "contado": 6334.44,
     "contado_normal": 6334.44,
     "foto": "PLT001.webp",
     "destacado": 1
    },
    {
     "codigo": "PLT002",
     "nombre": "Látex interior/exterior lavable",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 28868.17,
     "contado": 23859.54,
     "contado_normal": 23859.54,
     "foto": "PLT002.webp"
    },
    {
     "codigo": "PLT003",
     "nombre": "Látex interior/exterior lavable",
     "detalle": "10 l",
     "grupo": "pint",
     "lista": 63299.34,
     "contado": 52316.9,
     "contado_normal": 52316.9,
     "foto": "PLT003.webp"
    },
    {
     "codigo": "PLT004",
     "nombre": "Látex interior/exterior lavable",
     "detalle": "20 l",
     "grupo": "pint",
     "lista": 109959.87,
     "contado": 90881.83,
     "contado_normal": 90881.83,
     "foto": "PLT004.webp"
    },
    {
     "codigo": "PET001",
     "nombre": "Enduido interior/exterior",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 6434.61,
     "contado": 5318.21,
     "contado_normal": 5318.21,
     "foto": "PET001.webp",
     "destacado": 0
    },
    {
     "codigo": "PET002",
     "nombre": "Enduido interior/exterior",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 19077.02,
     "contado": 15767.15,
     "contado_normal": 15767.15,
     "foto": "PET002.webp"
    },
    {
     "codigo": "PET003",
     "nombre": "Enduido interior/exterior",
     "detalle": "10 l",
     "grupo": "pint",
     "lista": 40163.78,
     "contado": 33195.36,
     "contado_normal": 33195.36,
     "foto": "PET003.webp"
    },
    {
     "codigo": "PET004",
     "nombre": "Enduido interior/exterior",
     "detalle": "20 l",
     "grupo": "pint",
     "lista": 75310.61,
     "contado": 62244.21,
     "contado_normal": 62244.21,
     "foto": "PET004.webp"
    },
    {
     "codigo": "CMT002",
     "nombre": "Masilla para placas de yeso",
     "detalle": "6 kg",
     "grupo": "pint",
     "lista": 14205.96,
     "contado": 11741.23,
     "contado_normal": 11741.23,
     "foto": "CMT002.webp",
     "destacado": 3
    },
    {
     "codigo": "CMT003",
     "nombre": "Masilla para placas de yeso",
     "detalle": "32 kg",
     "grupo": "pint",
     "lista": 58943.45,
     "contado": 48716.76,
     "contado_normal": 48716.76,
     "foto": "CMT003.webp"
    },
    {
     "codigo": "CMT004",
     "nombre": "Masilla para placas de yeso",
     "detalle": "15 kg",
     "grupo": "pint",
     "lista": 31059.12,
     "contado": 25670.37,
     "contado_normal": 25670.37,
     "foto": "CMT004.webp"
    },
    {
     "codigo": "PMT001",
     "nombre": "Membrana líquida techos en pasta blanco",
     "detalle": "1 kg",
     "grupo": "imp",
     "lista": 10917.32,
     "contado": 9023.17,
     "contado_normal": 9023.17,
     "foto": "PMT001.webp",
     "destacado": 2
    },
    {
     "codigo": "PMT002",
     "nombre": "Membrana líquida techos en pasta blanco",
     "detalle": "4 kg",
     "grupo": "imp",
     "lista": 34429.77,
     "contado": 28456.21,
     "contado_normal": 28456.21,
     "foto": "PMT002.webp"
    },
    {
     "codigo": "PMT003",
     "nombre": "Membrana líquida techos en pasta blanco",
     "detalle": "10 kg",
     "grupo": "imp",
     "lista": 84929.09,
     "contado": 70193.89,
     "contado_normal": 70193.89,
     "foto": "PMT003.webp"
    },
    {
     "codigo": "PMT004",
     "nombre": "Membrana líquida techos en pasta blanco",
     "detalle": "20 kg",
     "grupo": "imp",
     "lista": 159425.2,
     "contado": 131764.92,
     "contado_normal": 131764.92,
     "foto": "PMT004.webp"
    },
    {
     "codigo": "PMT005",
     "nombre": "Membrana líquida techos en pasta rojo",
     "detalle": "1 kg",
     "grupo": "imp",
     "lista": 10917.32,
     "contado": 9023.17,
     "contado_normal": 9023.17,
     "foto": "PMT005.webp"
    },
    {
     "codigo": "PMT006",
     "nombre": "Membrana líquida techos en pasta rojo",
     "detalle": "4 kg",
     "grupo": "imp",
     "lista": 34429.77,
     "contado": 28456.21,
     "contado_normal": 28456.21,
     "foto": "PMT006.webp"
    },
    {
     "codigo": "PMT007",
     "nombre": "Membrana líquida techos en pasta rojo",
     "detalle": "10 kg",
     "grupo": "imp",
     "lista": 84929.15,
     "contado": 70193.94,
     "contado_normal": 70193.94,
     "foto": "PMT007.webp"
    },
    {
     "codigo": "PMT008",
     "nombre": "Membrana líquida techos en pasta rojo",
     "detalle": "20 kg",
     "grupo": "imp",
     "lista": 159425.2,
     "contado": 131764.92,
     "contado_normal": 131764.92,
     "foto": "PMT008.webp"
    },
    {
     "codigo": "PFT002",
     "nombre": "Fijador sellador al agua",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 17600.52,
     "contado": 14546.83,
     "contado_normal": 14546.83,
     "foto": "PFT002.webp",
     "destacado": 4
    },
    {
     "codigo": "PFT003",
     "nombre": "Fijador sellador al agua",
     "detalle": "10 l",
     "grupo": "pint",
     "lista": 39968.37,
     "contado": 33033.86,
     "contado_normal": 33033.86,
     "foto": "PFT003.webp"
    },
    {
     "codigo": "PFT004",
     "nombre": "Fijador sellador al agua",
     "detalle": "20 l",
     "grupo": "pint",
     "lista": 73895.77,
     "contado": 61074.86,
     "contado_normal": 61074.86,
     "foto": "PFT004.webp"
    }
   ]
  },
  {
   "id": "megaflex",
   "nombre": "Megaflex",
   "rubro": "Impermeabilizantes",
   "tipo": "contado",
   "chip": "Contado",
   "rotulo": "Contado o transf.",
   "pres": "Lista consumidor final de PalJet al 15/12/2026",
   "desde": "2026-11-29",
   "productos": [
    {
     "codigo": "CMM001",
     "nombre": "Membrana asfáltica funda gris No Crack",
     "detalle": "10 m · 35 kg",
     "grupo": "imp",
     "lista": 151377.26,
     "contado": 125113.31,
     "contado_normal": 125113.31,
     "foto": "CMM001.webp",
     "destacado": 4
    },
    {
     "codigo": "CMM005",
     "nombre": "Membrana asfáltica funda verde Geotrans",
     "detalle": "10 m · 40 kg",
     "grupo": "imp",
     "lista": 141786.04,
     "contado": 117186.16,
     "contado_normal": 117186.16,
     "foto": "CMM005.webp"
    },
    {
     "codigo": "CMM006",
     "nombre": "Membrana asfáltica funda verde Geotrans",
     "detalle": "10 m · 36 kg",
     "grupo": "imp",
     "lista": 119583.5,
     "contado": 98835.76,
     "contado_normal": 98835.76,
     "foto": "CMM006.webp",
     "destacado": 3
    },
    {
     "codigo": "PAM001",
     "nombre": "Pintura asfáltica aluminizada",
     "detalle": "1 l",
     "grupo": "imp",
     "lista": 15677.82,
     "contado": 12957.72,
     "contado_normal": 12957.72,
     "foto": "PAM001.webp",
     "destacado": 0
    },
    {
     "codigo": "PEM002",
     "nombre": "Emulsión asfáltica tacho",
     "detalle": "18 l",
     "grupo": "imp",
     "lista": 39944.17,
     "contado": 33013.86,
     "contado_normal": 33013.86,
     "foto": "PEM002.webp",
     "destacado": 1
    },
    {
     "codigo": "CMM007",
     "nombre": "Membrana asfáltica bajo piso funda azul",
     "detalle": "10 m · 35 kg",
     "grupo": "imp",
     "lista": 86241.63,
     "contado": 71278.7,
     "contado_normal": 71278.7,
     "foto": "CMM007.webp",
     "destacado": 2
    },
    {
     "codigo": "CMM008",
     "nombre": "Membrana asfáltica bajo piso funda azul",
     "detalle": "10 m · 40 kg",
     "grupo": "imp",
     "lista": 96374.56,
     "contado": 79653.57,
     "contado_normal": 79653.57,
     "foto": "CMM008.webp"
    }
   ]
  },
  {
   "id": "tinacos",
   "nombre": "Tinacos",
   "rubro": "Tanques",
   "tipo": "contado",
   "chip": "Contado",
   "rotulo": "Contado o transf.",
   "pres": "Lista consumidor final de PalJet al 15/12/2026",
   "desde": "2026-11-29",
   "productos": [
    {
     "codigo": "TNQ002",
     "nombre": "Tanque chato multicapa con equipamiento",
     "detalle": "600 l",
     "grupo": "tan",
     "lista": 513778.53,
     "contado": 424637.96,
     "contado_normal": 424637.96,
     "foto": "TNQ002.webp",
     "destacado": 3
    },
    {
     "codigo": "TNQ003",
     "nombre": "Tanque multicapa con equipamiento arena",
     "detalle": "1100 l",
     "grupo": "tan",
     "lista": 587710.22,
     "contado": 485742.5,
     "contado_normal": 485742.5,
     "foto": "TNQ003.webp"
    },
    {
     "codigo": "TNQ004",
     "nombre": "Tanque multicapa con equipamiento",
     "detalle": "2750 l",
     "grupo": "tan",
     "lista": 1261378.56,
     "contado": 1042529.38,
     "contado_normal": 1042529.38,
     "foto": "TNQ004.webp",
     "destacado": 10
    },
    {
     "codigo": "TNQ005",
     "nombre": "Tanque multicapa con equipamiento",
     "detalle": "400 l",
     "grupo": "tan",
     "lista": 339919.26,
     "contado": 280943.27,
     "contado_normal": 280943.27,
     "foto": "TNQ005.webp",
     "destacado": 0
    },
    {
     "codigo": "TNQ006",
     "nombre": "Tanque multicapa con equipamiento",
     "detalle": "600 l",
     "grupo": "tan",
     "lista": 411840.44,
     "contado": 340386.12,
     "contado_normal": 340386.12,
     "foto": "TNQ006.webp"
    },
    {
     "codigo": "TNQ007",
     "nombre": "Tanque multicapa con equipamiento",
     "detalle": "850 l",
     "grupo": "tan",
     "lista": 513519.09,
     "contado": 424423.53,
     "contado_normal": 424423.53,
     "foto": "TNQ007.webp"
    },
    {
     "codigo": "CIT001",
     "nombre": "Cisterna azul con equipamiento completo",
     "detalle": "400 l",
     "grupo": "tan",
     "lista": 390907.15,
     "contado": 323084.76,
     "contado_normal": 323084.76,
     "foto": "CIT001.webp",
     "destacado": 1
    },
    {
     "codigo": "CIT002",
     "nombre": "Cisterna azul con equipamiento completo",
     "detalle": "600 l",
     "grupo": "tan",
     "lista": 473616.51,
     "contado": 391444.05,
     "contado_normal": 391444.05,
     "foto": "CIT002.webp"
    },
    {
     "codigo": "CIT003",
     "nombre": "Cisterna azul con equipamiento completo",
     "detalle": "850 l",
     "grupo": "tan",
     "lista": 548365.03,
     "contado": 453223.69,
     "contado_normal": 453223.69,
     "foto": "CIT003.webp"
    },
    {
     "codigo": "CIT004",
     "nombre": "Cisterna azul con equipamiento completo",
     "detalle": "1100 l",
     "grupo": "tan",
     "lista": 675866.75,
     "contado": 558603.87,
     "contado_normal": 558603.87,
     "foto": "CIT004.webp"
    },
    {
     "codigo": "CIT005",
     "nombre": "Cisterna azul con equipamiento completo",
     "detalle": "2750 l",
     "grupo": "tan",
     "lista": 1450585.34,
     "contado": 1198908.78,
     "contado_normal": 1198908.78,
     "foto": "CIT005.webp",
     "destacado": 11
    },
    {
     "codigo": "CIT006",
     "nombre": "Cisterna azul abovedada con equipamiento completo",
     "detalle": "1250 l",
     "grupo": "tan",
     "lista": 792256.86,
     "contado": 654800.3,
     "contado_normal": 654800.3,
     "foto": "CIT006.webp",
     "destacado": 7
    },
    {
     "codigo": "TNQ012",
     "nombre": "Tanque chato multicapa con equipamiento",
     "detalle": "1100 l",
     "grupo": "tan",
     "lista": 678228.35,
     "contado": 560555.73,
     "contado_normal": 560555.73,
     "foto": "TNQ012.webp",
     "destacado": 6
    },
    {
     "codigo": "STG001",
     "nombre": "Tanque vertical agroindustrial negro",
     "detalle": "5750 l",
     "grupo": "agro",
     "lista": 3801939.68,
     "contado": 3142303.14,
     "contado_normal": 3142303.14,
     "foto": "STG001.webp"
    },
    {
     "codigo": "STG003",
     "nombre": "Tanque vertical agroindustrial negro",
     "detalle": "8000 l",
     "grupo": "agro",
     "lista": 5307559.58,
     "contado": 4386698.0,
     "contado_normal": 4386698.0,
     "foto": "STG003.webp"
    },
    {
     "codigo": "STG004",
     "nombre": "Tanque vertical agroindustrial negro",
     "detalle": "11000 l",
     "grupo": "agro",
     "lista": 7797476.03,
     "contado": 6444613.94,
     "contado_normal": 6444613.94,
     "foto": "STG004.webp"
    },
    {
     "codigo": "STG005",
     "nombre": "Tanque vertical agroindustrial negro",
     "detalle": "15000 l",
     "grupo": "agro",
     "lista": 10136371.82,
     "contado": 8377711.31,
     "contado_normal": 8377711.31,
     "foto": "STG005.webp"
    },
    {
     "codigo": "STG006",
     "nombre": "Tanque vertical agroindustrial negro",
     "detalle": "26000 l",
     "grupo": "agro",
     "lista": 15966274.04,
     "contado": 13196125.5,
     "contado_normal": 13196125.5,
     "foto": "STG006.webp"
    },
    {
     "codigo": "STG007",
     "nombre": "Tanque vertical agroindustrial negro",
     "detalle": "23000 l",
     "grupo": "agro",
     "lista": 13791575.03,
     "contado": 11398736.76,
     "contado_normal": 11398736.76,
     "foto": "STG007.webp"
    },
    {
     "codigo": "TNQ013",
     "nombre": "Tanque multicapa cuadrado con equipamiento",
     "detalle": "600 l",
     "grupo": "tan",
     "lista": 649510.98,
     "contado": 536820.82,
     "contado_normal": 536820.82,
     "foto": "TNQ013.webp",
     "destacado": 5
    },
    {
     "codigo": "STC002",
     "nombre": "Cámara séptica",
     "detalle": "1250 l",
     "grupo": "sept",
     "lista": 822455.21,
     "contado": 679759.23,
     "contado_normal": 679759.23,
     "foto": "STC002.webp",
     "destacado": 8
    },
    {
     "codigo": "TNQ014",
     "nombre": "Tanque multicapa con equipamiento negro",
     "detalle": "1100 l",
     "grupo": "tan",
     "lista": 558324.71,
     "contado": 461455.37,
     "contado_normal": 461455.37,
     "foto": "TNQ014.webp",
     "destacado": 4
    },
    {
     "codigo": "TNQ015",
     "nombre": "Tanque delgado multicapa con equipamiento",
     "detalle": "500 l",
     "grupo": "tan",
     "lista": 431235.4,
     "contado": 356416.06,
     "contado_normal": 356416.06,
     "foto": "TNQ015.webp",
     "destacado": 2
    },
    {
     "codigo": "TNQ016",
     "nombre": "Tanque multicapa cuadrado con equipamiento",
     "detalle": "1000 l",
     "grupo": "tan",
     "lista": 948569.11,
     "contado": 783992.37,
     "contado_normal": 783992.37,
     "foto": "TNQ016.webp",
     "destacado": 9
    }
   ]
  },
  {
   "id": "mym",
   "nombre": "M&M",
   "rubro": "Biodigestores",
   "tipo": "contado",
   "chip": "Contado",
   "rotulo": "Contado o transf.",
   "pres": "Lista consumidor final de PalJet al 09/12/2026",
   "productos": [
    {
     "codigo": "BIM001",
     "nombre": "Biodigestor M&M BIO + cámara séptica",
     "detalle": "800 l",
     "grupo": "bio",
     "lista": 1425301.35,
     "contado": 1178011.57,
     "contado_normal": 1178011.57,
     "foto": "BIM001.webp",
     "pedido": true,
     "destacado": 0,
     "video": "mym-biodigestor-instalacion"
    },
    {
     "codigo": "BIM002",
     "nombre": "Biodigestor M&M BIO + cámara séptica",
     "detalle": "1300 l",
     "grupo": "bio",
     "lista": 1805235.3,
     "contado": 1492026.98,
     "contado_normal": 1492026.98,
     "foto": "BIM002.webp",
     "destacado": 1,
     "video": "mym-biodigestor-instalacion"
    },
    {
     "codigo": "BIM003",
     "nombre": "Biodigestor M&M BIO + cámara séptica",
     "detalle": "3000 l",
     "grupo": "bio",
     "lista": 2791043.11,
     "contado": 2306797.13,
     "contado_normal": 2306797.13,
     "foto": "BIM003.webp",
     "pedido": true,
     "destacado": 2,
     "video": "mym-biodigestor-instalacion"
    }
   ]
  },
  {
   "id": "peirano",
   "nombre": "Peirano",
   "rubro": "Griferías",
   "tipo": "contado",
   "chip": "Contado",
   "rotulo": "Contado o transf.",
   "pres": "Lista consumidor final de PalJet al 15/12/2026",
   "desde": "2026-11-29",
   "productos": [
    {
     "codigo": "STP002",
     "nombre": "Válvula para mingitorio temporizada Tecno",
     "detalle": "",
     "grupo": "san",
     "lista": 127127.66,
     "contado": 105071.01,
     "contado_normal": 105071.01,
     "foto": "STP002.webp"
    },
    {
     "codigo": "GPR001",
     "nombre": "Grifería de bidet cromo Ares",
     "detalle": "",
     "grupo": "lav",
     "lista": 113120.16,
     "contado": 93493.81,
     "contado_normal": 93493.81,
     "foto": "GPR001.webp"
    },
    {
     "codigo": "GPR002",
     "nombre": "Grifería de bidet Laza",
     "detalle": "",
     "grupo": "lav",
     "lista": 81849.38,
     "contado": 67648.51,
     "contado_normal": 67648.51,
     "foto": "GPR002.webp"
    },
    {
     "codigo": "GPR003",
     "nombre": "Grifería de bidet Renacer",
     "detalle": "",
     "grupo": "lav",
     "lista": 126545.18,
     "contado": 104589.59,
     "contado_normal": 104589.59,
     "foto": "GPR003.webp"
    },
    {
     "codigo": "GPR006",
     "nombre": "Grifería de cocina de mesada monocomando Renacer",
     "detalle": "",
     "grupo": "coc",
     "lista": 96461.49,
     "contado": 79725.42,
     "contado_normal": 79725.42,
     "foto": "GPR006.webp"
    },
    {
     "codigo": "GPR010",
     "nombre": "Grifería de ducha de embutir con transferencia cromo Ares",
     "detalle": "",
     "grupo": "duc",
     "lista": 157010.13,
     "contado": 129768.87,
     "contado_normal": 129768.87,
     "foto": "GPR010.webp"
    },
    {
     "codigo": "GPR011",
     "nombre": "Grifería de ducha blanco/cromo de embutir con transferencia Laza",
     "detalle": "",
     "grupo": "duc",
     "lista": 112959.55,
     "contado": 93361.07,
     "contado_normal": 93361.07,
     "foto": "GPR011.webp"
    },
    {
     "codigo": "GPR012",
     "nombre": "Grifería de ducha con transferencia Renacer",
     "detalle": "",
     "grupo": "duc",
     "lista": 175232.89,
     "contado": 144829.98,
     "contado_normal": 144829.98,
     "foto": "GPR012.webp"
    },
    {
     "codigo": "GPR013",
     "nombre": "Grifería de embutir cocina de pared cromo pico alto Renacer",
     "detalle": "",
     "grupo": "coc",
     "lista": 127148.95,
     "contado": 105088.61,
     "contado_normal": 105088.61,
     "foto": "GPR013.webp"
    },
    {
     "codigo": "GPR014",
     "nombre": "Grifería de lavatorio cromo Ares",
     "detalle": "",
     "grupo": "lav",
     "lista": 110599.88,
     "contado": 91410.8,
     "contado_normal": 91410.8,
     "foto": "GPR014.webp"
    },
    {
     "codigo": "GPR015",
     "nombre": "Grifería de lavatorio cromo monocomando pico alto Bilbao",
     "detalle": "",
     "grupo": "lav",
     "lista": 307210.01,
     "contado": 253909.07,
     "contado_normal": 253909.07,
     "foto": "GPR015.webp",
     "destacado": 4
    },
    {
     "codigo": "GPR016",
     "nombre": "Grifería de lavatorio cromo monocomando pico bajo Bilbao",
     "detalle": "",
     "grupo": "lav",
     "lista": 171525.58,
     "contado": 141765.89,
     "contado_normal": 141765.89,
     "foto": "GPR016.webp"
    },
    {
     "codigo": "GPR017",
     "nombre": "Grifería de lavatorio Laza",
     "detalle": "",
     "grupo": "lav",
     "lista": 85930.75,
     "contado": 71021.76,
     "contado_normal": 71021.76,
     "foto": "GPR017.webp"
    },
    {
     "codigo": "GPR018",
     "nombre": "Grifería de lavatorio Renacer",
     "detalle": "",
     "grupo": "lav",
     "lista": 119610.79,
     "contado": 98858.32,
     "contado_normal": 98858.32,
     "foto": "GPR018.webp"
    },
    {
     "codigo": "SCR001",
     "nombre": "Set de accesorios de 6 piezas línea 3000",
     "detalle": "",
     "grupo": "acb",
     "lista": 118373.1,
     "contado": 97835.37,
     "contado_normal": 97835.37,
     "foto": "SCR001.webp"
    },
    {
     "codigo": "GPR024",
     "nombre": "Grifería de cocina de pared exterior blanco/cromo Ares",
     "detalle": "",
     "grupo": "coc",
     "lista": 126270.07,
     "contado": 104362.21,
     "contado_normal": 104362.21,
     "foto": "GPR024.webp"
    },
    {
     "codigo": "GPR025",
     "nombre": "Grifería de lavatorio con cerámico Velvet Black",
     "detalle": "",
     "grupo": "lav",
     "lista": 308703.04,
     "contado": 255143.06,
     "contado_normal": 255143.06,
     "foto": "GPR025.webp",
     "destacado": 3
    },
    {
     "codigo": "GPR026",
     "nombre": "Grifería de lavatorio pared con cerámico Velvet Black",
     "detalle": "",
     "grupo": "lav",
     "lista": 277041.23,
     "contado": 228974.58,
     "contado_normal": 228974.58,
     "foto": "GPR026.webp",
     "destacado": 7
    },
    {
     "codigo": "GPR027",
     "nombre": "Grifería de bidet con cerámico Velvet Black",
     "detalle": "",
     "grupo": "lav",
     "lista": 277041.23,
     "contado": 228974.58,
     "contado_normal": 228974.58,
     "foto": "GPR027.webp",
     "destacado": 8
    },
    {
     "codigo": "GPR028",
     "nombre": "Grifería de ducha de embutir con transferencia con cerámico Velvet Black",
     "detalle": "",
     "grupo": "duc",
     "lista": 389442.36,
     "contado": 321874.11,
     "contado_normal": 321874.11,
     "foto": "GPR028.webp",
     "destacado": 1
    },
    {
     "codigo": "GPR029",
     "nombre": "Grifería de cocina de mesada monocomando Velvet Black",
     "detalle": "",
     "grupo": "coc",
     "lista": 263822.63,
     "contado": 218049.4,
     "contado_normal": 218049.4,
     "foto": "GPR029.webp",
     "destacado": 9
    },
    {
     "codigo": "GPR030",
     "nombre": "Grifería de cocina de mesada con cerámico Velvet Black",
     "detalle": "",
     "grupo": "coc",
     "lista": 280777.69,
     "contado": 232062.76,
     "contado_normal": 232062.76,
     "foto": "GPR030.webp",
     "destacado": 6
    },
    {
     "codigo": "GPR031",
     "nombre": "Grifería de cocina de mesada pico cuadrado monocomando Marbella",
     "detalle": "",
     "grupo": "coc",
     "lista": 206470.01,
     "contado": 170647.46,
     "contado_normal": 170647.46,
     "foto": "GPR031.webp"
    },
    {
     "codigo": "GPR032",
     "nombre": "Grifería de lavatorio con cerámico Adra",
     "detalle": "",
     "grupo": "lav",
     "lista": 115735.28,
     "contado": 95655.21,
     "contado_normal": 95655.21,
     "foto": "GPR032.webp"
    },
    {
     "codigo": "GPR033",
     "nombre": "Grifería de lavatorio pared con cerámico Adra",
     "detalle": "",
     "grupo": "lav",
     "lista": 165731.08,
     "contado": 136976.74,
     "contado_normal": 136976.74,
     "foto": "GPR033.webp"
    },
    {
     "codigo": "GPR034",
     "nombre": "Grifería de bidet con cerámico Adra",
     "detalle": "",
     "grupo": "lav",
     "lista": 125126.92,
     "contado": 103417.4,
     "contado_normal": 103417.4,
     "foto": "GPR034.webp"
    },
    {
     "codigo": "GPR035",
     "nombre": "Grifería de ducha de embutir con transferencia con cerámico Adra",
     "detalle": "",
     "grupo": "duc",
     "lista": 172044.19,
     "contado": 142194.52,
     "contado_normal": 142194.52,
     "foto": "GPR035.webp"
    },
    {
     "codigo": "GPR036",
     "nombre": "Grifería de ducha de embutir con transferencia con cerámico plus Adra",
     "detalle": "",
     "grupo": "duc",
     "lista": 214542.7,
     "contado": 177319.54,
     "contado_normal": 177319.54,
     "foto": "GPR036.webp"
    },
    {
     "codigo": "GPR038",
     "nombre": "Grifería de cocina de mesada pico redondo monocomando Marbella",
     "detalle": "",
     "grupo": "coc",
     "lista": 206470.01,
     "contado": 170647.46,
     "contado_normal": 170647.46,
     "foto": "GPR038.webp"
    },
    {
     "codigo": "GPR039",
     "nombre": "Grifería de cocina de mesada monocomando Toledo",
     "detalle": "",
     "grupo": "coc",
     "lista": 320975.19,
     "contado": 265285.99,
     "contado_normal": 265285.99,
     "foto": "GPR039.webp",
     "destacado": 2
    },
    {
     "codigo": "GPR040",
     "nombre": "Grifería de cocina de mesada monocomando Santander",
     "detalle": "",
     "grupo": "coc",
     "lista": 250647.61,
     "contado": 207160.25,
     "contado_normal": 207160.25,
     "foto": "GPR040.webp",
     "destacado": 10
    },
    {
     "codigo": "GPR041",
     "nombre": "Grifería de cocina de mesada monocomando con duchador Vigo",
     "detalle": "",
     "grupo": "coc",
     "lista": 610335.76,
     "contado": 504442.51,
     "contado_normal": 504442.51,
     "foto": "GPR041.webp",
     "destacado": 0
    },
    {
     "codigo": "GPR042",
     "nombre": "Grifería de cocina de mesada monocomando Betis",
     "detalle": "",
     "grupo": "coc",
     "lista": 71327.15,
     "contado": 58951.89,
     "contado_normal": 58951.89,
     "foto": "GPR042.webp"
    },
    {
     "codigo": "GPR043",
     "nombre": "Grifería de cocina de mesada monocomando Adra",
     "detalle": "",
     "grupo": "coc",
     "lista": 156405.41,
     "contado": 129269.07,
     "contado_normal": 129269.07,
     "foto": "GPR043.webp"
    },
    {
     "codigo": "GPR044",
     "nombre": "Grifería de cocina de mesada monocomando Negro Colors",
     "detalle": "",
     "grupo": "coc",
     "lista": 189005.25,
     "contado": 156212.84,
     "contado_normal": 156212.84,
     "foto": "GPR044.webp"
    },
    {
     "codigo": "GPR045",
     "nombre": "Grifería de cocina de mesada monocomando Black Colors",
     "detalle": "",
     "grupo": "coc",
     "lista": 227373.51,
     "contado": 187924.21,
     "contado_normal": 187924.21,
     "foto": "GPR045.webp",
     "destacado": 11
    },
    {
     "codigo": "GPR046",
     "nombre": "Grifería de cocina de mesada monocomando Dique",
     "detalle": "",
     "grupo": "coc",
     "lista": 75791.16,
     "contado": 62641.39,
     "contado_normal": 62641.39,
     "foto": "GPR046.webp"
    },
    {
     "codigo": "GPR066",
     "nombre": "Grifería de lavatorio alto temporizado Tecno",
     "detalle": "",
     "grupo": "lav",
     "lista": 157373.4,
     "contado": 130069.12,
     "contado_normal": 130069.12,
     "foto": "GPR066.webp"
    },
    {
     "codigo": "GPR050",
     "nombre": "Grifería de lavatorio cromo plus Verín",
     "detalle": "",
     "grupo": "lav",
     "lista": 93848.67,
     "contado": 77565.93,
     "contado_normal": 77565.93,
     "foto": "GPR050.webp"
    },
    {
     "codigo": "GPR051",
     "nombre": "Grifería de bidet cromo plus Verín",
     "detalle": "",
     "grupo": "lav",
     "lista": 105221.22,
     "contado": 86965.34,
     "contado_normal": 86965.34,
     "foto": "GPR051.webp"
    },
    {
     "codigo": "GPR052",
     "nombre": "Grifería de ducha de embutir con transferencia cromo plus Verín",
     "detalle": "",
     "grupo": "duc",
     "lista": 118108.8,
     "contado": 97616.92,
     "contado_normal": 97616.92,
     "foto": "GPR052.webp"
    },
    {
     "codigo": "GPR053",
     "nombre": "Grifería de cocina de mesada cromo plus Verín",
     "detalle": "",
     "grupo": "coc",
     "lista": 104466.71,
     "contado": 86341.74,
     "contado_normal": 86341.74,
     "foto": "GPR053.webp"
    },
    {
     "codigo": "GPR054",
     "nombre": "Grifería de lavatorio Cromo Y",
     "detalle": "",
     "grupo": "lav",
     "lista": 112948.6,
     "contado": 93352.02,
     "contado_normal": 93352.02,
     "foto": "GPR054.webp"
    },
    {
     "codigo": "GPR055",
     "nombre": "Grifería de bidet Cromo Y",
     "detalle": "",
     "grupo": "lav",
     "lista": 115366.59,
     "contado": 95350.49,
     "contado_normal": 95350.49,
     "foto": "GPR055.webp"
    },
    {
     "codigo": "GPR056",
     "nombre": "Grifería de ducha de embutir con transferencia Cromo Y",
     "detalle": "",
     "grupo": "duc",
     "lista": 160106.47,
     "contado": 132328.0,
     "contado_normal": 132328.0,
     "foto": "GPR056.webp"
    },
    {
     "codigo": "GPR062",
     "nombre": "Grifería de lavatorio monocomando Lugo",
     "detalle": "",
     "grupo": "lav",
     "lista": 80510.38,
     "contado": 66541.83,
     "contado_normal": 66541.83,
     "foto": "GPR062.webp"
    },
    {
     "codigo": "GPR063",
     "nombre": "Grifería de bidet monocomando Lugo",
     "detalle": "",
     "grupo": "lav",
     "lista": 140039.34,
     "contado": 115742.51,
     "contado_normal": 115742.51,
     "foto": "GPR063.webp"
    },
    {
     "codigo": "GPR064",
     "nombre": "Grifería de ducha exterior con transferencia monocomando Lugo",
     "detalle": "",
     "grupo": "duc",
     "lista": 124629.3,
     "contado": 103006.12,
     "contado_normal": 103006.12,
     "foto": "GPR064.webp"
    },
    {
     "codigo": "GPR065",
     "nombre": "Grifería monocomando cocina de pared exterior Bilbao",
     "detalle": "",
     "grupo": "coc",
     "lista": 182044.68,
     "contado": 150459.93,
     "contado_normal": 150459.93,
     "foto": "GPR065.webp"
    },
    {
     "codigo": "STP001",
     "nombre": "Válvula para inodoro temporizada Tecno",
     "detalle": "",
     "grupo": "san",
     "lista": 280851.39,
     "contado": 232123.67,
     "contado_normal": 232123.67,
     "foto": "STP001.webp",
     "destacado": 5
    },
    {
     "codigo": "GPR067",
     "nombre": "Grifería de cocina de pared exterior cromo Ares",
     "detalle": "",
     "grupo": "coc",
     "lista": 137150.99,
     "contado": 113355.29,
     "contado_normal": 113355.29,
     "foto": "GPR067.webp"
    },
    {
     "codigo": "GPR069",
     "nombre": "Grifería de lavatorio cromo con cerámico Marbella",
     "detalle": "",
     "grupo": "lav",
     "lista": 146396.14,
     "contado": 120996.41,
     "contado_normal": 120996.41,
     "foto": "GPR069.webp"
    },
    {
     "codigo": "GPR070",
     "nombre": "Grifería de bidet cromo con cerámico Marbella",
     "detalle": "",
     "grupo": "lav",
     "lista": 125429.74,
     "contado": 103667.68,
     "contado_normal": 103667.68,
     "foto": "GPR070.webp"
    },
    {
     "codigo": "GPR071",
     "nombre": "Grifería de ducha cromo de embutir con transferencia con cerámico Marbella",
     "detalle": "",
     "grupo": "duc",
     "lista": 197343.52,
     "contado": 163104.42,
     "contado_normal": 163104.42,
     "foto": "GPR071.webp"
    }
   ]
  },
  {
   "id": "roca",
   "nombre": "Roca",
   "rubro": "Sanitarios",
   "tipo": "contado",
   "chip": "Contado",
   "rotulo": "Contado o transf.",
   "pres": "Lista consumidor final de PalJet al 15/12/2026",
   "desde": "2026-11-29",
   "productos": [
    {
     "codigo": "LRM001",
     "nombre": "Bidet 3 agujeros Mónaco",
     "detalle": "",
     "grupo": "san",
     "lista": 215366.4,
     "contado": 178000.33,
     "contado_normal": 178000.33,
     "foto": "LRM001.webp",
     "destacado": 2
    },
    {
     "codigo": "LRM002",
     "nombre": "Bidet 1 agujero Mónaco",
     "detalle": "",
     "grupo": "san",
     "lista": 215366.4,
     "contado": 178000.33,
     "contado_normal": 178000.33,
     "foto": "LRM002.webp",
     "destacado": 3
    },
    {
     "codigo": "LRM006",
     "nombre": "Inodoro corto Mónaco",
     "detalle": "",
     "grupo": "san",
     "lista": 278246.85,
     "contado": 229971.02,
     "contado_normal": 229971.02,
     "foto": "LRM006.webp",
     "destacado": 0
    },
    {
     "codigo": "LRM009",
     "nombre": "Depósito apoyo Mónaco",
     "detalle": "",
     "grupo": "san",
     "lista": 268314.84,
     "contado": 221762.22,
     "contado_normal": 221762.22,
     "foto": "LRM009.webp",
     "destacado": 1
    },
    {
     "codigo": "LRM004",
     "nombre": "Lavatorio 1 agujero Mónaco",
     "detalle": "",
     "grupo": "san",
     "lista": 130690.36,
     "contado": 108015.58,
     "contado_normal": 108015.58,
     "foto": "LRM004.webp"
    },
    {
     "codigo": "LRM007",
     "nombre": "Inodoro largo Mónaco",
     "detalle": "",
     "grupo": "san",
     "lista": 292406.36,
     "contado": 241673.86,
     "contado_normal": 241673.86,
     "foto": "LRM007.webp"
    },
    {
     "codigo": "LRM008",
     "nombre": "Depósito a codo Mónaco",
     "detalle": "",
     "grupo": "san",
     "lista": 277437.54,
     "contado": 229302.13,
     "contado_normal": 229302.13,
     "foto": "LRM008.webp"
    }
   ]
  },
  {
   "id": "oblak",
   "nombre": "Oblak",
   "rubro": "Puertas",
   "tipo": "contado",
   "chip": "Contado",
   "rotulo": "Contado o transf.",
   "pres": "Lista consumidor final de PalJet al 15/12/2026",
   "desde": "2026-11-29",
   "productos": [
    {
     "codigo": "APT001",
     "nombre": "Puerta placa Tekstura blanco",
     "detalle": "0,70 m · apertura derecha · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 564744.01,
     "contado": 466760.92,
     "contado_normal": 466760.92,
     "foto": "APT001.webp",
     "destacado": 1
    },
    {
     "codigo": "APT002",
     "nombre": "Puerta placa Tekstura blanco",
     "detalle": "0,70 m · apertura izquierda · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 564744.01,
     "contado": 466760.92,
     "contado_normal": 466760.92,
     "foto": "APT002.webp"
    },
    {
     "codigo": "APT003",
     "nombre": "Puerta placa Tekstura wengue",
     "detalle": "0,70 m · apertura derecha · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 564744.01,
     "contado": 466760.92,
     "contado_normal": 466760.92,
     "foto": "APT003.webp",
     "destacado": 2
    },
    {
     "codigo": "APT004",
     "nombre": "Puerta placa Tekstura wengue",
     "detalle": "0,70 m · apertura izquierda · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 564744.01,
     "contado": 466760.92,
     "contado_normal": 466760.92,
     "foto": "APT004.webp"
    },
    {
     "codigo": "APT005",
     "nombre": "Puerta placa Tekstura roble natural",
     "detalle": "0,70 m · apertura derecha · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 564744.01,
     "contado": 466760.92,
     "contado_normal": 466760.92,
     "foto": "APT005.webp",
     "destacado": 3
    },
    {
     "codigo": "APT006",
     "nombre": "Puerta placa Tekstura roble natural",
     "detalle": "0,70 m · apertura izquierda · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 564744.01,
     "contado": 466760.92,
     "contado_normal": 466760.92,
     "foto": "APT006.webp"
    },
    {
     "codigo": "APT007",
     "nombre": "Puerta placa Tekstura nevada",
     "detalle": "0,70 m · apertura derecha · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 564744.01,
     "contado": 466760.92,
     "contado_normal": 466760.92,
     "foto": "APT007.webp",
     "destacado": 4
    },
    {
     "codigo": "APT008",
     "nombre": "Puerta placa Tekstura nevada",
     "detalle": "0,70 m · apertura izquierda · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 564744.01,
     "contado": 466760.92,
     "contado_normal": 466760.92,
     "foto": "APT008.webp"
    },
    {
     "codigo": "APT009",
     "nombre": "Puerta placa Tekstura nogal",
     "detalle": "0,70 m · apertura derecha · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 564744.01,
     "contado": 466760.92,
     "contado_normal": 466760.92,
     "foto": "APT009.webp",
     "destacado": 5
    },
    {
     "codigo": "APT010",
     "nombre": "Puerta placa Tekstura nogal",
     "detalle": "0,70 m · apertura izquierda · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 564744.01,
     "contado": 466760.92,
     "contado_normal": 466760.92,
     "foto": "APT010.webp"
    },
    {
     "codigo": "APT011",
     "nombre": "Puerta placa Tekstura grafito",
     "detalle": "0,70 m · apertura derecha · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 564744.01,
     "contado": 466760.92,
     "contado_normal": 466760.92,
     "foto": "APT011.webp",
     "destacado": 6
    },
    {
     "codigo": "APT012",
     "nombre": "Puerta placa Tekstura grafito",
     "detalle": "0,70 m · apertura izquierda · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 564744.01,
     "contado": 466760.92,
     "contado_normal": 466760.92,
     "foto": "APT012.webp"
    },
    {
     "codigo": "APT013",
     "nombre": "Puerta placa Tekstura blanco",
     "detalle": "0,80 m · apertura derecha · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 569306.15,
     "contado": 470531.53,
     "contado_normal": 470531.53,
     "foto": "APT013.webp"
    },
    {
     "codigo": "APT014",
     "nombre": "Puerta placa Tekstura blanco",
     "detalle": "0,80 m · apertura izquierda · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 569306.15,
     "contado": 470531.53,
     "contado_normal": 470531.53,
     "foto": "APT014.webp"
    },
    {
     "codigo": "APT015",
     "nombre": "Puerta placa Tekstura wengue",
     "detalle": "0,80 m · apertura derecha · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 569306.15,
     "contado": 470531.53,
     "contado_normal": 470531.53,
     "foto": "APT015.webp"
    },
    {
     "codigo": "APT016",
     "nombre": "Puerta placa Tekstura wengue",
     "detalle": "0,80 m · apertura izquierda · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 569306.15,
     "contado": 470531.53,
     "contado_normal": 470531.53,
     "foto": "APT016.webp"
    },
    {
     "codigo": "APT017",
     "nombre": "Puerta placa Tekstura roble natural",
     "detalle": "0,80 m · apertura derecha · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 569306.15,
     "contado": 470531.53,
     "contado_normal": 470531.53,
     "foto": "APT017.webp"
    },
    {
     "codigo": "APT018",
     "nombre": "Puerta placa Tekstura roble natural",
     "detalle": "0,80 m · apertura izquierda · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 569306.15,
     "contado": 470531.53,
     "contado_normal": 470531.53,
     "foto": "APT018.webp"
    },
    {
     "codigo": "APT019",
     "nombre": "Puerta placa Tekstura nevada",
     "detalle": "0,80 m · apertura derecha · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 569306.15,
     "contado": 470531.53,
     "contado_normal": 470531.53,
     "foto": "APT019.webp"
    },
    {
     "codigo": "APT020",
     "nombre": "Puerta placa Tekstura nevada",
     "detalle": "0,80 m · apertura izquierda · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 569306.15,
     "contado": 470531.53,
     "contado_normal": 470531.53,
     "foto": "APT020.webp"
    },
    {
     "codigo": "APT021",
     "nombre": "Puerta placa Tekstura nogal",
     "detalle": "0,80 m · apertura derecha · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 569306.15,
     "contado": 470531.53,
     "contado_normal": 470531.53,
     "foto": "APT021.webp"
    },
    {
     "codigo": "APT022",
     "nombre": "Puerta placa Tekstura nogal",
     "detalle": "0,80 m · apertura izquierda · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 569306.15,
     "contado": 470531.53,
     "contado_normal": 470531.53,
     "foto": "APT022.webp"
    },
    {
     "codigo": "APT023",
     "nombre": "Puerta placa Tekstura grafito",
     "detalle": "0,80 m · apertura derecha · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 569306.15,
     "contado": 470531.53,
     "contado_normal": 470531.53,
     "foto": "APT023.webp"
    },
    {
     "codigo": "APT024",
     "nombre": "Puerta placa Tekstura grafito",
     "detalle": "0,80 m · apertura izquierda · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 569306.15,
     "contado": 470531.53,
     "contado_normal": 470531.53,
     "foto": "APT024.webp"
    },
    {
     "codigo": "ATP023",
     "nombre": "Puerta placa Tekstura cedro",
     "detalle": "0,70 m · apertura derecha · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 564744.01,
     "contado": 466760.92,
     "contado_normal": 466760.92,
     "foto": "ATP023.webp",
     "destacado": 7
    },
    {
     "codigo": "ATP024",
     "nombre": "Puerta placa Tekstura cedro",
     "detalle": "0,70 m · apertura izquierda · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 564744.01,
     "contado": 466760.92,
     "contado_normal": 466760.92,
     "foto": "ATP024.webp"
    },
    {
     "codigo": "ATP025",
     "nombre": "Puerta placa Tekstura cedro",
     "detalle": "0,80 m · apertura derecha · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 569306.15,
     "contado": 470531.53,
     "contado_normal": 470531.53,
     "foto": "ATP025.webp"
    },
    {
     "codigo": "APT029",
     "nombre": "Puerta placa Tekstura cedro",
     "detalle": "0,80 m · apertura izquierda · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 569306.15,
     "contado": 470531.53,
     "contado_normal": 470531.53,
     "foto": "APT029.webp"
    },
    {
     "codigo": "APT030",
     "nombre": "Puerta placa Practika blanco",
     "detalle": "0,70 m · apertura derecha · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 324556.27,
     "contado": 268245.76,
     "contado_normal": 268245.76,
     "foto": "APT030.webp",
     "destacado": 0
    },
    {
     "codigo": "APT031",
     "nombre": "Puerta placa Practika blanco",
     "detalle": "0,70 m · apertura izquierda · marco de madera de 15 cm",
     "grupo": "abe",
     "lista": 324556.27,
     "contado": 268245.76,
     "contado_normal": 268245.76,
     "foto": "APT031.webp"
    }
   ]
  },
  {
   "id": "cielofacil",
   "nombre": "Cielofácil",
   "rubro": "Cielorrasos",
   "tipo": "contado",
   "chip": "Contado",
   "rotulo": "Contado o transf.",
   "pres": "Lista consumidor final de PalJet al 09/12/2026",
   "productos": [
    {
     "codigo": "CCF010",
     "nombre": "Placa EcoPVC blanco 200 × 8 mm",
     "detalle": "4 m",
     "grupo": "cielo",
     "lista": 20048.79,
     "contado": 16570.32,
     "contado_normal": 16570.32,
     "foto": "CCF010.webp",
     "pedido": true,
     "destacado": 0
    },
    {
     "codigo": "CCF011",
     "nombre": "Placa EcoPVC blanco 200 × 8 mm",
     "detalle": "6 m",
     "grupo": "cielo",
     "lista": 30073.38,
     "contado": 24855.65,
     "contado_normal": 24855.65,
     "foto": "CCF011.webp",
     "pedido": true
    },
    {
     "codigo": "CCF012",
     "nombre": "Placa EcoPVC roble gris 200 × 8 mm",
     "detalle": "4 m",
     "grupo": "cielo",
     "lista": 26769.52,
     "contado": 22125.01,
     "contado_normal": 22125.01,
     "foto": "CCF012.webp",
     "pedido": true,
     "destacado": 1
    },
    {
     "codigo": "CCF013",
     "nombre": "Placa EcoPVC roble gris 200 × 8 mm",
     "detalle": "6 m",
     "grupo": "cielo",
     "lista": 40154.28,
     "contado": 33187.51,
     "contado_normal": 33187.51,
     "foto": "CCF013.webp",
     "pedido": true
    },
    {
     "codigo": "CCF014",
     "nombre": "Placa EcoPVC nogal 200 × 8 mm",
     "detalle": "4 m",
     "grupo": "cielo",
     "lista": 26769.52,
     "contado": 22125.01,
     "contado_normal": 22125.01,
     "foto": "CCF014.webp",
     "pedido": true,
     "destacado": 2
    },
    {
     "codigo": "CCF015",
     "nombre": "Placa EcoPVC nogal 200 × 8 mm",
     "detalle": "6 m",
     "grupo": "cielo",
     "lista": 40154.28,
     "contado": 33187.51,
     "contado_normal": 33187.51,
     "foto": "CCF015.webp",
     "pedido": true
    },
    {
     "codigo": "CCF016",
     "nombre": "Perfil unión H EcoPVC 8 mm × 6 m",
     "detalle": "blanco",
     "grupo": "cielo",
     "lista": 18014.35,
     "contado": 14888.86,
     "contado_normal": 14888.86,
     "foto": "CCF016.webp",
     "pedido": true
    },
    {
     "codigo": "CCF017",
     "nombre": "Perfil unión H EcoPVC 8 mm × 6 m",
     "detalle": "roble gris",
     "grupo": "cielo",
     "lista": 18014.35,
     "contado": 14888.86,
     "contado_normal": 14888.86,
     "foto": "CCF017.webp",
     "pedido": true
    },
    {
     "codigo": "CCF018",
     "nombre": "Perfil unión H EcoPVC 8 mm × 6 m",
     "detalle": "nogal",
     "grupo": "cielo",
     "lista": 18014.35,
     "contado": 14888.86,
     "contado_normal": 14888.86,
     "foto": "CCF018.webp",
     "pedido": true
    },
    {
     "codigo": "CCF020",
     "nombre": "Perfil perimetral U EcoPVC 8 mm × 6 m",
     "detalle": "blanco",
     "grupo": "cielo",
     "lista": 11432.18,
     "contado": 9448.7,
     "contado_normal": 9448.7,
     "foto": "CCF020.webp",
     "destacado": 3
    },
    {
     "codigo": "CCF021",
     "nombre": "Perfil perimetral U EcoPVC 8 mm × 6 m",
     "detalle": "roble gris",
     "grupo": "cielo",
     "lista": 11432.19,
     "contado": 9448.71,
     "contado_normal": 9448.71,
     "foto": "CCF021.webp",
     "pedido": true
    },
    {
     "codigo": "CCF022",
     "nombre": "Perfil perimetral U EcoPVC 8 mm × 6 m",
     "detalle": "nogal",
     "grupo": "cielo",
     "lista": 11432.18,
     "contado": 9448.7,
     "contado_normal": 9448.7,
     "foto": "CCF022.webp",
     "pedido": true
    }
   ]
  },
  {
   "id": "casablanca",
   "nombre": "Casablanca",
   "rubro": "Pinturas",
   "tipo": "contado",
   "chip": "Contado",
   "rotulo": "Contado o transf.",
   "pres": "Lista consumidor final de PalJet al 19/12/2026 (web service)",
   "productos": [
    {
     "codigo": "SIC001",
     "nombre": "Sintético al agua secado rápido Blanco brillante",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 42605.58,
     "contado": 35213.51,
     "contado_normal": 35213.51,
     "foto": "SIC001.webp"
    },
    {
     "codigo": "SIC002",
     "nombre": "Sintético al agua secado rápido Azul brillante",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 42605.58,
     "contado": 35213.51,
     "contado_normal": 35213.51,
     "foto": "SIC002.webp",
     "destacado": 9
    },
    {
     "codigo": "SIC003",
     "nombre": "Sintético al agua secado rápido Negro brillante",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 34020.39,
     "contado": 28117.85,
     "contado_normal": 28117.85,
     "foto": "SIC003.webp"
    },
    {
     "codigo": "SIC004",
     "nombre": "Sintético al agua secado rápido Rojo brillante",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 44292.29,
     "contado": 36607.58,
     "contado_normal": 36607.58,
     "foto": "SIC004.webp",
     "destacado": 8
    },
    {
     "codigo": "SIC005",
     "nombre": "Sintético al agua secado rápido Verde inglés brillante",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 42605.58,
     "contado": 35213.51,
     "contado_normal": 35213.51,
     "foto": "SIC005.webp",
     "destacado": 10
    },
    {
     "codigo": "SIC006",
     "nombre": "Sintético al agua secado rápido Gris níquel brillante",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 42605.58,
     "contado": 35213.51,
     "contado_normal": 35213.51,
     "foto": "SIC006.webp",
     "destacado": 11
    },
    {
     "codigo": "SIC007",
     "nombre": "Sintético al agua secado rápido Negro satinado",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 35383.44,
     "contado": 29244.41,
     "contado_normal": 29244.41,
     "foto": "SIC007.webp"
    },
    {
     "codigo": "SIC008",
     "nombre": "Sintético al agua secado rápido Blanco satinado",
     "detalle": "1 l",
     "grupo": "pint",
     "lista": 42605.58,
     "contado": 35213.51,
     "contado_normal": 35213.51,
     "foto": "SIC008.webp"
    },
    {
     "codigo": "SIC009",
     "nombre": "Sintético al agua secado rápido Blanco brillante",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 136022.84,
     "contado": 112422.88,
     "contado_normal": 112422.88,
     "foto": "SIC009.webp",
     "destacado": 5
    },
    {
     "codigo": "SIC010",
     "nombre": "Sintético al agua secado rápido Negro brillante",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 109535.0,
     "contado": 90530.68,
     "contado_normal": 90530.68,
     "foto": "SIC010.webp",
     "destacado": 7
    },
    {
     "codigo": "SIC011",
     "nombre": "Sintético al agua secado rápido Blanco satinado",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 140104.22,
     "contado": 115796.14,
     "contado_normal": 115796.14,
     "foto": "SIC011.webp",
     "destacado": 4
    },
    {
     "codigo": "SIC012",
     "nombre": "Sintético al agua secado rápido Negro satinado",
     "detalle": "4 l",
     "grupo": "pint",
     "lista": 112820.01,
     "contado": 93245.74,
     "contado_normal": 93245.74,
     "foto": "SIC012.webp",
     "destacado": 6
    },
    {
     "codigo": "PRS002",
     "nombre": "Casadeco Rodillable revestimiento",
     "detalle": "Savia de ancarado · 25 kg",
     "grupo": "pint",
     "lista": 171642.19,
     "contado": 141862.27,
     "contado_normal": 141862.27,
     "foto": "PRS002.webp",
     "destacado": 2
    },
    {
     "codigo": "PRS005",
     "nombre": "Casadeco Rodillable revestimiento",
     "detalle": "Cartón postal · 25 kg",
     "grupo": "pint",
     "lista": 171642.19,
     "contado": 141862.27,
     "contado_normal": 141862.27,
     "foto": "PRS005.webp"
    },
    {
     "codigo": "PRS007",
     "nombre": "Casadeco Románico revestimiento",
     "detalle": "Oveja · 25 kg",
     "grupo": "pint",
     "lista": 168574.14,
     "contado": 139326.53,
     "contado_normal": 139326.53,
     "foto": "PRS007.webp",
     "destacado": 3
    },
    {
     "codigo": "PRS008",
     "nombre": "Casadeco Románico revestimiento",
     "detalle": "Savia de ancarado · 25 kg",
     "grupo": "pint",
     "lista": 168574.14,
     "contado": 139326.53,
     "contado_normal": 139326.53,
     "foto": "PRS008.webp"
    },
    {
     "codigo": "PRS009",
     "nombre": "Casadeco Románico revestimiento",
     "detalle": "Rosa rubor · 25 kg",
     "grupo": "pint",
     "lista": 168574.14,
     "contado": 139326.53,
     "contado_normal": 139326.53,
     "foto": "PRS009.webp"
    },
    {
     "codigo": "PRS013",
     "nombre": "Casadeco Pétreo revestimiento",
     "detalle": "Piedra París · 25 kg",
     "grupo": "pint",
     "lista": 172485.41,
     "contado": 142559.19,
     "contado_normal": 142559.19,
     "foto": "PRS013.webp",
     "destacado": 1
    },
    {
     "codigo": "PRS014",
     "nombre": "Casadeco Pétreo revestimiento",
     "detalle": "Arena · 25 kg",
     "grupo": "pint",
     "lista": 172485.41,
     "contado": 142559.19,
     "contado_normal": 142559.19,
     "foto": "PRS014.webp"
    },
    {
     "codigo": "PTC001",
     "nombre": "Pro Tapagoteras",
     "detalle": "1 l",
     "grupo": "imp",
     "lista": 15522.25,
     "contado": 12829.14,
     "contado_normal": 12829.14,
     "foto": "PTC001.webp"
    },
    {
     "codigo": "PLC015",
     "nombre": "Pro Látex directo sobre placa de yeso",
     "detalle": "20 kg",
     "grupo": "pint",
     "lista": 184553.64,
     "contado": 152533.58,
     "contado_normal": 152533.58,
     "foto": "PLC015.webp",
     "destacado": 0
    }
   ]
  },
  {
   "id": "ferrum",
   "nombre": "Ferrum",
   "rubro": "Sanitarios",
   "tipo": "contado",
   "chip": "Contado",
   "rotulo": "Contado o transf.",
   "pres": "Lista consumidor final de PalJet al 19/12/2026 (web service)",
   "productos": [
    {
     "codigo": "FER001",
     "nombre": "Bidet 3 agujeros Andina",
     "detalle": "",
     "grupo": "san",
     "lista": 159407.08,
     "contado": 131749.95,
     "contado_normal": 131749.95,
     "foto": "FER001.webp",
     "destacado": 8
    },
    {
     "codigo": "FER002",
     "nombre": "Columna para lavatorio Andina",
     "detalle": "",
     "grupo": "san",
     "lista": 65992.94,
     "contado": 54543.16,
     "contado_normal": 54543.16,
     "foto": "FER002.webp"
    },
    {
     "codigo": "FER004",
     "nombre": "Depósito de colgar Andina",
     "detalle": "Simple descarga · 9 l",
     "grupo": "san",
     "lista": 193412.65,
     "contado": 159855.56,
     "contado_normal": 159855.56,
     "foto": "FER004.webp",
     "destacado": 3
    },
    {
     "codigo": "FER005",
     "nombre": "Inodoro corto Andina",
     "detalle": "",
     "grupo": "san",
     "lista": 159587.03,
     "contado": 131898.68,
     "contado_normal": 131898.68,
     "foto": "FER005.webp",
     "destacado": 7
    },
    {
     "codigo": "FER006",
     "nombre": "Inodoro largo Andina",
     "detalle": "",
     "grupo": "san",
     "lista": 189658.03,
     "contado": 156752.36,
     "contado_normal": 156752.36,
     "foto": "FER006.webp",
     "destacado": 4
    },
    {
     "codigo": "FER007",
     "nombre": "Lavatorio 3 agujeros Andina",
     "detalle": "",
     "grupo": "san",
     "lista": 89826.76,
     "contado": 74241.82,
     "contado_normal": 74241.82,
     "foto": "FER007.webp"
    },
    {
     "codigo": "FER009",
     "nombre": "Lavatorio 1 agujero Andina",
     "detalle": "",
     "grupo": "san",
     "lista": 115803.39,
     "contado": 95711.5,
     "contado_normal": 95711.5,
     "foto": "FER009.webp",
     "destacado": 11
    },
    {
     "codigo": "FER025",
     "nombre": "Depósito de apoyar Andina",
     "detalle": "Doble descarga · 4,5 l",
     "grupo": "san",
     "lista": 137936.44,
     "contado": 114004.47,
     "contado_normal": 114004.47,
     "foto": "FER025.webp",
     "destacado": 9
    },
    {
     "codigo": "FER011",
     "nombre": "Bidet 3 agujeros Bari",
     "detalle": "",
     "grupo": "san",
     "lista": 188350.85,
     "contado": 155671.98,
     "contado_normal": 155671.98,
     "foto": "FER011.webp",
     "destacado": 5
    },
    {
     "codigo": "FER012",
     "nombre": "Bidet 1 agujero Bari",
     "detalle": "",
     "grupo": "san",
     "lista": 188350.85,
     "contado": 155671.98,
     "contado_normal": 155671.98,
     "foto": "FER012.webp",
     "destacado": 6
    },
    {
     "codigo": "FER013",
     "nombre": "Columna para lavatorio Bari",
     "detalle": "",
     "grupo": "san",
     "lista": 84836.21,
     "contado": 70117.13,
     "contado_normal": 70117.13,
     "foto": "FER013.webp"
    },
    {
     "codigo": "FER014",
     "nombre": "Lavatorio 3 agujeros Bari",
     "detalle": "",
     "grupo": "san",
     "lista": 118762.37,
     "contado": 98157.1,
     "contado_normal": 98157.1,
     "foto": "FER014.webp",
     "destacado": 10
    },
    {
     "codigo": "FER015",
     "nombre": "Lavatorio 1 agujero Bari",
     "detalle": "",
     "grupo": "san",
     "lista": 114638.9,
     "contado": 94749.05,
     "contado_normal": 94749.05,
     "foto": "FER015.webp"
    },
    {
     "codigo": "FER016",
     "nombre": "Inodoro corto Bari",
     "detalle": "",
     "grupo": "san",
     "lista": 227117.54,
     "contado": 187712.65,
     "contado_normal": 187712.65,
     "foto": "FER016.webp",
     "destacado": 1
    },
    {
     "codigo": "FER017",
     "nombre": "Inodoro largo Bari",
     "detalle": "",
     "grupo": "san",
     "lista": 255969.68,
     "contado": 211558.94,
     "contado_normal": 211558.94,
     "foto": "FER017.webp",
     "destacado": 0
    },
    {
     "codigo": "FER018",
     "nombre": "Depósito de apoyar Bari",
     "detalle": "Doble descarga · 6 l",
     "grupo": "san",
     "lista": 217423.34,
     "contado": 179700.39,
     "contado_normal": 179700.39,
     "foto": "FER018.webp",
     "destacado": 2
    },
    {
     "codigo": "SAI017",
     "nombre": "Asiento para inodoro Bari",
     "detalle": "HDF laqueado · herraje plástico",
     "grupo": "san",
     "lista": 56822.49,
     "contado": 46963.79,
     "contado_normal": 46963.79,
     "foto": "SAI017.webp"
    },
    {
     "codigo": "SAI018",
     "nombre": "Asiento para inodoro Bari",
     "detalle": "Urea · herraje cromado",
     "grupo": "san",
     "lista": 109237.58,
     "contado": 90284.86,
     "contado_normal": 90284.86,
     "foto": "SAI018.webp"
    }
   ]
  },
  {
   "id": "capea",
   "nombre": "Capea",
   "rubro": "Sanitarios",
   "tipo": "contado",
   "chip": "Contado",
   "rotulo": "Contado o transf.",
   "pres": "Lista consumidor final de PalJet al 19/12/2026 (web service)",
   "productos": [
    {
     "codigo": "CAP004",
     "nombre": "Depósito de apoyar Italiana",
     "detalle": "6 l",
     "grupo": "san",
     "lista": 179360.65,
     "contado": 148241.58,
     "contado_normal": 148241.58,
     "foto": "CAP004.webp",
     "destacado": 1
    },
    {
     "codigo": "CAP005",
     "nombre": "Inodoro corto Italiana",
     "detalle": "",
     "grupo": "san",
     "lista": 202251.22,
     "contado": 167160.63,
     "contado_normal": 167160.63,
     "foto": "CAP005.webp",
     "destacado": 0
    },
    {
     "codigo": "CAP002",
     "nombre": "Columna Italiana",
     "detalle": "",
     "grupo": "san",
     "lista": 84223.44,
     "contado": 69610.67,
     "contado_normal": 69610.67,
     "foto": "CAP002.webp"
    },
    {
     "codigo": "CAP006",
     "nombre": "Inodoro largo Italiana",
     "detalle": "",
     "grupo": "san",
     "lista": 246921.13,
     "contado": 204080.31,
     "contado_normal": 204080.31,
     "foto": "CAP006.webp"
    },
    {
     "codigo": "CAP007",
     "nombre": "Lavatorio chico 3 agujeros Italiana",
     "detalle": "",
     "grupo": "san",
     "lista": 102104.53,
     "contado": 84389.39,
     "contado_normal": 84389.39,
     "foto": "CAP007.webp"
    },
    {
     "codigo": "CAP008",
     "nombre": "Lavatorio grande 3 agujeros Italiana",
     "detalle": "",
     "grupo": "san",
     "lista": 115207.48,
     "contado": 95218.98,
     "contado_normal": 95218.98,
     "foto": "CAP008.webp"
    },
    {
     "codigo": "CAP001",
     "nombre": "Bidet 3 agujeros Italiana",
     "detalle": "",
     "grupo": "san",
     "lista": 195186.96,
     "contado": 161322.02,
     "contado_normal": 161322.02,
     "foto": "CAP001.webp"
    },
    {
     "codigo": "CAP003",
     "nombre": "Depósito a codo Italiana",
     "detalle": "",
     "grupo": "san",
     "lista": 177236.92,
     "contado": 146486.31,
     "contado_normal": 146486.31,
     "foto": "CAP003.webp"
    }
   ]
  },
  {
   "id": "mipileta",
   "nombre": "Mi Pileta",
   "rubro": "Bachas",
   "tipo": "contado",
   "chip": "Contado",
   "rotulo": "Contado o transf.",
   "pres": "Lista consumidor final de PalJet al 19/12/2026 (web service)",
   "productos": [
    {
     "codigo": "BAM001",
     "nombre": "Bacha de cocina doble Designia 786E",
     "detalle": "76 × 41 × 17 cm · encastrar",
     "grupo": "bach",
     "lista": 318757.24,
     "contado": 263452.86,
     "contado_normal": 263452.86,
     "foto": "BAM001.webp",
     "destacado": 0
    },
    {
     "codigo": "BAM004",
     "nombre": "Bacha de cocina redonda Vesta 460E",
     "detalle": "Ø 37 × 19 cm · encastrar",
     "grupo": "bach",
     "lista": 138120.99,
     "contado": 114157.0,
     "contado_normal": 114157.0,
     "foto": "BAM004.webp",
     "destacado": 4
    },
    {
     "codigo": "BAM005",
     "nombre": "Bacha de cocina doble Vesta 306",
     "detalle": "71 × 37 × 18 cm",
     "grupo": "bach",
     "lista": 192389.79,
     "contado": 159010.16,
     "contado_normal": 159010.16,
     "foto": "BAM005.webp",
     "destacado": 2
    },
    {
     "codigo": "BAM006",
     "nombre": "Bacha de cocina doble Vesta 305",
     "detalle": "64 × 37 × 18 cm",
     "grupo": "bach",
     "lista": 174734.42,
     "contado": 144418.0,
     "contado_normal": 144418.0,
     "foto": "BAM006.webp",
     "destacado": 3
    },
    {
     "codigo": "BAM007",
     "nombre": "Bacha de cocina simple Vesta 301",
     "detalle": "27 × 37 × 18 cm",
     "grupo": "bach",
     "lista": 91937.64,
     "contado": 75986.46,
     "contado_normal": 75986.46,
     "foto": "BAM007.webp",
     "destacado": 6
    },
    {
     "codigo": "BAM008",
     "nombre": "Bacha de cocina simple Económica 103EC",
     "detalle": "52 × 32 × 15 cm",
     "grupo": "bach",
     "lista": 53435.18,
     "contado": 44164.18,
     "contado_normal": 44164.18,
     "foto": "BAM008.webp",
     "destacado": 10
    },
    {
     "codigo": "BAM009",
     "nombre": "Bacha de cocina simple Económica 143EC",
     "detalle": "44 × 34 × 15 cm",
     "grupo": "bach",
     "lista": 51978.33,
     "contado": 42960.09,
     "contado_normal": 42960.09,
     "foto": "BAM009.webp",
     "destacado": 11
    },
    {
     "codigo": "BAM010",
     "nombre": "Bacha de cocina doble Económica 104EC",
     "detalle": "57 × 37 × 15 cm",
     "grupo": "bach",
     "lista": 101423.31,
     "contado": 83826.37,
     "contado_normal": 83826.37,
     "foto": "BAM010.webp",
     "destacado": 5
    },
    {
     "codigo": "BAM011",
     "nombre": "Bacha de cocina simple Económica 102EC",
     "detalle": "34 × 37 × 15 cm",
     "grupo": "bach",
     "lista": 50914.4,
     "contado": 42080.75,
     "contado_normal": 42080.75,
     "foto": "BAM011.webp"
    },
    {
     "codigo": "BAM013",
     "nombre": "Bacha de baño redonda Nova 452E",
     "detalle": "Ø 26 × 15 cm · encastrar",
     "grupo": "bach",
     "lista": 60143.5,
     "contado": 49708.6,
     "contado_normal": 49708.6,
     "foto": "BAM013.webp",
     "destacado": 9
    },
    {
     "codigo": "BAM014",
     "nombre": "Bacha de baño redonda Nova 453E",
     "detalle": "Ø 30 × 15 cm · encastrar",
     "grupo": "bach",
     "lista": 68762.6,
     "contado": 56832.29,
     "contado_normal": 56832.29,
     "foto": "BAM014.webp",
     "destacado": 8
    },
    {
     "codigo": "BAM016",
     "nombre": "Bacha de baño oval Nova 451",
     "detalle": "40 × 29 × 15 cm",
     "grupo": "bach",
     "lista": 84770.01,
     "contado": 70062.41,
     "contado_normal": 70062.41,
     "foto": "BAM016.webp",
     "destacado": 7
    },
    {
     "codigo": "BAM022",
     "nombre": "Bacha de cocina simple Vesta 410E",
     "detalle": "67 × 39,5 × 20 cm · encastrar",
     "grupo": "bach",
     "lista": 272276.65,
     "contado": 225036.65,
     "contado_normal": 225036.65,
     "foto": "BAM022.webp",
     "destacado": 1
    }
   ]
  },
  {
   "id": "otrasmarcas",
   "nombre": "Otras marcas",
   "rubro": "Sanitarios",
   "tipo": "contado",
   "chip": "Contado",
   "rotulo": "Contado o transf.",
   "pres": "Lista consumidor final de PalJet al 19/12/2026 (web service)",
   "productos": [
    {
     "codigo": "ACC043",
     "nombre": "Soporte para canaleta moldura 15 cm",
     "detalle": "",
     "grupo": "pluv",
     "lista": 5071.63,
     "contado": 4191.7,
     "contado_normal": 4191.7,
     "foto": "ACC043.webp"
    },
    {
     "codigo": "CNX026",
     "nombre": "Válvula retención bronce 1",
     "detalle": "",
     "grupo": "fus",
     "lista": 24028.56,
     "contado": 19859.6,
     "contado_normal": 19859.6,
     "foto": "CNX026.webp"
    },
    {
     "codigo": "CNX027",
     "nombre": "Válvula retención bronce 1/2",
     "detalle": "",
     "grupo": "fus",
     "lista": 11452.58,
     "contado": 9465.56,
     "contado_normal": 9465.56,
     "foto": "CNX027.webp"
    },
    {
     "codigo": "CNX028",
     "nombre": "Válvula retención bronce 3/4",
     "detalle": "",
     "grupo": "fus",
     "lista": 17697.29,
     "contado": 14626.81,
     "contado_normal": 14626.81,
     "foto": "CNX028.webp"
    },
    {
     "codigo": "FLX021",
     "nombre": "Lluvia bidet 1/2",
     "detalle": "",
     "grupo": "fus",
     "lista": 20559.43,
     "contado": 16992.37,
     "contado_normal": 16992.37,
     "foto": "FLX021.webp"
    },
    {
     "codigo": "FLX022",
     "nombre": "Lluvia bidet 3/8",
     "detalle": "",
     "grupo": "fus",
     "lista": 17030.5,
     "contado": 14075.71,
     "contado_normal": 14075.71,
     "foto": "FLX022.webp"
    },
    {
     "codigo": "SLB004",
     "nombre": "Boya telgopor tanque alta presión 1/2",
     "detalle": "",
     "grupo": "rep",
     "lista": 9931.58,
     "contado": 8208.45,
     "contado_normal": 8208.45,
     "foto": "SLB004.webp"
    },
    {
     "codigo": "SLF003",
     "nombre": "Flotante bronce tanque alta presión 1/2",
     "detalle": "",
     "grupo": "rep",
     "lista": 23101.97,
     "contado": 19093.78,
     "contado_normal": 19093.78,
     "foto": "SLF003.webp"
    }
   ]
  },
  {
   "id": "duke",
   "nombre": "Duke",
   "rubro": "Sanitarios",
   "tipo": "contado",
   "chip": "Contado",
   "rotulo": "Contado o transf.",
   "pres": "Lista consumidor final de PalJet al 19/12/2026 (web service)",
   "productos": [
    {
     "codigo": "CNX024",
     "nombre": "Válvula retención PVC 1",
     "detalle": "",
     "grupo": "fus",
     "lista": 9954.26,
     "contado": 8227.2,
     "contado_normal": 8227.2,
     "foto": "CNX024.webp"
    },
    {
     "codigo": "CNX025",
     "nombre": "Válvula retención PVC 3/4",
     "detalle": "",
     "grupo": "fus",
     "lista": 8700.13,
     "contado": 7190.66,
     "contado_normal": 7190.66,
     "foto": "CNX025.webp"
    },
    {
     "codigo": "SVL010",
     "nombre": "Válvula esférica PVC 1",
     "detalle": "",
     "grupo": "fus",
     "lista": 10139.93,
     "contado": 8380.65,
     "contado_normal": 8380.65,
     "foto": "SVL010.webp"
    },
    {
     "codigo": "SVL011",
     "nombre": "Válvula esférica PVC 1/2",
     "detalle": "",
     "grupo": "fus",
     "lista": 5050.64,
     "contado": 4174.35,
     "contado_normal": 4174.35,
     "foto": "SVL011.webp"
    },
    {
     "codigo": "SVL012",
     "nombre": "Válvula esférica PVC 3/4",
     "detalle": "",
     "grupo": "fus",
     "lista": 7056.76,
     "contado": 5832.41,
     "contado_normal": 5832.41,
     "foto": "SVL012.webp"
    }
   ]
  },
  {
   "id": "duratop",
   "nombre": "Duratop",
   "rubro": "Sanitarios",
   "tipo": "contado",
   "chip": "Contado",
   "rotulo": "Contado o transf.",
   "pres": "Lista consumidor final de PalJet al 19/12/2026 (web service)",
   "productos": [
    {
     "codigo": "DTP002",
     "nombre": "Ramal 45° MH 50",
     "detalle": "",
     "grupo": "des",
     "lista": 6463.42,
     "contado": 5342.02,
     "contado_normal": 5342.02,
     "foto": "DTP002.webp"
    }
   ]
  },
  {
   "id": "ips",
   "nombre": "IPS",
   "rubro": "Sanitarios",
   "tipo": "contado",
   "chip": "Contado",
   "rotulo": "Contado o transf.",
   "pres": "Lista consumidor final de PalJet al 19/12/2026 (web service)",
   "productos": [
    {
     "codigo": "IPS022",
     "nombre": "Brida para tanque con junta 3/4",
     "detalle": "",
     "grupo": "fus",
     "lista": 6260.05,
     "contado": 5173.93,
     "contado_normal": 5173.93,
     "foto": "IPS022.webp"
    },
    {
     "codigo": "IPS029",
     "nombre": "Codo 90° con inserto metálico hembra 1/2",
     "detalle": "",
     "grupo": "fus",
     "lista": 6981.99,
     "contado": 5770.61,
     "contado_normal": 5770.61,
     "foto": "IPS029.webp"
    },
    {
     "codigo": "IPS042",
     "nombre": "Cupla con inserto metálico hembra 1/2",
     "detalle": "",
     "grupo": "fus",
     "lista": 6283.79,
     "contado": 5193.55,
     "contado_normal": 5193.55,
     "foto": "IPS042.webp"
    },
    {
     "codigo": "IPS054",
     "nombre": "Cupla reducción con inserto metálico hembra 1/2x3/8",
     "detalle": "",
     "grupo": "fus",
     "lista": 5530.78,
     "contado": 4571.19,
     "contado_normal": 4571.19,
     "foto": "IPS054.webp"
    },
    {
     "codigo": "IPS098",
     "nombre": "Te reducción con inserto metálico hembra 3/4x1/2x3/4",
     "detalle": "",
     "grupo": "fus",
     "lista": 6939.6,
     "contado": 5735.58,
     "contado_normal": 5735.58,
     "foto": "IPS098.webp"
    },
    {
     "codigo": "IPS102",
     "nombre": "Unión doble MH 1",
     "detalle": "",
     "grupo": "fus",
     "lista": 8128.91,
     "contado": 6718.54,
     "contado_normal": 6718.54,
     "foto": "IPS102.webp"
    }
   ]
  },
  {
   "id": "dealer",
   "nombre": "Dealer",
   "rubro": "Sanitarios",
   "tipo": "contado",
   "chip": "Contado",
   "rotulo": "Contado o transf.",
   "pres": "Lista consumidor final de PalJet al 19/12/2026 (web service)",
   "productos": [
    {
     "codigo": "RPS072",
     "nombre": "Válvula admisión americana",
     "detalle": "",
     "grupo": "rep",
     "lista": 11670.18,
     "contado": 9645.4,
     "contado_normal": 9645.4,
     "foto": "RPS072.webp"
    },
    {
     "codigo": "RPS082",
     "nombre": "Válvula admisión regulable 1/2",
     "detalle": "",
     "grupo": "rep",
     "lista": 20956.47,
     "contado": 17320.52,
     "contado_normal": 17320.52,
     "foto": "RPS082.webp"
    }
   ]
  },
  {
   "id": "tubofusion",
   "nombre": "Tubofusion",
   "rubro": "Sanitarios",
   "tipo": "contado",
   "chip": "Contado",
   "rotulo": "Contado o transf.",
   "pres": "Lista consumidor final de PalJet al 19/12/2026 (web service)",
   "productos": [
    {
     "codigo": "SFW001",
     "nombre": "Caño fusión PN 20 - 20 mm x 4 m",
     "detalle": "",
     "grupo": "fus",
     "lista": 9879.52,
     "contado": 8165.42,
     "contado_normal": 8165.42,
     "foto": "SFW001.webp"
    },
    {
     "codigo": "SFW045",
     "nombre": "Te reducción central 50 × 32 × 50 mm",
     "detalle": "",
     "grupo": "fus",
     "lista": 6764.34,
     "contado": 5590.73,
     "contado_normal": 5590.73,
     "foto": "SFW045.webp"
    },
    {
     "codigo": "SFW046",
     "nombre": "Te reducción central 50 × 40 × 50 mm",
     "detalle": "",
     "grupo": "fus",
     "lista": 7222.95,
     "contado": 5969.77,
     "contado_normal": 5969.77,
     "foto": "SFW046.webp"
    },
    {
     "codigo": "SFW104",
     "nombre": "Codo 90º con inserto macho 25 mm x 3/4\"",
     "detalle": "",
     "grupo": "fus",
     "lista": 6363.09,
     "contado": 5259.09,
     "contado_normal": 5259.09,
     "foto": "SFW104.webp"
    },
    {
     "codigo": "SFW106",
     "nombre": "Codo 90º con inserto macho 32 mm x 1\"",
     "detalle": "",
     "grupo": "fus",
     "lista": 11665.89,
     "contado": 9641.86,
     "contado_normal": 9641.86,
     "foto": "SFW106.webp"
    },
    {
     "codigo": "SFW109",
     "nombre": "Codo 90º con inserto hembra 25 mm x 3/4\"",
     "detalle": "",
     "grupo": "fus",
     "lista": 5136.33,
     "contado": 4245.18,
     "contado_normal": 4245.18,
     "foto": "SFW109.webp"
    },
    {
     "codigo": "SFW111",
     "nombre": "Codo 90º con inserto hembra 32 mm x 1\"",
     "detalle": "",
     "grupo": "fus",
     "lista": 10275.7,
     "contado": 8492.87,
     "contado_normal": 8492.87,
     "foto": "SFW111.webp"
    },
    {
     "codigo": "SFW125",
     "nombre": "Llave de paso vástago bronce 20 mm",
     "detalle": "",
     "grupo": "fus",
     "lista": 26598.87,
     "contado": 21983.97,
     "contado_normal": 21983.97,
     "foto": "SFW125.webp"
    },
    {
     "codigo": "SFW126",
     "nombre": "Llave de paso vástago bronce 25 mm",
     "detalle": "",
     "grupo": "fus",
     "lista": 32102.1,
     "contado": 26532.39,
     "contado_normal": 26532.39,
     "foto": "SFW126.webp"
    },
    {
     "codigo": "SFW128",
     "nombre": "Llave de paso vástago PVC 20 mm",
     "detalle": "",
     "grupo": "fus",
     "lista": 21095.61,
     "contado": 17435.52,
     "contado_normal": 17435.52,
     "foto": "SFW128.webp"
    }
   ]
  },
  {
   "id": "valforte",
   "nombre": "Valforte",
   "rubro": "Sanitarios",
   "tipo": "contado",
   "chip": "Contado",
   "rotulo": "Contado o transf.",
   "pres": "Lista consumidor final de PalJet al 19/12/2026 (web service)",
   "productos": [
    {
     "codigo": "SNL006",
     "nombre": "Canilla esférica metal mariposa 1/2",
     "detalle": "",
     "grupo": "can",
     "lista": 16972.76,
     "contado": 14027.99,
     "contado_normal": 14027.99,
     "foto": "SNL006.webp"
    }
   ]
  },
  {
   "id": "casal",
   "nombre": "Casal",
   "rubro": "Sanitarios",
   "tipo": "contado",
   "chip": "Contado",
   "rotulo": "Contado o transf.",
   "pres": "Lista consumidor final de PalJet al 19/12/2026 (web service)",
   "productos": [
    {
     "codigo": "SRJ010",
     "nombre": "Tapa ciega acero inox. con marco 10 × 10",
     "detalle": "",
     "grupo": "des",
     "lista": 9725.45,
     "contado": 8038.08,
     "contado_normal": 8038.08,
     "foto": "SRJ010.webp"
    },
    {
     "codigo": "SRJ011",
     "nombre": "Tapa ciega acero inox. con marco 12 × 12",
     "detalle": "",
     "grupo": "des",
     "lista": 10235.54,
     "contado": 8459.67,
     "contado_normal": 8459.67,
     "foto": "SRJ011.webp"
    }
   ]
  },
  {
   "id": "pluvius",
   "nombre": "Pluvius",
   "rubro": "Sanitarios",
   "tipo": "contado",
   "chip": "Contado",
   "rotulo": "Contado o transf.",
   "pres": "Lista consumidor final de PalJet al 19/12/2026 (web service)",
   "productos": [
    {
     "codigo": "SBP001",
     "nombre": "Bomba periférica 1/2 HP QB60",
     "detalle": "",
     "grupo": "agua",
     "lista": 90225.18,
     "contado": 74571.11,
     "contado_normal": 74571.11,
     "foto": "SBP001.webp"
    }
   ]
  },
  {
   "id": "fame",
   "nombre": "Fame",
   "rubro": "Sanitarios",
   "tipo": "contado",
   "chip": "Contado",
   "rotulo": "Contado o transf.",
   "pres": "Lista consumidor final de PalJet al 19/12/2026 (web service)",
   "productos": [
    {
     "codigo": "SDE001",
     "nombre": "Ducha eléctrica 6800 W",
     "detalle": "",
     "grupo": "term",
     "lista": 50637.69,
     "contado": 41852.05,
     "contado_normal": 41852.05,
     "foto": "SDE001.webp"
    }
   ]
  }
 ]
};
