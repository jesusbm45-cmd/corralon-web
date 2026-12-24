/* Don Coco — capas (detalle de un artículo, carrito, mapa y filtros), 24/12/2026.
   El botón «Atrás» del celular cierra lo que está abierto en lugar de sacar al cliente de la página. Va antes de carrito.js.
   DONCOCO_CAPA.abrir(dialog, url): url es opcional (el detalle pone ?art=CÓDIGO para poder compartir el enlace).
   DONCOCO_CAPA.paso(volver): un paso adentro de una capa (Carrito › Entrega › Pago); «Atrás» llama a volver() y no cierra.
   DONCOCO_CAPA.volver(n): lo mismo desde un botón de la página: saca n pasos del historial sin llamar a volver(). */
window.DONCOCO_CAPA = (function () {
  'use strict';
  var pila = [], ignorar = 0, raiz = document.documentElement;
  function marcar() { raiz.classList.toggle('con-capa', pila.length > 0); }
  function sumar(c, url) {
    pila.push(c); marcar();
    try { history.pushState({ capa: pila.length }, '', url || location.href); } catch (e) { c.sinHistorial = true; }
  }
  // saca las n de arriba y vuelve esas mismas entradas del historial, sin que el popstate cierre nada más
  function sacar(n) {
    var fuera = pila.splice(pila.length - n, n).filter(function (c) { return !c.sinHistorial; }).length;
    marcar();
    if (fuera) { ignorar++; history.go(-fuera); }
  }
  window.addEventListener('popstate', function () {
    if (ignorar) { ignorar--; return; }
    var c = pila.pop();
    if (!c) return;
    if (c.volver) c.volver();
    else { c.atras = true; if (c.d.open) c.d.close(); }
    marcar();
  });
  function abrir(d, url) {
    if (pila.some(function (c) { return c.d === d; })) return;
    var c = { d: d, atras: false };
    if (!d.open) { if (d.showModal) d.showModal(); else d.setAttribute('open', ''); }
    sumar(c, url);
    d.addEventListener('close', function cerrada() {
      d.removeEventListener('close', cerrada);
      var i = pila.indexOf(c);
      if (i >= 0) sacar(pila.length - i);   // con la capa se van los pasos que abrió adentro
      marcar();
    });
  }
  function paso(volver) { sumar({ volver: volver }); }
  function volver(n) { if (n > 0) sacar(Math.min(n, pila.length)); }
  return { abrir: abrir, paso: paso, volver: volver, abiertas: function () { return pila.length; } };
})();
