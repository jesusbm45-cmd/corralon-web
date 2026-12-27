/* Lista escrita o en foto -> pedido (21/12/2026; la foto volvió el 24/12 por pedido de Jesús, en lista.html y en el asistente).
   DONCOCO_LISTA_PEDIDO.montar(raiz) la arma en cualquier parte. La foto aparece solo si el servidor avisa que la sabe leer (/c/modo → foto: true). El servidor lee y busca en PalJet; acá se revisa y pasa al carrito.
   Precio: solo el de los artículos publicados en la web. Los demás van «a confirmar» por el asesor. ?ejemplo usa datos de muestra. */
(function () {
  'use strict';
  var API = window.DONCOCO_API || 'https://lively-daisy-196886.hostingersite.com', EJ = /[?&]ejemplo/.test(location.search), MODO = null;
  function modo() { return MODO || (MODO = fetch(API + '/c/modo').then(function (r) { return r.json(); }).catch(function () { MODO = null; return {}; })); }
  function montar(raiz) {
  var CAR = window.DONCOCO_CARRITO, BC = window.DONCOCO_BLACKCOCO, CAT = window.DONCOCO_CATALOGO; if (!raiz || !CAR) return;
  var q = function (s) { return raiz.querySelector(s); }, f = q('[data-lista-form]'), txt = q('#lista-texto'), err = q('[data-lista-err]'), res = q('[data-lista-res]'), bot = f.querySelector('button'), cFoto = q('[data-lista-foto]'), inFoto = q('[data-lista-img]');
  var web = {}, items = [];
  if (BC) BC.marcas.forEach(function (m) { m.productos.forEach(function (p) { web[p.codigo] = { p: p, m: m }; }); });
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function pesos(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  // el mismo precio que muestra la web hoy
  function precio(cod) { var w = web[cod]; return w ? CAT.precioDe(w.p, w.m).n || 0 : 0; }
  function falla(t) { err.textContent = t; err.hidden = false; }

  function pedir(ruta, b) { return fetch(API + ruta, { method: b ? 'POST' : 'GET', headers: { 'content-type': 'application/json' }, body: b ? JSON.stringify(b) : undefined }).then(function (r) { return r.json(); }, function () { throw new Error('No pudimos conectarnos. Revisá tu conexión y probá de nuevo.'); }).then(function (j) { if (!j.ok) throw new Error(j.err || 'No pudimos leer la lista.'); return j; }); }
  function esperar(id, n) { return pedir('/c/foto?id=' + encodeURIComponent(id)).then(function (j) { if (j.listo) return j.items; if (n > 80) throw new Error('Está tardando demasiado. Probá de nuevo o mandala por WhatsApp.'); return new Promise(function (r) { setTimeout(r, 1800); }).then(function () { return esperar(id, n + 1); }); }); }
  var MUESTRA = [{ leido: '10 bolsas cemento', cant: 10, u: 'bolsas', dudoso: true, art: { cod: 'CEM003', n: 'CEMENTO BOLSA X 50 KG HOLCIM', m: 'HOLCIM' }, otros: [{ cod: 'CEM017', n: 'CEMENTO BOLSA X 25 KG LOMA NEGRA', m: 'LOMA NEGRA' }] }, { leido: '6 hierros del 8', cant: 6, u: '', dudoso: false, art: { cod: 'ADN003', n: 'ADN 8 MM', m: 'ACERBRAG' }, otros: [] }, { leido: '1 lijadora banda jadever', cant: 1, u: '', dudoso: false, art: { cod: 'HCJ001', n: 'LIJADORA DE BANDA 920W JADEVER', m: 'JADEVER' }, otros: [] }, { leido: 'cosito p/ la canilla', cant: null, u: '', dudoso: true, art: null, otros: [] }];

  f.addEventListener('submit', function (ev) {
    ev.preventDefault(); var t = txt.value.trim();
    if (!EJ && t.length < 4) return falla('Escribí tu lista.');
    leer({ txt: t });
  });
  // La foto se achica en el teléfono antes de mandarla: viaja rápido y sin los datos de ubicación que guarda la cámara
  function achicar(file) {
    return new Promise(function (ok, mal) {
      var u = URL.createObjectURL(file), im = new Image();
      im.onload = function () { var k = Math.min(1, 1800 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
        var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok({ t: 'image/jpeg', d: c.toDataURL('image/jpeg', .85).split(',')[1] }); };
      im.onerror = function () { URL.revokeObjectURL(u); mal(new Error('No pudimos abrir esa foto. Probá con otra o escribí la lista.')); }; im.src = u;
    });
  }
  if (cFoto) { modo().then(function (m) { cFoto.hidden = !(m.foto || EJ); });
    inFoto.addEventListener('change', function () { var x = inFoto.files[0]; inFoto.value = ''; if (!x) return; err.hidden = true; achicar(x).then(function (i) { leer({ img: i }); }, function (z) { falla(z.message); }); }); }
  function leer(que) {
    err.hidden = true; bot.disabled = true; if (inFoto) inFoto.disabled = true; res.hidden = false; res.textContent = '';
    var e = el('div', 'lis__esp'); e.appendChild(el('h2', null, 'Leyendo tu lista')); e.appendChild(el('p', null, 'Tarda unos segundos. No cierres la página.')); e.appendChild(el('div', 'lis__regla')); res.appendChild(e); res.scrollIntoView({ behavior: 'smooth', block: 'start' });
    (EJ ? Promise.resolve(MUESTRA) : pedir('/c/foto', que).then(function (j) { return esperar(j.id, 0); }))
      .then(function (l) { if (!l.length) throw new Error('No encontramos materiales en esa lista. Escribí un material por renglón, con cantidad y medida.'); items = l.map(function (x) { return { x: x, cod: x.art ? x.art.cod : '', cant: Math.max(1, Math.ceil((x.art && x.art.k) || x.cant || 1)) }; }); pintar(); res.scrollIntoView({ block: 'start' }); })
      .catch(function (z) { res.hidden = true; falla(z.message); err.scrollIntoView({ behavior: 'smooth', block: 'center' }); })
      .then(function () { bot.disabled = false; if (inFoto) inFoto.disabled = false; });
  }
  // PalJet escribe todo en mayúsculas: se pasa a minúsculas, salvo siglas y la marca
  function lindo(n, m) { n = String(n).trim(); if (n !== n.toUpperCase()) return n; n = n.toLowerCase().replace(/\b(adn|pvc|ppr|led|mdf|osb|hdf|epdm|upn|ipn|q\d+)\b/g, function (x) { return x.toUpperCase(); });
    if (m) n = n.split(m.toLowerCase()).join(m.toLowerCase().replace(/(^|\s)\S/g, function (x) { return x.toUpperCase(); })); return n.charAt(0).toUpperCase() + n.slice(1); }
  function pintar() {
    res.textContent = ''; var hay = items.filter(function (i) { return i.cod; }).length, no = items.length - hay;
    res.appendChild(el('h2', null, 'Esto es lo que encontramos'));
    res.appendChild(el('p', null, 'Revisá medidas y cantidades antes de continuar.' + (no ? ' Lo que no encontramos lo mandamos escrito para que lo busque tu asesor.' : '')));
    var ul = el('ul', 'lis__items');
    items.forEach(function (it, k) {
      var x = it.x, li = el('li', 'lit'), ops = (x.art ? [x.art] : []).concat(x.otros || []);
      li.appendChild(el('p', 'lit__leido', 'Pediste: ' + x.leido));
      if (ops.length > 1) { var s = el('select', 'lit__sel'); s.setAttribute('aria-label', 'Artículo para ' + x.leido); ops.forEach(function (o) { var op = el('option', null, lindo(o.n, o.m)); op.value = o.cod; op.selected = o.cod === it.cod; s.appendChild(op); }); s.addEventListener('change', function () { it.cod = s.value; var o = ops.filter(function (z) { return z.cod === it.cod; })[0]; if (o && o.k) it.cant = o.k; pintar(); }); li.appendChild(s); }
      else li.appendChild(el('p', 'lit__nom', ops.length ? lindo(ops[0].n, ops[0].m) : 'No lo encontramos: lo busca tu asesor'));
      if (x.dudoso && ops.length) li.appendChild(el('span', 'lit__rev', ops.length > 1 ? 'Revisá cuál es' : 'Revisalo'));
      var ab = el('div', 'lit__abajo'), c = el('input', 'lit__cant'); c.type = 'number'; c.min = '1'; c.max = '9999'; c.inputMode = 'numeric'; c.value = it.cant; c.setAttribute('aria-label', 'Cantidad de ' + x.leido);
      var pr = precio(it.cod), ps = el('span', pr ? 'lit__precio' : 'lit__precio lit__precio--sin', ''); var poner = function () { ps.textContent = pr ? pesos(pr * it.cant) : 'Precio a confirmar'; }; poner();
      c.addEventListener('input', function () { it.cant = Math.max(1, Math.min(9999, Math.ceil(+c.value || 1))); poner(); }); if (it.cod) { ab.appendChild(c); ab.appendChild(ps); }
      var qu = el('button', 'lit__quitar', 'Quitar'); qu.type = 'button'; qu.setAttribute('aria-label', 'Quitar ' + x.leido); qu.addEventListener('click', function () { items.splice(k, 1); if (items.length) pintar(); else { res.hidden = true; f.scrollIntoView(); } }); ab.appendChild(qu);
      li.appendChild(ab); ul.appendChild(li);
    });
    res.appendChild(ul); var fin = el('div', 'lis__fin');
    if (hay) { var b = el('button', 'btn btn--rojo', hay === 1 ? 'Sumar al carrito' : 'Sumar los ' + hay + ' al carrito'); b.type = 'button'; b.addEventListener('click', function () {
      items.forEach(function (it) { if (!it.cod) return; var w = web[it.cod], a = [it.x.art].concat(it.x.otros || []).filter(function (o) { return o && o.cod === it.cod; })[0]; CAR.agregar({ codigo: it.cod, nombre: w ? w.p.nombre : lindo(a.n, a.m), detalle: w ? w.p.detalle : '', marca: w ? w.m.nombre : a.m && a.n.toUpperCase().indexOf(a.m.toUpperCase()) < 0 ? lindo(a.m, a.m) : '', precio: precio(it.cod), lista: w ? w.p.lista : 0, club: w ? w.p.club : 0, iva: w && CAT.ivaDe ? CAT.ivaDe(w.p) : undefined, foto: w && w.p.foto ? 'assets/img/black-coco/' + w.p.foto : '' }, it.cant); });
      b.disabled = true; b.textContent = 'Ya está en tu carrito'; CAR.abrir(); }); fin.appendChild(b); }
    if (no) { var n = null; try { n = sessionStorage.getItem('doncoco-wa'); } catch (e) {} var a = el('a', hay ? 'btn btn--linea' : 'btn btn--rojo', 'Preguntar por lo que falta'); a.target = '_blank'; a.rel = 'noopener';
      a.href = 'https://wa.me/' + (n === '5493874452416' ? n : '5493874742440') + '?text=' + encodeURIComponent('Hola Don Coco, de mi lista no encontré esto en la web:\n' + items.filter(function (i) { return !i.cod; }).map(function (i) { return '- ' + i.x.leido; }).join('\n') + '\nLo tienen?'); fin.appendChild(a); }
    res.appendChild(fin);
  }
  }
  window.DONCOCO_LISTA_PEDIDO = { montar: montar, modo: modo, api: API };
  montar(document.querySelector('[data-lista]'));
})();
