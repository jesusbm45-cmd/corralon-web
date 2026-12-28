/* ==========================================================
   Don Coco — buscador predictivo del encabezado (24/12/2026, Jesús: «un buscador predictivo en el inicio… todo intuitivo»).
   Va en todas las páginas v3: <form data-busca data-fuentes="…"> dentro del .header. Se carga último, con defer.
   Mientras se escribe muestra artículos con foto y precio, rubros, marcas y la calculadora que corresponda.
   - Los datos salen de las mismas listas de siempre; los archivos que la página no tenga se bajan recién al tocar el buscador.
   - Precio: las mismas reglas que la lista (oportunidad, Precio de Navidad, contado). Sin precio al día: «Precio a confirmar».
   - Rubros, sinónimos (foco → lámpara) y plurales: catalogo.js (RUBROS, IGUALES, equivale), los usa también precios-rubros.js.
   - Un error de tipeo («tladro») se corrige solo y se avisa.
   - En precios.html y navidad.html busca en la misma página (window.DONCOCO_LISTA); en las demás va a precios.html?q=…
   ========================================================== */
(function () {
  'use strict';
  var form = document.querySelector('[data-busca]');
  if (!form) return;
  var input = form.querySelector('input');
  var panel = form.querySelector('[data-busca-panel]');
  var borrar = form.querySelector('[data-busca-borrar]');
  var IMG = 'assets/img/black-coco/', CLAVE = 'doncoco-busquedas', MAX = 6;
  var previa = (location.search.match(/[?&]previa=(\d{4}-\d{2}-\d{2})/) || [])[1];
  var indice = null, cargando = null, activo = -1, frecuencia = {}, corregida = '', pedido = 0;

  var CALCULOS = [   // palabra que se escribe → cálculo de calculadora.html
    [/^ladrill/, 'ladrillones', 'cuántos ladrillos'], [/^(vigueta|bovedilla|losa)/, 'losa', 'viguetas y bovedillas'], [/^bloque/, 'bloques', 'cuántos bloques'],
    [/^(cement|hormig|ripio|concret|portland)/, 'hormigon', 'el hormigón'], [/^(revoque|contrapiso|carpeta|plasticor|arena)/, 'mezcla', 'la mezcla'],
    [/^(chapa|cumbrera)/, 'techo', 'las chapas'], [/^membrana/, 'membrana', 'la membrana'], [/^(durlock|yeso|montante|solera)/, 'seco', 'las placas y los perfiles'],
    [/^(ceramic|porcel|pastina|klaukol)/, 'ceramicos', 'cerámicos y pegamento'], [/^(pintur|latex)/, 'pintura', 'la pintura'],
    [/^adoquin/, 'adoquines', 'los adoquines'], [/^(cielorraso|pvc)/, 'pvc', 'el cielorraso de PVC']
  ];
  var IDEAS = ['Cemento', 'Hierro del 8', 'Chapa', 'Membrana', 'Látex', 'Inodoro', 'Taladro', 'Cable'];

  function crear(tag, clase, texto) { var e = document.createElement(tag); if (clase) e.className = clase; if (texto != null) e.textContent = texto; return e; }
  function normal(t) { return (t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function pesos(n) { return '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function ir(u) {   // conserva ?previa= al navegar
    if (!previa) return u;
    var i = u.indexOf('#'), b = i < 0 ? u : u.slice(0, i), h = i < 0 ? '' : u.slice(i);
    return b + (b.indexOf('?') < 0 ? '?' : '&') + 'previa=' + previa + h;
  }

  /* ---------- datos ---------- */
  function cargar() {
    if (cargando) return cargando;
    var archivo = function (s) { return s.split('?')[0].split('/').pop(); };
    var ya = Array.prototype.map.call(document.scripts, function (s) { return archivo(s.src || ''); });
    cargando = (form.getAttribute('data-fuentes') || '').split(/\s+/).filter(Boolean).reduce(function (antes, src) {
      if (ya.indexOf(archivo(src)) >= 0) return antes;
      return antes.then(function () {
        return new Promise(function (ok, mal) {
          var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = mal; document.head.appendChild(s);
        });
      });
    }, Promise.resolve()).then(armar);
    cargando.catch(function () { cargando = null; });
    return cargando;
  }

  function precioDe(p, m) { var x = window.DONCOCO_CATALOGO.precioDe(p, m); return { n: x.n, menos: x.tipo === 'opor' || x.tipo === 'nav' ? x.chip : '' }; }   // la única regla de precio está en catalogo.js

  function armar() {
    var BC = window.DONCOCO_BLACKCOCO, CAT = window.DONCOCO_CATALOGO, vig = window.DONCOCO_VIGENTE || function () { return true; };
    if (!BC || !CAT) throw new Error('sin datos');
    var grupos = {}, fam = {};
    BC.grupos.forEach(function (g) { grupos[g.id] = g.nombre; });
    indice = [];
    BC.marcas.forEach(function (m) {
      if (!vig(m.desde || null, m.hasta || null)) return;
      m.productos.forEach(function (p) {
        var c = CAT.colorDe(p), nombre = c ? CAT.sinColor(p, c) : p.nombre;
        var k = m.id + '|' + p.grupo + '|' + normal(nombre), f = fam[k];
        if (!f) { f = fam[k] = { m: m, nombre: nombre, vars: [], n: normal(nombre) }; indice.push(f); }
        f.vars.push({ p: p, t: normal(p.nombre + ' ' + (p.detalle || '') + ' ' + p.codigo + ' ' + m.nombre + ' ' + (CAT.subDe(p).nombre || '') + ' ' + (grupos[p.grupo] || '')), nom: normal(p.nombre + ' ' + (p.detalle || '')) });
      });
    });
    frecuencia = {};
    indice.forEach(function (f) { f.vars[0].t.split(/[^a-z0-9ñ]+/).forEach(function (w) { if (w.length > 3 && !/\d/.test(w)) frecuencia[w] = (frecuencia[w] || 0) + 1; }); });
  }

  // Distancia con letras cambiadas de lugar: «tladro» está a 1 de «taladro»
  function distancia(a, b) {
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) { d[i] = [i]; for (j = 1; j <= b.length; j++) d[i][j] = i ? 0 : j; }
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  }
  function corregir(w) {
    if (w.length < 4 || /\d/.test(w)) return w;
    var tope = w.length > 6 ? 2 : 1, mejor = w, nota = 1e9;
    Object.keys(frecuencia).forEach(function (v) {
      if (v[0] !== w[0] && v[1] !== w[0]) return;
      if (Math.abs(v.length - w.length) > tope) return;
      var x = distancia(w, v); if (x > tope) return;
      var s = x * 1000 - Math.min(frecuencia[v], 900); if (s < nota) { nota = s; mejor = v; }
    });
    return mejor;
  }

  function puntaje(f, palabras) {
    var CAT = window.DONCOCO_CATALOGO, dan = f.vars.filter(function (v) { return palabras.every(function (w) { return CAT.equivale(v.t, w); }); });
    if (!dan.length) return null;
    var s = 0, ini = ' ' + f.n; if (dan[0].p.sub === 'Áridos' && palabras.some(function (w) { return ini.indexOf(' ' + w) >= 0; })) s = 40;
    palabras.forEach(function (w, i) {
      var en = dan[0].nom;
      if (w.length > 4 && /s$/.test(w) && f.n.indexOf(w) !== 0) w = w.replace(/([^aeiou])es$|s$/, '$1');   // «taladros» ordena igual que «taladro»
      if (normal(dan[0].p.codigo) === w) s += 300;
      else if (i === 0 && f.n.indexOf(w) === 0) s += 40;
      else if (ini.indexOf(' ' + w) >= 0) s += 22;
      else if (f.n.indexOf(w) >= 0) s += 12;
      else if (normal(f.m.nombre).indexOf(w) === 0) s += 14;
      else if (/^\d/.test(w) && en.indexOf(w) >= 0) s += 16;   // una medida
      else if ((CAT.IGUALES[w] || []).some(function (x) { return f.n.indexOf(x) === 0; })) s += 20;   // «klaukol»: primero lo que se llama pegamento
      else s += en.indexOf(w) >= 0 ? 2 : 4;   // «cemento» como color de una pintura va último
    });
    // entre las medidas que coinciden: primero con stock y precio
    dan.sort(function (a, b) { return ((b.p.stock !== 0) - (a.p.stock !== 0)) || ((!!b.p.contado) - (!!a.p.contado)); });
    var p = dan[0].p;
    if (p.foto) s += 7; if (p.contado || p.contado_normal) s += 6; if (p.stock !== 0 && !p.pedido) s += 5;
    if (p.vidriera != null || p.destacado != null || p.mejor_precio != null) s += 3;
    return { f: f, p: p, dan: dan.length, s: s };
  }
  function buscar(q) {
    var palabras = window.DONCOCO_CATALOGO.palabras(q);
    var hacer = function (ps) { var r = []; indice.forEach(function (f) { var x = puntaje(f, ps); if (x) r.push(x); }); return r.sort(function (a, b) { return b.s - a.s; }); };
    var r = hacer(palabras); corregida = '';
    if (!r.length) {
      var arr = palabras.map(function (w) { return indice.some(function (f) { return f.vars.some(function (v) { return window.DONCOCO_CATALOGO.equivale(v.t, w); }); }) ? w : corregir(w); });
      if (arr.join(' ') !== palabras.join(' ')) { r = hacer(arr); if (r.length) { corregida = arr.join(' '); palabras = arr; } }
    }
    // «látex blanco» sin resultado: se muestra lo de «látex» y se avisa
    var parcial = false, menos = palabras.slice();
    while (!r.length && menos.length > 1) { menos.pop(); r = hacer(menos); if (r.length) { parcial = true; corregida = menos.join(' '); palabras = menos; } }
    return { r: r, palabras: palabras, parcial: parcial, total: r.reduce(function (n, x) { return n + x.dan; }, 0) };
  }

  // El asistente (asistente.js) busca con las mismas reglas y muestra los mismos precios
  window.DONCOCO_BUSCAR = function (q, max) { return cargar().then(function () { var x = buscar(q); return { total: x.total, parcial: x.parcial, q: corregida || q, r: x.r.slice(0, max || 3).map(function (e) { var pr = precioDe(e.p, e.f.m); return { p: e.p, m: e.f.m, nombre: e.f.nombre, opciones: e.dan, precio: pr.n, chip: pr.menos, url: ir('precios.html?art=' + encodeURIComponent(e.p.codigo)) }; }) }; }); };
  window.DONCOCO_BUSCAR.cargar = cargar;

  /* ---------- panel ---------- */
  function opcion(clase, href) {
    var a = crear('a', 'busca__op ' + clase); a.href = ir(href); a.id = 'busca-op-' + panel.querySelectorAll('.busca__op').length;
    a.setAttribute('role', 'option'); a.setAttribute('aria-selected', 'false'); a.tabIndex = -1;
    return a;
  }
  function chips(titulo, items) {
    var caja = crear('div', 'busca__bloque'); caja.setAttribute('role', 'group'); caja.setAttribute('aria-label', titulo);
    caja.appendChild(crear('p', 'busca__rot', titulo));
    var fila = crear('div', 'busca__chips'); caja.appendChild(fila); panel.appendChild(caja);
    items.forEach(function (x) { var a = opcion('busca__chip', x.href); a.textContent = x.t; if (x.q) a.setAttribute('data-q', x.q); fila.appendChild(a); });
  }
  function recientes() { try { var r = JSON.parse(localStorage.getItem(CLAVE) || '[]'); return Array.isArray(r) ? r : []; } catch (e) { return []; } }
  function guardar(q) {
    q = q.trim(); if (q.length < 2) return;
    var r = recientes().filter(function (x) { return normal(x) !== normal(q); }); r.unshift(q);
    try { localStorage.setItem(CLAVE, JSON.stringify(r.slice(0, 5))); } catch (e) {}
  }
  function urlBusca(q) { return 'precios.html?q=' + encodeURIComponent(q); }

  function abrir() { panel.hidden = false; input.setAttribute('aria-expanded', 'true'); form.classList.add('busca--abierta'); alto(); }
  function cerrar() { panel.hidden = true; activo = -1; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); form.classList.remove('busca--abierta'); }
  function alto() { panel.style.maxHeight = Math.max(220, (window.visualViewport ? visualViewport.height : innerHeight) - form.getBoundingClientRect().bottom - 12) + 'px'; }

  function inicio() {
    panel.textContent = '';
    var r = recientes();
    if (r.length) chips('Lo último que buscaste', r.map(function (t) { return { t: t, q: t, href: urlBusca(t) }; }));
    chips('Probá con', IDEAS.map(function (t) { return { t: t, q: t, href: urlBusca(t) }; }));
    abrir();
  }

  function resaltar(el, texto, palabras) {
    var n = normal(texto), marcas = [];
    if (n.length !== texto.length) { el.textContent = texto; return; }
    palabras.forEach(function (w) { var i = n.indexOf(w); if (i >= 0 && w.length > 1) marcas.push([i, i + w.length]); });
    marcas.sort(function (a, b) { return a[0] - b[0]; });
    var c = 0;
    marcas.forEach(function (m) { if (m[0] < c) return; el.appendChild(document.createTextNode(texto.slice(c, m[0]))); el.appendChild(crear('mark', null, texto.slice(m[0], m[1]))); c = m[1]; });
    el.appendChild(document.createTextNode(texto.slice(c)));
  }

  function pintar() {
    var q = input.value.trim(); borrar.hidden = !input.value; activo = -1; input.removeAttribute('aria-activedescendant');
    if (!q) { inicio(); return; }
    var yo = ++pedido;
    if (!indice) {
      panel.textContent = ''; panel.appendChild(crear('p', 'busca__aviso', 'Buscando…')); abrir();
      cargar().then(function () { if (yo === pedido) pintar(); }, function () { if (yo === pedido) { panel.textContent = ''; panel.appendChild(crear('p', 'busca__aviso', 'No pudimos cargar la lista. Fijate la conexión y probá de nuevo.')); } });
      return;
    }
    var x = buscar(q), CAT = window.DONCOCO_CATALOGO, n0 = normal(corregida || q), qf = corregida || q;
    panel.textContent = '';
    if (corregida) panel.appendChild(crear('p', 'busca__aviso', 'Mostramos resultados de «' + corregida + '»'));
    // rubros y marcas que coinciden por el nombre
    var atajos = [];
    CAT.RUBROS.forEach(function (r) { if (n0.length > 2 && (' ' + normal(r.nombre) + ' ' + (r.tambien || '')).indexOf(' ' + n0) >= 0) atajos.push({ t: r.nombre, href: 'precios.html#' + r.id }); });
    window.DONCOCO_BLACKCOCO.marcas.forEach(function (m) { if (n0.length > 1 && !/^(mos-|liq-|otras)/.test(m.id) && normal(m.nombre).indexOf(n0) === 0 && !/otras marcas/i.test(m.nombre)) atajos.push({ t: 'Marca ' + m.nombre, href: 'precios.html#' + m.id }); });
    if (x.r.length) {
      var caja = crear('div', 'busca__lista'); caja.setAttribute('role', 'group'); caja.setAttribute('aria-label', 'Artículos'); panel.appendChild(caja);
      x.r.slice(0, MAX).forEach(function (e) {
        var p = e.p, pr = precioDe(p, e.f.m), a = opcion('busca__art' + (p.foto ? '' : ' busca__art--sin'), 'precios.html?art=' + encodeURIComponent(p.codigo));
        a.setAttribute('data-art', p.codigo);
        var f = crear('span', 'busca__foto');
        if (p.foto) { var im = document.createElement('img'); im.src = IMG + (p.corte || p.foto); im.alt = ''; im.width = 56; im.height = 56; f.appendChild(im); }
        a.appendChild(f);
        var t = crear('span', 'busca__txt'), nom = crear('span', 'busca__nom'); resaltar(nom, e.f.nombre, x.palabras); t.appendChild(nom);
        var marca = /otras marcas/i.test(e.f.m.nombre) ? '' : e.f.m.nombre;
        var det = [marca, e.dan > 1 ? e.dan + ' opciones' : p.detalle].filter(Boolean).join(' · ');
        if (det) t.appendChild(crear('span', 'busca__det', det));
        a.appendChild(t);
        var pp = crear('span', 'busca__pre');
        if (pr.n) { pp.appendChild(crear('span', 'busca__num', pesos(pr.n))); if (pr.menos) pp.appendChild(crear('span', 'busca__menos', pr.menos)); }
        else pp.appendChild(crear('span', 'busca__conf', 'Precio a confirmar'));
        a.appendChild(pp); caja.appendChild(a);
      });
      var todo = opcion('busca__todo', urlBusca(qf)); todo.setAttribute('data-q', qf);
      todo.textContent = 'Ver todos los resultados de «' + qf + '»'; panel.appendChild(todo);
    } else {
      var no = crear('div', 'busca__nada');
      no.appendChild(crear('p', 'busca__aviso', 'No encontramos «' + q + '» en la web. Puede estar en el corralón: preguntanos.'));
      var num = '5493874742440'; try { num = sessionStorage.getItem('doncoco-wa') || num; } catch (e) {}
      panel.appendChild(no);
      var w = opcion('busca__todo', 'https://wa.me/' + num + '?text=' + encodeURIComponent('Hola Don Coco, ¿tienen ' + q + '?')); w.href = 'https://wa.me/' + num + '?text=' + encodeURIComponent('Hola Don Coco, ¿tienen ' + q + '?');
      w.textContent = 'Preguntar por WhatsApp'; panel.appendChild(w);
    }
    var calc = CALCULOS.filter(function (c) { return x.palabras.some(function (w) { return w.length > 2 && c[0].test(w); }); })[0];
    if (calc) atajos.push({ t: 'Calculá ' + calc[2], href: 'calculadora.html#' + calc[1] });
    if (atajos.length) chips('Ir directo a', atajos.slice(0, 5));
    abrir();
  }

  function marcar(i) {
    var ops = panel.querySelectorAll('.busca__op'); if (!ops.length) return;
    if (activo >= 0 && ops[activo]) ops[activo].setAttribute('aria-selected', 'false');
    activo = (i + ops.length) % ops.length;
    ops[activo].setAttribute('aria-selected', 'true'); ops[activo].scrollIntoView({ block: 'nearest' }); input.setAttribute('aria-activedescendant', ops[activo].id);
  }

  function irA(q) {
    guardar(q);
    if (window.gtag) try { window.gtag('event', 'search', { search_term: q }); } catch (e) {}
    if (window.DONCOCO_LISTA) { input.value = q; borrar.hidden = !q; cerrar(); input.blur(); window.DONCOCO_LISTA.buscar(q); } else location.href = ir(urlBusca(q));
  }

  /* ---------- eventos ---------- */
  var espera;
  input.addEventListener('focus', function () { cargar().catch(function () {}); pintar(); });
  input.addEventListener('input', function () { clearTimeout(espera); espera = setTimeout(pintar, 90); });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); if (panel.hidden) pintar(); else marcar(activo + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); marcar(activo < 0 ? -1 : activo - 1); }
    else if (e.key === 'Escape') { if (!panel.hidden) { e.preventDefault(); cerrar(); } }
    else if (e.key === 'Enter' && activo >= 0 && !panel.hidden) { e.preventDefault(); panel.querySelectorAll('.busca__op')[activo].click(); }
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault(); clearTimeout(espera);
    var q = input.value.trim(); if (!q) { input.focus(); return; }
    cargar().then(function () { buscar(q); irA(corregida || q); }, function () { location.href = ir(urlBusca(q)); });
  });
  panel.addEventListener('mousedown', function (e) { e.preventDefault(); });   // que no se cierre antes del clic
  panel.addEventListener('click', function (e) {
    var a = e.target.closest('.busca__op'); if (!a || e.ctrlKey || e.metaKey) return;
    var q = a.getAttribute('data-q'), art = a.getAttribute('data-art');
    if (q) { e.preventDefault(); irA(q); return; }
    if (art) { guardar(input.value); if (window.DONCOCO_LISTA) { e.preventDefault(); cerrar(); input.blur(); window.DONCOCO_LISTA.ver(art); } return; }
    cerrar();
  });
  borrar.addEventListener('click', function () { input.value = ''; borrar.hidden = true; if (window.DONCOCO_LISTA) window.DONCOCO_LISTA.buscar(''); input.focus(); pintar(); });
  document.addEventListener('mousedown', function (e) { if (!form.contains(e.target)) cerrar(); });
  form.addEventListener('focusout', function (e) { if (e.relatedTarget && !form.contains(e.relatedTarget)) cerrar(); });
  if (window.visualViewport) visualViewport.addEventListener('resize', function () { if (!panel.hidden) alto(); });

  // precios.html?q=… : el texto queda en el buscador
  var q0 = (location.search.match(/[?&]q=([^&]+)/) || [])[1];
  if (q0 && window.DONCOCO_LISTA) { try { input.value = decodeURIComponent(q0.replace(/\+/g, ' ')); borrar.hidden = false; } catch (e) {} }
})();
