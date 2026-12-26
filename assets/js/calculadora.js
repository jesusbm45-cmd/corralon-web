/* ==========================================================
   Don Coco — calculadora de materiales (19/12/2026; ampliada el 24/12: ladrillones, losa de viguetas, hormigón, techo,
   membrana, construcción en seco, cerámicos y cielorraso de PVC).
   Cantidades con datos publicados por fabricantes:
   - Bloques y adoquines: Blockpro (unidades por m²). Pintura: Casablanca (el valor más bajo del rango).
   - Mezcla de asiento, revoque, contrapiso y carpeta: Plasticor de Loma Negra, tabla N° 1 (kg por m³ de mezcla).
   - Losa: Tensolite, ficha T21E, tablas 1 y 3 (2 viguetas por metro, 2 bovedillas de EPS de 1 m u 8 cerámicas de 25 cm por m², hormigón 1:2:3).
   - Hormigón 1:2:3: Tensolite. Hormigón 1:3:3: UTN Rosario, apunte de morteros y hormigones.
   - Techo: Ternium (1 m de ancho útil, 5 tornillos por chapa y correa). Construcción en seco: guía rápida de Durlock.
   - Pegamento y pastina: Weber (kg por m² según llana, y tabla de juntas).
   - Ladrillones de 30 cm: Cerámica del Norte (17 por m²; techo SCAC, 8 por m²). Los de 33 cm y el común: medida de la pieza + junta de 1,5 cm. Cielorraso PVC: tabla de 20 cm de ancho útil.
   Lo que tiene precio en la web sale de black-coco-productos.js; el resto va «Precio a confirmar» (obra gruesa no lleva precio en la web).
   ========================================================== */
