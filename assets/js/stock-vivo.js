/* ==========================================================
   Don Coco — stock en vivo (Jesús, 27/12/2026): al abrir un artículo y en el carrito se le pregunta a PalJet en el momento, por /c/stock.
   El servidor contesta 's' hay, 'p' quedan pocas, 'n' no hay, 'f' no alcanza para esa cantidad; nunca cuánto hay.
   Si no contesta, queda el stock de la noche y se compra igual. Los listados siguen con el de la noche.
   Lo usan detalle.js y carrito.js. No se pregunta por lo que no lleva stock a la vista (obra gruesa, a pedido, áridos).
   ========================================================== */
(function () {
  'use strict';
  var API = window.DONCOCO_API || 'https://lively-daisy-196886.hostingersite.com', DURA = 60000, visto = {}, por = null;
  function articulo(c) {
    var BC = window.DONCOCO_BLACKCOCO; if (!BC) return null;
    if (!por) { por = {}; BC.marcas.forEach(function (m) { m.productos.forEach(function (p) { por[p.codigo] = p; }); }); }
    return por[c] || null;
  }
  // El artículo toma lo que dijo PalJet, así el cartel, las medidas y las sugerencias dicen lo mismo
  function anotar(p, e) { if (e === 'n') p.stock = 0; else if (e === 'p') { if (!(p.stock > 0 && p.stock <= 3)) p.stock = 3; } else if (e === 's' && !(p.stock > 3)) p.stock = 99; else if (e === 'f' && !(p.stock > 0)) p.stock = 3; }
  // l: [[código, cantidad], …] → promesa con { código: estado } de lo que se pudo saber
  function ver(l) {
    var ya = {}, falta = [], t = Date.now();
    l.forEach(function (x) {
      var p = articulo(x[0]); if (!p || p.stock == null || p.pedido) return;
      var v = visto[x[0] + '|' + x[1]]; if (v && t - v.t < DURA) ya[x[0]] = v.e; else falta.push(x);
    });
    if (!falta.length || !window.fetch) return Promise.resolve(ya);
    var pide = []; for (var i = 0; i < falta.length; i += 40) pide.push(tanda(falta.slice(i, i + 40)));
    return Promise.all(pide).then(function (rs) {
      rs.forEach(function (s) { falta.forEach(function (x) { var e = s[x[0]]; if (!e) return; ya[x[0]] = e; visto[x[0] + '|' + x[1]] = { e: e, t: Date.now() }; anotar(articulo(x[0]), e); }); });
      return ya;
    });
  }
  function tanda(a) {
    var c = window.AbortController ? new AbortController() : null, t = c && setTimeout(function () { c.abort(); }, 9000);
    return fetch(API + '/c/stock', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ a: a }), signal: c ? c.signal : undefined })
      .then(function (r) { return r.ok ? r.json() : {}; }).then(function (r) { return r.s || {}; }).catch(function () { return {}; }).then(function (s) { clearTimeout(t); return s; });
  }
  window.DONCOCO_STOCK = { ver: ver };
})();
