/* ==========================================================
   Don Coco — cómo se muestra un artículo (24/12/2026). ÚNICO lugar donde se arma la tarjeta, el renglón y el precio.
   Lo usan el inicio (v3.js) y el catálogo (precios-rubros.js): así todas las tarjetas salen iguales y con las mismas reglas.
   - Precio, «Antes», «menos», cuotas y lista: DONCOCO_CATALOGO.precioDe() (catalogo.js). No calcular precios en otro lado.
   - Tarjeta (Jesús, 24/12: «me gusta cómo se veía acá los artículos»): foto grande, logo de la marca en placa negra, raya negra,
     precio sobre amarillo, ahorro, cuotas con Mercado Pago, precio de lista y botón negro.
   - Características: fichas.js (por código o por línea de la marca). Solo datos del fabricante.
   Va después de catalogo.js, fichas.js y carrito.js, y antes de precios-rubros.js y v3.js.
   ========================================================== */
(function () {
  'use strict';
  var CAT = window.DONCOCO_CATALOGO;
  if (!CAT) return;
  var IMG = 'assets/img/black-coco/', MARCAS = 'assets/img/marcas/', MP = 'assets/img/pagos/mercado-pago.png';
  var WA_LUISA = '5493874742440', WA_DANTE = '5493874452416', POCAS = 1;

  // el número y su unidad no se separan al cortar el renglón: «20 l», «0,80 m», «12 mm»
  function junto(t) { return String(t || '').replace(/(\d) (?=(?:l|ml|m|m²|m³|mm|mm²|cm|kg|g|W|V|A|Ah|HP|Nm|J|bar|lts?|piezas|unidades|colores|medidas)(?![\wáéíóú²³]))/g, '$1\u00a0').replace(/ × /g, '\u00a0×\u00a0'); }
  function crear(tag, clase, texto) {
    var el = document.createElement(tag);
    if (clase) el.className = clase;
    if (texto != null) el.textContent = texto;
    return el;
  }
  function pesos(n) { return '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function imagen(src, alt, lado, ya) {
    var i = document.createElement('img');
    if (!ya) i.loading = 'lazy';
    i.decoding = 'async'; i.alt = alt || ''; i.width = lado; i.height = lado; i.src = src;
    return i;
  }
  function nombreCompleto(p) { return p.nombre + (p.detalle ? ', ' + p.detalle : ''); }

  /* ---------- marca, disponibilidad y características ---------- */
  function placa(m) {
    var logo = CAT.LOGOS[m.id], nombre = CAT.marcaVisible(m);
    if (!logo && !nombre) return null;
    var s = crear('span', 'placa' + (logo ? (/-claro\./.test(logo) ? ' placa--clara' : '') : ' placa--texto'), logo ? null : nombre);
    if (logo) { var i = document.createElement('img'); i.src = MARCAS + logo; i.alt = nombre; i.loading = 'lazy'; s.appendChild(i); }
    return s;
  }
  // Stock de PalJet (campo stock). Sin el dato (obra gruesa: el disponible queda negativo por los acopios) no se dice nada.
  function stock(p) {
    if (p.pedido) return crear('span', 'disp disp--pedido', 'A pedido');
    if (p.stock == null) return null;
    if (p.stock <= 0) return crear('span', 'disp disp--sin', 'Sin stock · consultá');
    if (p.stock <= POCAS) return crear('span', 'disp disp--pocas', 'Quedan pocas');
    return crear('span', 'disp disp--stock', 'En stock');
  }
  // Ficha del artículo: la suya (por código) o la de su línea
  function ficha(p, m) {
    var f = (window.DONCOCO_FICHAS || {})[p.codigo];
    if (f) return f;
    var t = CAT.normal(p.nombre + ' ' + (p.detalle || ''));
    return (window.DONCOCO_LINEAS || []).filter(function (l) { return l.m === m.id && (!l.re || l.re.test(t)); })[0] || null;
  }
  // «Para elegir bien»: qué quieren decir las palabras del nombre (monocomando, inodoro corto, brushless…). fichas.js, DONCOCO_TERMINOS
  function terminos(p) {
    var t = CAT.normal(p.nombre + ' ' + (p.detalle || ''));
    return (window.DONCOCO_TERMINOS || []).filter(function (x) { return (' ' + x[0] + ' ').indexOf(' ' + p.grupo + ' ') >= 0 && x[1].test(t); }).map(function (x) { return x[2]; });
  }
  var PRIORIDAD = /^(potencia|voltaje|energ|mandril|presi|caudal|capacidad|corte|perfora|di[aá]metro|corriente|electrodos|rango|motor|velocidad|torque|bater|medida|tama|carga|rinde|terminaci|hoja|todos los|largo|longitud|altura|material|dientes|peso)/i;
  function claves(p, m, n) {
    var f = ficha(p, m);
    if (!f || !f.c) return [];
    var kv = f.c.filter(function (t) { var k = t.indexOf(': '); return k > 0 && k < 32 && t.length <= 58 && !/^(voltaje|tensi[oó]n|alimentaci[oó]n)[^:]*: ?220/i.test(t); });   // el «220 V» no ayuda a elegir
    var o = kv.filter(function (t) { return PRIORIDAD.test(t); }).concat(kv.filter(function (t) { return !PRIORIDAD.test(t); }));
    if (o.length < n) o = o.concat(f.c.filter(function (t) { return t.indexOf(': ') < 0 && t.length <= 46; }));
    return o.slice(0, n);
  }
  function listaClaves(ks, clase) {
    var ul = crear('ul', clase);
    ks.forEach(function (t) {
      var li = crear('li'), k = t.indexOf(': ');
      if (k > 0 && k < 40) { li.appendChild(crear('strong', null, t.slice(0, k) + ': ')); li.appendChild(document.createTextNode(t.slice(k + 2))); }
      else li.textContent = t;
      ul.appendChild(li);
    });
    return ul;
  }

  /* ---------- precio ---------- */
  function precio(p, m) {
    var x = CAT.precioDe(p, m), caja = crear('div', 'px px--' + x.tipo);
    if (x.tipo === 'conf') {
      caja.appendChild(crear('p', 'px__conf', 'Precio a confirmar'));
      caja.appendChild(crear('p', 'px__lista', 'Te lo pasa tu asesor por WhatsApp.'));
      return caja;
    }
    caja.appendChild(crear('p', 'px__rot', x.rotulo));
    if (x.antes > x.n) {
      var an = crear('p', 'px__antes', 'Antes '); an.appendChild(crear('del', null, pesos(x.antes))); if (x.lista) an.appendChild(crear('span', 'px__conlista', ' · Lista ' + pesos(x.lista))); caja.appendChild(an);
    }
    var num = crear('p', 'd px__num', pesos(x.n)); if (p.unidad) num.appendChild(crear('span', 'px__uni', ' ' + p.unidad)); caja.appendChild(num);
    if (CAT.arido(p)) caja.appendChild(crear('p', 'px__env', 'Envío incluido'));
    if (x.antes > x.n) caja.appendChild(crear('p', 'px__ahorro', 'Ahorrás ' + pesos(Math.round(x.antes) - Math.round(x.n))));
    if (x.lista) {
      var c = crear('div', 'px__cuotas'), i = document.createElement('img');
      i.src = MP; i.alt = 'Con Mercado Pago:'; i.width = 276; i.height = 71; i.loading = 'lazy'; c.appendChild(i);
      var t = crear('p');
      var cuo = function (n, i) { var s = crear('span', null, n + ' cuotas de '); s.appendChild(crear('b', null, pesos(CAT.cuota(x.lista, i)))); t.appendChild(s); };
      cuo('3', 0);
      cuo('6', 1);
      c.appendChild(t); caja.appendChild(c);
      caja.appendChild(crear('p', 'px__lista px__lista--' + (x.antes > x.n ? 'menos' : 'comun'), 'Lista ' + pesos(x.lista)));
    }
    return caja;
  }

  /* ---------- carrito y WhatsApp ---------- */
  function item(p, m) {
    var x = CAT.precioDe(p, m);
    return { codigo: p.codigo, nombre: p.nombre, detalle: p.detalle, marca: CAT.marcaVisible(m), precio: x.n, lista: x.lista, club: x.tipo === 'liq' ? 0 : p.club, liq: x.tipo === 'liq', iva: CAT.ivaDe(p), foto: p.foto ? IMG + (p.corte || p.foto) : '' };
  }
  function whatsapp(p, m) {
    var x = CAT.precioDe(p, m), n = null, que = p.nombre + (p.detalle ? ' (' + p.detalle + ')' : '') + (CAT.marcaVisible(m) ? ' ' + m.nombre : '') + ', cód. ' + p.codigo;
    try { n = sessionStorage.getItem('doncoco-wa'); } catch (e) {}
    var tipo = { nav: 'Precio de Navidad', opor: 'Precio de oportunidad', liq: 'Precio de liquidación', contado: 'Precio' }[x.tipo];
    var t = x.n ? 'Hola Don Coco, quiero consultar por ' + que + '. ' + tipo + ': ' + pesos(x.n) + ' de contado o transferencia.' : 'Hola Don Coco, quiero precio y stock de ' + que + '.';
    return 'https://wa.me/' + (n === WA_DANTE ? WA_DANTE : WA_LUISA) + '?text=' + encodeURIComponent(t);
  }
  function agregar(dame, m, clase) {
    var CAR = window.DONCOCO_CARRITO, b;
    if (CAR) b = CAR.boton(function () { return item(dame(), m); }, 'btn--negro ' + clase);
    else { b = crear('a', 'btn btn--negro btn--chico btn--sin-flecha ' + clase, 'Consultar'); b.href = whatsapp(dame(), m); }
    (b.boton || b).setAttribute('aria-label', 'Agregar al carrito: ' + nombreCompleto(dame()));
    return b;
  }

  /* ---------- colores y medidas ---------- */
  function colorId(p) { var c = CAT.colorDe(p); return c ? c.id : ''; }
  // De las variantes, la que cambia solo eso y conserva lo demás que ya estaba elegido
  function conCambio(vars, p, prueba) {
    var ok = vars.filter(prueba); if (!ok.length) return p;
    var c = colorId(p), pt = CAT.partes(p);
    return ok.map(function (q) {
      var s = colorId(q) === c ? 1 : 0; CAT.partes(q).forEach(function (x, i) { if (x === pt[i]) s += 2; });
      return { q: q, s: s };
    }).sort(function (a, b) { return b.s - a.s; })[0].q;
  }
  function muestrario(vars, p, alElegir, tope) {
    var ids = [], uno = {};
    vars.forEach(function (q) { var c = CAT.colorDe(q); if (c && !uno[c.id]) { uno[c.id] = c; ids.push(c.id); } });
    if (ids.length < 2) return null;
    var act = colorId(p), caja = crear('div', 'colores'), tira = crear('div', 'colores__tira');
    caja.appendChild(crear('p', 'elige__rot', 'Color: ' + (uno[act] ? uno[act].nombre : '')));
    tira.setAttribute('role', 'group'); tira.setAttribute('aria-label', 'Color');
    var ver = ids; if (tope && ids.length > tope) { ver = ids.slice(0, tope - 1); if (act && uno[act] && ver.indexOf(act) < 0) ver[ver.length - 1] = act; }
    ver.forEach(function (id) {
      var b = crear('button', 'color'); b.type = 'button'; b.title = uno[id].nombre;
      b.setAttribute('aria-label', 'Color ' + uno[id].nombre); b.setAttribute('aria-pressed', id === act ? 'true' : 'false');
      b.style.setProperty('--c', uno[id].hex);
      b.addEventListener('click', function () { if (id !== act) alElegir(conCambio(vars, p, function (q) { return colorId(q) === id; }), 'color'); });
      tira.appendChild(b);
    });
    if (ver.length < ids.length) { var mas = crear('span', 'colores__mas', '+' + (ids.length - ver.length)); mas.title = (ids.length - ver.length) + ' colores más'; tira.appendChild(mas); }
    caja.appendChild(tira);
    return caja;
  }
  // Un eje (medida, ancho, apertura…): botones si son pocos, lista desplegable si son muchos
  function eje(e, vars, p, alElegir, conRotulo, max) {
    var act = e.de(p), caja = crear('div', 'eje');
    if (e.valores.length > (max || 6)) {
      var lab = crear('label', 'eje__lista'), sel = document.createElement('select');
      lab.appendChild(crear('span', conRotulo ? 'elige__rot' : 'visually-hidden', e.nombre)); lab.appendChild(sel);
      e.valores.forEach(function (v) { var o = document.createElement('option'); o.value = v; o.textContent = v; o.selected = v === act; sel.appendChild(o); });
      sel.addEventListener('change', function () { alElegir(conCambio(vars, p, function (q) { return e.de(q) === sel.value; }), 'lista'); });
      caja.appendChild(lab);
      return caja;
    }
    if (conRotulo) caja.appendChild(crear('p', 'elige__rot', e.nombre));
    var fila = crear('div', 'eje__fila'); fila.setAttribute('role', 'group'); fila.setAttribute('aria-label', e.nombre);
    e.valores.forEach(function (v) {
      var q = conCambio(vars, p, function (x) { return e.de(x) === v; });
      var b = crear('button', 'eje__op' + (q.stock === 0 && !q.pedido ? ' eje__op--sin' : ''), v.replace(/^apertura /i, ''));
      b.type = 'button'; b.setAttribute('aria-pressed', v === act ? 'true' : 'false');
      if (q.stock === 0 && !q.pedido) b.title = 'Hoy sin stock';
      b.addEventListener('click', function () { if (v !== act) alElegir(q, 'eje'); });
      fila.appendChild(b);
    });
    caja.appendChild(fila);
    return caja;
  }
  // Mismo color que el actual: las medidas se ofrecen dentro del color elegido
  function delColor(a, p) { var c = colorId(p); return a.colores.length > 1 && !a.hermanos ? a.vars.filter(function (q) { return colorId(q) === c; }) : a.vars; }

  /* ---------- tarjeta ----------
     a: { m, vars, p (el que se muestra), colores, sub } de DONCOCO_CATALOGO.agrupar(); o: { ver(p) → enlace, abrir(a) → detalle en la misma página, claves: n,
     simple: en el inicio no se elige color ni medida en la tarjeta (va dicho en un renglón y se elige en el detalle) } */
  function tarjeta(a, o) {
    var m = a.m, el = crear('article', 'tarj');
    function pintar(foco) {
      var p = a.p, x = CAT.precioDe(p, m), variosEjes;
      el.textContent = '';
      var enlace = function (clase) {
        var l = crear('a', clase); l.href = o.ver(p);
        if (o.abrir) l.addEventListener('click', function (e) { if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return; e.preventDefault(); o.abrir(a); });
        return l;
      };
      var corte = o.simple && p.corte, foto = enlace('tarj__foto' + (p.escena && !corte ? ' tarj__foto--escena' : ''));   // en el inicio, la puerta recortada: todas las fotos quedan del mismo alto
      foto.tabIndex = -1; foto.setAttribute('aria-hidden', 'true');
      if (x.chip) foto.appendChild(crear('span', 'tarj__chip tarj__chip--' + x.tipo, x.chip));
      var pl = placa(m); if (pl) foto.appendChild(pl);
      foto.appendChild(p.foto ? imagen(IMG + (corte || p.foto), '', 400, o.ya) : crear('span', 'tarj__sinfoto', 'Foto en camino'));
      if (a.top && ['opor', 'liq'].indexOf(CAT.precioDe(a.p, a.m).tipo) < 0) foto.appendChild(crear('span', 'tarj__top', 'El más pedido'));   // campo top: el que más se factura de su familia (arreglos.py)
      el.appendChild(foto);

      var c = crear('div', 'tarj__cuerpo'), sup = crear('p', 'tarj__sup');
      sup.appendChild(crear('span', 'tarj__cat', CAT.subDe(p).nombre !== 'Otros' ? CAT.subDe(p).nombre : o.grupo ? o.grupo(a.grupo) : ''));
      var st = stock(p); if (st) sup.appendChild(st);
      c.appendChild(sup);
      var col = CAT.colorDe(p), juntos = a.colores.length > 1 && !a.hermanos;
      var h = crear('h3', 'tarj__nombre'), nl = enlace(''); nl.textContent = junto(juntos ? CAT.sinColor(p, col) : p.nombre); h.appendChild(nl); c.appendChild(h);

      var vs = delColor(a, p), ejes = CAT.ejesDe(vs); variosEjes = ejes.length > 1;
      var ofrece = [], elegirQue = [];
      if (juntos) { ofrece.push(a.colores.length + ' colores'); elegirQue.push('color'); }
      ejes.forEach(function (e) {
        var v = e.valores.map(function (x) { return x.replace(/^apertura /i, ''); });
        ofrece.push(v.length > 4 ? v.length + (e.nombre === 'Color' ? ' colores' : ' medidas') : (e.nombre === 'Apertura' ? 'apertura ' : '') + (v.length > 1 ? v.slice(0, -1).join(', ') + ' y ' + v[v.length - 1] : v[0]));
        elegirQue.push(e.nombre === 'Presentación' ? 'medida' : e.nombre.toLowerCase());
      });
      var elige = o.simple ? elegirQue.length > 0 : variosEjes;
      // lo que no se elige va siempre dicho; en el inicio, también qué color y medida es la que se ve
      var fijo = CAT.partes(p).filter(function (t) { return o.simple || !ejes.some(function (e) { return e.valores.indexOf(t) >= 0; }); });
      if (o.simple && juntos && col) fijo.unshift(col.nombre);
      if (fijo.length) { var tf = junto(fijo.join(' · ')); c.appendChild(crear('p', 'tarj__detalle', tf.charAt(0).toUpperCase() + tf.slice(1))); }
      if (elige) c.appendChild(crear('p', 'tarj__ofrece', junto('Viene en ' + ofrece.join(' · '))));
      var cambiar = function (q, que) { a.p = q; pintar(que); };
      if (juntos && !o.simple) { var mu = muestrario(a.vars, p, cambiar, 7); if (mu) c.appendChild(mu); }
      if (ejes.length === 1 && !o.simple) c.appendChild(eje(ejes[0], vs, p, cambiar, false, 4));
      var ks = o.claves ? claves(p, m, o.claves) : []; if (ks.length) c.appendChild(listaClaves(ks, 'tarj__claves'));
      c.appendChild(precio(p, m));
      if (elige) {
        var el2 = enlace('btn btn--negro btn--chico btn--sin-flecha tarj__btn'); el2.textContent = 'Elegir ' + elegirQue.slice(0, 2).join(' y '); c.appendChild(el2);
      } else c.appendChild(agregar(function () { return a.p; }, m, 'tarj__btn'));
      el.appendChild(c);
      if (foco) { var f = el.querySelector(foco === 'color' ? '.color[aria-pressed="true"]' : foco === 'lista' ? '.eje select' : '.eje__op[aria-pressed="true"]'); if (f) f.focus({ preventScroll: true }); }
    }
    pintar();
    return el;
  }

  /* ---------- renglón: para lo que todavía no tiene foto (plomería, electricidad…) ---------- */
  function renglon(a, o) {
    var m = a.m, el = crear('article', 'reng');
    function pintar(foco) {
      var p = a.p, x = CAT.precioDe(p, m);
      el.textContent = '';
      // arriba, los rótulos; abajo, siempre a la misma altura, el precio y el botón
      var rot = crear('p', 'reng__rot'); if (x.chip && x.tipo !== 'contado') rot.appendChild(crear('span', 'reng__chip reng__chip--' + x.tipo, x.chip)); if (a.top) rot.appendChild(crear('span', 'reng__top', 'El más pedido'));
      var t = crear('div', 'reng__txt'), n = crear('a', 'reng__nombre', junto(p.nombre)); n.href = o.ver(p);
      if (o.abrir) n.addEventListener('click', function (e) { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); o.abrir(a); });
      if (rot.childNodes.length) t.appendChild(rot);
      t.appendChild(n);
      var vs = delColor(a, p), ejes = CAT.ejesDe(vs), sub = crear('p', 'reng__sub'), marca = CAT.marcaVisible(m);
      if (marca) sub.appendChild(crear('span', null, marca));
      if (p.detalle && !ejes.length) sub.appendChild(crear('span', null, p.detalle));
      var st = stock(p); if (st) sub.appendChild(st);
      if (sub.childNodes.length) t.appendChild(sub);
      if (ejes.length) t.appendChild(eje(ejes[0], vs, p, function (q, que) { a.p = q; pintar(que); }, false, 6));
      el.appendChild(t);
      var pr = crear('div', 'reng__precio');
      if (x.n) { pr.appendChild(crear('p', 'd reng__num', pesos(x.n))); pr.appendChild(crear('p', 'reng__lista', 'Lista ' + pesos(x.lista))); if (CAT.arido(p)) pr.appendChild(crear('p', 'px__env', 'Envío incluido')); }
      else pr.appendChild(crear('p', 'reng__conf', 'Precio a confirmar'));
      var pie = crear('div', 'reng__pie'); pie.appendChild(pr); pie.appendChild(agregar(function () { return a.p; }, m, 'reng__btn')); el.appendChild(pie);
      if (foco) { var f = el.querySelector(foco === 'lista' ? '.eje select' : '.eje__op[aria-pressed="true"]'); if (f) f.focus({ preventScroll: true }); }
    }
    pintar();
    return el;
  }

  window.DONCOCO_TARJETA = {
    IMG: IMG, crear: crear, pesos: pesos, imagen: imagen, placa: placa, stock: stock, ficha: ficha, terminos: terminos, claves: claves, listaClaves: listaClaves, precio: precio,
    item: item, whatsapp: whatsapp, agregar: agregar, colorId: colorId, conCambio: conCambio, muestrario: muestrario, eje: eje, delColor: delColor, tarjeta: tarjeta, renglon: renglon
  };
})();
