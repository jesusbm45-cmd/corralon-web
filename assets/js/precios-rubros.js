/* ==========================================================
   Don Coco — catálogo (24/12/2026): precios.html, navidad.html y jadever.html.
   Jesús, 24/12: «que cuando uno quiera ver por ejemplo puertas pueda clasificar y ver bien la calidad… cada artículo se debe lucir».
   - Arma todo dentro de [data-catalogo]: rubros con foto, filtros al costado, orden y tarjetas grandes (tarjeta.js).
   - Sin filtros, cada rubro se recorre por familia (una fila de cada una y «Ver los N»). Con filtros, búsqueda o marca, una sola lista.
   - Filtros: familia, marca, color, medidas y aperturas (salen solas de los artículos), precio, stock y «menos».
     Un artículo con variantes queda si alguna cumple TODO, y la tarjeta muestra esa variante.
   - Lo que no tiene foto todavía va en renglones, después de las tarjetas. Nada queda afuera.
   - Solo se dibuja lo que se ve: de a PASO artículos.
   Entradas: #rubro · #marca · ?q=texto · ?fam=Familia#rubro · ?art=CÓDIGO (abre el detalle, detalle.js) · ?carrito (carrito.js) · ?informe (control interno)
   <body data-bc-marca="jadever"> deja fija una marca; <body data-bc-modo="navidad"> es navidad.html.
   Va después de catalogo.js, fichas.js, carrito.js, tarjeta.js y detalle.js, y ANTES de v3.js y buscador.js.
   ========================================================== */
