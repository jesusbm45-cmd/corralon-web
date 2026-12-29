/* ==========================================================
   Don Coco — detalle de un artículo (24/12/2026): la ficha que cierra la venta.
   Foto grande (con acercamiento), color y medidas para elegir, precio, stock, cantidad, «Agregar al carrito» y «Consultar»;
   abajo características, «Llevá también», reseña, características y cómo se instala (video, pasos y guía del fabricante).
   Lo abre precios-rubros.js. «Atrás» lo cierra (capas.js) y el enlace ?art=CÓDIGO se puede compartir.
   Datos: fichas.js (DONCOCO_FICHAS por código, DONCOCO_LINEAS por línea, DONCOCO_INSTALACION). Solo del fabricante; no se nombra la fuente.
   ========================================================== */
(function () {
  'use strict';
  var CAT = window.DONCOCO_CATALOGO, TAR = window.DONCOCO_TARJETA;
  if (!CAT || !TAR) return;
  var crear = TAR.crear, d = null, a = null, p = null, ctx = null, cant = 1;

  function armar() {
    d = crear('dialog', 'det'); d.setAttribute('aria-labelledby', 'det-nombre');
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    d.addEventListener('close', function () { Array.prototype.forEach.call(d.querySelectorAll('video'), function (v) { v.pause(); }); });
    document.body.appendChild(d);
  }
  function url() { return ctx.ver(p); }

  function abrir(art, contexto) {
    if (!d) armar();
    ctx = contexto; a = art; p = art.p; cant = 1; pintar(true);
    if (window.DONCOCO_CAPA) window.DONCOCO_CAPA.abrir(d, url()); else if (!d.open) d.showModal();
    var h = d.querySelector('#det-nombre'); if (h) h.focus({ preventScroll: true });
    d.scrollTop = 0;
  }
  function elegir(q, que) {
    p = q; a.p = q;
    // las puertas y cielorrasos tienen un artículo por color: al cambiar de color se pasa al hermano
    if (ctx.porCodigo && ctx.porCodigo[q.codigo]) { a = ctx.porCodigo[q.codigo]; a.p = q; }
    var y = d.scrollTop; pintar(false); d.scrollTop = y;
    try { history.replaceState(history.state, '', url()); } catch (e) {}
    var f = d.querySelector(que === 'color' ? '.color[aria-pressed="true"]' : que === 'lista' ? '.eje select' : '.eje__op[aria-pressed="true"]'); if (f) f.focus({ preventScroll: true });
  }

  var GAL = window.DONCOCO_GALERIA || { fotos: {}, videos: {}, de: {} };
  function fotos() {
    var m = a.m, caja = crear('div', 'det__fotos'), marco = crear('div', 'det__foto' + (p.escena ? ' det__foto--escena' : '')), x = CAT.precioDe(p, m), f = TAR.ficha(p, m) || {};
    var todas = (p.foto ? [p.foto] : []).concat(p.fotos || []).concat((f.g || []).filter(function (g) { return !g.c || g.c === TAR.colorId(p); }).map(function (g) { return g.f || g; }))
      .concat((GAL.fotos[p.codigo] || []).map(function (n) { return '../galeria/' + n; }));
    var yt = GAL.de[p.codigo], cine = null;
    if (x.chip) marco.appendChild(crear('span', 'tarj__chip tarj__chip--' + x.tipo, x.chip));
    var pl = TAR.placa(m); if (pl) marco.appendChild(pl);
    if (!todas.length) { marco.appendChild(crear('span', 'tarj__sinfoto', 'Foto en camino')); caja.appendChild(marco); return caja; }
    var img = TAR.imagen(TAR.IMG + todas[0], p.nombre + ' ' + CAT.marcaVisible(m), 800, true); marco.appendChild(img);
    marco.addEventListener('click', function (e) { if (cine || !window.matchMedia('(hover:hover)').matches) return; var z = marco.classList.toggle('det__foto--cerca'); if (z) mover(e); });
    function mover(e) { if (!marco.classList.contains('det__foto--cerca')) return; var r = marco.getBoundingClientRect(); img.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + '% ' + ((e.clientY - r.top) / r.height * 100) + '%'; }
    marco.addEventListener('mousemove', mover); marco.addEventListener('mouseleave', function () { marco.classList.remove('det__foto--cerca'); });
    caja.appendChild(marco);
    if (todas.length > 1 || yt) {
      var t = crear('div', 'det__minis'), marcar = function (b) { Array.prototype.forEach.call(t.children, function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); }); };
      todas.forEach(function (s, i) {
        var b = crear('button', 'det__mini'); b.type = 'button'; b.setAttribute('aria-label', 'Foto ' + (i + 1)); b.setAttribute('aria-pressed', i ? 'false' : 'true'); b.appendChild(TAR.imagen(TAR.IMG + s, '', 80, true));
        b.addEventListener('click', function () { if (cine) { cine.remove(); cine = null; marco.classList.remove('det__foto--video'); } img.src = TAR.IMG + s; marco.classList.remove('det__foto--cerca'); marco.classList.toggle('det__foto--detalle', i > 0); marcar(b); });
        t.appendChild(b);
      });
      if (yt) {
        // el reproductor de YouTube (canal oficial de la marca) se baja recién al tocar
        var dv = GAL.videos[yt], bv = crear('button', 'det__mini det__mini--video'); bv.type = 'button'; bv.setAttribute('aria-pressed', 'false'); bv.setAttribute('aria-label', 'Ver video: ' + dv[0]);
        bv.appendChild(TAR.imagen(TAR.IMG + '../galeria/yt-' + yt + '.webp', '', 80, true)); bv.appendChild(crear('span', null, 'Video'));
        bv.addEventListener('click', function () {
          if (cine) return; marco.classList.remove('det__foto--cerca'); marco.classList.add('det__foto--video');
          cine = crear('iframe'); cine.title = dv[0]; cine.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; cine.allowFullscreen = true; cine.referrerPolicy = 'strict-origin-when-cross-origin';
          cine.src = 'https://www.youtube-nocookie.com/embed/' + yt + '?autoplay=1&rel=0&playsinline=1&hl=es'; marco.appendChild(cine); marcar(bv);
        });
        t.appendChild(bv);
      }
      caja.appendChild(t);
      if (yt) caja.appendChild(crear('p', 'det__video', 'Video: ' + dv[0] + ' (' + dv[1] + ')'));
    }
    return caja;
  }

  function info() {
    var m = a.m, col = CAT.colorDe(p), i = crear('div', 'det__info'), marca = CAT.marcaVisible(m), sub = CAT.subDe(p).nombre;
    i.appendChild(crear('p', 'det__meta', [sub !== 'Otros' ? sub : ctx.grupo(a.grupo), marca, 'Cód. ' + p.codigo].filter(Boolean).join(' · ')));
    var juntos = a.colores.length > 1 && !a.hermanos, h = crear('h2', 'det__nombre', juntos ? CAT.sinColor(p, col) : p.nombre); h.id = 'det-nombre'; h.tabIndex = -1; i.appendChild(h);
    var vs = TAR.delColor(a, p), ejes = CAT.ejesDe(vs);
    var fijo = CAT.partes(p).filter(function (t) { return !ejes.some(function (e) { return e.valores.indexOf(t) >= 0; }); }).join(' · ');
    if (fijo) i.appendChild(crear('p', 'det__detalle', fijo.charAt(0).toUpperCase() + fijo.slice(1)));
    var mu = TAR.muestrario(a.hermanos || a.vars, p, elegir); if (mu) i.appendChild(mu);
    ejes.forEach(function (e) { i.appendChild(TAR.eje(e, vs, p, elegir, true, 12)); });
    if (i.querySelector('.eje__op--sin:not([aria-pressed="true"])')) i.appendChild(crear('p', 'det__leyenda', 'Con borde punteado: hoy sin stock.'));
    var pr = TAR.precio(p, m), st = TAR.stock(p); if (st) pr.insertBefore(st, pr.firstChild); i.appendChild(pr);
    var iva = CAT.ivaDe(p), hoy = CAT.precioDe(p, m).n; if (iva != null && hoy) pr.appendChild(crear('p', 'px__lista', 'Precio sin impuestos nacionales: ' + TAR.pesos(hoy / (1 + iva / 100))));
    var ca = calculo(); if (ca) i.appendChild(ca);
    // cantidad y botones
    var c = crear('div', 'det__compra'), q = crear('div', 'cant'), men = crear('button', 'cant__b', '−'), inp = document.createElement('input'), ma = crear('button', 'cant__b', '+');
    men.type = ma.type = 'button'; men.setAttribute('aria-label', 'Uno menos'); ma.setAttribute('aria-label', 'Uno más');
    inp.type = 'number'; inp.min = 1; inp.max = 9999; inp.value = cant; inp.inputMode = 'numeric'; inp.setAttribute('aria-label', 'Cantidad');
    var poner = function (n) { cant = Math.max(1, Math.min(9999, Math.round(n) || 1)); inp.value = cant; };
    men.addEventListener('click', function () { poner(cant - 1); }); ma.addEventListener('click', function () { poner(cant + 1); }); inp.addEventListener('change', function () { poner(+inp.value); });
    q.appendChild(men); q.appendChild(inp); q.appendChild(ma);
    var CAR = window.DONCOCO_CARRITO;
    if (CAR) {
      // ya en el carrito: la cantidad se cambia acá mismo y el botón lleva a verlo
      var cod = TAR.item(p, m).codigo, b = crear('button', 'btn btn--negro btn--sin-flecha det__agregar', 'Agregar al carrito'), ps = CAR.pasos({ cod: function () { return cod; }, nombre: function () { return p.nombre; } }, 'pasos--fila'), v = crear('button', 'btn btn--linea btn--sin-flecha det__agregar', 'Ver mi carrito'), ok = crear('p', 'det__ya ya', 'Ya está en tu carrito');
      b.type = v.type = 'button'; c.classList.add('pone');
      b.addEventListener('click', function () { poner(+inp.value); CAR.agregar(TAR.item(p, m), cant); v.focus({ preventScroll: true }); });
      v.addEventListener('click', function () { CAR.abrir(); });
      c.appendChild(q); c.appendChild(b); c.appendChild(ps); c.appendChild(v); c.appendChild(ok);
      c.ver = function () { var hay = CAR.tiene(cod) > 0; q.hidden = b.hidden = hay; ps.hidden = v.hidden = ok.hidden = !hay; if (hay) ps.poner(); }; c.ver();
    }
    i.appendChild(c);
    var w = crear('a', 'btn btn--linea btn--sin-flecha det__wa', 'Consultar por WhatsApp'); w.href = TAR.whatsapp(p, m); w.target = '_blank'; w.rel = 'noopener'; i.appendChild(w);
    i.appendChild(crear('p', 'det__nota', CAT.arido(p) ? 'Va solo con envío, ya incluido en el precio, para ' + (CAT.arido(p) === 'norte' ? 'zona norte' : 'zona sur y alrededores') + '. La descarga es en la vereda. Puede demorar de 48 a 72 h desde que sale la orden y, si llueve, se reprograma.' : p.stock === 0 && !p.pedido ? 'Sin stock por el momento. Consultá fecha de ingreso o alternativas.' : p.pedido ? 'Producto a pedido. Consultá el plazo de entrega.' : 'Retiro en el local o envío a obra. Stock y costo de envío se confirman antes del pago.'));
    return i;
  }

  // Lo que se compra por medida lleva a su cálculo en calculadora.html
  var CALCULOS = [['lad', /ladrill/, 'ladrillones'], ['lad', /vigueta|bovedilla/, 'losa'], ['bloq', /bloque/, 'bloques'], ['bloq', /adoquin|baldosa/, 'adoquines'], ['cem', /cemento|cal /, 'hormigon'], ['cem', /plasticor|mezcla|revoque/, 'mezcla'], ['cem', /pegamento|pastina/, 'ceramicos'],
    ['chap', /chapa/, 'techo'], ['imp', /membrana asfaltica/, 'membrana'], ['seco', /placa|montante|solera|masilla|perfil/, 'seco'], ['pint', /latex|sintetico al agua|casadeco/, 'pintura'], ['cielo', /./, 'pvc']];
  function calculo() {
    var t = CAT.normal(p.nombre), c = CALCULOS.filter(function (x) { return x[0] === p.grupo && x[1].test(t); })[0]; if (!c) return null;
    var l = crear('a', 'det__calc', 'Calculá cuánto necesitás'); l.href = 'calculadora.html#' + c[2]; return l;
  }
  function lista(titulo, items) {
    var s = crear('section', 'det__bloque'); s.appendChild(crear('h3', 'd det__tit', titulo)); s.appendChild(TAR.listaClaves(items, 'det__lista')); return s;
  }
  function plegable(titulo, items, abierto, pasos) {
    var x = crear('details', 'instal'); x.open = !!abierto; x.appendChild(crear('summary', 'instal__titulo', titulo));
    var l = crear(pasos ? 'ol' : 'ul', 'instal__lista' + (pasos ? ' instal__lista--pasos' : '')); items.forEach(function (t) { l.appendChild(crear('li', null, t)); }); x.appendChild(l); return x;
  }
  function instalacion() {
    if (!p.video) return null;
    var s = crear('section', 'det__bloque det__bloque--ancho'), v = document.createElement('video'), g = (window.DONCOCO_INSTALACION || {})[p.video], md = (window.DONCOCO_INSTALACION_MODELOS || {})[p.codigo] || {};
    s.appendChild(crear('h3', 'd det__tit', 'Cómo se instala'));
    v.controls = true; v.preload = 'none'; v.setAttribute('playsinline', ''); v.poster = 'assets/video/' + p.video + '.webp'; v.src = 'assets/video/' + p.video + '.mp4'; v.width = 848; v.height = 480; s.appendChild(v);
    if (g) {
      var ll = function (t) { return t.replace('{pozo}', md.pozo || 'el tamaño que indica la guía').replace('{lecho}', md.lecho || 'los metros que indica la guía'); };
      if (g.pasos) s.appendChild(plegable('Paso a paso' + (md.modelo ? ' (' + md.modelo + ')' : ''), g.pasos.map(ll), true, true));
      if (g.materiales) s.appendChild(plegable('Materiales que vas a necesitar', g.materiales.map(ll)));
      if (g.terreno) s.appendChild(plegable('El terreno', g.terreno.map(ll)));
      if (g.cuidados) s.appendChild(plegable('Puesta en marcha y cuidados', g.cuidados.map(ll)));
      if (md.pdf) { var b = crear('a', 'btn btn--linea btn--chico', 'Guía de instalación del fabricante (PDF)'); b.href = 'assets/docs/' + md.pdf; b.target = '_blank'; b.rel = 'noopener'; s.appendChild(b); }
      s.appendChild(crear('p', 'nota', 'El fabricante recomienda instaladores certificados por la marca. Ante cualquier duda, consultanos por WhatsApp.'));
    }
    return s;
  }
  // «Llevá también» (Jesús, 27/12): lo que suele hacer falta con este artículo; las reglas están en VAN_CON (catalogo.js)
  function llevaTambien() {
    var vb = CAT.vaCon(p, a.m, 5); if (!vb.length) return null;
    var s = crear('section', 'det__van'); s.appendChild(crear('h3', 'd det__tit', 'Llevá también'));
    var gr = crear('div', 'mini-tarjs');
    vb.forEach(function (o) {
      var q = o.p, l = crear('a', 'mini'); l.href = ctx.ver(q);
      l.addEventListener('click', function (e) { if (e.ctrlKey || e.metaKey) return; e.preventDefault(); a = (ctx.porCodigo && ctx.porCodigo[q.codigo]) || o; a.p = p = q; cant = 1; pintar(true); d.scrollTop = 0; try { history.replaceState(history.state, '', url()); } catch (er) {} });
      l.appendChild(q.corte || q.foto ? TAR.imagen(TAR.IMG + (q.corte || q.foto), '', 160) : crear('span', 'mini__sin', 'Foto en camino')); l.appendChild(crear('span', 'mini__nom', q.nombre)); l.appendChild(crear('span', 'd mini__pr', TAR.pesos(CAT.precioDe(q, o.m).n)));
      gr.appendChild(l);
    });
    s.appendChild(gr); return s;
  }
  // Reseña de la casa (resenas.js): para qué conviene y qué mirar antes de comprar. No es la opinión de un comprador.
  // «Por qué te conviene», propio del artículo; si no tiene, los consejos de su familia (resenas.js)
  function resena() {
    var q = (window.DONCOCO_CONVIENE || {})[p.codigo], s = crear('section', 'det__bloque det__res'), dato = function (t, x) { var c = crear('p', 'res__c'); c.appendChild(crear('strong', null, t + ': ')); c.appendChild(document.createTextNode(x)); s.appendChild(c); };
    if (q) {
      s.appendChild(crear('h3', 'd det__tit', 'Por qué te conviene')); s.appendChild(crear('p', 'res__t', q[0]));
      var u = crear('ul', 'res__l'); q[1].forEach(function (x) { u.appendChild(crear('li', null, x)); }); s.appendChild(u);
      dato('Ideal para', q[2]); dato('Buen dato', q[3]);
      return s;
    }
    var id = CAT.subDe(p).id, n = CAT.normal(p.nombre + ' ' + (p.detalle || '')), r = (window.DONCOCO_RESENAS || []).filter(function (x) { return x[0] === id && (!x[1] || new RegExp(x[1]).test(n)); })[0]; if (!r) return null;
    s.appendChild(crear('h3', 'd det__tit', 'Consejos de uso')); s.appendChild(crear('p', null, r[2])); dato('Tené en cuenta', r[3]);
    return s;
  }

  function pintar(entrada) {
    d.textContent = '';
    d.classList.toggle('det--entra', !!entrada);
    var x = crear('button', 'capa__cerrar det__cerrar', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Cerrar'); x.addEventListener('click', function () { d.close(); }); d.appendChild(x);
    var g = crear('div', 'det__grilla'); g.appendChild(fotos()); g.appendChild(info()); d.appendChild(g);
    var f = TAR.ficha(p, a.m), ab = crear('div', 'det__abajo');
    var re = resena(); if (re) ab.appendChild(re);
    if (f && f.c && f.c.length) ab.appendChild(lista('Características', f.c));
    if (f && f.i && f.i.length) ab.appendChild(lista('Incluye', f.i));
    if (f && f.u && f.u.length && !(window.DONCOCO_CONVIENE || {})[p.codigo]) ab.appendChild(lista('Para qué sirve', f.u));
    var te = TAR.terminos(p); if (te.length) ab.appendChild(lista('Para elegir bien', te));
    var ins = instalacion(); if (ins) ab.appendChild(ins);
    var lt = llevaTambien(); if (lt) d.appendChild(lt);
    if (ab.children.length) d.appendChild(ab);
    alMomento();
  }
  // Stock en vivo (stock-vivo.js): si PalJet dice otra cosa que la noche, se corrige acá mismo sin mover la pantalla
  function alMomento() {
    var q = p, V = window.DONCOCO_STOCK, cartel = function () { var s = TAR.stock(q); return s ? s.textContent : ''; }, antes = cartel(); if (!V) return;
    V.ver([[q.codigo, 1]]).then(function () {
      if (p !== q || !d.open || cartel() === antes) return;
      var i = d.querySelector('.det__info'), foco = i.contains(document.activeElement) ? document.activeElement : null, y = d.scrollTop, st = d.querySelector('.det__info .disp');
      if (foco && foco.tagName === 'INPUT') { if (st) st.replaceWith(TAR.stock(q)); return; }   // está escribiendo la cantidad: solo cambia el cartel
      i.replaceWith(info()); d.scrollTop = y; if (foco) d.querySelector('#det-nombre').focus({ preventScroll: true });
    });
  }
  window.DONCOCO_DETALLE = { abrir: abrir };
})();
