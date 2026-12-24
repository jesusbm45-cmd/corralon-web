# 24/12: deja en limpio las fichas (DONCOCO_FICHAS, fichas.js): unidades, acentos, mayúsculas, frases pegadas, títulos sueltos y códigos de modelo.
# Se puede correr varias veces. Va ANTES de lineas.py (que reescribe el final del archivo). No agrega datos: solo ordena los del fabricante.
import os,json,re
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/assets/js/fichas.js'
s=open(R).read(); a=s.index('{',s.index('window.DONCOCO_FICHAS')); d,n=json.JSONDecoder().raw_decode(s[a:])
O={ # reescritas a mano: frases pegadas o cortadas en el catálogo del fabricante
'ICJ001':{'c':['Voltaje: 20 V','Clavos: F15 a F35','Velocidad: 2 clavos por segundo','Capacidad del cargador: 105 piezas'],'i':['1000 clavos de 35 mm','1 llave hexagonal']},
'ILJ001':{'c':['Voltaje: 12 V','Potencia: 90 W','Succión máxima: 5 kPa','Batería: 2500 mAh']},
'NRJ002':{'c':['Motor: brushless, 20 V','Encastre: SDS Plus','Velocidad sin carga: 0 a 930 rpm','Golpes por minuto: 0 a 4400','Energía de impacto: 4,5 J']},
'NRJ001':{'c':['Voltaje: 20 V','Motor: brushless','Encastre: SDS','Golpes por minuto: 5400','Energía de impacto: 2 J']},
'HAS001':{'c':['Arco de sierra para troncos','Tamaño: 530 mm (21")','Material: acero'],'i':['1 hoja de sierra']},
'HTM003':{'c':['Tamaño: 12"','Material: CR-V forjado','Corte máximo: 5 mm','Mango cómodo, diseño nuevo']},
'MTJ001':{'c':['Llave de tubo','Tamaño: 8"','Diámetro máximo de sujeción: 27 mm']},'MTJ002':{'c':['Llave de tubo','Tamaño: 18"','Diámetro máximo de sujeción: 60 mm']},'MTJ003':{'c':['Llave de tubo','Tamaño: 10"','Diámetro máximo de sujeción: 33 mm']},
'MTJ004':{'c':['Llave de tubo','Tamaño: 12"','Diámetro máximo de sujeción: 42 mm']},'MTJ005':{'c':['Llave de tubo','Tamaño: 14"','Diámetro máximo de sujeción: 48 mm']},
'SBQ001':{'c':['Tipo: periférica','Potencia: 375 W (1/2 HP)','Caudal máximo: 27 l/min (1800 l/hora)','Altura máxima: 8 m','Capacidad de succión: 6 m','Velocidad del motor: 2850 rpm','Alimentación: 220 V, 50 Hz','Intensidad: 1,9 A','Turbina: bronce','Bobinado: cobre','Conexiones: 1 pulgada','Protector térmico: corta sola si el motor se recalienta','Aumenta la presión en cañerías de riego y distribución']},
'SBQ002':{'c':['Potencia: 370 W (0,5 HP)','Caudal máximo: 30 l/min','Altura máxima: 20 m','Voltaje: 220 V, 50 Hz','Temperatura del agua: hasta 35 °C','Grado de protección: IPX4','Turbina: bronce','Peso: 6 kg','Regulador de presión: automático, 10 bar de máxima, IP65, conexión de 1" macho','Tapa de cebado']},
'SBZ002':{'c':['Potencia: 260 W (0,5 HP)','Caudal máximo: 60 l/min','Presión: 0,3 MPa (3 bar)','Altura máxima: 13 m','Entrada y salida: 1 1/2"','Temperatura del agua: hasta 45 °C','Grado de protección: IP44','Tensión: 220 V, 50 Hz','Largo del cable: 1,25 m','Peso: 5,2 kg']},
'ABQ001':{'c':['Potencia: 375 W','Velocidad: 2950 rpm','Medida de la piedra: 150 × 16 × 12,7 mm','Grano de las piedras: 36 y 60','Diámetro del eje: 12,7 mm','Tensión: 220 V, 50 Hz','Peso: 6 kg','Uso: semiprofesional','Cristal protector contra las chispas, ajustable','4 patas de goma, con bajo nivel de vibraciones','Base con perforaciones para fijarla','Sirve para afilar cuchillas, tijeras, cinceles y toda herramienta con filo'],'i':['2 piedras','Protector']},
'HCQ001':{'c':['Potencia: 620 W','Velocidad: 16000 rpm','Ancho de cepillado: 82 mm','Profundidad máxima: 2 mm','Tensión: 220 V, 50 Hz','Peso: 3,5 kg','Sistema Park Rest: protege el material y las cuchillas','Traba contra el arranque involuntario','Surco guía en la base','Mango: Soft Grip'],'i':['Guía','2 carbones']},
'SCQ001':{'c':['Potencia: 450 W','Velocidad: 0 a 3000 rpm, variable','Corte en madera: hasta 65 mm','Corte en aluminio: hasta 10 mm','Corte en acero: hasta 6 mm','Acción pendular: 4 posiciones','Bisel: 15° a 45°','Largo de carrera: 18 mm','Encastre: rápido, hojas U y T','Tensión: 220 V, 50 Hz','Peso: 2,4 kg','Guía láser','Base de aluminio']},
'SIL002':{'c':['Rango de trabajo: 20 a 105 A','Electrodos: de 1,6 mm en continuo','Ciclo de trabajo a 40 °C: 52 A al 100%, 105 A al 25%','Tensión de entrada: 220 V, monofásica, 50 Hz','Potencia de entrada: 4,4 kW','Tensión en vacío: 70 V','Eficiencia: 85%','Protección: IP21S','Aislamiento: clase H','Enfriamiento: forzado','Tamaño: 240 × 83 × 150 mm','Peso: 2,5 kg'],'i':['1 soldadora inverter IRON-140','1 máscara fotosensible ST-1X','2 escuadras magnéticas']},
'SIL003':{'c':['Rango de corriente: 20 a 160 A','Electrodos: hasta 4 mm (6013 y 7018)','Ciclo de trabajo: 160 A al 40%','Tecnología: inverter de 5.ª generación','Tipo de soldadura: MMA','Alimentación: 220 V, 50 Hz, monofásica','Aislamiento: IP21S','Sistema Anti Stick','Protección térmica y de tensión','Indicador de ciclo de trabajo','Cable de conexión: 2 m','Cable de la pinza: 1,3 m','Cable del portaelectrodos: 2 m','Tamaño: 24 × 8,3 × 15 cm','Peso: 3,3 kg','Incluye enchufe']},
'IRT001':{'c':['Tipo: bordeadora y desmalezadora inalámbrica','Voltaje: 20 V','Motor: brushless (sin carbones, más potencia y vida útil)','Ancho de corte: 300 mm','Tanza: 1,6 mm','Velocidad: 8200 rpm','Uso: industrial y profesional','Empuñadura ergonómica y ajustable','Protector de seguridad','No incluye batería ni cargador: usa las TOTAL de 20 V'],'i':['1 bordeadora','1 carrete con hilo de nylon','1 protector de seguridad'],'u':['Bordes de jardines, caminos, canteros y cercos','Desmalezado de terrenos medianos y grandes','Mantenimiento de parques y obras']},
'ILT001':{'c':['Encastre: SDS Plus','Voltaje: 20 V','Perforación en hormigón: hasta 16 mm','Perforación en acero: hasta 10 mm','Perforación en madera: hasta 20 mm','Energía de impacto: 1,5 J','Velocidad sin carga: 0 a 850 rpm','Golpes por minuto: 0 a 5100','Funciones: perforar y percutir','Peso: 2,2 kg','No incluye batería ni cargador: usa las TOTAL de 20 V'],'i':['1 rotomartillo SDS Plus de 20 V','3 mechas SDS de 6, 8 y 10 mm','1 manual de uso']},
'IST001':{'c':['Voltaje: 20 V','Motor: brushless (sin carbones, más vida útil)','Velocidad variable: hasta 2600 cortes por minuto','Corte en madera: hasta 110 mm','Corte en acero: hasta 12 mm','Base ajustable: cortes en ángulo hasta 45°','Cambio rápido de hoja, sin herramientas','Empuñadura ergonómica antideslizante','No incluye batería ni cargador: usa las TOTAL de 20 V'],'i':['Sierra caladora','Hoja de sierra para madera','Guía de corte','Manual de usuario'],'u':['Carpintería y trabajos de madera','Placas de MDF, aglomerado y multilaminado','Metal y plásticos','Instalaciones y remodelaciones']},
'CPT000':{'c':['Tamaño: 14"','Medidas: 356 × 168 × 160 mm','Carga máxima: 10 kg','Material: plástico PP de alta resistencia','Cierre: metálico','Peso: 740 g','3 compartimentos arriba','Tapa con regla'],'u':['Llevar llaves, pinzas y accesorios de un lado a otro de la obra','Tener ordenadas las herramientas del taller o de la casa']},
'HBU002':{'c':['Potencia: 1200 W','Velocidad sin carga: 8500 rpm','Diámetro de corte: 37 cm con tanza, 33 cm con cuchilla','Cuchilla: 255 mm','Arranque suave','Doble gatillo de seguridad','Empuñadura auxiliar de doble posición','Protector antiimpacto','Tensión: 220 V, 50 Hz','Peso: 6,4 kg'],'i':['1 cuchilla de corte de 255 mm','1 carretel porta tanza de 1,6 mm','1 juego de llaves','1 correa arnés']},
'HPQ003':{'c':['Tolva: plástico resistente, 5 l','Consumo de aire: 240 l/min','Presión de trabajo: 50 a 70 PSI','Entrada: 1/4"','Compresor: desde 50 l','Estructura: metálica','Peso: 1,4 kg'],'i':['Pico de 4 mm para revoque','Pico de 6 mm estándar','Pico de 8 mm para revestimientos gruesos']},
'HSJ001':{'c':['Capacidad: 25 l','Con función de soplado','Presión de vacío: 18 kPa','Manguera: 1,5 m, 32 mm de diámetro','Cable: 2 m','Filtro: de tela','Voltaje: 220 a 240 V, 50/60 Hz','Incluye accesorios']},
'HIJ001':{'c':['Temperatura: 50 a 600 °C','Flujo de aire: 300 a 450 l/min'],'i':['3 boquillas','1 rascador']},'HIJ002':{'c':['Temperatura: 480 y 560 °C','Flujo de aire: 250 y 380 l/min'],'i':['1 boquilla']},
'HJE001':{'c':['Precalentamiento: 1 a 2 minutos','Elemento calefactor: cerámico','Punta: recta y reemplazable','Voltaje: 220 a 240 V, 50/60 Hz','Con soporte para el soldador']},
'HRE005':{'c':['Dientes: 14','Largo: 1380 mm','Grosor: 3 mm','Material: acero al carbono']},'HRE004':{'c':['Mango: de madera','Largo: 1250 mm']},
'ITJ001':{'c':['Motor: brushless','Velocidad: 0 a 4200 rpm','Encastre: hexagonal de 1/4"','Para tornillos de hasta 4,2 mm','No incluye batería ni cargador'],'i':['Punta y conector']},
'IBJ001':{'c':['Voltaje: 20 V','Velocidad: 8200 rpm','Ancho de corte: 300 mm (12")','Tanza: 1,6 mm']},
'IAJ001':{'c':['Motor: brushless','Velocidad: 3000 a 9000 rpm','Diámetro del disco: 115 mm (4 1/2")','Batería: 4 Ah, 20 V'],'i':['Batería y cargador','Maletín']},
'HMJ001':{'c':['Velocidad sin carga: 0 a 480 y 0 a 800 rpm','Caja de cambios: mecánica, de aluminio, 2 velocidades','Rosca: M14','Voltaje: 220 a 240 V, 50/60 Hz'],'i':['1 paleta mezcladora']},
'NNJ001':{'c':['Alcance: hasta 30 m','Precisión: ± 2 mm a 5 m','Líneas: horizontal y vertical','Autonivelación: en 3 segundos, hasta 4°','Usa 2 pilas AA','Soporte magnético']},
'MDJ001':{'c':['Piezas: 4','Planos: SL5,5 × 100 mm y SL6,5 × 150 mm','Phillips: PH1 × 100 mm y PH2 × 150 mm']},'MDJ002':{'c':['Piezas: 6','Planos: SL5,5 × 75 mm, SL5,5 × 100 mm y SL6,5 × 150 mm','Phillips: PH1 × 75 mm, PH1 × 100 mm y PH2 × 150 mm']},
'MDJ003':{'c':['Acero: CR-V','Planos: SL5,5 × 75 mm y SL6,5 × 100 mm','Phillips: PH1 × 75 mm y PH2 × 100 mm']},'MDJ004':{'c':['Acero: CR-V','Planos: SL3 × 75 mm, SL5,5 × 100 mm y SL6,5 × 100 mm','Phillips: PH0 × 75 mm, PH1 × 100 mm y PH2 × 100 mm']},
'MDJ005':{'c':['Acero: CR-V','Puntas: magnéticas','11 puntas de 1/4" × 25 mm: SL4, SL5, SL6, SL7, PH0, PH1, PH2 (2), PH3, PZ1 y PZ2'],'i':['Soporte para puntas de 1/4" × 100 mm']},
'HTW002':{'c':['Largo: 630 a 780 mm, extensible','Cuchilla: ondulada, para superficies grandes','Material de la cuchilla: acero SK5 templado, con teflón']},
'MOT007':{'c':['Medidas: 41 × 23 × 33 cm','Carga máxima: 12 kg','Mango acolchado','Material: poliéster']},'MOT008':{'c':['Carga máxima: 16 kg','Marco rígido','Material: poliéster']},
'HCH004':{'c':['Medidas: 404 × 205 × 160 mm','Material: acero','1 compartimento y 2 bandejas','Peso: 2,55 kg']},'HCH007':{'c':['Carga máxima: 15 kg','Material: plástico PP','Hebilla de metal','Tapa con 3 zonas para guardar','Con bandeja de plástico']},
'CAS005':{'c':['Potencia: 2493 kcal/h','Combustible: gas butano','Consumo: 168 g/h','Encendido: piezoeléctrico','Medidas: 11,5 × 34 × 20,5 cm','Peso: 1,5 kg','Pantalla antiviento','Calor regulable','Bloqueo de seguridad'],'i':['Maletín','Conector a gas']},
'CAS002':{'c':['Potencia: 1000 W','Diámetro de la hornalla: 11,5 cm','Control de temperatura: 5 niveles','Peso: 1,36 kg','Luz indicadora de encendido']},
'FCC010':{'c':['Presión máxima: 280 bar (4000 PSI)','Caudal máximo: 8 l/min','Largo: 90 cm','Picos ajustables','Para agua fría']},
'IKJ001':{'c':['119 piezas','Taladro atornillador de 20 V','Caja y herramientas según imagen']},
}
O.update({
'HML001':{'c':['Mordaza: 4"','Apertura: 10 cm','Peso: 7 kg','Base perforada para fijarla al banco','Mordazas ranuradas: agarran mejor la pieza']},
'HML002':{'c':['Mordaza: 5"','Apertura: 12,5 cm','Peso: 10,7 kg','Base perforada para fijarla al banco','Mordazas ranuradas: agarran mejor la pieza']},
'HPQ001':{'c':['Tipo: de succión','Boquilla: 1,8 mm','Depósito: metálico, 1 l','Presión de trabajo: 50 a 70 PSI','Consumo de aire: 280 a 360 l/min','Distancia de pintado: 150 a 200 mm','Peso: 1,1 kg','Regula el flujo y el abanico de la pintura','Para todo tipo de pinturas y barnices, también con solvente','Usa compresor de aire']},
'HPQ002':{'c':['Tipo: de gravedad','Boquilla: 1,5 mm','Depósito: metálico, 0,4 l','Presión de trabajo: 30 a 50 PSI','Consumo de aire: 230 l/min','Distancia de pintado: 150 a 200 mm','Peso: 0,7 kg','Boquilla con giro de 360°','Para terminaciones con pinturas de baja viscosidad, al agua o al solvente','Usa compresor de aire']},
'SRI001':{'c':['Presión máxima: 10 bar','Conexión: 1" macho','Intensidad máxima: 10 A','Temperatura del agua: hasta 60 °C','Grado de protección: IP65','Tensión: 220 V, 50 Hz','Peso: 1,25 kg','Mantiene pareja la presión del agua y del riego']},
'BCQ001':{'c':['Potencia: 550 W (0,75 HP)','Caudal: 83 l/min','Altura máxima: 26 m','Succión máxima: 6 m','Entrada y salida: 1"','Turbina: bronce','Temperatura del agua: hasta 35 °C','Grado de protección: IPX4','Tensión: 220 V, 50 Hz','Peso: 12 kg','Protección térmica','Para agua limpia']},
'SPR005':{'c':['Visera: 395 × 207 mm','Espesor: 1 mm','Peso: 0,27 kg','La pantalla se rebate y el arnés se ajusta a la nuca','Banda frontal acolchada, desmontable y lavable','No reemplaza al casco']},
'FDH001':{'c':['Diámetro: 115 mm (4 1/2")','Agujero: 22,2 mm (7/8")','Espesor: 2,5 mm','Tipo: turbo','Corta: porcellanato y cerámica dura, blanca o esmaltada']},
'ABQ002':{'c':['Potencia: 550 W','Velocidad: 2950 rpm','Medida de la piedra: 200 × 20 × 32 mm','Alimentación: 220 V, 50 Hz']},
'ALQ001':{'c':['Potencia: 710 W','Velocidad: 0 a 4000 rpm','Encastre: hexagonal de 1/4"','Torque: 9 Nm','Tornillos: hasta 6 mm','Ajuste de profundidad con tope','Caja de engranajes: metálica','Tensión: 220 V, 50 Hz','Peso: 1,8 kg','Con gancho para el cinturón']},
'HCQ002':{'c':['Potencia: 1050 W','Velocidad: 1500 rpm','Ancho de cepillado: 82 mm','Profundidad máxima: 4 mm','Tensión: 220 V, 50 Hz','Peso: 4,75 kg','3 guías de biselado','Protección de las cuchillas','Salida para la viruta','Mango: Soft Grip'],'i':['Guía','Juego de cuchillas','Llave de ajuste','2 carbones']},
'HHL001':{'c':['Potencia: 1200 W','Presión de trabajo: 70 bar','Presión máxima: 105 bar','Caudal: 5,5 l/min (6,8 de máxima)','Entrada de agua: hasta 4 bar y entre 5 y 50 °C','Voltaje: 220 V, 50 Hz','Peso: 5,2 kg','Auto stop: se apaga al soltar el gatillo','Compacta y fácil de guardar'],'u':['Bicicletas, motos y autos chicos','Patios, veredas y muebles de jardín']},
'HBF001':{'c':['Potencia: 810 W','Velocidad: 380 rpm','Banda: 533 × 76 mm','Tensión: 220 V, 50 Hz','Peso: 3,7 kg','Se convierte en lijadora fija de banco','Centrador para ajustar la banda','Traba del interruptor'],'i':['Bolsa recolectora','2 soportes de fijación','1 lija de repuesto']},
'HEJ001':{'c':['Potencia: 300 W','Velocidad: 6000 a 13000 rpm','Base: 125 mm (5"), con velcro','Tensión: 220 V, 50 Hz','Peso: 1,8 kg','Interruptor sellado contra el polvo','Se conecta a una aspiradora','Mango: Soft Grip'],'i':['1 disco de lija','Recolector de polvo']},
'SCQ002':{'c':['Potencia: 710 W','Velocidad: 700 a 3000 rpm','Corte en madera: hasta 85 mm','Corte en aluminio: hasta 20 mm','Corte en acero: hasta 10 mm','Largo de carrera: 26 mm','Tensión: 220 V, 50 Hz','Peso: 2,8 kg'],'i':['Hoja de sierra','Llave Allen','Guía']},
'TAQ001':{'c':['Potencia: 300 W','Velocidad: 0 a 450 y 0 a 1350 rpm','Mandril: autoajustable, de 0,8 a 10 mm','Torque: 8,5 Nm, con 19 posiciones','Tensión: 220 V, 50 Hz','Peso: 1,4 kg','Montado sobre rodamientos']},
'TAQ002':{'c':['Potencia: 450 W','Velocidad: 0 a 480 y 0 a 1800 rpm','Mandril: metálico, autoajustable, 13 mm','Torque: 75 Nm, con 20 posiciones','Perforación en madera: hasta 38 mm','Perforación en metal: hasta 13 mm','Perforación en mampostería: hasta 10 mm','Con percutor y luz LED','Tensión: 220 V, 50 Hz','Peso: 2 kg']},
'TAQ003':{'c':['Potencia: 600 W','Velocidad: hasta 3000 rpm, variable','Mandril: 13 mm','Tensión: 220 V, 50 Hz','Reversible','Montado sobre rodamientos']},
'CTQ001':{'c':['Potencia: 800 W','Temperatura: 0 a 300 °C','Caños: de 20 a 63 mm, de agua o gas','Largo del cable: 1,7 m','Tensión: 220 V, 50 Hz','Peso: 2,9 kg'],'i':['6 boquillas: 20, 25, 32, 40, 50 y 63 mm','Soporte metálico','Maletín de metal','Destornillador y llave Allen']},
'CAS003':{'c':['Potencia: 2000 W','Hornallas: 2, con perillas','Superficie: antiadherente','Protector térmico','Voltaje: 220 V, 50 Hz','Peso: 3 kg','Luz LED de encendido']},
'FCQ001':{'c':['Potencia: 0,33 HP','Caudal: 30 l/min','Presión máxima: 100 PSI','Tipo: monocilíndrico, a pistón, portátil','Tensión: 220 V, 50 Hz, monofásica','Peso: 4,5 kg','Uso: doméstico, para herramientas neumáticas chicas'],'i':['Manómetro doble']},
'HEL001':{'c':['Carga máxima: 120 kg','Material: aluminio, con piezas de polipropileno','Distancia entre escalones: 22 cm','Base antideslizante','Reforzada y fácil de llevar']},
'HEL002':{'c':['Carga máxima: 120 kg','Material: aluminio, con piezas de polipropileno','Distancia entre escalones: 22 cm','Base antideslizante','Reforzada y fácil de llevar']},
'HEL003':{'c':['Carga máxima: 120 kg','Material: aluminio, con piezas de polipropileno','Distancia entre escalones: 22 cm']},
'IHT002':{'c':['Voltaje: 20 V','Presión máxima: 24,8 bar (360 PSI)','Caudal: 2,2 l/min','Boquilla: ajustable, con distintos chorros','Toma agua de baldes, tanques o arroyos','Liviana y fácil de llevar'],'i':['1 batería de 20 V','1 cargador','1 manguera de succión con filtro','1 pistola','1 lanza ajustable','1 conector rápido']},
'ERT002':{'c':['Potencia: 240 W','Base: 110 × 100 mm','Velocidad: 14000 oscilaciones por minuto','Voltaje: 220 V, 50 Hz','Cambio de lija: con presillas','Compacta: se usa con una sola mano','Se conecta a una aspiradora','Mango antideslizante'],'i':['5 hojas de lija','1 manual de uso'],'u':['Lijar madera, metal, plástico y yeso','Preparar superficies antes de pintar o barnizar']},
'ELT001':{'c':['Potencia: 1400 W','Velocidad: 600 a 3200 rpm, variable','Diámetro del disco: 180 mm (7")','Caja de engranajes: aluminio','Voltaje: 220 V'],'i':['1 plato de pulido de 180 mm','1 bonete de lana'],'u':['Lustrar y pulir autos y motos','Terminaciones de chapa y pintura']},
'HNT001':{'c':['Potencia: 130 W','Velocidad: 8000 a 33000 rpm, variable','Encastre: 3,2 mm, para accesorios universales','Voltaje: 220 V, 50 Hz','Corta, pule, lija, graba y perfora'],'i':['Juego de accesorios para cortar, pulir, grabar y lijar','Eje flexible','Maletín','Manual de uso'],'u':['Lijado fino y detalles en madera','Grabado en metal o madera','Corte y pulido de piezas chicas']},
'HUT002':{'c':['Potencia: 1600 W','Velocidad sin carga: 22000 rpm, regulable','Pinzas: 6, 8 y 12 mm (1/2")','Recorrido de fresado: hasta 60 mm','Ajuste fino de profundidad','Tensión: 220 a 240 V, 50/60 Hz','Base: aluminio mecanizado','Traba del eje para cambiar la fresa','Interruptor de seguridad'],'i':['3 pinzas: 6, 8 y 12 mm','Guía paralela','Guía de copiado','Adaptador para aspirar el polvo','Llaves','Manual de uso']},
'ETO001':{'c':['Potencia: 2200 W','Disco: 355 mm (14")','Velocidad sin carga: 3800 rpm','Corte redondo: hasta 100 mm','Corte cuadrado: hasta 100 × 100 mm','Corte rectangular: hasta 115 × 130 mm','Voltaje: 220 V, 50 Hz','Mordaza ajustable con tornillo rápido','Base metálica reforzada','Traba del eje para cambiar el disco'],'i':['Disco de corte de 14"','Mordaza de sujeción','Manual de uso'],'u':['Cortar caños, perfiles y barras metálicas','Herrería y estructuras']},
'ETT001':{'c':['Potencia: 1010 W','Mandril: 1,5 a 13 mm, con llave','Velocidad: 0 a 3000 rpm, variable','Golpes por minuto: hasta 44800','Funciones: perforar y percutir','Traba para uso continuo','Cambio de sentido de giro'],'i':['Empuñadura lateral ajustable','Tope de profundidad','Llave del mandril','Manual de uso'],'u':['Ladrillo, bloques y hormigón','Madera y metal','Colgar estantes y soportes']},
'HAT001':{'c':['Voltaje: 20 V','Motor: brushless, sin carbones','Potencia máxima: 1000 W','Velocidad: 3000, 6000 o 9000 rpm','Usa las baterías TOTAL P20S de 20 V']},
'IBT005':{'c':['Voltaje: 20 V','Capacidad de batería: 4 Ah cada una','Tiempo de carga: 60 a 90 minutos por batería','Tecnología: ion de litio, sin efecto memoria','Compatible con toda la línea TOTAL de 20 V','Luz que muestra la carga','Protección contra sobrecarga y recalentamiento'],'i':['2 baterías de 20 V y 4 Ah','1 cargador rápido','Manual de uso'],'u':['Trabajar con una batería mientras se carga la otra']},
'MOT005':{'c':['Tamaño: 16"','Material: tela reforzada','Compartimento principal amplio','Bolsillos por dentro y por fuera','Base reforzada','Asas acolchadas'],'u':['Llevar las herramientas a la obra o al taller, ordenadas y a mano']},
'MOT006':{'c':['Tamaño: 13"','Material: tela reforzada','Compartimento principal amplio','Bolsillos por dentro y por fuera','Base reforzada','Asas acolchadas'],'u':['Llevar las herramientas a la obra o al taller, ordenadas y a mano']},
'HKT001':{'c':['Piezas: 9','Material: acero con tratamiento anticorrosión','Estuche: rígido y compacto, con un lugar para cada pieza'],'i':['Cinta métrica de 3 m','Destornillador Phillips PH1 × 100 mm','Destornillador plano SL5,5 × 100 mm','Llave ajustable de 8"','Pinza combinada de 7"','Alicate de punta larga de 6"','Martillo chico','Cutter','Buscapolo'],'u':['Arreglos rápidos y mantenimiento de la casa']},
'CCE001':{'c':['Combustible: gas envasado','Potencia: 10.000 calorías','Consumo: 450 a 870 g por hora','Radio de calefacción: 6 m','Altura: 2,55 m','Color: acero inoxidable','Seguridad: válvulas y sensor de caída'],'i':['Ruedas','Mesa de apoyo']},
'MPJ001':{'c':['Piezas: 3','Pinza de punta larga','Alicate de corte diagonal','Pinza de extensión']},'MPJ002':{'c':['Piezas: pinza de punta larga y alicate de corte diagonal']},
'ADH081':{'c':['Largo: 15 cm','Diámetro: 11 mm']},'FLJ001':{'c':['Brillo: 110 lúmenes','Alcance de la luz: 200 m','Batería: Li-ion de 1500 mAh, recargable','Duración: 4 h con luz alta','Resistencia: IP54','Medidas: 107 mm de diámetro × 220 mm de largo']},
'HLJ001':{'c':['Potencia: 240 W','Base: 110 × 100 mm'],'i':['5 lijas']},'HLJ002':{'c':['Velocidad sin carga: 14000 rpm','Base: aluminio, 180 × 90 mm','Voltaje: 220 a 240 V, 50/60 Hz'],'i':['1 lija']},
'SAH001':{'c':['Voltaje: 20 V','Caudal de aire: 2,7 m³/min','No incluye batería ni cargador']},'IMJ001':{'c':['Alcance: hasta 100 m','Precisión: ± 2 mm','Láser: clase 2']},
'HLM001':{'c':['Largo: 200 mm'],'i':['1 lima plana','1 lima media caña','1 lima redonda']},'HLD007':{'c':['Medidas: 230 × 100 mm','Material: acero al carbono','Para yeso y enduido']},
'MOT002':{'c':['Medidas: 270 × 110 mm','Material: poliéster','3 bolsillos']},'MOT001':{'c':['Carga máxima: 8 kg','Material: poliéster']},'MOT003':{'c':['Carga máxima: 10 kg','Material: poliéster','Varios bolsillos']},'MOT004':{'c':['Carga máxima: 3 kg','Material: poliéster']},
'HMG001':{'c':['Peso: 3 kg','Largo del mango: 90 cm','Cabeza: acero C45','Mango: fibra de vidrio']},'HMG002':{'c':['Peso: 5 kg','Largo: 90 cm','Cabeza: acero','Mango: fibra de vidrio']},'HMG003':{'c':['Peso: 1 kg','Cabeza: acero C45','Mango: fibra de vidrio']},'HMG004':{'c':['Cabeza: acero C45','Mango: fibra de vidrio']},
'GCC001':{'c':['Fuerza: ajustable','Usa: grampas comunes, en U y clavos brad']},'HRH003':{'c':['Medidas: 19 × 16 × 305 mm']},'ESJ001':{'c':['Velocidad sin carga: 16000 rpm','Caudal de aire: hasta 3,5 m³/min','Voltaje: 220 a 240 V, 50/60 Hz'],'i':['1 tubo de soplado']},
'TAL001':{'c':['Velocidad sin carga: 0 a 3000 rpm','Mandril: 13 mm','Percutor: sí','Velocidad regulable','Reversible','Voltaje: 220 a 240 V, 50/60 Hz']},'HPS002':{'c':['Medidas: 4 × 19 × 305 mm','Acero: 40Cr']},'HPT003':{'c':['Largo: 230 mm (9")','Mango: hierro dentado']},'HPT007':{'c':['Largo: 230 mm (9")','Cuerpo: aluminio, uso industrial']},
'HAS003':{'c':['Largo: 150 mm (6")','Dientes: 7 por pulgada, con doble filo','Acero: 65Mn']},'HAS005':{'c':['Largo: 270 mm (11")','Dientes: 7 por pulgada, triples, de corte rápido','Acero: 65Mn']},
'HSH001':{'c':['Largo: 500 mm (20")','Dientes: 7 por pulgada','Espesor: 0,9 mm','Mango suave','Con protector para los dientes']},'HSH002':{'c':['Largo: 450 mm (18")','Dientes: 7 por pulgada, triples, de corte rápido','Acero: 65Mn','Mango suave']},'HSH004':{'c':['Largo: 300 mm (12")','Dientes: 11 por pulgada','Espesor: 0,8 mm','Acero: 65Mn','Mango suave','Con protector para los dientes']},
'IRJ002':{'c':['Voltaje: 20 V','No incluye batería ni cargador'],'i':['Lijas']},'IRJ003':{'c':['Voltaje: 20 V','Base: 110 × 100 mm','No incluye batería ni cargador'],'i':['Lijas']},'NCJ001':{'c':['Voltaje: 20 V','Presión máxima: 150 PSI (10,5 bar)','No incluye batería ni cargador'],'i':['3 adaptadores']},
'SCL001':{'c':['Tamaño: 125 × 200 cm','Espesor: 0,25 mm','Material: 100% PVC','Impermeable']},'HRO001':{'c':['Cuerpo: hierro','Rinde: 10.000 m de corte','Con tubo para el aceite']},'PHA011':{'c':['Sujeción: hasta 75 mm (3")','Tornillo: doble, regulable','Material: aluminio']},
'HTK002':{'c':['Corta caños: de 3 a 35 mm','Largo: 207 mm','Cuerpo: aluminio, con teflón']},'HTW003':{'c':['Largo: 550 mm (22")','Material: acero al carbono']},
})
FUERA=re.compile(r'^(beneficios destacados|ver ficha tecnica oficial|ver ficha técnica oficial|marca\b.*|modelo\b.*|origen\b.*|especificaciones|datos técnicos.*|características( técnicas)?:?|detalles?:?|norma técnica.*|capacidad de corte)$',re.I)
PAL=dict(optimo='óptimo',presion='presión',cañerias='cañerías',distribucion='distribución',termico='térmico',termica='térmica',periferica='periférica',alimentacion='alimentación',maximo='máximo',maxima='máxima',succion='succión',diametro='diámetro',portatil='portátil',fria='fría',guia='guía',laser='láser',funcion='función',bascula='báscula',maquina='máquina',magneticas='magnéticas',magnetico='magnético',iman='imán',visel='bisel',sotf='Soft',cuchulla='cuchilla',mpacto='impacto',estandard='estándar',estandar='estándar',bateria='batería',baterias='baterías',sujecion='sujeción',electrica='eléctrica',electrico='eléctrico',plastico='plástico',plastica='plástica',metalico='metálico',proteccion='protección',rapido='rápido',rapida='rápida',ergonomico='ergonómico',energia='energía',angulo='ángulo',numero='número',minima='mínima',minimo='mínimo',phillips='Phillips',mm2='mm²',grafica='gráfica',garantia='garantía',tambien='también',algodon='algodón',aplicacion='aplicación',precision='precisión',construccion='construcción',hidraulico='hidráulico',mecanico='mecánico',basico='básico',practico='práctico',unico='único',tension='tensión',tecnologia='tecnología',iluminacion='iluminación',perforacion='perforación',fijacion='fijación',regulacion='regulación')
def pul(t):
    t=t.replace('º','°').replace('℃','°C').replace('’','’').strip(' .;'); t=re.sub(r'\s+',' ',t)
    t=re.sub(r'^(O|-|•|\*)\s+(?=[A-ZÁÉÍÓÚ])','',t)
    t=re.sub(r'\b(TOTAL|Total|total)\s+[A-Za-z]{2,}[\dA-Za-z-]*\d[\dA-Za-z-]*',lambda m:'' ,t).strip()      # códigos de modelo
    t=re.sub(r':(?=[^\s/\d])',': ',t); t=re.sub(r'^([A-ZÁÉÍÓÚ][^:]{2,40}):(?=\d)',r'\1: ',t)
    t=re.sub(r'(?<![A-Za-z\d.,-])(\d+)\.(\d{1,2})(?![\d.])',r'\1,\2',t)                                     # 5.5 J -> 5,5 J
    t=re.sub(r'(?<![\d.,])(\d{1,2})\.(\d{3})(?= ?rpm)',r'\1\2',t)
    U=r'(?= ?(?:rpm|mm|cm|m\b|v\b|a\b|amp|bar|w\b|g\b|bpm|kg|min|mpa|psi|°|ipm|l/|hz|j\b|cpm|opm|/min))'
    t=re.sub(r'(?i)(?<![\w.,/-])(\d+(?:,\d+)?) ?(?:-|–|~|a) ?(\d+(?:,\d+)?)'+U,r'\1 a \2',t)
    t=re.sub(r'(?i)(\d) ?mts?\b\.?',r'\1 m',t); t=re.sub(r'(?i)(\d) ?metros\b',r'\1 m',t); t=re.sub(r'(?i)(\d) ?lts?\b\.?',r'\1 l',t); t=re.sub(r'(\d) ?L(?=\b|/)',r'\1 l',t); t=re.sub(r'(?i)(\d) ?hs\b',r'\1 h',t)
    t=re.sub(r'(\d)(g|kg|mm|cm|m|bpm|rpm|w|W|V|v|Hz|Nm|nm|min|kpa|kPa|ipm)\b',r'\1 \2',t); t=re.sub(r'(?<=\d) ?a(?= ?@| ?$)',' A',t); t=re.sub(r'(?i)\bamp(erios)?\b','A',t); t=re.sub(r'(\d) w\b',r'\1 W',t); t=re.sub(r'(\d) v\b',r'\1 V',t)
    t=re.sub(r' ?@ ?(\d+%)',r' al \1',t); t=re.sub(r'(?i)\bmpa\b','MPa',t); t=re.sub(r'(?i)\bkpa\b','kPa',t); t=re.sub(r'(\d) ?°c\b',r'\1 °C',t); t=re.sub(r'(\d)°C',r'\1 °C',t); t=re.sub(r'\bbpm\b','golpes por minuto',t)
    t=re.sub(r'(?i)tasa de impactos?: ([\d a]+) golpes por minuto',r'Golpes por minuto: \1',t); t=re.sub(r'(?i)golpes por minuto: ([\d a]+) golpes por minuto',r'Golpes por minuto: \1',t); t=re.sub(r'(?i)energ[ií]a impacto','Energía de impacto',t); t=re.sub(r'(\d) joules?\b',r'\1 J',t,flags=re.I); t=re.sub(r'(\d+),0 J\b',r'\1 J',t)
    t=re.sub(r'(?<=[\d"m]) ?[xX] ?(?=\d)',' × ',t); t=re.sub(r"''",'"',t); t=re.sub(r'\b65mn\b','65Mn',t); t=re.sub(r'\b40cr\b','40Cr',t); t=re.sub(r'\bm14\b','M14',t); t=re.sub(r'\btct\b','TCT',t); t=re.sub(r'\bpp\b','PP',t); t=re.sub(r'(?i)sds plus','SDS Plus',t); t=t.replace('SDS máxima','SDS Max')
    t=t.replace('220 V ~ 50 Hz','220 V, 50 Hz').replace('220 V~50 Hz','220 V, 50 Hz').replace('220 a 240 V 50/60 Hz','220 a 240 V, 50/60 Hz').replace('220-240 V 50/60 Hz','220 a 240 V, 50/60 Hz').replace('Voltios:','Voltaje:').replace('acces. SDS','accesorios SDS').replace('Acc. de succión','Accesorio de succión').replace('izq / der','izquierda y derecha').replace('dentad','dentado') if 'dentado' not in t else t
    def pal(m):
        w=m[0]; r=PAL.get(w.lower())
        if r: return r[:1].upper()+r[1:] if w[:1].isupper() and r[:1].islower() else r
        return w
    t=re.sub(r'[A-Za-zÁÉÍÓÚÑáéíóúñ]+',pal,t)
    SIG={'SDS','LED','PVC','MDF','ABS','TOTAL','PSI','MAX','AISI','HSS','TCT','MMA','TIG','UV','LCD','CPM','RPM','IP','HP','NM','TPI','EVA','GPS','VCA','OSB','PLUS','USB','ON','OFF','CR','HRC','DIN','IRON','AC','DC','EN','IEC','UTP','BMC','NO','SI','KCAL','PRO','PH','PZ','SL','FM'}
    def may(m):
        w=m[0]
        if w in SIG or len(w)<5 or re.search(r'\d',w): return w
        k=w.lower(); return PAL.get(k,k)
    t=re.sub(r'(?<![-\w])[A-ZÁÉÍÓÚÑ]{4,}(?![-\w])',may,t)
    t=re.sub(r'(\d)-(\d/\d)',r'\1 \2',t); t=re.sub(r'(\d) ?TPI\b',r'\1 por pulgada',t); t=re.sub(r'^(Longitud|Peso|Potencia|Tamaño|Grosor|Diámetro|Velocidad|Temperatura)( de | del )?(?= ?\d)',lambda m:m[1]+':',t); t=re.sub(r':(?=\d)',': ',t) if re.match(r'^[A-ZÁÉÍÓÚ][a-záéíóú]+:\d',t) else t; t=re.sub(r'\ben d$','en D',t)
    t=re.sub(r': SI$',': sí',t); t=re.sub(r': NO$',': no',t); t=re.sub(r'\s+',' ',t).strip(' ,;.-'); t=t.replace('( ','(').replace(' )',')')
    return t[:1].upper()+t[1:] if t else t
for k,f in d.items():
    if k in O:
        m=f.get('m'); f.clear(); f.update({x:y[:] for x,y in O[k].items()}); 
        if m: f['m']=m
        continue
    c,i,u=[],[],list(f.get('u') or [])
    for t in f.get('c') or []:
        if FUERA.match(t.strip(' .:')): continue
        t=pul(t)
        if t and t not in c: c.append(t)
    uso=False
    for t in f.get('i') or []:
        if re.match(r'(?i)usos? recomendados?',t): uso=True; continue
        if FUERA.match(t.strip(' .:')): continue
        t=pul(t); (u if uso else i).append(t) if t and t not in (u if uso else i) else None
    m=f.get('m'); f.clear(); f['c']=c
    if i: f['i']=i
    if u: f['u']=u
    if m: f['m']=m
# números enteros de 4 cifras con punto (16.000 rpm) quedan sin punto: ya lo hace pul()
s=s[:a]+json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('},"','},\n"')+s[a+n:]
open(R,'w').write(s); print(len(d),'fichas')
