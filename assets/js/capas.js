/* Don Coco — capas (detalle de un artículo, carrito y filtros), 24/12/2026.
   El botón «Atrás» del celular cierra lo que está abierto en lugar de sacar al cliente de la página. Va antes de carrito.js.
   DONCOCO_CAPA.abrir(dialog, url): url es opcional (el detalle pone ?art=CÓDIGO para poder compartir el enlace). */
window.DONCOCO_CAPA = (function () {
  'use strict';
  var pila = [], ignorar = 0, raiz = document.documentElement;
  function marcar() { raiz.classList.toggle('con-capa', pila.length > 0); }
  window.addEventListener('popstate', function () {
    if (ignorar) { ignorar--; return; }
    var c = pila.pop();
    if (c) { c.atras = true; if (c.d.open) c.d.close(); marcar(); }
  });
  function abrir(d, url) {
    if (pila.some(function (c) { return c.d === d; })) return;
    var c = { d: d, atras: false };
    if (!d.open) { if (d.showModal) d.showModal(); else d.setAttribute('open', ''); }
    pila.push(c); marcar();
    try { history.pushState({ capa: pila.length }, '', url || location.href); } catch (e) { c.atras = true; }
    d.addEventListener('close', function cerrada() {
      d.removeEventListener('close', cerrada);
      var i = pila.indexOf(c); if (i >= 0) pila.splice(i, 1);
      marcar();
      if (!c.atras) { ignorar++; history.back(); }
    });
  }
  return { abrir: abrir, abiertas: function () { return pila.length; } };
})();
