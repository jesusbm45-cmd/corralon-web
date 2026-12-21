/* ==========================================================
   Don Coco — calculadora de materiales (19/12/2026, Jesús: «estaría bueno tener en la web un calculador de materiales»).
   Solo usa rendimientos publicados por el fabricante:
   - Bloques y adoquines Blockpro (blockpro.com.ar): unidades por m² de cada modelo.
   - Casablanca (casablanca.com.ar): rendimiento de cada producto («por mano» o «trabajo terminado»); se toma el valor más bajo del rango.
   - Obra gruesa (21/12): Plasticor de Loma Negra, tabla N° 1 de su ficha técnica (kg por m³ de mezcla, arena fina).
     Sin precio en la web: arma la cantidad y manda el pedido de precio por WhatsApp.
   Los precios y presentaciones salen de black-coco-productos.js (lista de PalJet). Se suma un 5 % de desperdicio en bloques y adoquines.
   ========================================================== */
(function () {
  'use strict';
  var raiz = document.querySelector('[data-calc]');
  var BC = window.DONCOCO_BLACKCOCO;
  if (!raiz || !BC) return;
  var CAR = window.DONCOCO_CARRITO;
  var IMG = 'assets/img/black-coco/';

  var porCodigo = {};
  BC.marcas.forEach(function (m) { m.productos.forEach(function (p) { p._m = m; porCodigo[p.codigo] = p; }); });

  function pesos(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function num(n, d) { return n.toLocaleString('es-AR', { maximumFractionDigits: d == null ? 1 : d }); }
  function contado(p) { return p.contado_normal || p.contado; }
  function crear(tag, clase, texto) { var e = document.createElement(tag); if (clase) e.className = clase; if (texto != null) e.textContent = texto; return e; }

  // ---------- Qué se puede calcular ----------
  var TIPOS = [
    { id: 'bloques', nombre: 'Pared de bloques', unidad: 'unidades', desperdicio: 0.05, fuente: 'Blockpro: unidades por m² de cada bloque',
      opciones: [['BLO003', 'Bloque P13 (12 × 19 × 39 cm)', 12.5], ['BLO004', 'Bloque P20 (19 × 19 × 39 cm)', 12.5]] },
    { id: 'adoquines', nombre: 'Piso de adoquines', unidad: 'unidades', desperdicio: 0.05, fuente: 'Blockpro: unidades por m² de cada modelo',
      opciones: [['CAK011', 'Adoquín Holanda 6 cm', 50], ['CAK012', 'Adoquín Holanda 8 cm', 50], ['CAK001', 'Adoquín Unistone 6 cm', 41.32], ['CAK002', 'Adoquín Unistone 8 cm', 41.32], ['CAK003', 'Baldosa pasto césped', 4.17]] },
    { id: 'pintura', nombre: 'Pintura y revestimiento', fuente: 'Casablanca: rendimiento que publica el fabricante (tomamos el valor más bajo)',
      opciones: [
        // [familia (códigos), nombre, rendimiento, unidad, por mano?]
        [['SIC001', 'SIC002', 'SIC003', 'SIC004', 'SIC005', 'SIC006', 'SIC009', 'SIC010'], 'Sintético al agua secado rápido brillante', 10, 'l', true],
        [['SIC007', 'SIC008', 'SIC011', 'SIC012'], 'Sintético al agua secado rápido satinado', 10, 'l', true],
        [['PTC001'], 'Pro Tapagoteras', 15, 'l', true],
        [['PRS002', 'PRS005'], 'Casadeco Rodillable (revestimiento)', 0.5, 'kg', false],
        [['PRS007', 'PRS008', 'PRS009'], 'Casadeco Románico (revestimiento)', 0.5, 'kg', false],
        [['PRS013', 'PRS014'], 'Casadeco Pétreo (revestimiento)', 0.4, 'kg', false]
      ] },
    { id: 'mezcla', nombre: 'Revoque, contrapiso y carpeta', desperdicio: 0.05,
      fuente: 'Loma Negra: tabla de dosificación de Plasticor (kg por m³ de mezcla, arena fina)',
      opciones: [
        // [nombre, kg Plasticor, kg arena, kg cascote, espesor sugerido (cm), dosificación]
        ['Revoque grueso interior o exterior', 247, 1685, 0, 2, '1 de Plasticor : 5 de arena'],
        ['Contrapiso de cascote triturado', 140, 780, 880, 10, '1 de Plasticor : 4 de arena : 6 de cascote'],
        ['Carpeta de nivelación', 324, 1242, 0, 3, '1 de Plasticor : 3 de arena']
      ] }
  ];
  var WA_L = '5493874742440', WA_D = '5493874452416';
  function numeroWA() { var n = null; try { n = sessionStorage.getItem('doncoco-wa'); } catch (e) {} return n === WA_D ? WA_D : WA_L; }
  // Casadeco: el fabricante da kg por m² (1-2, 1,6-2 y 2-2,5): rendimiento en m² por kg = 1 / el valor más alto.

  var estado = { tipo: TIPOS[0], op: 0, m2: 0 };

  // ---------- Armado ----------
  var tabs = raiz.querySelector('[data-calc-tipos]');
  var form = raiz.querySelector('[data-calc-form]');
  var res = raiz.querySelector('[data-calc-res]');

  TIPOS.forEach(function (t, i) {
    var b = crear('button', 'calc__tipo', t.nombre);
    b.type = 'button';
    b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
    b.addEventListener('click', function () {
      estado.tipo = t; estado.op = 0;
      Array.prototype.forEach.call(tabs.children, function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      armarForm(); calcular();
    });
    tabs.appendChild(b);
  });

  function campo(lab, input, ayuda) {
    var c = crear('label', 'calc__campo');
    c.appendChild(crear('span', 'lab calc__lab', lab));
    c.appendChild(input);
    if (ayuda) c.appendChild(crear('span', 'calc__ayuda', ayuda));
    return c;
  }
  function numero(id, valor, paso) {
    var i = document.createElement('input');
    i.type = 'number'; i.inputMode = 'decimal'; i.min = '0'; i.step = paso || '0.1'; i.value = valor; i.id = id; i.className = 'calc__input';
    i.addEventListener('input', calcular);
    return i;
  }

  var inLargo, inAlto, inDesc, inManos, selOp, selColor, inEsp;
  function armarForm() {
    form.textContent = '';
    var t = estado.tipo;
    selOp = document.createElement('select'); selOp.className = 'calc__input';
    t.opciones.forEach(function (o, i) { var op = document.createElement('option'); op.value = i; op.textContent = o[1]; selOp.appendChild(op); });
    selOp.addEventListener('change', function () { estado.op = +selOp.value; armarColor(); calcular(); });
    form.appendChild(campo(t.id === 'pintura' ? 'Producto' : t.id === 'mezcla' ? 'Trabajo' : 'Modelo', selOp));
    inEsp = null;
    if (t.id === 'mezcla') {
      inLargo = numero('calc-largo', 4); inAlto = numero('calc-alto', 3);
      form.appendChild(campo('Largo (m)', inLargo));
      form.appendChild(campo('Ancho o alto (m)', inAlto));
      inDesc = numero('calc-desc', 0);
      form.appendChild(campo('Restá (m²)', inDesc, 'Aberturas o lo que no se hace'));
      inEsp = numero('calc-esp', t.opciones[estado.op][4], '0.5');
      form.appendChild(campo('Espesor (cm)', inEsp));
      selOp.value = estado.op;
      selOp.addEventListener('change', function () { inEsp.value = t.opciones[estado.op][4]; calcular(); });
      inManos = null; selColor = null;
      return;
    }
    var esPiso = t.id === 'adoquines';
    inLargo = numero('calc-largo', esPiso ? 5 : 4);
    inAlto = numero('calc-alto', esPiso ? 4 : 2.6);
    form.appendChild(campo(esPiso ? 'Largo (m)' : 'Largo de la pared (m)', inLargo));
    form.appendChild(campo(esPiso ? 'Ancho (m)' : 'Alto (m)', inAlto));
    inDesc = numero('calc-desc', 0);
    form.appendChild(campo(esPiso ? 'Restá (m²)' : 'Puertas y ventanas (m²)', inDesc, 'Lo que no se cubre'));
    inManos = null;
    if (t.id === 'pintura') {
      inManos = numero('calc-manos', 2, '1'); inManos.min = '1';
      form.appendChild(campo('Manos', inManos, 'Solo en los que rinden «por mano»'));
    }
    selColor = null;
    armarColor();
  }
  // En pintura, el color o la presentación sale de la familia elegida
  function armarColor() {
    var viejo = form.querySelector('[data-calc-color]');
    if (viejo) viejo.remove();
    selColor = null;
    if (estado.tipo.id !== 'pintura') return;
    var fam = estado.tipo.opciones[estado.op][0].map(function (c) { return porCodigo[c]; }).filter(Boolean);
    var colores = {};
    fam.forEach(function (p) { var c = colorDe(p); colores[c] = 1; });
    var lista = Object.keys(colores);
    if (lista.length < 2) return;
    selColor = document.createElement('select'); selColor.className = 'calc__input';
    lista.forEach(function (c) { var op = document.createElement('option'); op.value = c; op.textContent = c; selColor.appendChild(op); });
    selColor.addEventListener('change', calcular);
    var c = campo('Color', selColor); c.setAttribute('data-calc-color', '');
    form.insertBefore(c, form.children[1]);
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

  function calcular() {
    var t = estado.tipo, o = t.opciones[estado.op];
    var m2 = Math.max(0, (parseFloat(inLargo.value) || 0) * (parseFloat(inAlto.value) || 0) - (parseFloat(inDesc.value) || 0));
    res.textContent = '';
    res.appendChild(crear('p', 'calc__m2', 'Superficie: ' + num(m2, 2) + ' m²'));
    if (!m2) { res.appendChild(crear('p', 'calc__nota', 'Poné las medidas para ver cuánto necesitás.')); return; }
    var lineas = [];
    if (t.id === 'mezcla') { mezcla(o, m2); return; }
    if (t.id !== 'pintura') {
      var u = Math.ceil(m2 * o[2] * (1 + t.desperdicio));
      res.appendChild(crear('p', 'calc__cant', u.toLocaleString('es-AR') + ' ' + t.unidad));
      res.appendChild(crear('p', 'calc__nota', num(o[2], 2) + ' por m² + 5 % de desperdicio. ' + t.fuente + '.'));
      var p = porCodigo[o[0]];
      if (p) lineas.push({ p: p, cant: u });
    } else {
      var manos = o[4] ? Math.max(1, parseInt(inManos.value, 10) || 1) : 1;
      var cantidad = m2 * manos / o[2];
      res.appendChild(crear('p', 'calc__cant', num(Math.ceil(cantidad * 10) / 10) + ' ' + o[3]));
      res.appendChild(crear('p', 'calc__nota', (o[4] ? 'Rinde ' + num(o[2]) + ' m² por ' + o[3] + ' por mano, ' + manos + (manos === 1 ? ' mano' : ' manos') : 'Rinde ' + num(o[2], 2) + ' m² por kg, trabajo terminado') + '. ' + t.fuente + '. Depende de la superficie: consultanos.'));
      var fam = o[0].map(function (c) { return porCodigo[c]; }).filter(Boolean);
      if (selColor) fam = fam.filter(function (p) { return colorDe(p) === selColor.value; });
      lineas = envases(fam, cantidad);
    }
    if (!lineas.length) return;
    var tabla = crear('ul', 'calc__lista');
    var total = 0;
    lineas.forEach(function (l) {
      var li = crear('li', 'calc__item');
      if (l.p.foto) { var im = document.createElement('img'); im.src = IMG + l.p.foto; im.alt = ''; im.width = 56; im.height = 56; im.loading = 'lazy'; li.appendChild(im); }
      var tx = crear('div', 'calc__tx');
      tx.appendChild(crear('p', 'calc__nom', l.cant.toLocaleString('es-AR') + ' × ' + l.p.nombre + (l.p.detalle ? ' · ' + l.p.detalle : '')));
      tx.appendChild(crear('p', 'calc__meta', l.p._m.nombre + ' · Cód. ' + l.p.codigo + ' · ' + pesos(contado(l.p)) + ' c/u de contado' + (l.p.pedido ? ' · a pedido' : '')));
      li.appendChild(tx);
      li.appendChild(crear('p', 'calc__sub', pesos(contado(l.p) * l.cant)));
      total += contado(l.p) * l.cant;
      tabla.appendChild(li);
    });
    res.appendChild(tabla);
    var tot = crear('p', 'calc__total');
    tot.appendChild(crear('span', 'lab', 'Total de contado o transferencia'));
    tot.appendChild(crear('span', 'calc__total-n', pesos(total)));
    res.appendChild(tot);
    if (CAR) {
      var b = crear('button', 'btn btn--rojo calc__agregar', 'Agregar todo al carrito');
      b.type = 'button';
      b.addEventListener('click', function () {
        lineas.forEach(function (l) {
          CAR.agregar({ codigo: l.p.codigo, nombre: l.p.nombre, detalle: l.p.detalle, marca: l.p._m.nombre, precio: contado(l.p), lista: l.p.lista, foto: l.p.foto ? IMG + l.p.foto : '' }, l.cant);
        });
      });
      res.appendChild(b);
    }
    res.appendChild(crear('p', 'calc__nota', 'Es una estimación. Antes de comprar, tu asesor revisa las medidas y el stock con vos.'));
  }

  // Obra gruesa: bolsas de Plasticor de 25 kg y arena; el precio lo pasa el asesor
  function mezcla(o, m2) {
    var esp = Math.max(0, parseFloat(inEsp.value) || 0) / 100;
    var m3 = m2 * esp * (1 + estado.tipo.desperdicio);
    if (!m3) { res.appendChild(crear('p', 'calc__nota', 'Poné el espesor para ver cuánto necesitás.')); return; }
    var bolsas = Math.ceil(m3 * o[1] / 25);
    var arenaKg = m3 * o[2], arenaM3 = Math.ceil(arenaKg / 1600 * 10) / 10;
    var cascoteKg = m3 * o[3];
    res.appendChild(crear('p', 'calc__cant', num(m3, 2) + ' m³ de mezcla'));
    var ul = crear('ul', 'calc__lista');
    var items = [[bolsas + ' bolsas de Plasticor de 25 kg', Math.round(m3 * o[1]) + ' kg']];
    items.push(['Arena fina: ' + num(arenaM3) + ' m³', Math.round(arenaKg).toLocaleString('es-AR') + ' kg']);
    if (cascoteKg) items.push(['Cascote triturado', Math.round(cascoteKg).toLocaleString('es-AR') + ' kg']);
    items.forEach(function (x) { var li = crear('li', 'calc__item'); var tx = crear('div', 'calc__tx'); tx.appendChild(crear('p', 'calc__nom', x[0])); tx.appendChild(crear('p', 'calc__meta', x[1])); li.appendChild(tx); ul.appendChild(li); });
    res.appendChild(ul);
    res.appendChild(crear('p', 'calc__nota', 'Dosificación ' + o[5] + ', más 5 % de desperdicio. ' + estado.tipo.fuente + '. La arena en m³ es aproximada (arena suelta, unos 1.600 kg por m³).'));
    var msj = 'Hola Don Coco, quiero precio para ' + o[0].toLowerCase() + ' de ' + num(m2, 2) + ' m² y ' + num(esp * 100) + ' cm: ' + bolsas + ' bolsas de Plasticor de 25 kg, ' + num(arenaM3) + ' m³ de arena fina' + (cascoteKg ? ' y ' + Math.round(cascoteKg).toLocaleString('es-AR') + ' kg de cascote' : '') + '. Lo calculé en la web.';
    var a = crear('a', 'btn btn--rojo calc__agregar', 'Pedir precio por WhatsApp');
    a.href = 'https://wa.me/' + numeroWA() + '?text=' + encodeURIComponent(msj);
    a.target = '_blank'; a.rel = 'noopener';
    res.appendChild(a);
    res.appendChild(crear('p', 'calc__nota', 'Es una estimación. Antes de comprar, tu asesor revisa las medidas con vos.'));
  }

  armarForm();
  calcular();
})();
