/* Don Coco — bloque «Elegidos de la semana» del inicio (13/12/2026). Lo usa index.html (sección #elegidos).
   Por qué: con los márgenes del tablero (Power BI, enero al 11/12/2026), ferretería, herramientas manuales,
   pinturas, sanitarios y griferías dejan 27 a 34 %, contra 12 a 14 % de construcción y hierros.
   Arma 12 tarjetas: 4 de herramientas y ferretería, 3 de pinturas, 2 de sanitarios y 3 de griferías,
   de black-coco-productos.js (solo con foto y con stock). Cambian solas cada semana.
   Va después de navidad.js y black-coco-productos.js y ANTES de v3.js (v3.js reparte los WhatsApp y anima). */
(function () {
  'use strict';
  var BC = window.DONCOCO_BLACKCOCO, caja = document.querySelector('[data-elegidos]');
  if (!BC || !caja) return;
  var vigente = window.DONCOCO_VIGENTE || function () { return true; };
  var NV = window.DONCOCO_NAVIDAD;
  var WA = '5493874742440';
  var LOGOS = { jadever: 'jadever-blanco.svg', lusqtoff: 'lusqtoff-blanco.svg', mozart: 'mozart-blanco.png', fv: 'fv-blanco.png',
    polacrin: 'polacrin-blanco.png', talento: 'talento-blanco.png', peirano: 'peirano-blanco.png', roca: 'roca-blanco.svg' };
  // Cada fila es una «cola»: marca, grupos y (opcional) palabras del nombre. Sale uno de cada cola, en este orden.
  var COLAS = [
    ['jadever', ['man']], ['lusqtoff', ['man']], ['jadever', ['cons']], ['jadever', ['cand']],      // herramientas y ferretería
    ['polacrin', ['pint'], /l[aá]tex/i], ['polacrin', ['pint'], /esmalte/i], ['talento', ['pint']],  // pinturas
    ['roca', ['san']], ['peirano', ['san']],                                                       // sanitarios
    ['mozart', ['lav']], ['peirano', ['coc']], ['mozart', ['duc']]                                 // griferías
  ];
  var pesos = function (n) { return '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
  var crear = function (tag, clase, texto) { var el = document.createElement(tag); if (clase) el.className = clase; if (texto != null) el.textContent = texto; return el; };
  var marca = function (id) { for (var i = 0; i < BC.marcas.length; i++) if (BC.marcas[i].id === id) return BC.marcas[i]; return null; };
  var grupo = function (id) { for (var i = 0; i < BC.grupos.length; i++) if (BC.grupos[i].id === id) return BC.grupos[i].nombre; return ''; };
  var orden = function (p) { return p.vidriera != null ? p.vidriera : p.destacado != null ? 20 + p.destacado : 100; };
  // semana del año: para que la selección cambie sola cada lunes
  var hoy = new Date(window.DONCOCO_HOY ? window.DONCOCO_HOY + 'T12:00:00' : Date.now());
  var semana = Math.floor((hoy - new Date('2026-01-05T00:00:00')) / (7 * 864e5));

  var base = function (n) { return n.toLowerCase().replace(/[\d.,]+\s*(mm|cm|m|l|kg|"|\\|w|v)?/g, '').replace(/\s+/g, ' ').trim(); };
  var elegidos = [], usados = {};
  COLAS.forEach(function (cola) {
    var m = marca(cola[0]);
    if (!m || !vigente(m.desde || null, null)) return;
    var pool = [], vistos = {};
    m.productos.filter(function (p) { return p.foto && !p.pedido && cola[1].indexOf(p.grupo) >= 0 && !/liquidaci|combo|promo/i.test(p.nombre) && (!cola[2] || cola[2].test(p.nombre)); })
      .sort(function (x, y) { return orden(x) - orden(y); })
      .forEach(function (p) {
        var k = m.id + '|' + base(p.nombre); // una sola presentación o medida por artículo
        if (vistos[k]) return; vistos[k] = 1; pool.push(p);
      });
    for (var i = 0; i < pool.length; i++) {
      var p = pool[(semana + i) % pool.length], k = m.id + '|' + base(p.nombre);
      if (usados[k]) continue;
      usados[k] = 1; elegidos.push({ p: p, m: m }); break;
    }
  });

  elegidos.forEach(function (e) {
    var p = e.p, m = e.m, liq = m.tipo === 'liq';
    var nav = NV && NV.activa() ? NV.precio(p, m.id) : null;
    var precio = nav != null ? nav : (p.contado_normal || p.contado);
    var a = crear('article', 'producto aparece visto');
    var foto = crear('div', 'producto__foto');
    var chip = nav != null ? '23% menos' : liq ? 'Liquidación' : '';
    if (chip) foto.appendChild(crear('span', 'lab producto__chip' + (liq && nav == null ? ' producto__chip--liq' : ''), chip));
    if (LOGOS[m.id]) {
      var placa = crear('span', 'producto__marca'), lg = document.createElement('img');
      lg.src = 'assets/img/marcas/' + LOGOS[m.id]; lg.alt = m.nombre; lg.loading = 'lazy';
      placa.appendChild(lg); foto.appendChild(placa);
    } else foto.appendChild(crear('span', 'producto__marca producto__marca--texto', m.nombre));
    var img = document.createElement('img');
    img.src = 'assets/img/black-coco/' + p.foto; img.alt = p.nombre + ' ' + m.nombre; img.width = 400; img.height = 400; img.loading = 'lazy';
    var ver = 'precios.html?art=' + encodeURIComponent(p.codigo);
    var fl = crear('a', 'producto__foto-link'); fl.href = ver; fl.setAttribute('aria-label', 'Ver detalle: ' + p.nombre);
    fl.appendChild(img); foto.appendChild(fl); a.appendChild(foto);
    var c = crear('div', 'producto__cuerpo');
    c.appendChild(crear('p', 'lab producto__cat', grupo(p.grupo)));
    var h3 = crear('h3', 'producto__nombre'), nl = crear('a', null, p.nombre); nl.href = ver; h3.appendChild(nl);
    c.appendChild(h3);
    if (p.detalle) c.appendChild(crear('p', 'producto__detalle', p.detalle));
    var pr = crear('div', 'producto__precio');
    pr.appendChild(crear('p', 'lab', nav != null ? 'Precio de Navidad · 14 al 26/12' : liq ? 'Liquidación' : 'Contado o transf.'));
    if (nav != null) {
      var an = crear('p', 'producto__antes');
      an.appendChild(crear('span', 'producto__antes-lab', 'Antes '));
      an.appendChild(crear('del', null, pesos(p.contado_normal)));
      pr.appendChild(an);
    }
    pr.appendChild(crear('p', 'd', pesos(precio)));
    if (nav != null && p.contado_normal > precio) pr.appendChild(crear('p', 'producto__ahorro', 'Ahorrás ' + pesos(Math.round(p.contado_normal) - Math.round(precio))));
    if (p.lista) {
      var cu = crear('p', 'producto__cuotas');
      var mpl = crear('span', 'producto__mp'), mpi = document.createElement('img');
      mpi.src = 'assets/img/pagos/mercado-pago.png'; mpi.alt = 'Mercado Pago'; mpi.width = 276; mpi.height = 71; mpi.loading = 'lazy';
      mpl.appendChild(mpi); cu.appendChild(mpl);
      cu.appendChild(crear('span', 'producto__cuota', '3 cuotas de ' + pesos(Math.ceil(p.lista * 0.9006 / 3))));
      cu.appendChild(crear('span', 'producto__cuota', '6 cuotas de ' + pesos(Math.ceil(p.lista * 0.948 / 6))));
      pr.appendChild(cu);
      pr.appendChild(crear('p', 'producto__lista', 'Lista ' + pesos(p.lista)));
    }
    c.appendChild(pr);
    var b = crear('a', 'btn btn--negro btn--chico', 'Consultar');
    b.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent('Hola Don Coco, quiero consultar por ' + p.nombre +
      (p.detalle ? ' (' + p.detalle + ')' : '') + ' ' + m.nombre + ' (cód. ' + p.codigo + '). ' +
      (nav != null ? 'Precio de Navidad: ' : 'Precio: ') + pesos(precio) + ' de contado o transferencia.');
    b.setAttribute('aria-label', 'Consultar por WhatsApp: ' + p.nombre + ' ' + m.nombre);
    c.appendChild(b); a.appendChild(c);
    caja.appendChild(a);
  });
})();