(function () {
  'use strict';
  var BC = window.DONCOCO_BLACKCOCO, CAT = window.DONCOCO_CATALOGO, TAR = window.DONCOCO_TARJETA, NAV = window.DONCOCO_NAVIDAD;
  var raiz = document.querySelector('[data-catalogo]');
  if (!BC || !CAT || !TAR || !raiz) return;
  var EN_NAVIDAD = document.body.getAttribute('data-bc-modo') === 'navidad', FIJA = document.body.getAttribute('data-bc-marca');
  if (EN_NAVIDAD && NAV && !NAV.activa() && !NAV.antes()) { location.replace('precios.html' + location.search + location.hash); return; }   // desde el 27/12
  var crear = TAR.crear, normal = CAT.normal, vigente = window.DONCOCO_VIGENTE || function () { return true; };
  var PASO = 24, CELULAR = window.matchMedia('(max-width:960px)');

  /* ---------- datos ---------- */
  var marcas = BC.marcas.filter(function (m) { return vigente(m.desde || null, m.hasta || null) && (!FIJA || m.id === FIJA); });
  var arts = [], porCodigo = {};
  marcas.forEach(function (m) { CAT.agrupar(m).forEach(function (a) { a.i = arts.length; arts.push(a); a.vars.forEach(function (p) { porCodigo[p.codigo] = a; }); }); });
  var nombreGrupo = {}; BC.grupos.forEach(function (g) { nombreGrupo[g.id] = g.nombre; });
  var rubroDe = {}, RUBROS = CAT.RUBROS.map(function (r) { r.grupos.forEach(function (g) { rubroDe[g] = r.id; }); return { id: r.id, nombre: r.nombre, foto: r.foto, grupos: r.grupos, arts: [] }; });
  arts.forEach(function (a) {
    a.rubro = rubroDe[a.grupo] || 'otros';
    a.fam = a.sub.nombre && a.sub.nombre !== 'Otros' ? a.sub.nombre : (nombreGrupo[a.grupo] || 'Otros');
    a.texto = normal(a.vars.map(function (p) { return p.nombre + ' ' + (p.detalle || '') + ' ' + p.codigo; }).join(' ') + ' ' + CAT.marcaVisible(a.m) + ' ' + a.sub.nombre + ' ' + (nombreGrupo[a.grupo] || ''));
  });
  if (arts.some(function (a) { return a.rubro === 'otros'; })) RUBROS.push({ id: 'otros', nombre: 'Otros', grupos: [], arts: [] });
  RUBROS.forEach(function (r) { r.arts = arts.filter(function (a) { return a.rubro === r.id; }); });
  function esOpor(p) { return p.oportunidad && p.stock !== 0; }
  function esNav(p, m) { return CAT.precioDe(p, m).tipo === 'nav'; }
  // Los que se juntan de todos los rubros: Oportunidades y, en navidad.html, Precio de Navidad
  var opor = arts.filter(function (a) { return a.vars.some(esOpor); }).sort(function (x, y) { return ordenOpor(x) - ordenOpor(y); });
  function ordenOpor(a) { return Math.min.apply(null, a.vars.filter(esOpor).map(function (p) { return p.oportunidad_orden || 999; })); }
  if (opor.length && !FIJA) RUBROS.unshift({ id: 'oportunidades', nombre: 'Oportunidades', grande: '25%', arts: opor, solo: function (p) { return esOpor(p); } });
  // Liquidación (Jesús, 29/12: «va con el descuento común», «en otra sección»): precio de contado, hasta agotar stock
  function esLiq(p, m) { return p.stock !== 0 && CAT.precioDe(p, m).tipo === 'liq'; }
  var liqs = arts.filter(function (a) { return a.vars.some(function (p) { return esLiq(p, a.m); }); });
  var fotoLiq = ''; liqs.some(function (a) { return a.vars.some(function (p) { return esLiq(p, a.m) && p.foto && (fotoLiq = TAR.IMG + p.foto); }); });
  if (liqs.length && !FIJA) RUBROS.splice(opor.length ? 1 : 0, 0, { id: 'liquidacion', nombre: 'Liquidación', foto: fotoLiq, arts: liqs, solo: function (p, m) { return esLiq(p, m); } });
  if (EN_NAVIDAD && NAV && NAV.activa()) {
    var navs = arts.filter(function (a) { return a.vars.some(function (p) { return esNav(p, a.m); }); });
    if (navs.length) RUBROS.unshift({ id: 'precio-de-navidad', nombre: 'Precio de Navidad', grande: '23%', arts: navs, solo: function (p, m) { return esNav(p, m); } });
  }
  RUBROS = RUBROS.filter(function (r) { return r.arts.length; });

  // Orden de las familias de obra: primero lo que más se pide. Las demás, por catalogo.js (SUBS) y después como vienen.
  var ORDEN_FAM = ['Cemento, cal y mezclas', 'Pegamentos y pastinas', 'Hidrófugos y aditivos', 'Ladrillos y ladrillones', 'Viguetas y bovedillas', 'Hierro ADN', 'Mallas', 'Perfiles C', 'Caños estructurales', 'Ángulos y planchuelas', 'Hierro liso', 'Chapas', 'Cumbreras', 'Clavos y alambres',
    'Placas de yeso', 'Perfiles', 'Masillas y cintas', 'Cables', 'Llaves, tomas y módulos', 'Térmicas, disyuntores y jabalinas', 'Lámparas y tubos LED', 'Plafones y apliques', 'Tortugas y proyectores', 'Cajas y tapas', 'Cablecanal y caños',
    'Fusión H3', 'Tubofusión', 'Roscado IPS', 'Desagüe tipo Awaduct', 'Desagüe PVC blanco', 'Desagüe Duratop', 'Sifones y sopapas', 'Epoxi', 'Fusiogas', 'Vantec', 'Flexibles, llaves y reguladores'];
  Object.keys(CAT.SUBS).forEach(function (g) { CAT.SUBS[g].forEach(function (x) { if (ORDEN_FAM.indexOf(x[1]) < 0) ORDEN_FAM.push(x[1]); }); });
  function posFam(f) { var i = ORDEN_FAM.indexOf(f); return i < 0 ? 900 : i; }

  /* ---------- estado ---------- */
  var S = { rubro: null, marca: null, q: '', f: {}, orden: 'rec', limite: PASO };
  function base() {
    if (S.q) { var ps = CAT.palabras(S.q); return arts.filter(function (a) { return ps.every(function (w) { return CAT.equivale(a.texto, w); }); }); }
    if (S.marca) return arts.filter(function (a) { return a.m === S.marca; });
    return S.rubro.arts;
  }
  function solo(a) { return !S.q && !S.marca && S.rubro && S.rubro.solo ? a.vars.filter(function (p) { return S.rubro.solo(p, a.m); }) : a.vars; }

  /* ---------- filtros ----------
     Cada filtro: { id, nombre, tipo: 'uno' | 'varios' | 'color', de(p, a) → valor o lista de valores, texto(v), orden } */
  function numero(t) { var m = String(t).replace(/\./g, '').replace(',', '.').match(/-?\d+(\.\d+)?/); return m ? parseFloat(m[0]) : 1e9; }
  function tramos(as) {   // tres o cuatro tramos de precio con números redondos
    var ns = []; as.forEach(function (a) { solo(a).forEach(function (p) { var n = CAT.precioDe(p, a.m).n; if (n) ns.push(n); }); });
    if (ns.length < 8) return null; ns.sort(function (x, y) { return x - y; });
    if (ns[ns.length - 1] / ns[0] < 1.6) return null;
    var red = function (n) { var e = Math.pow(10, Math.floor(Math.log(n) / Math.LN10)), k = n / e; return (k < 1.5 ? 1 : k < 2.25 ? 2 : k < 3.5 ? 3 : k < 7 ? 5 : 10) * e; };
    var c = []; [0.25, 0.5, 0.75].forEach(function (q) { var r = red(ns[Math.floor(ns.length * q)]); if (c.indexOf(r) < 0 && r > ns[0] && r < ns[ns.length - 1]) c.push(r); });
    return c.length ? c.sort(function (x, y) { return x - y; }) : null;
  }
  function filtrosDe(as) {
    var fs = [], ejes = {}, col = {}, total = as.length;
    if (S.q) fs.push({ id: 'rubro', nombre: 'Rubro', tipo: 'uno', de: function (p, a) { return a.rubro; }, texto: function (v) { return (RUBROS.filter(function (r) { return r.id === v; })[0] || { nombre: 'Otros' }).nombre; } });
    else fs.push({ id: 'fam', nombre: S.marca || S.rubro.solo ? 'Qué es' : 'Familia', tipo: 'uno', de: function (p, a) { return a.fam; }, orden: function (x, y) { return posFam(x) - posFam(y); } });
    if (!FIJA && !S.marca) fs.push({ id: 'marca', nombre: 'Marca', tipo: 'varios', de: function (p, a) { return CAT.marcaVisible(a.m) || null; }, orden: function (x, y) { return x.localeCompare(y, 'es'); } });
    as.forEach(function (a) {
      var vistos = {};
      solo(a).forEach(function (p) { var c = CAT.colorDe(p); if (c) col[c.id] = c; });
      // medidas y aperturas: por artículo con variantes y por el detalle suelto
      CAT.ejesDe(a.vars).forEach(function (e) { vistos[e.nombre] = 1; var x = ejes[e.nombre] = ejes[e.nombre] || { n: 0, v: {} }; x.n++; e.valores.forEach(function (v) { x.v[v] = 1; }); });
    });
    if (Object.keys(col).length > 1) fs.push({ id: 'color', nombre: 'Color', tipo: 'color', de: function (p) { var c = CAT.colorDe(p); return c ? c.id : null; }, texto: function (v) { return col[v] ? col[v].nombre.charAt(0).toUpperCase() + col[v].nombre.slice(1) : v; }, hex: function (v) { return col[v] ? col[v].hex : '#ccc'; } });
    Object.keys(ejes).forEach(function (n) {
      var vals = Object.keys(ejes[n].v);
      if (vals.length < 2 || vals.length > (S.f.fam && S.f.fam.length ? 40 : 14) || ejes[n].n < Math.max(2, total * 0.12)) return;
      fs.push({ id: 'eje:' + n, nombre: n, tipo: 'varios', corto: true, de: function (p) { return CAT.partes(p).filter(function (t) { return ejes[n].v[t]; }); }, texto: function (v) { return v.replace(/^apertura /i, '').replace(/^./, function (c) { return c.toUpperCase(); }); }, orden: function (x, y) { return numero(x) - numero(y) || x.localeCompare(y, 'es'); } });
    });
    var t = tramos(as);
    if (t) fs.push({ id: 'precio', nombre: 'Precio', tipo: 'uno', de: function (p, a) { var n = CAT.precioDe(p, a.m).n; if (!n) return null; var i = 0; while (i < t.length && n > t[i]) i++; return String(i); },
      texto: function (v) { v = +v; return v === 0 ? 'Hasta ' + TAR.pesos(t[0]) : v === t.length ? 'Más de ' + TAR.pesos(t[v - 1]) : TAR.pesos(t[v - 1]) + ' a ' + TAR.pesos(t[v]); }, orden: function (x, y) { return x - y; } });
    fs.push({ id: 'stock', nombre: 'Disponibilidad', tipo: 'uno', de: function (p) { return p.pedido ? 'p' : p.stock > 0 ? 's' : p.stock === 0 ? 'n' : null; }, texto: function (v) { return { s: 'En stock', n: 'Sin stock hoy', p: 'A pedido' }[v]; }, orden: function (x, y) { return 'snp'.indexOf(x) - 'snp'.indexOf(y); } });
    fs.push({ id: 'menos', nombre: 'Con menos', tipo: 'uno', de: function (p, a) { var x = CAT.precioDe(p, a.m).tipo; return x === 'nav' || x === 'opor' || x === 'liq' ? x : null; }, texto: function (v) { return { nav: '23% menos (Navidad)', opor: '25% menos (Oportunidad)', liq: 'Liquidación' }[v]; } });
    return fs;
  }
  function cumple(f, p, a) {
    var s = S.f[f.id]; if (!s || !s.length) return true;
    var v = f.de(p, a); if (v == null) return false;
    v = Array.isArray(v) ? v : [v];
    return f.todos ? s.every(function (x) { return v.indexOf(x) >= 0; }) : s.some(function (x) { return v.indexOf(x) >= 0; });
  }
  // La mejor variante de un artículo que pasa todos los filtros (menos uno, para contar); null si no hay
  function pasa(a, fs, menos) {
    var ok = solo(a).filter(function (p) { return fs.every(function (f) { return f === menos || cumple(f, p, a); }); });
    if (!ok.length) return null;
    if (S.q) { var ps = CAT.palabras(S.q), ex = ok.filter(function (p) { var t = normal(p.nombre + ' ' + (p.detalle || '') + ' ' + p.codigo + ' ' + a.m.nombre + ' ' + a.sub.nombre); return ps.every(function (w) { return CAT.equivale(t, w); }); }); if (ex.length) ok = ex; }
    if (ok.indexOf(a.pref) >= 0) return a.pref;
    return ok.filter(function (p) { return p.stock !== 0 && p.foto; })[0] || ok.filter(function (p) { return p.stock !== 0; })[0] || ok[0];
  }

  /* ---------- orden ---------- */
  function puntos(a, p) {
    var s = 0; if (p.foto) s += 40; if (CAT.precioDe(p, a.m).n) s += 20; if (p.pedido) s -= 6; else if (p.stock !== 0) s += 12;
    if (p.vidriera != null) s += 4; if (p.destacado != null) s += 3;
    s += a.v * 1.5; if (a.top) s += 6;   // lo que más se pide, primero
    return s;
  }
  function parecido(a, p) {
    var n = ' ' + normal(p.nombre), s = puntos(a, p) / 8 + (p.sub === 'Áridos' && CAT.palabras(S.q).some(function (w) { return n.indexOf(' ' + w) >= 0; }) ? 16 : 0);   // «arena» es el material antes que el color
    CAT.palabras(S.q).forEach(function (w, i) { s += n.indexOf(' ' + w) === 0 && i === 0 ? 12 : n.indexOf(' ' + w) >= 0 ? 8 : n.indexOf(w) >= 0 ? 5 : 0; });
    return s;
  }
  // Oportunidades y Precio de Navidad juntan todos los rubros: se muestran de a uno por familia, para que en la primera pantalla haya de todo
  // y en Oportunidades y Liquidación va primero lo que tiene foto y vale más: un tarugo de $13 no abre la sección (29/12)
  function peso(a) { return S.rubro.id !== 'oportunidades' && S.rubro.id !== 'liquidacion' ? puntos(a, a.p) : (a.p.foto ? 100 : 0) + 10 * Math.log(Math.max(1, CAT.precioDe(a.p, a.m).n)) / Math.LN10; }
  function mezclar(l) {
    var g = {}, orden = [];
    l.forEach(function (a) { var k = a.fam; if (!g[k]) { g[k] = []; orden.push(k); } g[k].push(a); });
    orden.forEach(function (k) { g[k].sort(function (x, y) { return peso(y) - peso(x) || x.i - y.i; }); });
    orden.sort(function (x, y) { return peso(g[y][0]) - peso(g[x][0]); });
    // dos familias del mismo rubro no van seguidas
    var fila = [], resto = orden.slice(); while (resto.length) { var ult = fila.length ? g[fila[fila.length - 1]][0].rubro : '', i = 0; while (i < resto.length && g[resto[i]][0].rubro === ult) i++; fila.push(resto.splice(i < resto.length ? i : 0, 1)[0]); }
    var o = []; for (var n = 0; o.length < l.length; n++) fila.forEach(function (k) { if (g[k][n]) o.push(g[k][n]); });
    return o;
  }
  function ordenar(l) {
    var pr = function (x) { return CAT.precioDe(x.p, x.m).n || 1e12; };
    if (S.orden === 'menor') return l.sort(function (x, y) { return pr(x) - pr(y); });
    if (S.orden === 'mayor') return l.sort(function (x, y) { return (pr(y) === 1e12 ? -1 : pr(y)) - (pr(x) === 1e12 ? -1 : pr(x)); });
    if (S.q) return l.map(function (a) { return { a: a, s: parecido(a, a.p) }; }).sort(function (x, y) { return y.s - x.s || x.a.i - y.a.i; }).map(function (x) { return x.a; });
    if (S.rubro && S.rubro.solo && !S.marca) return mezclar(l);
    return l.map(function (a) { return { a: a, s: puntos(a, a.p) }; }).sort(function (x, y) { return y.s - x.s || x.a.i - y.a.i; }).map(function (x) { return x.a; });
  }

  /* ---------- armazón ---------- */
  var seo = raiz.querySelector('[data-seo-lista]'); if (seo) seo.remove();
  raiz.textContent = '';
  var opts = { ver: function (p) { return location.pathname.split('/').pop() + '?art=' + encodeURIComponent(p.codigo); }, abrir: abrir, grupo: function (g) { return nombreGrupo[g] || ''; }, claves: 3 };
  function abrir(a) { if (window.DONCOCO_DETALLE) window.DONCOCO_DETALLE.abrir(a, { arts: arts, porCodigo: porCodigo, ver: opts.ver, grupo: opts.grupo }); }

  var tira = crear('ul', 'tira'), selR = crear('div', 'tira-sel');
  if (!FIJA) {
    tira.setAttribute('aria-label', 'Rubros');
    RUBROS.forEach(function (r) {
      var li = crear('li'), b = crear('a', 'tira__op' + (r.grande ? ' tira__op--menos' : '') + (r.id === 'liquidacion' ? ' tira__op--liq' : '')); b.href = '#' + r.id; b.setAttribute('data-rubro', r.id);
      if (r.foto) { var im = TAR.imagen(r.foto, '', 44, true); b.appendChild(im); } else b.appendChild(crear('strong', 'd', r.grande || '+'));
      b.appendChild(crear('span', null, r.nombre));
      b.addEventListener('click', function (e) { if (e.ctrlKey || e.metaKey) return; e.preventDefault(); irRubro(r.id); });
      li.appendChild(b); tira.appendChild(li);
    });
    var lab = crear('label', null, 'Rubro'), selRub = document.createElement('select'); lab.htmlFor = selRub.id = 'rubro-sel';
    RUBROS.forEach(function (r) { var o = crear('option', null, r.nombre); o.value = r.id; selRub.appendChild(o); });
    selRub.addEventListener('change', function () { irRubro(selRub.value); });
    selR.appendChild(lab); selR.appendChild(selRub);
    raiz.appendChild(tira); raiz.appendChild(selR);
  }
  var panel = crear('div', 'cat'); panel.id = 'marca-panel'; raiz.appendChild(panel);
  var cab = crear('header', 'cat__cab'), cabTx = crear('div', 'cat__cabtx'), titulo = crear('h2', 'd cat__titulo'), cuenta = crear('p', 'cat__cuenta'), cabFoto = crear('div', 'cat__foto');
  titulo.id = 'titulo-marca'; titulo.setAttribute('data-bc-titulo', ''); cuenta.setAttribute('data-bc-contador', ''); cuenta.setAttribute('aria-live', 'polite');
  cabTx.appendChild(titulo); cabTx.appendChild(cuenta); cab.appendChild(cabTx); cab.appendChild(cabFoto); panel.appendChild(cab);
  if (FIJA) cab.hidden = true;   // jadever.html ya tiene su portada
  var cuerpo = crear('div', 'cat__cuerpo'), lado = crear('aside', 'cat__lado'), col = crear('div', 'cat__col'); lado.setAttribute('aria-label', 'Filtros');
  cuerpo.appendChild(lado); cuerpo.appendChild(col); panel.appendChild(cuerpo);
  var barra = crear('div', 'cat__barra'), bFiltrar = crear('button', 'btn btn--linea btn--chico btn--sin-flecha cat__filtrar', 'Filtrar'), puestos = crear('div', 'puestos'), ordLab = crear('label', 'cat__orden', 'Ordenar'), ord = document.createElement('select');
  bFiltrar.type = 'button';
  [['rec', 'Recomendados'], ['menor', 'Menor precio'], ['mayor', 'Mayor precio']].forEach(function (o) { var x = crear('option', null, o[1]); x.value = o[0]; ord.appendChild(x); });
  ord.id = 'orden'; ordLab.htmlFor = 'orden'; ordLab.appendChild(ord);
  ord.addEventListener('change', function () { S.orden = ord.value; S.limite = PASO; pintar(); });
  barra.appendChild(bFiltrar); barra.appendChild(puestos); barra.appendChild(ordLab); col.appendChild(barra);
  var lista = crear('div', 'cat__lista'); lista.setAttribute('data-bc-lista', ''); col.appendChild(lista);
  var mas = crear('button', 'btn btn--linea btn--sin-flecha ver-mas', 'Ver más'); mas.type = 'button'; col.appendChild(mas);
  var nota = crear('p', 'nota cat__nota'); col.appendChild(nota);
  nota.textContent = (NAV && NAV.activa() ? 'Lo que dice «23% menos» lleva el Precio de Navidad hasta el 26/12, sobre el precio de lista. ' : '') + 'Precio grande: contado o transferencia. Cuotas con Mercado Pago sobre el precio de lista. Los precios pueden cambiar sin aviso y dependen del stock.';
  mas.addEventListener('click', function () { var n = lista.querySelectorAll('.tarj,.reng').length; S.limite += PASO; pintar(true); var x = lista.querySelectorAll('.tarj,.reng')[n], l = x && x.querySelector('a[href]:not([tabindex="-1"])'); if (l) l.focus({ preventScroll: true }); });

  // En el celular los filtros se abren en una hoja
  var hoja = crear('dialog', 'hoja'); hoja.setAttribute('aria-label', 'Filtros'); document.body.appendChild(hoja);
  bFiltrar.addEventListener('click', function () { hoja.textContent = ''; pintarHoja(); if (window.DONCOCO_CAPA) window.DONCOCO_CAPA.abrir(hoja); else hoja.showModal(); });
  hoja.addEventListener('click', function (e) { if (e.target === hoja) hoja.close(); });
  function pintarHoja() {
    var y = hoja.querySelector('.hoja__cuerpo') ? hoja.querySelector('.hoja__cuerpo').scrollTop : 0; hoja.textContent = '';
    var c = crear('div', 'hoja__cab'), x = crear('button', 'capa__cerrar', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Cerrar los filtros'); x.addEventListener('click', function () { hoja.close(); });
    c.appendChild(crear('p', 'd hoja__tit', 'Filtrar')); c.appendChild(x); hoja.appendChild(c);
    var b = crear('div', 'hoja__cuerpo'); armarFiltros(b); hoja.appendChild(b); b.scrollTop = y;
    var p = crear('div', 'hoja__pie'), v = crear('button', 'btn btn--amarillo btn--sin-flecha', visibles.length === 1 ? 'Ver 1 artículo' : 'Ver ' + visibles.length + ' artículos'); v.type = 'button'; v.addEventListener('click', function () { hoja.close(); });
    p.appendChild(v); hoja.appendChild(p);
  }

  /* ---------- dibujar ---------- */
  var FS = [], visibles = [];
  function alternar(f, v) {
    var s = S.f[f.id] || [];
    if (f.tipo === 'uno') S.f[f.id] = s.indexOf(v) >= 0 ? [] : [v];
    else S.f[f.id] = s.indexOf(v) >= 0 ? s.filter(function (x) { return x !== v; }) : s.concat([v]);
    S.limite = PASO; pintar();
    if (hoja.open) pintarHoja();
  }
  function hayFiltros() { return Object.keys(S.f).some(function (k) { return S.f[k] && S.f[k].length; }); }
  function armarFiltros(donde) {
    var as = base();
    FS.forEach(function (f) {
      var n = {}, ord_ = [];
      as.forEach(function (a) {
        var vis = {};
        solo(a).forEach(function (p) {
          if (!FS.every(function (g) { return g === f || cumple(g, p, a); })) return;
          var v = f.de(p, a); if (v == null) return; (Array.isArray(v) ? v : [v]).forEach(function (x) { vis[x] = 1; });
        });
        Object.keys(vis).forEach(function (v) { if (!n[v]) { n[v] = 0; ord_.push(v); } n[v]++; });
      });
      var sel = S.f[f.id] || []; sel.forEach(function (v) { if (!n[v]) { n[v] = 0; ord_.push(v); } });
      if (ord_.length < 2 && !sel.length && f.id !== 'menos') return;
      if (!ord_.length) return;
      if (f.orden) ord_.sort(f.orden);
      var caja = crear('fieldset', 'filtro filtro--' + f.id.split(':')[0]); caja.appendChild(crear('legend', 'filtro__tit', f.nombre));
      var ul = crear('div', f.tipo === 'color' ? 'filtro__colores' : f.corto ? 'filtro__cortos' : 'filtro__lista'), tope = f.tipo === 'color' || f.corto ? 99 : f.id === 'fam' || f.id === 'rubro' ? 16 : 8, abierto = S.abiertos && S.abiertos[f.id];
      // con muchas marcas, primero las que más artículos tienen
      if (!abierto && ord_.length > tope + 1) ord_ = ord_.slice().sort(function (x, y) { return (sel.indexOf(y) >= 0) - (sel.indexOf(x) >= 0) || n[y] - n[x]; }).slice(0, tope).sort(f.orden || function () { return 0; });
      ord_.forEach(function (v) {
        var act = sel.indexOf(v) >= 0, tx = f.texto ? f.texto(v) : v, b = crear('button', f.tipo === 'color' ? 'filtro__color' : 'filtro__op'); b.type = 'button'; b.setAttribute('aria-pressed', act ? 'true' : 'false');
        if (f.tipo === 'color') { var pt = crear('i'); pt.style.setProperty('--c', f.hex(v)); b.appendChild(pt); b.appendChild(crear('span', null, tx)); }
        else { b.appendChild(crear('span', null, tx)); if (!f.corto) b.appendChild(crear('em', null, String(n[v]))); }
        b.addEventListener('click', function () { alternar(f, v); });
        ul.appendChild(b);
      });
      caja.appendChild(ul);
      var todas = Object.keys(n).length;
      if (todas > ord_.length || abierto) { var m = crear('button', 'filtro__mas', abierto ? 'Ver menos' : 'Ver las ' + todas); m.type = 'button'; m.addEventListener('click', function () { S.abiertos = S.abiertos || {}; S.abiertos[f.id] = !abierto; if (hoja.open) pintarHoja(); pintarLado(); }); caja.appendChild(m); }
      donde.appendChild(caja);
    });
  }
  function pintarLado() { lado.textContent = ''; if (!CELULAR.matches) armarFiltros(lado); }
  if (CELULAR.addEventListener) CELULAR.addEventListener('change', pintarLado);

  function grilla(as) { var g = crear('div', 'tarjs'); as.forEach(function (a) { g.appendChild(TAR.tarjeta(a, opts)); }); return g; }
  function renglones(as) { var g = crear('div', 'rengs'); as.forEach(function (a) { g.appendChild(TAR.renglon(a, opts)); }); return g; }
  function columnas() { var g = crear('div', 'tarjs'); lista.appendChild(g); var n = getComputedStyle(g).gridTemplateColumns.split(' ').length; g.remove(); return Math.max(2, n); }

  function pintar(sigue) {
    var as = base(); FS = filtrosDe(as);
    visibles = []; as.forEach(function (a) { var p = pasa(a, FS); if (p) { a.p = p; visibles.push(a); } });
    visibles = ordenar(visibles);
    // encabezado
    titulo.textContent = S.q ? 'Resultados de «' + S.q + '»' : S.marca ? (FIJA ? 'Herramientas ' + S.marca.nombre : S.marca.nombre) : S.rubro.nombre;
    cab.classList.toggle('cat__cab--liq', !S.q && !S.marca && S.rubro.id === 'liquidacion');
    // el mismo número que suman las familias del costado; aparte, cuántos son con cada medida y color
    var nv = visibles.length, nt = visibles.reduce(function (n, a) { return n + solo(a).length; }, 0);
    cuenta.textContent = '';
    var tipos = { nav: 0, opor: 0 }, tot = 0; as.forEach(function (a) { solo(a).forEach(function (p) { tot++; var t = CAT.precioDe(p, a.m).tipo; if (tipos[t] != null) tipos[t]++; }); });
    var menos = tipos.opor === tot ? '25% menos sobre lista' : tipos.nav === tot ? '23% menos sobre lista' : tipos.nav >= tot * 0.25 ? 'Hasta 23% menos' : tipos.opor >= tot * 0.25 ? 'Hasta 25% menos' : '';
    if (menos && !S.q && tot) cuenta.appendChild(crear('span', 'cat__menos', menos));
    cuenta.appendChild(crear('span', null, nv ? nv + (nv === 1 ? ' artículo' : ' artículos') + (nt > nv && !hayFiltros() && !S.q ? ', ' + nt + ' contando medidas y colores' : '') : 'Sin resultados'));
    if (S.q || (S.marca && !FIJA)) { var q = crear('button', 'cat__quitar', S.q ? 'Quitar la búsqueda' : 'Ver todos los rubros'); q.type = 'button'; q.setAttribute('data-bc-quitar', ''); q.addEventListener('click', function () { var i = document.getElementById('busca'); if (i) i.value = ''; irRubro(S.rubro ? S.rubro.id : RUBROS[0].id); }); cuenta.appendChild(q); }
    cabFoto.textContent = ''; var pl = S.marca && !FIJA ? TAR.placa(S.marca) : null;
    if (pl) cabFoto.appendChild(pl); else if (!S.q && S.rubro && S.rubro.foto && !S.marca) cabFoto.appendChild(TAR.imagen(S.rubro.foto, '', 240, true));
    cabFoto.hidden = !cabFoto.firstChild; cabFoto.classList.toggle('cat__foto--logo', !!pl);
    // rubro elegido
    Array.prototype.forEach.call(tira.querySelectorAll('[data-rubro]'), function (b) { if (!S.q && !S.marca && b.getAttribute('data-rubro') === S.rubro.id) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    if (!FIJA) { var sr = selR.querySelector('select'); if (S.rubro) sr.value = S.rubro.id; }
    // filtros puestos
    puestos.textContent = ''; var np = 0;
    FS.forEach(function (f) { (S.f[f.id] || []).forEach(function (v) { np++; var b = crear('button', 'puesto', f.texto ? f.texto(v) : v); b.type = 'button'; b.setAttribute('aria-label', 'Quitar el filtro ' + (f.texto ? f.texto(v) : v)); b.addEventListener('click', function () { alternar(f, v); }); puestos.appendChild(b); }); });
    if (np > 1) { var t = crear('button', 'puestos__todo', 'Quitar todos'); t.type = 'button'; t.addEventListener('click', function () { S.f = {}; S.limite = PASO; pintar(); }); puestos.appendChild(t); }
    bFiltrar.textContent = np ? 'Filtrar (' + np + ')' : 'Filtrar';
    pintarLado();
    // lista
    lista.textContent = '';
    if (!visibles.length) {
      var no = crear('div', 'cat__nada'); no.appendChild(crear('p', 'd', hayFiltros() ? 'No hay artículos con esos filtros' : 'No lo encontramos en la web'));
      no.appendChild(crear('p', null, hayFiltros() ? 'Quitá alguno para ver más.' : 'Consultá disponibilidad por WhatsApp.'));
      if (hayFiltros()) { var qb = crear('button', 'btn btn--negro btn--chico btn--sin-flecha', 'Quitar los filtros'); qb.type = 'button'; qb.addEventListener('click', function () { S.f = {}; pintar(); }); no.appendChild(qb); }
      else { var w = crear('a', 'btn btn--negro btn--chico', 'Preguntar por WhatsApp'), n_ = null; try { n_ = sessionStorage.getItem('doncoco-wa'); } catch (e) {} w.href = 'https://wa.me/' + (n_ || '5493874742440') + '?text=' + encodeURIComponent('Hola Don Coco, ¿tienen ' + S.q + '?'); no.appendChild(w); }
      lista.appendChild(no); mas.hidden = true; return;
    }
    var fams = [], porF = {};
    visibles.forEach(function (a) { if (!porF[a.fam]) { porF[a.fam] = []; fams.push(a.fam); } porF[a.fam].push(a); });
    if (!S.q && !hayFiltros() && S.orden === 'rec' && fams.length > 1 && !(S.rubro && S.rubro.solo && !S.marca)) {
      // recorrido por familia: una fila de tarjetas (dos si son pocas familias) y, si no hay foto, renglones
      fams.sort(function (x, y) { return posFam(x) - posFam(y); });
      var cols = columnas(), porFila = visibles.length <= 30 ? 99 : cols * (fams.length < 4 ? 2 : 1); if (cols === 2 && porFila < 4) porFila = 4;
      fams.forEach(function (n) {
        var l = porF[n], con = l.filter(function (a) { return a.p.foto; }), sin = l.filter(function (a) { return !a.p.foto; });
        var ver = con.slice(0, porFila), rs = sin.slice(0, porFila === 99 ? 99 : ver.length ? (con.length > porFila ? 0 : 4) : 6), sec = crear('section', 'fam'), c = crear('header', 'fam__cab'), h = crear('h3', 'd fam__tit', n);
        c.appendChild(h);
        var quedan = l.length - ver.length - rs.length;
        if (quedan > 0) { var b = crear('button', 'fam__ver', 'Ver los ' + l.length); b.type = 'button'; b.setAttribute('aria-label', 'Ver los ' + l.length + ' de ' + n); b.addEventListener('click', function () { S.f.fam = [n]; S.limite = PASO; pintar(); arriba(); }); c.appendChild(b); }
        sec.appendChild(c);
        if (ver.length) sec.appendChild(grilla(ver));
        if (rs.length) sec.appendChild(renglones(rs));
        lista.appendChild(sec);
      });
      mas.hidden = true;
      return;
    }
    // Buscando, si lo que mejor responde no tiene foto va primero igual («arena» no arranca con una pastina)
    var pri = []; if (S.q && S.orden === 'rec') while (pri.length < Math.min(8, visibles.length) && !visibles[pri.length].p.foto) pri.push(visibles[pri.length]);
    if (pri.length) { lista.appendChild(renglones(pri)); visibles = visibles.slice(pri.length); }
    var conF = visibles.filter(function (a) { return a.p.foto; }), sinF = visibles.filter(function (a) { return !a.p.foto; });
    var c1 = conF.slice(0, S.limite), r1 = sinF.slice(0, Math.max(0, S.limite - c1.length));
    if (c1.length) lista.appendChild(grilla(c1));
    if (r1.length) { if (c1.length) lista.appendChild(crear('h3', 'cat__sinfoto', 'Más artículos')); lista.appendChild(renglones(r1)); }
    var faltan = visibles.length - c1.length - r1.length;
    mas.hidden = faltan <= 0; mas.textContent = 'Ver más (' + faltan + ')';
  }
  function arriba() { var y = panel.getBoundingClientRect().top + scrollY - 132; if (scrollY > y) window.scrollTo({ top: y, behavior: 'instant' }); }

  /* ---------- entradas ---------- */
  function ponerUrl(params, ancla) {
    var previa = (location.search.match(/[?&](previa=[\d-]+)/) || [])[1], q = [previa, params].filter(Boolean).join('&');
    try { history.replaceState(history.state, '', location.pathname + (q ? '?' + q : '') + (ancla ? '#' + ancla : '')); } catch (e) {}
  }
  function limpiar() { S.f = {}; S.orden = 'rec'; ord.value = 'rec'; S.limite = PASO; S.abiertos = {}; }
  function rubroPor(id) { return RUBROS.filter(function (r) { return r.id === id; })[0]; }
  function irRubro(id) {
    limpiar(); S.q = ''; S.marca = FIJA ? marcas[0] : null; S.rubro = rubroPor(id) || RUBROS[0];
    var h = document.getElementById('busca'); if (h) h.value = '';
    ponerUrl('', FIJA ? '' : S.rubro.id); pintar(); arriba();
  }
  function buscarTexto(t) {   // lo usa buscador.js cuando ya estamos en esta página
    if (!t) { irRubro(S.rubro ? S.rubro.id : ''); return; }
    limpiar(); S.q = t; S.marca = null; ponerUrl('q=' + encodeURIComponent(t), ''); pintar();
    var y = panel.getBoundingClientRect().top + scrollY - 132; window.scrollTo({ top: y, behavior: 'instant' });
  }
  if (!FIJA) window.DONCOCO_LISTA = { buscar: buscarTexto, ver: function (cod) { var a = porCodigo[cod]; if (a) { a.p = a.vars.filter(function (p) { return p.codigo === cod; })[0]; abrir(a); } else location.href = 'precios.html?art=' + encodeURIComponent(cod); }, arts: arts, rubros: RUBROS };

  function desdeAncla() {
    var id = decodeURIComponent((location.hash || '').slice(1));
    limpiar(); S.q = '';
    if (FIJA) { S.marca = marcas[0]; S.rubro = null; pintar(); return false; }
    var m = marcas.filter(function (x) { return x.id === id; })[0], r = rubroPor(id);
    S.marca = m || null; S.rubro = r || (m ? RUBROS.filter(function (x) { return !x.solo && x.arts.some(function (a) { return a.m === m; }); })[0] : null) || RUBROS[0];
    pintar();
    return !!(m || r);
  }
  // ?fam=Chapas#hierros abre el rubro con esa familia elegida (lo usan las páginas de rubro)
  function famDeUrl() { var f = (location.search.match(/[?&]fam=([^&]+)/) || [])[1]; if (!f || S.q || !S.rubro) return; try { f = decodeURIComponent(f.replace(/\+/g, ' ')); } catch (e) { return; } if (S.rubro.arts.some(function (a) { return a.fam === f; })) { S.f.fam = [f]; pintar(); } }
  function bajar() { var d = document.getElementById('precios'); if (d) window.scrollTo({ top: d.getBoundingClientRect().top + scrollY - 124, behavior: 'instant' }); }
  var texto = (location.search.match(/[?&]q=([^&]*)/) || [])[1], art = (location.search.match(/[?&]art=([^&]+)/) || [])[1], codigo = '';
  if (art) { try { codigo = decodeURIComponent(art); } catch (e) {} }
  if (texto && !FIJA) {
    try { texto = decodeURIComponent(texto.replace(/\+/g, ' ')); } catch (e) {}
    S.rubro = RUBROS[0]; S.q = texto; pintar(); window.addEventListener('load', bajar);
  } else if (codigo && porCodigo[codigo] && !location.hash && !FIJA) {   // enlace a un artículo: atrás queda su rubro
    var aa = porCodigo[codigo]; S.rubro = rubroPor(aa.rubro) || RUBROS[0]; pintar();
  } else { var hayAncla = desdeAncla(); famDeUrl(); if (hayAncla) window.addEventListener('load', bajar); }
  window.addEventListener('hashchange', function () { if (desdeAncla()) bajar(); });
  if (codigo && porCodigo[codigo]) {
    var ap = porCodigo[codigo]; ap.p = ap.vars.filter(function (p) { return p.codigo === codigo; })[0];
    ponerUrl('', location.hash.slice(1) || (FIJA ? '' : S.rubro.id));
    setTimeout(function () { abrir(ap); }, 0);
  }
  var totalArts = arts.reduce(function (n, a) { return n + a.vars.filter(function (p) { return CAT.precioDe(p, a.m).n; }).length; }, 0);   // los que tienen precio
  Array.prototype.forEach.call(document.querySelectorAll('[data-bc-total]'), function (el) { el.textContent = String(totalArts).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); });

  /* ---------- ?informe: control interno ---------- */
  if (/[?&]informe/.test(location.search)) {
    var pre = crear('pre', 'informe'), L = ['Artículos: ' + arts.length + ' (con precio, contando variantes: ' + totalArts + ')'];
    RUBROS.forEach(function (r) { var f = {}; r.arts.forEach(function (a) { f[a.fam] = (f[a.fam] || 0) + 1; }); L.push('', r.nombre + ' · ' + r.arts.length + ' · con foto ' + r.arts.filter(function (a) { return a.vars[0].foto; }).length); Object.keys(f).forEach(function (k) { L.push('   ' + k + ': ' + f[k]); }); });
    pre.textContent = L.join('\n'); raiz.appendChild(pre);
  }
})();
