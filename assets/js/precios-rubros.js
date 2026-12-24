/* ==========================================================
   Don Coco — Precios por RUBRO (desde el 13/12/2026): un solo catálogo.
   Lo usan precios.html y, desde el 24/12, navidad.html. black-coco.js sigue para black-coco.html y jadever.html.
   Los artículos y precios salen de la misma fuente de siempre (black-coco-productos.js): acá solo se ordenan
   por rubro en lugar de por marca. Cada artículo lleva su marca a la vista.
   Precio grande: contado o transferencia de siempre (contado_normal). Del 14 al 26/12, si navidad.js tiene los
   precios prendidos, el Precio de Navidad (mismas reglas que navidad.html).
   Los enlaces por marca (precios.html#roca) muestran solo esa marca, de todo el catálogo; ?q=texto, los resultados de una búsqueda.
   ?informe muestra abajo cuántos artículos hay por rubro y lo que quedó raro (repetidos, sin subrubro, etc.).
   Va después de vigencia.js, navidad.js, black-coco-productos.js, fichas.js y catalogo.js, y ANTES de v3.js.
   ========================================================== */
(function () {
  'use strict';

  var datos = window.DONCOCO_BLACKCOCO;
  if (!datos || !datos.marcas) return;

  // Rubros del catálogo: los de la vidriera del inicio y de PalJet, armados con los grupos de black-coco-productos.js
  // (la lista está en catalogo.js: la usa también el buscador del encabezado)
  var RUBROS = window.DONCOCO_CATALOGO.RUBROS.map(function (r) { return { id: r.id, nombre: r.nombre, foto: r.foto, grupos: r.grupos.slice() }; });

  var vigente = window.DONCOCO_VIGENTE || function () { return true; };
  var NAV = window.DONCOCO_NAVIDAD || null;
  var modo = NAV && NAV.activa() && NAV.conPrecios() ? 'navidad' : 'contado';
  var EN_NAVIDAD = document.body && document.body.getAttribute('data-bc-modo') === 'navidad';   // navidad.html
  if (EN_NAVIDAD && NAV && !NAV.activa() && !NAV.antes()) { location.replace('precios.html' + location.search + location.hash); return; }   // desde el 27/12
  if (document.body) document.body.setAttribute('data-bc-modo', modo);
  var CAT = window.DONCOCO_CATALOGO || null;
  var INFORME = /[?&]informe/.test(location.search);

  // Marcas que se pueden mostrar hoy (las que tienen "desde" aparecen ese día)
  var marcas = datos.marcas.filter(function (m) { return vigente(m.desde || null, m.hasta || null); });
  var todos = [];
  marcas.forEach(function (m, im) {
    m.productos.forEach(function (p, ip) {
      p._m = m;
      p._im = im;
      p._ip = ip;
      p._nav = modo === 'navidad' && NAV ? NAV.precio(p, m.id) : null;
      p._sub = CAT ? CAT.subDe(p) : { id: p.grupo, nombre: '' };
      p._base = CAT ? CAT.base(p) : p.codigo;
      p._color = CAT && CAT.colorDe ? CAT.colorDe(p) : null;
      p._fam = p._color ? m.id + '|' + p.grupo + '|' + (CAT.normal(CAT.sinColor(p, p._color)) + (p._color.enDetalle ? '' : '')).replace(/\s+/g, ' ') : null;
      todos.push(p);
    });
  });
  var rubroDeGrupo = {};
  RUBROS.forEach(function (r) { r.grupos.forEach(function (g) { rubroDeGrupo[g] = r; }); });
  // Lo que no tenga rubro va a un rubro aparte para que no se pierda (y figura en el informe)
  var sinRubro = todos.filter(function (p) { return !rubroDeGrupo[p.grupo]; });
  if (sinRubro.length) {
    var otros = { id: 'otros', nombre: 'Otros', grupos: [] };
    sinRubro.forEach(function (p) { if (otros.grupos.indexOf(p.grupo) < 0) otros.grupos.push(p.grupo); rubroDeGrupo[p.grupo] = otros; });
    RUBROS.push(otros);
  }
  RUBROS.forEach(function (r) {
    r.productos = todos.filter(function (p) { return rubroDeGrupo[p.grupo] === r; });
    r.marcas = [];
    r.productos.forEach(function (p) { if (r.marcas.indexOf(p._m) < 0) r.marcas.push(p._m); });
  });
  // Pestaña «Oportunidades» primero: los mismos artículos, juntos (también siguen en su rubro)
  var opors = todos.filter(function (p) { return p.oportunidad && p.stock !== 0; }).sort(function (a, b) { return a.oportunidad_orden - b.oportunidad_orden; });
  if (opors.length) {
    var rO = { id: 'oportunidades', nombre: 'Oportunidades', grupos: [], productos: opors, marcas: [] };
    opors.forEach(function (p) { if (rO.marcas.indexOf(p._m) < 0) rO.marcas.push(p._m); if (rO.grupos.indexOf(p.grupo) < 0) rO.grupos.push(p.grupo); });
    RUBROS.unshift(rO);
  }
  // Pestaña «Mejor precio» (21/12, Jesús): los que en la comparación del 19/12 nos dieron más baratos que las tiendas online grandes
  var mejores = todos.filter(function (p) { return p.mejor_precio != null && !p.oportunidad && p.stock !== 0; }).sort(function (a, b) { return a.mejor_precio - b.mejor_precio; });
  if (mejores.length) {
    var rM = { id: 'mejor-precio', nombre: 'Mejor precio', grupos: [], productos: mejores, marcas: [] };
    mejores.forEach(function (p) { if (rM.marcas.indexOf(p._m) < 0) rM.marcas.push(p._m); if (rM.grupos.indexOf(p.grupo) < 0) rM.grupos.push(p.grupo); });
    RUBROS.splice(opors.length ? 1 : 0, 0, rM);
  }
  // navidad.html abre con todo lo que lleva el Precio de Navidad, junto
  if (EN_NAVIDAD && modo === 'navidad') {
    var rN = { id: 'precio-de-navidad', nombre: 'Precio de Navidad', grupos: [], productos: todos.filter(function (p) { return p._nav != null && !(p.oportunidad && p.stock !== 0); }), marcas: [] };
    rN.productos.forEach(function (p) { if (rN.marcas.indexOf(p._m) < 0) rN.marcas.push(p._m); if (rN.grupos.indexOf(p.grupo) < 0) rN.grupos.push(p.grupo); });
    RUBROS.unshift(rN);
  }
  RUBROS = RUBROS.filter(function (r) { return r.productos.length; });

  // Oportunidades (19/12, Jesús): artículos parados con el contado de siempre −15 %, hasta agotar stock
  function opor(p) { return p.oportunidad && p.stock !== 0 ? p.oportunidad : null; }
  function contado(p) {
    if (opor(p)) return opor(p);
    if (modo === 'navidad') return p._nav != null ? p._nav : (p.contado_normal || p.contado);
    return p.contado_normal || p.contado;
  }
  function deLista(m) { return m.tipo !== 'liq'; }
  function esPromo(p) { return !!opor(p) || (modo === 'navidad' && p._nav != null); }

  var WA_LUISA = '5493874742440';
  var WA_DANTE = '5493874452416';
  var IMG = 'assets/img/black-coco/';

  var pestanas = document.querySelector('[data-bc-marcas]');
  var lista = document.querySelector('[data-bc-lista]');
  var indice = document.querySelector('[data-bc-indice]');
  var buscador = document.querySelector('[data-bc-buscar]');
  var contador = document.querySelector('[data-bc-contador]');
  var titulo = document.querySelector('[data-bc-titulo]');
  var subtitulo = document.querySelector('[data-bc-subtitulo]');
  var nota = document.querySelector('[data-bc-nota]');
  if (!lista) return;

  function pesos(n) { return '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function crear(etiqueta, clase, texto) {
    var el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto != null) el.textContent = texto;
    return el;
  }
  function normal(t) { return (t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function nombreGrupo(id) {
    for (var i = 0; i < datos.grupos.length; i++) if (datos.grupos[i].id === id) return datos.grupos[i].nombre;
    return id;
  }
  function cantidad(n) { return n + (n === 1 ? ' artículo' : ' artículos'); }
  function numeroWA() {
    var n = null;
    try { n = sessionStorage.getItem('doncoco-wa'); } catch (e) {}
    return n === WA_DANTE ? WA_DANTE : WA_LUISA;
  }
  function linkWhatsApp(p) {
    var m = p._m;
    var msj = 'Hola Don Coco, quiero consultar por ' + p.nombre + (p.detalle ? ' (' + p.detalle + ')' : '') + ' ' + m.nombre +
      ', cód. ' + p.codigo + '. ' + (esPromo(p) ? 'Precio de Navidad' : deLista(m) ? 'Precio' : 'Precio de liquidación') + ': ' + pesos(contado(p)) + ' de contado o transferencia.';
    if (!contado(p)) msj = 'Hola Don Coco, quiero precio y stock de ' + p.nombre + (p.detalle ? ' (' + p.detalle + ')' : '') + ' ' + m.nombre + ', cód. ' + p.codigo + '.';
    return 'https://wa.me/' + numeroWA() + '?text=' + encodeURIComponent(msj);
  }

  // Cuotas con Mercado Pago sobre el precio de lista (mismos factores que black-coco.js)
  var CUOTAS = [[3, 0.9006], [6, 0.948]];
  // Disponibilidad (stock del web service de PalJet, campo "stock"): «En stock» o, con 3 o menos, «Quedan pocas · consultá stock»
  var POCAS = 3;
  function disponibilidad(p) {
    if (p.pedido) return crear('p', 'lab disp disp--pedido', 'A pedido');
    if (p.stock == null) return null;
    if (p.stock <= 0) return crear('p', 'lab disp disp--pocas', 'Sin stock · consultá');
    if (p.stock <= POCAS) return crear('p', 'lab disp disp--pocas', 'Quedan pocas · consultá stock');
    return crear('p', 'lab disp disp--stock', 'En stock');
  }

  function cuota(p, c) { return Math.ceil(p.lista * c[1] / c[0]); }

  function precio(p, clase) {
    var m = p._m;
    var caja = crear('div', clase);
    if (!contado(p)) { caja.appendChild(crear('p', 'precio__conf', 'Precio a confirmar')); return caja; }   // precio viejo en PalJet
    var corto = clase !== 'visor__precio';   // 24/12: en la lista va lo justo; 3 cuotas, precio de lista y código están en el detalle
    if (corto) { if (esPromo(p) || !deLista(m)) caja.appendChild(crear('p', 'precio__chip' + (esPromo(p) ? '' : ' precio__chip--liq'), opor(p) ? '25% menos' : p._nav != null ? '23% menos' : 'Liquidación')); }
    else caja.appendChild(crear('p', 'lab', opor(p) ? 'Oportunidad · hasta agotar stock' : p._nav != null ? 'Precio de Navidad · 14 al 26/12' : deLista(m) ? 'Contado o transf.' : 'Liquidación'));
    if (p.mejor_precio != null && !opor(p)) caja.appendChild(crear('p', 'precio__mejor', 'Acá está más barato'));
    if (esPromo(p) && p.contado_normal && p.contado_normal > contado(p)) {
      var antes = crear('p', 'precio__antes');
      antes.appendChild(crear('span', 'precio__antes-lab', 'Antes '));
      antes.appendChild(crear('del', null, pesos(p.contado_normal)));
      caja.appendChild(antes);
    }
    caja.appendChild(crear('p', 'd precio', pesos(contado(p))));
    if (corto) {
      if (esPromo(p) && p.contado_normal > contado(p)) caja.appendChild(crear('p', 'precio__ahorro', 'Ahorrás ' + pesos(Math.round(p.contado_normal) - Math.round(contado(p)))));
      var c6 = crear('p', 'precio__cuotas cuotas-mp'), l6 = document.createElement('img');
      l6.src = 'assets/img/pagos/mercado-pago.png'; l6.alt = 'Mercado Pago'; l6.width = 276; l6.height = 71; l6.loading = 'lazy';
      c6.appendChild(l6); c6.appendChild(crear('span', null, '6 cuotas de ' + pesos(cuota(p, CUOTAS[1])))); caja.appendChild(c6);
      return caja;
    }
    var cuotas = crear('p', 'precio__cuotas');
    var mpLab = crear('span', 'precio__cuotas-lab precio__cuotas-lab--mp'); var mpImg = document.createElement('img'); mpImg.src = 'assets/img/pagos/mercado-pago.png'; mpImg.alt = 'Con Mercado Pago'; mpImg.width = 276; mpImg.height = 71; mpImg.loading = 'lazy'; mpLab.appendChild(mpImg); cuotas.appendChild(mpLab);
    CUOTAS.forEach(function (c) { cuotas.appendChild(crear('span', 'precio__cuota', c[0] + ' cuotas de ' + pesos(cuota(p, c)))); });
    caja.appendChild(cuotas);
    caja.appendChild(crear('p', 'precio__lista', 'Lista ' + pesos(p.lista)));
    return caja;
  }

  // Un solo botón en la lista: «Agregar». «Consultar» queda en el detalle.
  function botonLista(p) {
    var CAR = window.DONCOCO_CARRITO; if (!CAR) return boton(p, 'btn--negro btn--sin-flecha');
    var b = CAR.boton(function () { return { codigo: p.codigo, nombre: p.nombre, detalle: p.detalle, marca: p._m.nombre, precio: contado(p), lista: p.lista, club: p.club, foto: p.foto ? IMG + p.foto : '' }; }, 'btn--lista');
    b.setAttribute('aria-label', 'Agregar al carrito: ' + p.nombre + (p.detalle ? ', ' + p.detalle : ''));
    return b;
  }
  function boton(p, clase) {
    var a = crear('a', 'btn btn--chico ' + clase, 'Consultar');
    a.href = linkWhatsApp(p);
    a.setAttribute('aria-label', 'Consultar por WhatsApp: ' + p.nombre + (p.detalle ? ', ' + p.detalle : '') + ' ' + p._m.nombre);
    var CAR = window.DONCOCO_CARRITO;
    if (!CAR) return a;
    return CAR.acciones(a, function () {
      return { codigo: p.codigo, nombre: p.nombre, detalle: p.detalle, marca: p._m.nombre, precio: contado(p), lista: p.lista, club: p.club, foto: p.foto ? IMG + p.foto : '' };
    });
  }

  function imagen(src, alt, lado) {
    var img = document.createElement('img');
    img.loading = 'lazy'; img.decoding = 'async'; img.alt = alt; img.width = lado; img.height = lado; img.src = src;
    return img;
  }

  var PRIORIDAD = /^(potencia|tensi|voltaje|velocidad|mandril|torque|par |presi|caudal|capacidad|perfora|di[aá]metro|energ|bater|corriente|motor|longitud|largo|tama|peso)/i;
  function claves(p, n) {
    var f = (window.DONCOCO_FICHAS || {})[p.codigo];
    if (!f || !f.c) return [];
    var kv = f.c.filter(function (t) { var k = t.indexOf(': '); return k > 0 && k < 32 && t.length <= 52; });
    var orden = kv.filter(function (t) { return PRIORIDAD.test(t); }).concat(kv.filter(function (t) { return !PRIORIDAD.test(t); }));
    if (orden.length < n) orden = orden.concat(f.c.filter(function (t) { return t.indexOf(': ') < 0 && t.length <= 40; }));
    return orden.slice(0, n);
  }
  function listaClaves(p, n, clase) {
    var ks = claves(p, n);
    if (!ks.length) return null;
    var ul = crear('ul', clase);
    ks.forEach(function (t) {
      var li = crear('li', '');
      var k = t.indexOf(': ');
      if (k > 0) { li.appendChild(crear('span', 'specs__k', t.slice(0, k))); li.appendChild(document.createTextNode(t.slice(k + 2))); }
      else li.textContent = t;
      ul.appendChild(li);
    });
    return ul;
  }

  /* Detalle: foto grande, precio, presentaciones, características y «Va bien con» */
  var visor = null;
  function abrirFoto(p) {
    var m = p._m;
    if (!visor) {
      visor = crear('dialog', 'visor');
      visor.setAttribute('aria-label', 'Detalle del artículo');
      var cerrar = crear('button', 'visor__cerrar', '×');
      cerrar.type = 'button';
      cerrar.setAttribute('aria-label', 'Cerrar');
      cerrar.addEventListener('click', function () { visor.close(); });
      visor.appendChild(cerrar);
      visor.appendChild(crear('figure', 'visor__fig'));
      visor.addEventListener('click', function (e) { if (e.target === visor) visor.close(); });
      visor.addEventListener('close', function () { Array.prototype.forEach.call(visor.querySelectorAll('video'), function (v) { v.pause(); }); });
      document.body.appendChild(visor);
    }
    var fig = visor.querySelector('.visor__fig');
    fig.textContent = '';
    if (p.foto) {
      var img = imagen(IMG + p.foto, p.nombre + ' ' + m.nombre, 800);
      img.loading = 'eager';
      fig.appendChild(img);
    }
    visor.classList.toggle('visor--sin-foto', !p.foto);
    var pie = crear('figcaption', 'visor__pie');
    pie.appendChild(crear('p', 'lab visor__marca', m.nombre + ' · Cód. ' + p.codigo));
    pie.appendChild(crear('p', 'visor__nombre', p.nombre + (p.detalle ? ' · ' + p.detalle : '')));
    var dsp2 = disponibilidad(p); if (dsp2) pie.appendChild(dsp2);
    var abajo = crear('div', 'visor__abajo');
    abajo.appendChild(precio(p, 'visor__precio'));
    abajo.appendChild(boton(p, 'btn--rojo btn--sin-flecha'));
    pie.appendChild(abajo);
    fig.appendChild(pie);

    var hermanos = variantes(p);
    if (hermanos.length > 1) {
      var pres = crear('div', 'visor__pres');
      pres.appendChild(crear('p', 'lab', 'Presentaciones'));
      var fila_ = crear('div', 'visor__pres-lista');
      hermanos.forEach(function (h) {
        var b = crear('button', 'pres' + (h === p ? ' pres--activa' : ''), h.detalle || h.codigo);
        b.type = 'button';
        b.setAttribute('aria-pressed', h === p ? 'true' : 'false');
        b.addEventListener('click', function () { if (h !== p) abrirFoto(h); });
        fila_.appendChild(b);
      });
      pres.appendChild(fila_);
      pie.appendChild(pres);
    }

    if (p.video) {
      var vs = crear('section', 'visor__video');
      vs.appendChild(crear('p', 'lab', 'Cómo se instala'));
      var vid = document.createElement('video');
      vid.controls = true; vid.preload = 'none'; vid.setAttribute('playsinline', '');
      vid.poster = 'assets/video/' + p.video + '.webp';
      vid.src = 'assets/video/' + p.video + '.mp4';
      vid.width = 848; vid.height = 480;
      vs.appendChild(vid);
      pie.appendChild(vs);
    }

    var ficha = (window.DONCOCO_FICHAS || {})[p.codigo];
    if (ficha && ((ficha.c && ficha.c.length) || (ficha.i && ficha.i.length))) {
      var fs = crear('section', 'ficha');
      fs.setAttribute('aria-label', 'Características');
      var lista_ = function (tit, items) {
        if (!items || !items.length) return;
        fs.appendChild(crear('p', 'lab ficha__titulo', tit));
        var ul = crear('ul', 'ficha__lista');
        items.forEach(function (t) {
          var li = crear('li', 'ficha__item');
          var k = t.indexOf(': ');
          if (k > 0 && k < 40) { li.appendChild(crear('span', 'ficha__clave', t.slice(0, k))); li.appendChild(document.createTextNode(t.slice(k + 2))); }
          else li.textContent = t;
          ul.appendChild(li);
        });
        fs.appendChild(ul);
      };
      lista_('Características', ficha.c);
      lista_('Incluye', ficha.i);
      pie.appendChild(fs);
    }

    var sug = sugerencias(p, 6);
    if (sug.length) {
      var caja = crear('section', 'vbc');
      caja.setAttribute('aria-label', 'Va bien con');
      var cab = crear('div', 'vbc__cabeza');
      var tx = crear('div', '');
      tx.appendChild(crear('p', 'd vbc__titulo', 'Va bien con'));
      tx.appendChild(crear('p', 'vbc__bajada', 'Lo que se suele llevar junto. Tocá uno para ver su detalle.'));
      cab.appendChild(tx);
      caja.appendChild(cab);
      var grilla = crear('ul', 'vbc__lista');
      sug.forEach(function (s) {
        var li = crear('li', 'vbc__item');
        var b = crear('button', 'vbc__btn');
        b.type = 'button';
        b.setAttribute('aria-label', s.nombre + (s.detalle ? ', ' + s.detalle : '') + ' ' + s._m.nombre + ', ' + pesos(contado(s)));
        b.appendChild(imagen(IMG + s.foto, '', 160));
        b.appendChild(crear('span', 'vbc__marca', s._m.nombre));
        b.appendChild(crear('span', 'lab vbc__sub', s._sub.nombre !== 'Otros' ? s._sub.nombre : nombreGrupo(s.grupo)));
        b.appendChild(crear('span', 'vbc__nombre', s.nombre));
        var pieV = crear('span', 'vbc__pie');
        pieV.appendChild(crear('span', 'd vbc__precio', pesos(contado(s))));
        pieV.appendChild(crear('span', 'vbc__ver', 'Ver →'));
        b.appendChild(pieV);
        b.addEventListener('click', function () { abrirFoto(s); });
        li.appendChild(b);
        grilla.appendChild(li);
      });
      caja.appendChild(grilla);
      fig.appendChild(caja);
    }
    visor.scrollTop = 0;
    if (!visor.open) { if (typeof visor.showModal === 'function') visor.showModal(); else visor.setAttribute('open', ''); }
  }

  // Presentaciones del mismo artículo (misma marca, mismo nombre sin la medida, mismo grupo)
  function colorId(q) { return q._color ? q._color.id : ''; }
  // Todos los colores de un mismo artículo (misma marca, grupo y nombre sin el color); null si hay uno solo
  function familia(p) {
    if (!p._fam) return null;
    var f = p._m.productos.filter(function (q) { return q._fam === p._fam; });
    var cols = {};
    f.forEach(function (q) { cols[colorId(q)] = 1; });
    return Object.keys(cols).length > 1 ? f : null;
  }
  function variantes(p) {
    var v = p._m.productos.filter(function (q) { return q._base === p._base && q.grupo === p.grupo && colorId(q) === colorId(p); })
      .sort(function (a, b) { return a.lista - b.lista; });
    var vistos = {};
    var ok = v.every(function (q) { if (!q.detalle || vistos[q.detalle]) return false; vistos[q.detalle] = true; return true; });
    return ok ? v : [p];
  }

  function sugerencias(p, n) {
    if (!CAT) return [];
    var subs = CAT.VAN_CON[p._sub.id] || [];
    if (!subs.length) return [];
    var porSub = subs.map(function (id) {
      var c = todos.filter(function (q) { return q._sub.id === id && q.foto && q._base !== p._base; });
      c.sort(function (a, b) {
        var ma = a._m === p._m ? 0 : 1, mb = b._m === p._m ? 0 : 1;
        if (ma !== mb) return ma - mb;
        var da = a.destacado != null ? a.destacado : 99, db = b.destacado != null ? b.destacado : 99;
        if (da !== db) return da - db;
        return contado(a) - contado(b);
      });
      return c;
    });
    var salida = [], usadas = {};
    for (var ronda = 0; ronda < 3 && salida.length < n; ronda++) {
      porSub.forEach(function (c) {
        while (c.length && salida.length < n) {
          var q = c.shift();
          var clave = q._m.id + '|' + q._base;
          if (usadas[clave]) continue;
          usadas[clave] = true;
          salida.push(q);
          break;
        }
      });
    }
    return salida;
  }

  // Una fila por artículo, con su marca; las presentaciones (1 l, 4 l, 20 l...) van como botones en la misma fila
  function fila(p, vars, fam) {
    var m = p._m;
    vars = vars && vars.length ? vars : [p];
    var varsFijas = vars;
    var li = crear('li', 'articulo' + (p.foto ? '' : ' articulo--sin-foto') + (vars.length > 1 ? ' articulo--pres' : ''));
    li.setAttribute('data-marca', m.id);
    li.setAttribute('data-texto', normal(vars.map(function (q) { return q.nombre + ' ' + q.detalle + ' ' + q.codigo; }).join(' ') + ' ' + m.nombre + ' ' + (p._sub ? p._sub.nombre : '') + ' ' + nombreGrupo(p.grupo)));
    function pintar(q) {
      li.textContent = '';
      vars = fam ? variantes(q) : varsFijas;
      if (q.foto) {
        var marco = crear('button', 'articulo__foto');
        marco.type = 'button';
        marco.setAttribute('aria-label', 'Ver foto grande: ' + q.nombre + ' ' + m.nombre);
        marco.appendChild(imagen(IMG + q.foto, '', 240));
        marco.addEventListener('click', function () { abrirFoto(q); });
        li.appendChild(marco);
      }
      var texto = crear('div', 'articulo__texto');
      texto.appendChild(crear('p', 'lab articulo__marca', m.nombre + (deLista(m) ? '' : ' · Liquidación')));
      var nom = crear('button', 'articulo__nombre', fam ? CAT.sinColor(q, q._color) : q.nombre);
      nom.type = 'button';
      nom.setAttribute('aria-label', 'Ver detalle: ' + q.nombre + (q.detalle ? ', ' + q.detalle : '') + ' ' + m.nombre);
      nom.addEventListener('click', function () { abrirFoto(q); });
      texto.appendChild(nom);
      if (fam) {
        // Muestrario de colores: se elige el color y abajo la presentación
        var colores = [], vistosC = {};
        fam.forEach(function (x) { if (!vistosC[colorId(x)]) { vistosC[colorId(x)] = 1; colores.push(x); } });
        var caja = crear('div', 'muestrario');
        caja.appendChild(crear('p', 'lab muestrario__lab', 'Color: ' + q._color.nombre + ' · ' + colores.length + ' colores'));
        var tira = crear('div', 'muestrario__tira');
        tira.setAttribute('role', 'group');
        tira.setAttribute('aria-label', 'Color');
        colores.forEach(function (x) {
          var b = crear('button', 'muestra' + (colorId(x) === colorId(q) ? ' muestra--activa' : ''));
          b.type = 'button';
          b.title = x._color.nombre;
          b.setAttribute('aria-label', 'Color ' + x._color.nombre);
          b.setAttribute('aria-pressed', colorId(x) === colorId(q) ? 'true' : 'false');
          b.style.setProperty('--muestra', x._color.hex);
          b.addEventListener('click', function () {
            if (colorId(x) === colorId(q)) return;
            // mismo tamaño si existe en ese color
            var tam = q._color && q._color.enDetalle ? q._color.resto : q.detalle;
            var mismo = fam.filter(function (y) { return colorId(y) === colorId(x) && ((y._color && y._color.enDetalle ? y._color.resto : y.detalle) === tam); })[0];
            pintar(mismo || x);
            var nuevo = li.querySelector('.muestra[aria-pressed="true"]');
            if (nuevo) nuevo.focus();
          });
          tira.appendChild(b);
        });
        caja.appendChild(tira);
        texto.appendChild(caja);
      }
      if (vars.length > 1) {
        var pres = crear('div', 'articulo__pres');
        pres.setAttribute('role', 'group');
        pres.setAttribute('aria-label', 'Presentación');
        vars.forEach(function (v) {
          var b = crear('button', 'pres pres--chica' + (v === q ? ' pres--activa' : ''), (v._color && v._color.enDetalle ? v._color.resto : v.detalle) || v.codigo);
          b.type = 'button';
          b.setAttribute('aria-pressed', v === q ? 'true' : 'false');
          b.addEventListener('click', function () {
            if (v === q) return;
            pintar(v);
            var nuevo = li.querySelector('.pres[aria-pressed="true"]');
            if (nuevo) nuevo.focus();
          });
          pres.appendChild(b);
        });
        texto.appendChild(pres);
      } else if (q.detalle) texto.appendChild(crear('p', 'articulo__detalle', q._color && q._color.enDetalle && fam ? q._color.resto : q.detalle));
      var dsp3 = disponibilidad(q); if (dsp3) texto.appendChild(dsp3);
      li.appendChild(texto);
      li.appendChild(precio(q, 'articulo__precio'));
      li.appendChild(botonLista(q));
    }
    pintar(p);
    return li;
  }

  /* Filtros para armar el pedido: familia (subcategoría del rubro) y marca */
  var filtros = crear('div', 'filtros');
  filtros.setAttribute('role', 'group');
  filtros.setAttribute('aria-label', 'Filtrar la lista');
  function selector(id, texto) {
    var caja = crear('div', 'filtros__campo');
    var lab = crear('label', 'lab filtros__lab', texto);
    lab.htmlFor = id;
    var sel = document.createElement('select');
    sel.id = id; sel.className = 'filtros__sel';
    caja.appendChild(lab); caja.appendChild(sel);
    filtros.appendChild(caja);
    return sel;
  }
  var selFamilia = selector('filtro-familia', 'Familia');
  var selMarca = selector('filtro-marca', 'Marca');
  var limpiar = crear('button', 'filtros__limpiar', 'Ver todo');
  limpiar.type = 'button';
  limpiar.hidden = true;
  filtros.appendChild(limpiar);
  function opciones(sel, lista_, todos) {
    sel.textContent = '';
    var o = document.createElement('option'); o.value = ''; o.textContent = todos; sel.appendChild(o);
    lista_.forEach(function (x) { var op = document.createElement('option'); op.value = x[0]; op.textContent = x[1]; sel.appendChild(op); });
  }
  selFamilia.addEventListener('change', filtrar);
  selMarca.addEventListener('change', filtrar);
  limpiar.addEventListener('click', function () { selFamilia.value = ''; selMarca.value = ''; filtrar(); });
  // Filtros y lista van juntos en la columna de la derecha (.bc-lista es una grilla de 2 columnas)
  var columna = crear('div', 'bc-lista__col');
  lista.parentNode.insertBefore(columna, lista);
  columna.appendChild(filtros);
  columna.appendChild(lista);

  // Orden de las familias de obra: primero lo que más se vende
  var ORDEN_SUB = {
    hie: ['Hierro ADN', 'Mallas', 'Perfiles C', 'Caños estructurales', 'Ángulos y planchuelas', 'Hierro liso', 'Clavos y alambres'],
    cem: ['Cemento, cal y mezclas', 'Pegamentos y pastinas', 'Hidrófugos y aditivos'],
    lad: ['Ladrillos y ladrillones', 'Viguetas y bovedillas'],
    seco: ['Placas de yeso', 'Perfiles', 'Masillas y cintas'],
    fus: ['Fusión H3', 'Tubofusión', 'Roscado IPS'], des: ['Desagüe tipo Awaduct', 'Desagüe PVC blanco', 'Desagüe Duratop', 'Sifones y sopapas'],
    gas: ['Epoxi', 'Fusiogas', 'Vantec', 'Flexibles, llaves y reguladores'],
    luz: ['Cables', 'Llaves, tomas y módulos', 'Térmicas, disyuntores y jabalinas', 'Lámparas y tubos LED', 'Plafones y apliques', 'Tortugas y proyectores', 'Cajas y tapas', 'Cablecanal y caños']
  };

  /* Arma todo el catálogo una sola vez: un bloque por rubro, dentro sus grupos y subrubros */
  lista.textContent = '';
  var filasPorRubro = {}, filasTodas = [];
  RUBROS.forEach(function (r) {
    var bloqueRubro = crear('div', 'cat-rubro');
    bloqueRubro.id = 'rubro-' + r.id;
    bloqueRubro.setAttribute('data-rubro', r.id);
    bloqueRubro.setAttribute('aria-label', r.nombre);
    r.indice = [];
    var filas = 0;
    r.grupos.forEach(function (gid) {
      var items = r.productos.filter(function (p) { return p.grupo === gid; });
      if (!items.length) return;
      // Dentro del grupo, ordenados por marca (como estaban en la lista de cada marca)
      items.sort(function (a, b) { return a._im - b._im || a._ip - b._ip; });
      var seccion = crear('section', 'grupo');
      seccion.id = r.id + '-' + gid;
      seccion.setAttribute('aria-labelledby', 'grupo-' + seccion.id);
      var cabeza = crear('header', 'grupo__cabeza');
      var h = crear('h4', 'd grupo__nombre', nombreGrupo(gid));
      h.id = 'grupo-' + seccion.id;
      cabeza.appendChild(h);
      cabeza.appendChild(crear('span', 'lab grupo__cantidad', cantidad(items.length)));
      seccion.appendChild(cabeza);
      var subs = [];
      items.forEach(function (p) { if (subs.indexOf(p._sub.nombre) === -1) subs.push(p._sub.nombre); });
      var orden = CAT && CAT.SUBS[gid] ? CAT.SUBS[gid].map(function (x) { return x[1]; }).concat(['Otros'], subs) : (ORDEN_SUB[gid] || []).concat(subs);
      subs.sort(function (a, b) { return orden.indexOf(a) - orden.indexOf(b); });
      var partir = subs.length > 1;
      subs.forEach(function (nombreSub) {
        var deSub = items.filter(function (p) { return p._sub.nombre === nombreSub; });
        var bloque = seccion;
        if (partir) {
          bloque = crear('div', 'sub');
          bloque.id = seccion.id + '-' + deSub[0]._sub.id;
          bloque.appendChild(crear('h5', 'lab sub__nombre', nombreSub + ' · ' + deSub.length));
          seccion.appendChild(bloque);
        }
        var ul = crear('ul', 'grupo__lista');
        var vistos = {};
        deSub.forEach(function (p) {
          if (vistos[p.codigo + '|' + p._m.id]) return;
          var fam = familia(p);
          if (fam) {
            fam.forEach(function (q) { vistos[q.codigo + '|' + q._m.id] = true; });
            // arranca por el color más vendido de la lista: el primero que aparece, en su presentación más chica
            var v0 = variantes(p);
            var li = fila(r.id === 'oportunidades' || r.id === 'mejor-precio' ? p : v0[0], v0, fam);
            filasTodas.push({ li: li, p: p, vars: v0, fam: fam, r: r.id });
            li.setAttribute('data-texto', normal(fam.map(function (q) { return q.nombre + ' ' + q.detalle + ' ' + q.codigo; }).join(' ') + ' ' + p._m.nombre + ' ' + (p._sub ? p._sub.nombre : '')));
            ul.appendChild(li);
            filas++;
            return;
          }
          var vars = variantes(p);
          vars.forEach(function (q) { vistos[q.codigo + '|' + q._m.id] = true; });
          var lf = fila(r.id === 'oportunidades' || r.id === 'mejor-precio' ? p : vars[0], vars);
          filasTodas.push({ li: lf, p: vars[0], vars: vars, fam: null, r: r.id });
          ul.appendChild(lf);
          filas++;
        });
        bloque.appendChild(ul);
        r.indice.push({ id: bloque.id, nombre: partir ? nombreSub : nombreGrupo(gid), n: deSub.length });
      });
      bloqueRubro.appendChild(seccion);
    });
    r.filas = filas;
    filasPorRubro[r.id] = filas;
    lista.appendChild(bloqueRubro);
  });

  var actual = null;
  // (con una búsqueda o una marca elegida, mostrar() solo deja listo el rubro)
  function mostrar(id, enfocar) {
    var r = RUBROS[0];
    for (var i = 0; i < RUBROS.length; i++) if (RUBROS[i].id === id) r = RUBROS[i];
    actual = r;
    if (selRubro) selRubro.value = r.id;
    if (pestanas) {
      Array.prototype.forEach.call(pestanas.querySelectorAll('[role="tab"]'), function (b) {
        var si = b.getAttribute('data-rubro') === r.id;
        b.setAttribute('aria-selected', si ? 'true' : 'false');
        b.tabIndex = si ? 0 : -1;
        if (si && enfocar) b.focus();
      });
    }
    if (nota) nota.textContent = modo === 'navidad'
      ? 'Precio grande: contado o transferencia. Los que dicen «23% menos» llevan el Precio de Navidad (del 14 al 26/12, sobre el precio de lista); arriba, tachado, el de contado de siempre. Cuotas con Mercado Pago sobre el precio de lista. Pueden cambiar sin aviso y dependen del stock.'
      : 'Precio grande: contado o transferencia. Cuotas con Mercado Pago sobre el precio de lista: 3 cuotas −9,94 % y 6 cuotas −5,20 %. Pueden cambiar sin aviso y dependen del stock.';

    opciones(selFamilia, r.indice.map(function (x) { return [x.id, x.nombre + ' (' + x.n + ')']; }), 'Todas las familias');
    opciones(selMarca, r.marcas.slice().sort(function (a, b) { return a.nombre.localeCompare(b.nombre, 'es'); }).map(function (m) {
      var n = r.productos.filter(function (p) { return p._m === m; }).length;
      return [m.id, m.nombre + ' (' + n + ')'];
    }), 'Todas las marcas');
    filtros.hidden = r.indice.length < 2 && r.marcas.length < 2;

    if (indice) {
      indice.textContent = '';
      indice.appendChild(crear('p', 'bc-indice__tit', 'Familias'));
      r.indice.forEach(function (x) {
        var a = crear('button', '', x.nombre); a.type = 'button';
        a.setAttribute('data-id', x.id);
        a.addEventListener('click', function () { selFamilia.value = selFamilia.value === x.id ? '' : x.id; filtrar(); });
        a.appendChild(crear('span', '', String(x.n)));
        indice.appendChild(a);
      });
    }
    filtrar();
  }

  var equivale = window.DONCOCO_CATALOGO.equivale;
  // 24/12: de a 20 filas, con «Ver más» (antes salían todas juntas y la página medía 40 pantallas en el celular)
  var PASO = 20, limite = PASO;
  var verMas = crear('button', 'btn btn--linea btn--sin-flecha ver-mas', 'Ver más'); verMas.type = 'button'; verMas.hidden = true;
  columna.appendChild(verMas);
  verMas.addEventListener('click', function () {
    var antes = limite; limite += PASO; aplicar();
    var f = lista.querySelectorAll('.articulo:not([hidden])')[antes], b = f && f.querySelector('button'); if (b) b.focus({ preventScroll: true });
  });
  // Resultados de una búsqueda o de una marca: una sola lista, sin títulos, lo más parecido primero
  var hallados = crear('ul', 'grupo__lista'); hallados.hidden = true; lista.appendChild(hallados);
  var soloMarca = null, orden = [];
  var REPETIDOS = { oportunidades: 1, 'mejor-precio': 1, 'precio-de-navidad': 1 };   // esos artículos también están en su rubro
  function parecido(f, palabras) {
    var n = ' ' + normal(f.p.nombre), s = f.p.foto ? 1 : 0;
    if (!f.p.pedido && f.p.stock !== 0) s += 1;
    if (contado(f.p)) s += 1;
    palabras.forEach(function (w, i) { s += n.indexOf(' ' + w) === 0 && i === 0 ? 12 : n.indexOf(' ' + w) >= 0 ? 8 : n.indexOf(w) >= 0 ? 5 : 0; });
    return s;
  }
  function filtrar() { limite = PASO; orden = null; aplicar(); }
  function aplicar() {
    var q = buscador ? buscador.value.trim() : '', buscando = !!(q || soloMarca);
    var total = 0, marcaF = selMarca.value, familiaF = buscando ? '' : selFamilia.value;
    selFamilia.parentNode.hidden = buscando; selMarca.parentNode.hidden = !!soloMarca;
    limpiar.hidden = !marcaF && !familiaF;
    hallados.hidden = !buscando;
    Array.prototype.forEach.call(lista.querySelectorAll('.cat-rubro'), function (br) {
      if (buscando || br.getAttribute('data-rubro') !== actual.id) { br.hidden = true; return; }
      br.hidden = false;
      Array.prototype.forEach.call(br.querySelectorAll('.grupo'), function (sec) {
        var vis = 0;
        Array.prototype.forEach.call(sec.querySelectorAll('.articulo'), function (li) {
          var ok = !(marcaF && li.getAttribute('data-marca') !== marcaF) && !(familiaF && !li.closest('[id="' + familiaF + '"]'));
          if (ok) total++;
          li.hidden = !ok || total > limite;
          if (!li.hidden) vis++;
        });
        sec.hidden = vis === 0;
        Array.prototype.forEach.call(sec.querySelectorAll('.sub'), function (b) { b.hidden = !b.querySelector('.articulo:not([hidden])'); });
      });
    });
    if (buscando) {
      if (!orden) {
        var palabras = q ? window.DONCOCO_CATALOGO.palabras(q) : [];
        orden = filasTodas.filter(function (f) {
          if (REPETIDOS[f.r] || (soloMarca && f.p._m !== soloMarca) || (marcaF && f.p._m.id !== marcaF)) return false;
          var t = f.li.getAttribute('data-texto');
          return palabras.every(function (w) { return equivale(t, w); });
        }).map(function (f, i) { return { f: f, i: i, s: q ? parecido(f, palabras) : 0 }; }).sort(function (a, b) { return b.s - a.s || a.i - b.i; });
        hallados.textContent = '';
        if (q && !marcaF) opcionesMarca(orden);
      }
      total = orden.length;
      for (var k = hallados.children.length; k < Math.min(limite, total); k++) { var f = orden[k].f; hallados.appendChild(fila(elegida(f), f.vars, f.fam)); }
    }
    verMas.hidden = total <= limite;
    verMas.textContent = 'Ver más (' + (total - limite) + ')';
    if (pestanas) pestanas.classList.toggle('marcas--buscando', buscando);
    if (caja) caja.hidden = buscando;
    if (titulo) titulo.textContent = q ? 'Resultados de «' + q + '»' : soloMarca ? soloMarca.nombre : actual.nombre;
    var foto = document.querySelector('[data-bc-foto]'), menos = document.querySelector('[data-bc-menos]');
    if (foto) { foto.hidden = buscando || !actual.foto; if (!foto.hidden) foto.src = actual.foto; }
    if (menos) {   // cuánto menos lleva el rubro: solo si alcanza a buena parte de sus artículos
      var nav = modo === 'navidad' ? actual.productos.filter(function (p) { return p._nav != null && !opor(p); }).length : 0, op = actual.productos.filter(opor).length, tot = actual.productos.length;
      menos.textContent = op === tot ? '25% menos sobre lista' : nav >= tot * 0.25 ? (nav === tot ? '23% menos' : 'Hasta 23% menos') : op >= tot * 0.25 ? 'Hasta 25% menos' : '';
      menos.hidden = buscando || !menos.textContent;
    }
    if (subtitulo) subtitulo.textContent = buscando ? '' : cantidad(actual.productos.length);
    if (quitar) { quitar.hidden = !buscando; quitar.textContent = q ? 'Quitar la búsqueda' : 'Ver todos los rubros'; }
    if (indice) { indice.hidden = buscando; Array.prototype.forEach.call(indice.querySelectorAll('button'), function (a) { a.setAttribute('aria-pressed', a.getAttribute('data-id') === familiaF ? 'true' : 'false'); }); }
    if (contador) {
      contador.textContent = buscando
        ? (total ? cantidad(total) : 'No encontramos ese artículo en la web. Probá con otra palabra o preguntanos por WhatsApp.')
        : (marcaF || familiaF ? cantidad(total) + ' con ese filtro' : '');
    }
  }
  // Si se buscó una medida («hierro del 8»), la fila abre en esa medida
  function elegida(f) {
    var q = buscador ? buscador.value.trim() : '';
    if (!q || f.vars.length < 2) return f.vars[0];
    var ps = window.DONCOCO_CATALOGO.palabras(q);
    return (f.fam || f.vars).filter(function (v) { var t = normal(v.nombre + ' ' + v.detalle + ' ' + v.codigo + ' ' + v._m.nombre + ' ' + (v._sub ? v._sub.nombre : '')); return ps.every(function (w) { return equivale(t, w); }); })[0] || f.vars[0];
  }
  // En una búsqueda, el filtro de marca ofrece solo las marcas encontradas
  function opcionesMarca(o) {
    var c = {}; o.forEach(function (x) { var m = x.f.p._m; (c[m.id] = c[m.id] || { m: m, n: 0 }).n++; });
    opciones(selMarca, Object.keys(c).map(function (k) { return c[k]; }).sort(function (a, b) { return a.m.nombre.localeCompare(b.m.nombre, 'es'); }).map(function (x) { return [x.m.id, x.m.nombre + ' (' + x.n + ')']; }), 'Todas las marcas');
  }
  var quitar = document.querySelector('[data-bc-quitar]');
  function ponerUrl(params, ancla) {
    var previa = (location.search.match(/[?&](previa=[\d-]+)/) || [])[1], q = [previa, params].filter(Boolean).join('&');
    if (history.replaceState) history.replaceState(null, '', location.pathname + (q ? '?' + q : '') + (ancla ? '#' + ancla : ''));
  }
  // Lo usa el buscador del encabezado (buscador.js) cuando ya estamos en esta página
  function buscarTexto(t) {
    if (!buscador) return;
    soloMarca = null; selMarca.value = ''; buscador.value = t; if (t) filtrar(); else mostrar(actual.id); ponerUrl(t ? 'q=' + encodeURIComponent(t) : '', t ? '' : actual.id);
    if (t) { var d = document.getElementById('marca-panel'); if (d) d.scrollIntoView({ block: 'start' }); }
  }
  window.DONCOCO_LISTA = { buscar: buscarTexto, ver: function (cod) { var p = todos.filter(function (x) { return x.codigo === cod; })[0]; if (p) abrirFoto(p); } };
  if (quitar) quitar.addEventListener('click', function () { var i = document.getElementById('busca'); if (i) i.value = ''; buscarTexto(''); });

  function irRubro(id) {
    soloMarca = null; if (buscador) buscador.value = '';
    var h = document.getElementById('busca'); if (h) h.value = '';
    ponerUrl('', id); mostrar(id);
  }
  // En celular los rubros van en una lista desplegable (las pestañas ocupaban una pantalla entera)
  var caja = document.querySelector('[data-bc-rubro]');
  var selRubro = caja ? caja.querySelector('select') : null;
  if (selRubro) {
    RUBROS.forEach(function (r) { var o = document.createElement('option'); o.value = r.id; o.textContent = r.nombre; selRubro.appendChild(o); });
    selRubro.addEventListener('change', function () { irRubro(selRubro.value); });
  }
  // Pestañas de rubros
  if (pestanas) {
    pestanas.classList.add('marcas--rubros');
    RUBROS.forEach(function (r) {
      var b = crear('button', 'marca');
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('data-rubro', r.id);
      b.setAttribute('aria-controls', 'marca-panel');
      if (r.foto) { var fr = document.createElement('img'); fr.src = r.foto; fr.alt = ''; fr.width = 96; fr.height = 76; fr.className = 'marca__foto'; b.appendChild(fr); }
      else { b.classList.add('marca--menos'); b.appendChild(crear('span', 'd marca__menos', r.id === 'oportunidades' ? '25%' : r.id === 'precio-de-navidad' ? '23%' : '$')); }
      b.appendChild(crear('span', 'd marca__nombre', r.nombre));
      b.addEventListener('click', function () {
        irRubro(r.id);
      });
      pestanas.appendChild(b);
    });
    pestanas.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var ids = RUBROS.map(function (r) { return r.id; });
      var i = ids.indexOf(actual.id) + (e.key === 'ArrowRight' ? 1 : -1);
      i = (i + ids.length) % ids.length;
      mostrar(ids[i], true);
      e.preventDefault();
    });
  }

  // Entrada: #rubro, #marca (esa marca buscada en todo el catálogo) o ?q=texto
  function desdeAncla() {
    var a = (location.hash || '').replace('#', ''), marcaHash = datos.marcas.filter(function (m) { return m.id === a; })[0];
    if (marcaHash && buscador) {
      var rubroMarca = RUBROS.filter(function (r) { return r.marcas.indexOf(marcaHash) >= 0; })[0];
      mostrar(rubroMarca ? rubroMarca.id : ''); buscador.value = ''; soloMarca = marcaHash; filtrar();
      return true;
    }
    if (buscador) buscador.value = ''; soloMarca = null;
    mostrar(a);
    return RUBROS.some(function (r) { return r.id === a; });
  }
  var texto = (location.search.match(/[?&]q=([^&]*)/) || [])[1];
  if (texto && buscador) {
    try { texto = decodeURIComponent(texto.replace(/\+/g, ' ')); } catch (e) {}
    mostrar(''); buscador.value = texto; filtrar();
    window.addEventListener('load', function () { document.getElementById('marca-panel').scrollIntoView(); });
  } else if (desdeAncla()) window.addEventListener('load', function () { var d = document.getElementById('precios'); if (d) d.scrollIntoView(); });
  window.addEventListener('hashchange', function () { if (desdeAncla()) { var d = document.getElementById('precios'); if (d) d.scrollIntoView(); } });
  // 15/12: precios.html?art=CÓDIGO (desde las tarjetas del inicio) abre el detalle de ese artículo
  var art = (location.search.match(/[?&]art=([^&]+)/) || [])[1];
  if (art) {
    art = decodeURIComponent(art);
    var pa = todos.filter(function (q) { return q.codigo === art; })[0];
    if (pa) setTimeout(function () { abrirFoto(pa); }, 0);
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-bc-total]'), function (el) { el.textContent = todos.length; });
  Array.prototype.forEach.call(document.querySelectorAll('[data-cat-rubros]'), function (el) { el.textContent = RUBROS.length; });

  /* ---------- Informe (?informe): conteos y lo que quedó raro ---------- */
  if (!INFORME) return;
  var inf = [];
  var linea = function (t) { inf.push(t); };
  linea('INFORME DEL CATÁLOGO · modo ' + modo + ' · ' + todos.length + ' artículos de ' + marcas.length + ' marcas (de ' + datos.marcas.length + ' en el archivo)');
  linea('');
  linea('POR RUBRO (artículos / filas en la lista, juntando presentaciones):');
  RUBROS.forEach(function (r) {
    var porMarca = r.marcas.map(function (m) { return m.nombre + ' ' + r.productos.filter(function (p) { return p._m === m; }).length; }).join(', ');
    var porGrupo = r.grupos.map(function (g) { return nombreGrupo(g) + ' ' + r.productos.filter(function (p) { return p.grupo === g; }).length; }).join(', ');
    linea('- ' + r.nombre + ': ' + r.productos.length + ' / ' + r.filas + ' | ' + porGrupo + ' | ' + porMarca);
  });
  linea('');
  linea('SIN RUBRO (grupo que no está en ningún rubro): ' + sinRubro.length);
  sinRubro.forEach(function (p) { linea('  ' + p._m.nombre + ' ' + p.codigo + ' ' + p.nombre + ' [grupo ' + p.grupo + ']'); });
  var gruposSinUso = datos.grupos.filter(function (g) { return !todos.some(function (p) { return p.grupo === g.id; }); });
  linea('Grupos definidos sin artículos: ' + gruposSinUso.map(function (g) { return g.id; }).join(', '));
  linea('');
  var otrosSub = todos.filter(function (p) { return p._sub.nombre === 'Otros'; });
  linea('SIN SUBRUBRO (caen en «Otros» dentro de su grupo): ' + otrosSub.length);
  otrosSub.forEach(function (p) { linea('  ' + nombreGrupo(p.grupo) + ' · ' + p._m.nombre + ' ' + p.codigo + ' ' + p.nombre + (p.detalle ? ' (' + p.detalle + ')' : '')); });
  linea('');
  var porCod = {};
  datos.marcas.forEach(function (m) { m.productos.forEach(function (p) { (porCod[p.codigo] = porCod[p.codigo] || []).push(m.nombre + ' ' + p.nombre + ' ' + pesos(p.contado_normal || p.contado)); }); });
  var codRep = Object.keys(porCod).filter(function (c) { return porCod[c].length > 1; });
  linea('MISMO CÓDIGO REPETIDO: ' + codRep.length);
  codRep.forEach(function (c) { linea('  ' + c + ': ' + porCod[c].join(' | ')); });
  linea('');
  var porNombre = {};
  todos.forEach(function (p) { var k = p._m.id + '|' + normal(p.nombre + ' ' + (p.detalle || '')).replace(/\s+/g, ' ').trim(); (porNombre[k] = porNombre[k] || []).push(p); });
  var nomRep = Object.keys(porNombre).filter(function (k) { return porNombre[k].length > 1; });
  linea('MISMO ARTÍCULO (misma marca y mismo nombre) CON OTRO CÓDIGO: ' + nomRep.length);
  nomRep.forEach(function (k) {
    var ps = porNombre[k];
    var distintos = ps.some(function (p) { return Math.round(p.lista) !== Math.round(ps[0].lista); });
    linea('  ' + ps[0]._m.nombre + ' ' + ps[0].nombre + (ps[0].detalle ? ' (' + ps[0].detalle + ')' : '') + (distintos ? ' · PRECIOS DISTINTOS' : ' · mismo precio') + ': ' +
      ps.map(function (p) { return p.codigo + ' lista ' + pesos(p.lista) + ' contado ' + pesos(contado(p)); }).join(' | '));
  });
  linea('');
  // Mismo nombre en marcas distintas (para ver si hay cosas repetidas entre marcas)
  var entreMarcas = {};
  todos.forEach(function (p) { var k = normal(p.nombre + ' ' + (p.detalle || '')).replace(/\s+/g, ' ').trim(); (entreMarcas[k] = entreMarcas[k] || []).push(p); });
  var em = Object.keys(entreMarcas).filter(function (k) { var ms = {}; entreMarcas[k].forEach(function (p) { ms[p._m.id] = 1; }); return Object.keys(ms).length > 1; });
  linea('MISMO NOMBRE EN MARCAS DISTINTAS: ' + em.length);
  em.forEach(function (k) { linea('  ' + entreMarcas[k].map(function (p) { return p._m.nombre + ' ' + p.codigo + ' ' + pesos(contado(p)); }).join(' | ') + ' · ' + entreMarcas[k][0].nombre); });
  linea('');
  // Presentaciones que no se pudieron juntar (mismo nombre base, sin medida o con la medida repetida)
  var noJuntadas = [], vistoBase = {};
  todos.forEach(function (p) {
    var k = p._m.id + '|' + p.grupo + '|' + p._base;
    if (vistoBase[k]) return;
    vistoBase[k] = true;
    var v = p._m.productos.filter(function (q) { return q._base === p._base && q.grupo === p.grupo; });
    if (v.length > 1 && variantes(p).length === 1) noJuntadas.push(v);
  });
  linea('PRESENTACIONES QUE QUEDAN EN FILAS SEPARADAS (falta la medida o se repite): ' + noJuntadas.length);
  noJuntadas.forEach(function (v) { linea('  ' + v[0]._m.nombre + ': ' + v.map(function (q) { return q.codigo + ' «' + q.nombre + '» [' + (q.detalle || 'sin medida') + '] ' + pesos(contado(q)); }).join(' | ')); });
  linea('');
  var sinFoto = todos.filter(function (p) { return !p.foto; });
  linea('SIN FOTO: ' + sinFoto.length + ' · A PEDIDO: ' + todos.filter(function (p) { return p.pedido; }).length + ' · SIN PRECIO DE CONTADO: ' + todos.filter(function (p) { return !(p.contado_normal || p.contado); }).length);
  linea('');

  var pre = crear('pre', 'cat-informe');
  pre.setAttribute('data-cat-informe', '');
  pre.style.whiteSpace = 'pre-wrap';
  pre.style.fontSize = '12px';
  pre.style.background = '#fff';
  pre.style.padding = '16px';
  pre.style.margin = '24px';
  pre.textContent = inf.join('\n');
  document.body.appendChild(pre);
})();