(function () {
  'use strict';
  var raiz = document.querySelector('[data-calc]');
  var BC = window.DONCOCO_BLACKCOCO;
  var mini = document.querySelector('[data-calcu]');   // bloque del inicio
  if (!BC) return;
  var CAR = window.DONCOCO_CARRITO;
  var IMG = 'assets/img/black-coco/';

  var porCodigo = {};
  BC.marcas.forEach(function (m) { m.productos.forEach(function (p) { p._m = m; if (!p.conf) porCodigo[p.codigo] = p; }); });

  function pesos(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function num(n, d) { return n.toLocaleString('es-AR', { maximumFractionDigits: d == null ? 1 : d }); }
  function contado(p) { return p.contado_normal || p.contado; }
  function crear(tag, clase, texto) { var e = document.createElement(tag); if (clase) e.className = clase; if (texto != null) e.textContent = texto; return e; }

  // ---------- Ayudas de cálculo ----------
  function techoN(n) { return Math.ceil(n - 1e-6); }
  function dec(n, d) { var k = Math.pow(10, d == null ? 1 : d); return Math.ceil(n * k - 1e-6) / k; }
  // Línea con código de PalJet (si está publicado en la web, sale con su precio) y línea a granel, sin código
  function art(codigo, cant, nombre, meta) {
    var p = porCodigo[codigo];
    return p ? { p: p, codigo: codigo, cant: cant, meta: meta } : { codigo: codigo, cant: cant, nombre: nombre, meta: meta };
  }
  function granel(id, texto, meta) { return { codigo: 'sc-' + id, cant: 1, texto: texto, meta: meta }; }
  function m3(n) { return num(dec(n), 1) + ' m³'; }
  // Asiento, grueso, contrapiso y carpeta llevan arena mediana; la fina (bolsa de 10 kg) es solo para el revoque fino (Jesús, 26/12/2026)
  function arenaMediana(id, kg, meta) { return granel(id, 'Arena mediana: ' + m3(kg / 1600), num(kg, 0) + ' kg' + (meta ? ', ' + meta : '') + '. La tenemos en bolsa o por m³'); }
  function bolsas25(kg) { return techoN(kg / 25); }
  // Mezcla para asentar: Plasticor 1:5 (247 kg + 1.685 kg de arena por m³); junta = 1,5 cm
  function asiento(vol) {
    var kg = vol * 247;
    return [art('CEM018', bolsas25(kg), 'Plasticor, bolsa de 25 kg', num(kg, 0) + ' kg para la mezcla de asiento'),
      arenaMediana('arena-asiento', vol * 1685, '5 partes de arena por 1 de Plasticor')];
  }
  function envasesDe(lista, necesito, rotulo) {   // lista: [[código, tamaño, nombre]] de mayor a menor
    var out = [], resta = necesito;
    lista.forEach(function (x, i) {
      var c = i === lista.length - 1 ? techoN(resta / x[1]) : Math.floor(resta / x[1]);
      if (i < lista.length - 1 && resta - c * x[1] > x[1] * 0.6) c++;
      if (c > 0 && resta > 0) { out.push(art(x[0], c, x[2], rotulo)); resta -= c * x[1]; }
    });
    return out;
  }
  function sup(v, a, b) { return Math.max(0, v[a] * v[b] - (v.resta || 0)); }

  var LARGO = { id: 'largo', lab: 'Largo (m)', def: 4 }, ALTO = { id: 'alto', lab: 'Alto (m)', def: 2.6 }, ANCHO = { id: 'ancho', lab: 'Ancho (m)', def: 3 };
  var ABERTURAS = { id: 'resta', lab: 'Puertas y ventanas (m²)', def: 0, ayuda: 'Lo que no se cubre' };
  function c(base, def) { var o = {}; for (var k in base) o[k] = base[k]; o.def = def; return o; }
  function elegir(id, lab, ops) { return { id: id, lab: lab, ops: ops }; }

  var VIGUETAS = {}; for (var iv = 0; iv <= 31; iv++) VIGUETAS[(100 + iv * 20)] = 'VIT' + ('00' + (iv + 1)).slice(-3);

  // ---------- Qué se puede calcular ----------
  // calc(v, o) devuelve { sup, cant, nota, lineas, avisos, fuente }
  var TIPOS = [
    { id: 'ladrillones', nombre: 'Ladrillones', frase: 'Una pared de {largo} m de largo por {alto} m de alto', img: 'calc/ladrillones', rotulo: 'Ladrillón',
      campos: [LARGO, ALTO, ABERTURAS],
      opciones: [
        // [nombre, código, espesor, alto, largo] en cm
        ['Cerámica del Norte 12 × 18 × 30', 'LDN001', 12, 18, 30], ['Cerámica del Norte 18 × 18 × 30', 'LDN002', 18, 18, 30], ['Cerámica del Norte 8 × 18 × 30', 'LDN003', 8, 18, 30],
        ['Cerámica del Norte portante 12 × 18 × 30', 'LDN019', 12, 18, 30], ['Cerámica del Norte portante 18 × 18 × 30', 'LDN020', 18, 18, 30],
        ['Ladrillo común (pared de 12 cm)', 'LDL002', 12, 5, 25]
      ],
      calc: function (v, o) {
        var m2 = sup(v, 'largo', 'alto'), geo = 1 / ((o[3] + 1.5) * (o[4] + 1.5) / 10000), norte = o[4] === 30, pm = norte ? 17 : geo;
        var u = techoN(m2 * pm * 1.05), vol = m2 * (1 - geo * o[3] * o[4] / 10000) * o[2] / 100 * 1.1;
        return { sup: m2, cant: u.toLocaleString('es-AR') + (o[1] === 'LDL002' ? ' ladrillos' : ' ladrillones'),
          nota: num(pm, 1) + ' por m²' + (norte ? '' : ' con junta de 1,5 cm') + ', más 5 % por roturas y cortes.' + (o[1] === 'LDL002' ? ' Tomamos un ladrillo de 5 × 12 × 25 cm: la medida cambia según la horneada.' : ''),
          lineas: m2 ? [art(o[1], u, o[1] === 'LDL002' ? 'Ladrillo común' : 'Ladrillón ' + o[0])].concat(asiento(vol)) : [], fuente: (norte ? 'Cerámica del Norte, rendimiento por m²; ' : '') + 'mezcla de asiento, tabla de Plasticor (Loma Negra)' };
      } },
    { id: 'losa', nombre: 'Losa de viguetas y bovedillas', corto: 'Viguetas y bovedillas', frase: 'Una losa de {luz} m entre apoyos por {ancho} m de largo', img: 'calc/losa', rotulo: 'Bovedilla',
      campos: [{ id: 'luz', lab: 'Entre apoyos (m)', def: 3, ayuda: 'La luz que salva la vigueta, sin contar las paredes' }, { id: 'ancho', lab: 'El otro lado (m)', def: 4, ayuda: 'El largo del ambiente' },
        elegir('capa', 'Capa de hormigón', [['5', '5 cm'], ['4', '4 cm']])],
      opciones: [
        // [nombre, código, por m², {capa: [m³ hormigón, kg cemento, m³ arena, m³ ripio] por m²}]
        ['Telgopor de 12 cm', 'BOV002', 2, { 4: [0.045, 15, 0.023, 0.034], 5: [0.055, 19, 0.028, 0.042] }],
        ['Telgopor de 16 cm', 'BOV003', 2, { 4: [0.052, 18, 0.027, 0.040], 5: [0.062, 22, 0.032, 0.048] }],
        ['SCAC Cerámica del Norte 12,5 × 40 × 25', 'LDN006', 8, { 4: [0.054, 19, 0.027, 0.041], 5: [0.064, 22, 0.033, 0.049] }]
      ],
      calc: function (v, o) {
        var m2 = v.luz * v.ancho, t = o[3][v.capa], larg = Math.max(100, techoN((v.luz + 0.2) * 5) * 20);
        if (larg > 720) return { sup: m2, aviso: 'La vigueta más larga que trabajamos es de 7,20 m. Para esa luz consultanos y lo vemos con vos.' };
        var n = techoN(v.ancho / 0.5), bov = techoN(m2 * o[2] * 1.05), txt = num(larg / 100, 2) + ' m', cem = m2 * t[1] * 1.05;
        return { sup: m2, cant: n + ' viguetas de ' + txt,
          nota: 'Una vigueta cada 50 cm. El largo suma 10 cm de apoyo por lado y va a la medida que sigue (vienen cada 20 cm).',
          lineas: m2 ? [art(VIGUETAS[larg], n, 'Vigueta pretensada de ' + (larg / 100).toFixed(2).replace('.', ',') + ' m'),
            art(o[1], bov, o[2] === 8 ? 'Ladrillo de techo ' + o[0] : 'Bovedilla de telgopor de ' + (o[1] === 'BOV002' ? 12 : 16) + ' cm', o[2] + ' por m² + 5 %'),
            art('MAL001', techoN((v.luz + 0.2) * (v.ancho + 0.2) * 1.15 / 12), 'Malla 15 × 15 de 4 mm (6 × 2 m)', 'Con 15 % para los solapes'),
            art('CEM017', bolsas25(cem), 'Cemento Loma Negra, bolsa de 25 kg', num(m2 * t[0] * 1.05, 2) + ' m³ de hormigón'),
            granel('arena-losa', 'Arena: ' + m3(m2 * t[2] * 1.05), '2 partes de arena por 1 de cemento'), granel('ripio-losa', 'Ripio de hasta 2 cm: ' + m3(m2 * t[3] * 1.05), '3 partes de ripio por 1 de cemento')] : [],
          avisos: ['Es una losa simple, con una vigueta por nervio. La serie, la malla, los refuerzos y el hierro de los encadenados los define el profesional de tu obra según la carga.'],
          fuente: 'Tensolite: tabla de consumo por m² de losa' };
      } },
    { id: 'bloques', nombre: 'Bloques', frase: 'Una pared de {largo} m de largo por {alto} m de alto', img: 'calc/bloques', rotulo: 'Modelo', campos: [LARGO, ALTO, ABERTURAS],
      opciones: [['Bloque P13 (12 × 19 × 39 cm)', 'BLO003', 12.5], ['Bloque P20 (19 × 19 × 39 cm)', 'BLO004', 12.5]], calc: porM2('largo', 'alto', 'Blockpro: unidades por m² de cada bloque') },
    { id: 'hormigon', nombre: 'Hormigón', frase: 'Un piso de {largo} m por {ancho} m y {esp} cm de espesor', img: 'calc/hormigon', rotulo: 'Mezcla',
      campos: [c(LARGO, 4), c(ANCHO, 3), { id: 'esp', lab: 'Espesor o alto (cm)', def: 10, paso: '0.5' }, { id: 'veces', lab: 'Cantidad de piezas', def: 1, paso: '1', ayuda: 'Por ejemplo, 6 columnas iguales' }],
      opciones: [['1 : 2 : 3 · losas, vigas y columnas', 345, 0.51, 0.76, '1 de cemento : 2 de arena : 3 de ripio', 'Tensolite'], ['1 : 3 : 3 · veredas, pisos y bases', 310, 0.67, 0.67, '1 de cemento : 3 de arena : 3 de ripio', 'UTN Rosario, apunte de hormigones']],
      calc: function (v, o) {
        var vol = v.largo * v.ancho * v.esp / 100 * v.veces * 1.05;
        return { cant: num(dec(vol, 2), 2) + ' m³ de hormigón', nota: 'Dosificación ' + o[4] + ', más 5 % de desperdicio.',
          lineas: vol ? [art('CEM017', bolsas25(vol * o[1]), 'Cemento Loma Negra, bolsa de 25 kg', num(vol * o[1], 0) + ' kg'),
            granel('arena-hormigon', 'Arena: ' + m3(vol * o[2]), ''), granel('ripio-hormigon', 'Ripio: ' + m3(vol * o[3]), '')] : [],
          avisos: ['No incluye el hierro ni la malla. En estructuras, la mezcla y la armadura las define el profesional de tu obra.'], fuente: o[5] + ': materiales por m³ de hormigón' };
      } },
    { id: 'mezcla', nombre: 'Revoque, contrapiso y carpeta', corto: 'Revoque', frase: 'Revocar una pared de {largo} m por {ancho} m', img: 'calc/mezcla', rotulo: 'Trabajo',
      campos: [c(LARGO, 4), { id: 'ancho', lab: 'Ancho o alto (m)', def: 3 }, { id: 'resta', lab: 'Restá (m²)', def: 0, ayuda: 'Aberturas o lo que no se hace' }, { id: 'esp', lab: 'Espesor (cm)', paso: '0.5', deOpcion: 4 }],
      opciones: [
        // [nombre, kg Plasticor, kg arena, kg cascote, espesor sugerido, dosificación]
        ['Revoque grueso interior o exterior', 247, 1685, 0, 2, '1 de Plasticor : 5 de arena'], ['Contrapiso de cascote triturado', 140, 780, 880, 10, '1 de Plasticor : 4 de arena : 6 de cascote'], ['Carpeta de nivelación', 324, 1242, 0, 3, '1 de Plasticor : 3 de arena']
      ],
      calc: function (v, o) {
        var m2 = sup(v, 'largo', 'ancho'), vol = m2 * v.esp / 100 * 1.05, l = [];
        if (vol) { l = [art('CEM018', bolsas25(vol * o[1]), 'Plasticor, bolsa de 25 kg', num(vol * o[1], 0) + ' kg'), arenaMediana('arena-mezcla', vol * o[2])];
          if (o[3]) l.push(granel('cascote', 'Cascote triturado: ' + num(vol * o[3], 0) + ' kg', '')); }
        return { sup: m2, cant: num(vol, 2) + ' m³ de mezcla', nota: 'Dosificación ' + o[5] + ', más 5 % de desperdicio. La arena en m³ es aproximada (suelta, unos 1.600 kg por m³).', lineas: l, fuente: 'Loma Negra: tabla de dosificación de Plasticor' };
      } },
    { id: 'techo', nombre: 'Techo de chapa', corto: 'Chapas', frase: 'Un techo de {ancho} m de ancho y {caida} m de caída', img: 'calc/techo', rotulo: 'Chapa',
      campos: [{ id: 'ancho', lab: 'Ancho del techo (m)', def: 6, ayuda: 'El lado de la cumbrera' }, { id: 'caida', lab: 'Largo de la caída (m)', def: 4, ayuda: 'De la cumbrera al borde, con el alero' },
        elegir('aguas', 'Aguas', [['1', 'Una agua'], ['2', 'Dos aguas']]), { id: 'sep', lab: 'Separación de correas (m)', def: 1, ayuda: 'La que indique tu techista' }],
      opciones: (window.DONCOCO_CHAPAS || []).map(function (x) { return [x[0], x[1]]; }),
      calc: function (v, o) {
        var ag = +v.aguas, m2 = v.ancho * v.caida * ag, med = Math.max(0.5, techoN(v.caida * 2) / 2);
        if (med > 13) return { sup: m2, aviso: 'La chapa más larga es de 13 m. Para esa caída consultanos: va con solape.' };
        var porAgua = techoN(v.ancho), n = porAgua * ag, cod = o[1][String(med)];
        var filas = v.sep > 0 ? techoN(v.caida / v.sep) + 1 : 0, mts = filas * v.ancho * ag, torn = porAgua * 5 * filas * ag;
        var l = m2 ? [cod ? art(cod, n, o[0] + ' × ' + num(med, 1) + ' m') : granel('chapa', n + ' × ' + o[0] + ' de ' + num(med, 1) + ' m', '')] : [];
        if (m2 && filas) { l.push(art('FTM011', torn, 'Tornillo autoperforante 14 × 2 con arandela', '5 por chapa en cada correa')); l.push(granel('correas', 'Correas (perfil C): ' + num(dec(mts, 0), 0) + ' m', filas + ' filas por agua. ' + techoN(mts / 12) + ' barras de 12 m')); }
        if (m2 && ag === 2) l.push(granel('cumbrera', 'Cumbrera: ' + num(v.ancho, 1) + ' m', 'Del mismo color y perfil que la chapa'));
        return { sup: m2, cant: n + (n === 1 ? ' chapa de ' : ' chapas de ') + num(med, 1) + ' m', nota: 'Cada chapa cubre 1 m de ancho con el solape. Vienen cada 50 cm: tomamos la medida que sigue.', lineas: l,
          avisos: ['La medida del perfil C depende de la luz y del peso del techo: la define tu techista o tu profesional.'], fuente: 'Ternium: ancho útil y fijación' };
      } },
    { id: 'membrana', nombre: 'Membrana', frase: 'Un techo de {largo} m por {ancho} m', img: 'calc/membrana', rotulo: 'Membrana',
      campos: [c(LARGO, 6), c(ANCHO, 4), { id: 'sube', lab: 'Babeta (cm)', def: 15, paso: '1', ayuda: 'Lo que sube por las paredes o cargas' }],
      opciones: [['Con aluminio, 35 kg (10 m)', 'MEA017', 'Membrana N° 4 con aluminio, rollo de 10 m, 35 kg'], ['Con aluminio, 40 kg (10 m)', 'MEA018', 'Membrana 4P con aluminio, rollo de 10 m, 40 kg'], ['Geotextil, 38 kg (10 m)', 'MEA005', 'Membrana geotextil, rollo de 10 m, 38 kg']],
      calc: function (v, o) {
        var m2 = v.largo * v.ancho, tot = m2 ? m2 + 2 * (v.largo + v.ancho) * v.sube / 100 : 0, n = techoN(tot / 9);
        return { sup: tot, cant: n + (n === 1 ? ' rollo' : ' rollos'), nota: 'Cada rollo es de 1 × 10 m y cubre 9 m² con el solape de 10 cm. La superficie ya suma la babeta de todo el borde.', lineas: n ? [art(o[1], n, o[2])] : [] };
      } },
    { id: 'seco', nombre: 'Placa de yeso', corto: 'Placa de yeso', frase: 'Una pared doble de {largo} m de largo por {alto} m de alto', img: 'calc/seco', rotulo: 'Qué vas a hacer',
      campos: function (o) {
        return o[1] === 'cielo' ? [LARGO, ANCHO, { id: 'baja', lab: 'Cuánto baja (cm)', def: 30, paso: '1', ayuda: 'Del techo al cielorraso' }] :
          [LARGO, ALTO, ABERTURAS, elegir('placa', 'Placa', [['std', 'Común de 12,5 mm'], ['rh', 'Verde RH, para baño y cocina']])];
      },
      opciones: [['Pared con placa de los dos lados', 'pared'], ['Cielorraso', 'cielo'], ['Revestir una pared con perfil omega', 'omega']],
      calc: function (v, o) {
        var B = 2.6, m2 = o[1] === 'cielo' ? v.largo * v.ancho : sup(v, 'largo', 'alto'), l = [], caras = o[1] === 'pared' ? 2 : 1;
        if (!m2) return { sup: 0, lineas: [] };
        var pl = techoN(m2 * caras * 1.05 / 2.88);
        var placa = o[1] === 'cielo' ? art('PLY007', pl, 'Placa de yeso 9,5 mm (1,20 × 2,40 m)') : v.placa === 'rh' ? art('PLY009', pl, 'Placa de yeso RH 12,5 mm (1,20 × 2,40 m)') : art('PLY008', pl, 'Placa de yeso 12,5 mm (1,20 × 2,40 m)');
        l.push(placa);
        var kg, cinta, fij;
        if (o[1] === 'pared') {
          l.push(art('DRY002', techoN((techoN(v.largo / 0.4) + 1) * v.alto / B), 'Montante de 69 mm × 2,60 m', 'Uno cada 40 cm'), art('DRY004', techoN(2 * v.largo / B), 'Solera de 70 mm × 2,60 m', 'Piso y techo'),
            art('FTD004', techoN(m2 * 10), 'Tornillo T1 mecha', '10 por m²'), art('FTD005', techoN(m2 * 30), 'Tornillo T2 aguja', '30 por m²')); kg = 2; cinta = 4; fij = 4;
        } else if (o[1] === 'cielo') {
          var a = Math.min(v.largo, v.ancho), b = Math.max(v.largo, v.ancho), maes = Math.max(1, techoN(a / 1.2) - 1) * b;
          var mts = (techoN(b / 0.4) + 1) * a + maes + techoN(maes) * v.baja / 100;
          l.push(art('DRY001', techoN(mts * 1.05 / B), 'Montante de 34 mm × 2,60 m', 'Cada 40 cm, con vigas maestras cada 1,20 m y velas cada 1 m'), art('DRY003', techoN(2 * (a + b) / B), 'Solera de 35 mm × 2,60 m', 'Todo el borde'),
            art('FTD004', techoN(m2 * 16), 'Tornillo T1 mecha', '16 por m²'), art('FTD005', techoN(m2 * 18), 'Tornillo T2 aguja', '18 por m²')); kg = 1; cinta = 2; fij = 6;
        } else {
          l.push(art('CPA004', techoN((techoN(v.largo / 0.4) + 1) * v.alto / B), 'Perfil omega × 2,60 m', 'Uno cada 40 cm'), art('FTD005', techoN(m2 * 15), 'Tornillo T2 aguja', '15 por m²')); kg = 1; cinta = 2; fij = 8;
        }
        l = l.concat(envasesDe([['CMT003', 32, 'Masilla para placa de yeso, 32 kg'], ['CMT004', 15, 'Masilla para placa de yeso, 15 kg'], ['CMT002', 6, 'Masilla para placa de yeso, 6 kg']], m2 * kg, kg + ' kg por m²'));
        l.push(art('CCP006', techoN(m2 * cinta / 75), 'Cinta de papel × 75 m', cinta + ' m por m²'), granel('fijaciones', 'Fijaciones con taco de 8 mm: ' + techoN(m2 * fij), fij + ' por m²'));
        return { sup: m2, cant: pl + (pl === 1 ? ' placa' : ' placas'), nota: 'Placas de 1,20 × 2,40 m, más 5 % de cortes. No incluye aislante ni refuerzos para puertas o muebles colgados.', lineas: l, fuente: 'Durlock: consumo por m² de su guía de instalación' };
      } },
    { id: 'ceramicos', nombre: 'Cerámicos y porcellanato', corto: 'Cerámicos', frase: 'Un piso de {largo} m por {ancho} m', img: 'calc/ceramicos', rotulo: 'Pieza',
      campos: [c(LARGO, 4), c(ANCHO, 3), { id: 'resta', lab: 'Restá (m²)', def: 0, ayuda: 'Lo que no se cubre' }, { id: 'junta', lab: 'Junta (mm)', paso: '1', deOpcion: 6 }],
      opciones: [
        // [nombre, lado a, lado b (cm), código, pegamento, kg por m², junta sugerida, llana]
        ['Cerámico hasta 36 × 36', 36, 36, 'PEG006', 'Pegamento Weber estándar, 25 kg', 4, 3, 'llana de 8 mm'], ['Cerámico de 45 × 45 a 56 × 56', 50, 50, 'PEG003', 'Pegamento Weber impermeable, 25 kg', 5, 3, 'llana de 10 mm'],
        ['Porcellanato hasta 60 × 60', 60, 60, 'PEG002', 'Pegamento Weber porcellanato Pro, 25 kg', 5, 2, 'llana de 10 mm'], ['Porcellanato 60 × 120', 60, 120, 'PEG002', 'Pegamento Weber porcellanato Pro, 25 kg', 10, 2, 'llana de 10 mm con doble encolado'], ['Porcellanato 80 × 80', 80, 80, 'PEG002', 'Pegamento Weber porcellanato Pro, 25 kg', 10, 2, 'llana de 10 mm con doble encolado']
      ],
      calc: function (v, o) {
        var m2 = sup(v, 'largo', 'ancho'), t = m2 * 1.1, pas = m2 * (o[1] + o[2]) * 10 / (o[1] * o[2] * 100) * v.junta * 10.8;
        return { sup: m2, cant: num(dec(t), 1) + ' m² de piso', nota: 'Con 10 % más por cortes y para guardar algunas piezas. Si lo vas a colocar en diagonal, calculá 15 %.',
          lineas: m2 ? [granel('piso', o[0] + ': ' + num(dec(t), 1) + ' m²', 'Elegí el modelo con tu asesor'), art(o[3], bolsas25(m2 * o[5]), o[4], o[5] + ' kg por m², ' + o[7]), granel('pastina', 'Pastina de 2 kg: ' + Math.max(1, techoN(pas / 2)), num(dec(pas), 1) + ' kg. Elegí el color')] : [],
          fuente: 'Weber: consumo de pegamento por llana y de pastina por junta' };
      } },
    { id: 'pintura', nombre: 'Pintura y revestimiento', corto: 'Pintura', frase: 'Una pared de {largo} m por {alto} m, con {manos} manos', img: 'calc/pintura', rotulo: 'Producto',
      campos: [LARGO, ALTO, ABERTURAS, { id: 'manos', lab: 'Manos', def: 2, paso: '1', ayuda: 'Solo en los que rinden «por mano»' }],
      opciones: [
        // [nombre, familia (códigos), rendimiento, unidad, por mano?]
        ['Sintético al agua secado rápido brillante', ['SIC001', 'SIC002', 'SIC003', 'SIC004', 'SIC005', 'SIC006', 'SIC009', 'SIC010'], 10, 'l', true],
        ['Sintético al agua secado rápido satinado', ['SIC007', 'SIC008', 'SIC011', 'SIC012'], 10, 'l', true],
        ['Pro Tapagoteras', ['PTC001'], 15, 'l', true],
        ['Casadeco Rodillable (revestimiento)', ['PRS002', 'PRS005'], 0.5, 'kg', false],
        ['Casadeco Románico (revestimiento)', ['PRS007', 'PRS008', 'PRS009'], 0.5, 'kg', false],
        ['Casadeco Pétreo (revestimiento)', ['PRS013', 'PRS014'], 0.4, 'kg', false]
      ],
      calc: function (v, o) {
        var m2 = sup(v, 'largo', 'alto'), manos = o[4] ? Math.max(1, Math.round(v.manos) || 1) : 1, q = m2 * manos / o[2];
        var fam = o[1].map(function (x) { return porCodigo[x]; }).filter(Boolean);
        if (v.color) fam = fam.filter(function (p) { return colorDe(p) === v.color; });
        return { sup: m2, cant: num(dec(q)) + ' ' + o[3], nota: (o[4] ? 'Rinde ' + num(o[2]) + ' m² por ' + o[3] + ' por mano, ' + manos + (manos === 1 ? ' mano' : ' manos') : 'Rinde ' + num(o[2], 2) + ' m² por kg, trabajo terminado') + '. Depende de la superficie: consultanos.',
          lineas: envases(fam, q).map(function (x) { return { p: x.p, codigo: x.p.codigo, cant: x.cant }; }), fuente: 'Casablanca: rendimiento que publica el fabricante (tomamos el valor más bajo)' };
      } },
    { id: 'adoquines', nombre: 'Adoquines', frase: 'Un patio de {largo} m por {ancho} m', img: 'calc/adoquines', rotulo: 'Modelo', campos: [c(LARGO, 5), c(ANCHO, 4), { id: 'resta', lab: 'Restá (m²)', def: 0, ayuda: 'Lo que no se cubre' }],
      opciones: [['Adoquín Holanda 6 cm', 'CAK011', 50], ['Adoquín Holanda 8 cm', 'CAK012', 50], ['Adoquín Unistone 6 cm', 'CAK001', 41.32], ['Adoquín Unistone 8 cm', 'CAK002', 41.32], ['Baldosa pasto césped', 'CAK003', 4.17]],
      calc: porM2('largo', 'ancho', 'Blockpro: unidades por m² de cada modelo') },
    { id: 'pvc', nombre: 'Cielorraso de PVC', corto: 'PVC', frase: 'Un cielorraso de {largo} m por {ancho} m', img: 'calc/cielorraso-pvc', rotulo: 'Color',
      campos: [{ id: 'largo', lab: 'Sentido de las tablas (m)', def: 4 }, { id: 'ancho', lab: 'El otro lado (m)', def: 3 }],
      opciones: [['Blanco', 'CCF010', 'CCF011', 'CCF020', 'CCF016'], ['Roble gris', 'CCF012', 'CCF013', 'CCF021', 'CCF017'], ['Nogal', 'CCF014', 'CCF015', 'CCF022', 'CCF018']],
      calc: function (v, o) {
        var m2 = v.largo * v.ancho, filas = techoN(v.ancho / 0.2), L = v.largo, l = [], t = 0;
        if (!m2) return { sup: 0, lineas: [] };
        if (L > 6) { t = techoN(filas * L * 1.05 / 6); l.push(art(o[2], t, 'Tabla de PVC de 6 m')); l.push(art(o[4], techoN(v.ancho * Math.floor((L - 0.01) / 6) / 6), 'Perfil unión H × 6 m')); }
        else {
          var a = L <= 4 ? techoN(filas / Math.floor(4 / L + 1e-6)) : Infinity, b = techoN(filas / Math.floor(6 / L + 1e-6)), p4 = porCodigo[o[1]], p6 = porCodigo[o[2]];
          var usa4 = p4 && p6 ? a * contado(p4) <= b * contado(p6) : a !== Infinity;
          t = usa4 ? a : b; l.push(art(usa4 ? o[1] : o[2], t, 'Tabla de PVC'));
        }
        l.push(art(o[3], techoN(2 * (v.largo + v.ancho) / 6), 'Perfil perimetral U × 6 m'));
        return { sup: m2, cant: t + ' tablas', nota: 'Tablas de 20 cm de ancho, en la medida que mejor conviene. No incluye la estructura ni los tornillos.', lineas: l, fuente: 'Cielofácil: medidas de EcoPVC' };
      } }
  ];
  function porM2(a, b, fuente) {
    return function (v, o) {
      var m2 = sup(v, a, b), u = techoN(m2 * o[2] * 1.05);
      return { sup: m2, cant: u.toLocaleString('es-AR') + ' unidades', nota: num(o[2], 2) + ' por m² + 5 % de desperdicio.', lineas: u ? [art(o[1], u, o[0])] : [], fuente: fuente };
    };
  }

  var WA_L = '5493874742440', WA_D = '5493874452416';
  function numeroWA() { var n = null; try { n = sessionStorage.getItem('doncoco-wa'); } catch (e) {} return n === WA_D ? WA_D : WA_L; }

  // Tira de fotos para elegir el trabajo (inicio y calculadora)
  function selector(caja, alElegir) {
    var botones = TIPOS.map(function (t) {
      var b = crear('button', 'elige__item'); b.type = 'button';
      var im = document.createElement('img'); im.src = 'assets/img/' + t.img + '.webp'; im.alt = ''; im.width = 640; im.height = 480; im.loading = 'lazy';
      b.appendChild(im); b.appendChild(crear('span', null, t.corto || t.nombre));
      b.setAttribute('aria-label', t.nombre);
      b.addEventListener('click', function () { alElegir(t, true); });
      caja.appendChild(b);
      return b;
    });
    return function (t) { botones.forEach(function (b, i) { b.setAttribute('aria-pressed', TIPOS[i] === t ? 'true' : 'false'); }); };
  }
  // La foto grande sigue SIEMPRE a lo elegido (modelo, color, trabajo). Jesús, 24/12: «la foto principal no cambia».
  // Orden: FOTO_OP (por código) → la foto del artículo → la del tipo. Una opción nueva necesita su foto acá o en su artículo.
  var FOTO_OP = { LDL002: 'ladrillo-comun',
    LDN006: 'cn-scac', LDN019: 'cn-port12', LDN020: 'cn-port18', BOV002: 'bovedilla-telgopor', BOV003: 'bovedilla-telgopor', MEA017: 'membrana-clipperflex', MEA018: 'membrana-clipperflex', MEA005: 'membrana-geotextil',
    PEG002: 'weber-porcellanato', PEG003: 'weber-impermeable', PEG006: 'weber-estandar', pared: 'seco-pared', cielo: 'seco-cielo', omega: 'seco-omega' };
  var A_SANGRE = /chapa-(acan$|(acanalada|trapezoidal)-(azul|roja|verde|blanca)$|acanalada-gris$|trapezoidal-negra$)/;
  function fotoChapa(n) {
    var perfil = /trapezoidal/i.test(n) ? 'trapezoidal' : 'acanalada', col = /\b(azul|blanca|gris|negra|roja|verde)\b/i.exec(n);
    if (/trasl/i.test(n)) return 'chapa-traslucida-' + perfil;
    if (col) return 'chapa-' + perfil + '-' + col[1].toLowerCase();
    return perfil === 'trapezoidal' ? 'chapa-trap' : /galvanizada/i.test(n) ? 'chapa-galv' : 'chapa-acan';
  }
  function fotoDe(t, o, color) {
    var cod = t.id === 'ceramicos' ? o[3] : o[1], p;
    if (t.id === 'techo') return 'obra/' + fotoChapa(o[0]);
    if (t.id === 'pintura') { cod.forEach(function (c) { var x = porCodigo[c]; if (x && x.foto && (!color || colorDe(x) === color)) p = p || x; }); }
    else { if (FOTO_OP[cod]) return 'obra/' + FOTO_OP[cod]; p = porCodigo[cod]; }
    return p && p.foto ? 'black-coco/' + p.foto.replace(/\.webp$/, '') : t.img;
  }
  function foto(im, t, o, color) {
    var f = fotoDe(t, o, color), src = 'assets/img/' + f + '.webp';
    if (im.getAttribute('src') === src) return;
    im.onerror = function () { im.onerror = null; im.src = 'assets/img/' + t.img + '.webp'; };
    im.src = src; im.parentNode.classList.toggle('es-escena', A_SANGRE.test(f));
  }

  // Para el asistente (asistente.js): los mismos cálculos, sin otra copia de los rendimientos
  window.DONCOCO_CALC = { tipos: TIPOS, contado: contado, color: function (o) { return colorDe(porCodigo[(o[1] || [])[0]] || {}); } };
  if (mini) inicio(mini);
  if (!raiz) return;

  // ---------- Bloque del inicio: una frase con las medidas y el resultado al lado ----------
  function inicio(caja) {
    var im = caja.querySelector('[data-calcu-foto]'), fr = caja.querySelector('[data-calcu-frase]'), num1 = caja.querySelector('[data-calcu-cant]'),
      mas = caja.querySelector('[data-calcu-mas]'), con = caja.querySelector('[data-calcu-con]'), ir = caja.querySelector('[data-calcu-ir]'), sel = caja.querySelector('[data-calcu-op]'), rot = caja.querySelector('[data-calcu-rot]'), pre = caja.querySelector('[data-calcu-precio]'), t, ent;
    sel.addEventListener('change', ver);
    var marcar = selector(caja.querySelector('[data-calcu-elige]'), poner);
    function poner(nuevo) {
      t = nuevo; ent = {}; marcar(t); fr.textContent = '';
      rot.textContent = t.rotulo; sel.textContent = '';
      t.opciones.forEach(function (o, i) { var x = document.createElement('option'); x.value = i; x.textContent = o[0]; sel.appendChild(x); });
      var campos = typeof t.campos === 'function' ? t.campos(t.opciones[0]) : t.campos;
      t.frase.split(/\{(\w+)\}/).forEach(function (p, i) {
        if (i % 2 === 0) { if (p) fr.appendChild(document.createTextNode(p)); return; }
        var f = campos.filter(function (x) { return x.id === p; })[0], e = document.createElement('input');
        e.type = 'number'; e.inputMode = 'decimal'; e.min = '0'; e.step = f.paso || '0.1'; e.className = 'calcu__medida'; e.setAttribute('aria-label', f.lab);
        e.value = f.def; e.addEventListener('input', ver); e.addEventListener('focus', function () { this.select(); });
        ent[p] = e; fr.appendChild(e);
      });
      ver();
    }
    function ver() {
      var o = t.opciones[+sel.value || 0], v = {}, q = ['op=' + (+sel.value || 0)];
      (typeof t.campos === 'function' ? t.campos(o) : t.campos).forEach(function (f) { v[f.id] = f.ops ? f.ops[0][0] : ent[f.id] ? Math.max(0, parseFloat(ent[f.id].value) || 0) : f.deOpcion ? o[f.deOpcion] : f.def; });
      if (t.id === 'pintura') v.color = colorDe(porCodigo[o[1][0]] || {});
      foto(im, t, o, v.color);
      for (var k in ent) { q.push(k + '=' + encodeURIComponent(ent[k].value)); ent[k].style.width = Math.max(2, String(ent[k].value).length + .6) + 'ch'; }
      var r = t.calc(v, o), l = r.lineas || [];
      num1.textContent = l.length ? r.cant : r.aviso ? 'Consultanos' : 'Poné las medidas';
      con.textContent = l.length ? '' : r.aviso || '';
      mas.textContent = '';
      // lo que acompaña al dato principal
      l.slice(t.id === 'hormigon' || t.id === 'mezcla' || t.id === 'pintura' || t.id === 'ceramicos' ? 0 : 1).slice(0, 4).forEach(function (x) {
        mas.appendChild(crear('li', null, x.texto || x.cant.toLocaleString('es-AR') + ' × ' + (x.p ? x.p.nombre + (x.p.detalle ? ' · ' + x.p.detalle : '') : x.nombre)));
      });
      var t$ = 0, sin = 0; l.forEach(function (x) { var pr = x.p ? contado(x.p) * x.cant : 0; t$ += pr; if (!pr) sin++; });
      if (l[0] && !(l[0].p && contado(l[0].p))) t$ = 0;   // sin el precio de lo principal no se muestra total
      pre.textContent = ''; pre.hidden = !t$;
      if (t$) { pre.appendChild(crear('strong', null, pesos(t$))); pre.appendChild(document.createTextNode(' de contado' + (sin ? ', más lo que te confirma tu asesor' : ''))); }
      ir.href = 'calculadora.html?' + q.join('&') + '#' + t.id;
    }
    poner(TIPOS[0]);
  }

  // ---------- Pantalla ----------
  var estado = { tipo: TIPOS[0], op: 0 }, entradas = {};
  var tabs = raiz.querySelector('[data-calc-tipos]');
  var form = raiz.querySelector('[data-calc-form]');
  var res = raiz.querySelector('[data-calc-res]');
  var tit = raiz.querySelector('[data-calc-titulo]');

  var marcar = selector(tabs, elegirTipo), fotoG = raiz.querySelector('[data-calc-foto]');
  // medidas que vienen del inicio (?largo=4&alto=2.6#ladrillones)
  var traidas = {}; try { new URLSearchParams(location.search).forEach(function (x, k) { if (/^\d+([.,]\d+)?$/.test(x)) traidas[k] = x.replace(',', '.'); }); } catch (e) {}
  function elegirTipo(t, usuario) {
    estado.tipo = t; estado.op = !usuario && t.opciones[+traidas.op] ? +traidas.op : 0;
    if (usuario) traidas = {};
    marcar(t);
    if (tit) tit.textContent = t.nombre;
    armarForm(); calcular();
    if (usuario) {
      try { history.replaceState(null, '', location.pathname + '#' + t.id); } catch (e) {}
      var g = raiz.querySelector('.calc__grilla'), y = g.getBoundingClientRect().top;
      if (y > window.innerHeight * 0.55 || y < 0) window.scrollTo({ top: window.pageYOffset + y - 110, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  }

  function campo(lab, input, ayuda, clase) {
    var x = crear('label', 'calc__campo' + (clase ? ' ' + clase : ''));
    x.appendChild(crear('span', 'lab calc__lab', lab)); x.appendChild(input);
    if (ayuda) x.appendChild(crear('span', 'calc__ayuda', ayuda));
    return x;
  }
  function lista(ops, valor, alCambiar) {
    var s = document.createElement('select'); s.className = 'calc__input';
    ops.forEach(function (o) { var op = document.createElement('option'); op.value = o[0]; op.textContent = o[1]; s.appendChild(op); });
    s.value = valor; s.addEventListener('change', alCambiar);
    return s;
  }
  function armarForm() {
    var t = estado.tipo, o = t.opciones[estado.op], antes = entradas;
    form.textContent = ''; entradas = {};
    var sel = lista(t.opciones.map(function (x, i) { return [i, x[0]]; }), estado.op, function () { estado.op = +this.value; armarForm(); calcular(); form.querySelector('select').focus(); });
    form.appendChild(campo(t.rotulo, sel, null, 'calc__campo--ancho'));
    if (t.id === 'pintura') {
      var cols = {}; o[1].map(function (x) { return porCodigo[x]; }).filter(Boolean).forEach(function (p) { cols[colorDe(p)] = 1; });
      cols = Object.keys(cols);
      if (cols.length > 1) { entradas.color = lista(cols.map(function (x) { return [x, x]; }), cols[0], calcular); form.appendChild(campo('Color', entradas.color, null, 'calc__campo--ancho')); }
    }
    (typeof t.campos === 'function' ? t.campos(o) : t.campos).forEach(function (f) {
      var e;
      if (f.ops) e = lista(f.ops, f.ops[0][0], calcular);
      else {
        e = document.createElement('input'); e.type = 'number'; e.inputMode = 'decimal'; e.min = '0'; e.step = f.paso || '0.1'; e.className = 'calc__input';
        e.value = f.deOpcion ? o[f.deOpcion] : f.def; e.addEventListener('input', calcular);
      }
      e.id = 'calc-' + f.id;
      // al cambiar de modelo se mantienen las medidas ya escritas
      if (antes[f.id] && antes._t === t.id && !f.deOpcion) e.value = antes[f.id].value;
      if (traidas[f.id] && !f.ops && !f.deOpcion) e.value = traidas[f.id];
      entradas[f.id] = e; form.appendChild(campo(f.lab, e, f.ayuda));
    });
    entradas._t = t.id;
  }

  function colorDe(p) {
    var C = window.DONCOCO_CATALOGO;
    if (C && C.colorDe) { var c = C.colorDe(p); if (c) return c.nombre; }
    return p.detalle || p.nombre;
  }
  function presentacion(p) {
    var m = /(\d+(?:[.,]\d+)?)\s*(l|kg)\b/i.exec((p.detalle || '') + ' ' + p.nombre);
    return m ? parseFloat(m[1].replace(',', '.')) : 0;
  }

  // Combinación de envases: los más grandes primero y se completa con el más chico que alcance
  function envases(fam, necesito) {
    var t = fam.map(function (p) { return { p: p, n: presentacion(p) }; }).filter(function (x) { return x.n > 0; })
      .sort(function (a, b) { return b.n - a.n; });
    if (!t.length) return [];
    var out = [], resta = necesito;
    for (var i = 0; i < t.length && resta > 0; i++) {
      var x = t[i];
      var chico = t[t.length - 1];
      if (i < t.length - 1) {
        var k = Math.floor(resta / x.n);
        // si con uno más de este tamaño queda menos sobrante que llenando con chicos, se lleva uno más
        var conChicos = Math.ceil((resta - k * x.n) / chico.n) * chico.n - (resta - k * x.n);
        var conUnoMas = (k + 1) * x.n - resta;
        if (resta - k * x.n > 0 && conUnoMas <= conChicos && conUnoMas < x.n * 0.35) k++;
        if (k > 0) { out.push({ p: x.p, cant: k }); resta -= k * x.n; }
      } else {
        var c = Math.ceil(resta / x.n);
        if (c > 0) { out.push({ p: x.p, cant: c }); resta -= c * x.n; }
      }
    }
    return out;
  }

  // Materiales + Lista Club + flete según la zona (mismas cuentas que el carrito)
  function cuenta(lineas, faltan) {
    var caja = crear('div', 'calc__cuenta'), c = CAR.cuenta(lineas), tot = crear('div');
    function totales() {
      tot.textContent = ''; tot.appendChild(CAR.resumen(c, null, CAR.flete(c.total), faltan));
      var n = CAR.notaClub(c); if (n) tot.appendChild(n);
    }
    caja.appendChild(CAR.entrega(c.total, 'calc', totales)); totales(); caja.appendChild(tot);
    if (faltan) caja.appendChild(crear('p', 'calc__nota', 'Lo que no muestra precio te lo pasa tu asesor.'));
    return caja;
  }

  function calcular() {
    var t = estado.tipo, o = t.opciones[estado.op], v = {};
    if (!o) return;
    for (var k in entradas) if (k !== '_t') v[k] = entradas[k].tagName === 'SELECT' ? entradas[k].value : Math.max(0, parseFloat(entradas[k].value) || 0);
    if (fotoG) foto(fotoG, t, o, v.color);
    var r = t.calc(v, o);
    res.textContent = '';
    if (r.sup) res.appendChild(crear('p', 'calc__m2', 'Superficie: ' + num(r.sup, 2) + ' m²'));
    if (r.aviso) { res.appendChild(crear('p', 'calc__aviso', r.aviso)); return; }
    var lineas = r.lineas || [];
    if (!lineas.length) { res.appendChild(crear('p', 'calc__nota', 'Poné las medidas para ver cuánto necesitás.')); return; }
    res.appendChild(crear('p', 'calc__cant', r.cant));
    res.appendChild(crear('p', 'calc__nota', r.nota));
    var tabla = crear('ul', 'calc__lista'), total = 0, faltan = 0;
    lineas.forEach(function (l) {
      var li = crear('li', 'calc__item'), precio = l.p ? contado(l.p) : 0;
      if (l.p && l.p.foto) { var im = document.createElement('img'); im.src = IMG + l.p.foto; im.alt = ''; im.width = 56; im.height = 56; im.loading = 'lazy'; li.appendChild(im); }
      else li.className += ' calc__item--simple';
      l.nom = l.texto || (l.p ? l.p.nombre + (l.p.detalle ? ' · ' + l.p.detalle : '') : l.nombre);
      var tx = crear('div', 'calc__tx');
      tx.appendChild(crear('p', 'calc__nom', (l.texto ? '' : l.cant.toLocaleString('es-AR') + ' × ') + l.nom));
      var meta = l.p ? l.p._m.nombre + ' · Cód. ' + l.p.codigo + ' · ' + pesos(l.p.lista) + ' c/u de lista' + (l.p.pedido ? ' · a pedido' : '') : l.meta || '';
      if (meta) tx.appendChild(crear('p', 'calc__meta', meta));
      li.appendChild(tx);
      l.precio = precio; l.lista = l.p && l.p.lista; var uni = precio ? Math.max(l.lista || 0, precio) : 0; l.club = l.p && l.p.club;
      if (uni) li.appendChild(crear('p', 'calc__sub', pesos(uni * l.cant)));
      total += precio * l.cant; if (!precio) faltan++;
      tabla.appendChild(li);
    });
    res.appendChild(tabla);
    // si falta el precio de lo principal (primera línea), un total de lo accesorio confunde: no se muestra
    if (total && CAR && lineas[0].precio) res.appendChild(cuenta(lineas, faltan));
    else if (total) res.appendChild(crear('p', 'calc__aviso', 'El precio de ' + (lineas[0].nom || 'lo principal').replace(/^(.)/, function (x) { return x.toLowerCase(); }) + ' te lo pasa tu asesor, con el total y el envío.'));
    (r.avisos || []).forEach(function (x) { res.appendChild(crear('p', 'calc__aviso', x)); });
    var ac = crear('div', 'calc__acciones');
    if (faltan) {
      var a = crear('a', 'btn btn--linea', 'Pedir precio por WhatsApp');
      a.href = 'https://wa.me/' + numeroWA() + '?text=' + encodeURIComponent('Hola Don Coco, calculé en la web «' + t.nombre + '» (' + o[0] + ')' + (r.sup ? ' para ' + num(r.sup, 2) + ' m²' : '') + '. Quiero precio de:\n' +
        lineas.map(function (l) { return '- ' + (l.texto || l.cant + ' × ' + l.nom + ', cód. ' + l.codigo); }).join('\n'));
      a.target = '_blank'; a.rel = 'noopener';
      ac.appendChild(a);
    }
    if (CAR) {
      var b = crear('button', 'btn btn--rojo', 'Agregar todo al carrito');   // primero el carrito: ahí se completan la entrega y los datos
      b.type = 'button';
      b.addEventListener('click', function () {
        lineas.forEach(function (l) {
          if (l.p) CAR.agregar({ codigo: l.p.codigo, nombre: l.p.nombre, detalle: l.p.detalle, marca: l.p._m.nombre, precio: contado(l.p), lista: l.p.lista, club: l.p.club, iva: window.DONCOCO_CATALOGO ? window.DONCOCO_CATALOGO.ivaDe(l.p) : undefined, foto: l.p.foto ? IMG + l.p.foto : '' }, l.cant);
          else CAR.agregar({ codigo: l.texto ? l.codigo + '-' + l.texto : l.codigo, nombre: l.nom, precio: 0 }, l.cant);
        });
      });
      ac.insertBefore(b, ac.firstChild);
    }
    res.appendChild(ac);
    res.appendChild(crear('p', 'calc__nota', 'Es una estimación. Antes de comprar, tu asesor revisa las medidas y el stock con vos.' + (r.fuente ? ' Datos: ' + r.fuente + '.' : '')));
  }

  function deHash() { var h = location.hash.slice(1); return TIPOS.filter(function (t) { return t.id === h; })[0]; }
  window.addEventListener('hashchange', function () { var t = deHash(); if (t) elegirTipo(t); });
  elegirTipo(deHash() || TIPOS[0]);
})();
