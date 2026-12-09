/* Don Coco — Navidad a lo grande (lunes 14 al sábado 26/12/2026). ÚNICA fuente de las reglas de la campaña.
   Sale del Calendario Comercial (octubre a diciembre 2026): 23% menos de contado o transferencia en Jadever, Lusqtoff,
   griferías Mozart y Peirano, tanques Tinacos, sanitarios (Roca) y pinturas asfálticas / membranas líquidas (Megaflex);
   liquidación de TOTAL y FV (su precio de liquidación de siempre). Polacrin, Talento y Oblak, con su precio de contado.
   Regla fija (27/11): el 23% NUNCA va sobre combos, promos ni liquidación (ni sobre los combos de Lusqtoff de abajo).
   En diciembre no se dice "descuento", "oferta", "feria" ni "no te lo pierdas": se dice "menos" y "Precio de Navidad".
   Va después de vigencia.js y ANTES de black-coco.js y v3.js. */
(function () {
  'use strict';
  var DESDE = '2026-12-14', HASTA = '2026-12-26';
  // PRECIOS DE NAVIDAD: apagados hasta el evento (Jesús, 8/12: "los precios dejalos como estaban; cuando sea el evento
  // publicalos con los descuentos"). Antes de prenderlos: control de precios y stock en PalJet y regenerar
  // black-coco-productos.js. Con false, la web ambientada muestra el contado de siempre y el aviso [data-nav-aviso-precios].
  var PRECIOS = false;
  var FACTOR = 0.77; // 23% menos sobre el precio de lista, de contado o transferencia
  var MARCAS = { jadever: 1, lusqtoff: 1, mozart: 1, peirano: 1, tinacos: 1, roca: 1, megaflex: 1 };
  // Dentro de esas marcas, solo lo que entra en el rubro del calendario
  var SOLO = {
    megaflex: /pintura asf[aá]ltica|membrana l[ií]quida/i,  // las membranas en rollo no entran
    tinacos: /tanque|cisterna/i                              // la cámara séptica no es tanque
  };
  // Combos de Lusqtoff (precio de combo, no suman el 23%: corregido en Black Coco el 27/11) y todo lo que diga COMBO/PROMO/LIQUIDACION
  var EXCLUIDOS = { SIL001: 1, SIL002: 1, SIL004: 1, XXC003: 1 };
  var QUEMADO = /combo|promo|liquidaci/i;

  var vigente = window.DONCOCO_VIGENTE || function () { return true; };

  function entra(p, marcaId) {
    if (!MARCAS[marcaId] || EXCLUIDOS[p.codigo]) return false;
    var texto = p.nombre + ' ' + (p.detalle || '');
    if (QUEMADO.test(texto)) return false;
    if (SOLO[marcaId] && !SOLO[marcaId].test(texto)) return false;
    return true;
  }

  window.DONCOCO_NAVIDAD = {
    desde: DESDE,
    hasta: HASTA,
    nombre: 'Navidad a lo grande',
    activa: function () { return vigente(DESDE, HASTA); },
    antes: function () { return vigente(null, '2026-12-13'); },
    // Precio de Navidad de un artículo (lista × 0,77) o null si no entra
    conPrecios: function () { return PRECIOS; },
    precio: function (p, marcaId) { return PRECIOS && entra(p, marcaId) ? Math.round(p.lista * FACTOR * 100) / 100 : null; },
    entra: entra
  };
})();

/* Ambientación: html.es-navidad del 9 al 26/12 (y html.es-navidad-previa del 9 al 13/12), cuenta regresiva
   ([data-nav-faltan]) y el almanaque de los días de la campaña ([data-nav-dias]: marca hoy y tacha los que pasaron). */
(function () {
  'use strict';
  var N = window.DONCOCO_NAVIDAD;
  if (!N) return;
  var hoy = window.DONCOCO_HOY || new Date().toISOString().slice(0, 10);
  var raiz = document.documentElement;
  // Ambientación desde el 9/12 (Jesús, 9/12: «ambientame la web anticipando»); los precios y las redirecciones siguen del 14 al 26
  if (hoy >= '2026-12-09' && hoy <= N.hasta) raiz.classList.add('es-navidad');
  if (hoy >= '2026-12-09' && hoy < N.desde) raiz.classList.add('es-navidad-previa');
  var dias = function (a, b) { return Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 864e5); };
  function listo() {
    var faltan = dias(hoy, N.desde), quedan = dias(hoy, N.hasta);
    Array.prototype.forEach.call(document.querySelectorAll('[data-nav-faltan]'), function (el) {
      if (faltan > 0) el.textContent = faltan === 1 ? 'Arranca mañana' : 'Faltan ' + faltan + ' días';
      else if (quedan > 0) el.textContent = quedan === 1 ? 'Queda 1 día más' : 'Quedan ' + (quedan + 1) + ' días';
      else if (quedan === 0) el.textContent = 'Hoy es el último día';
      else el.textContent = 'Terminó el sábado 26';
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-nav-num]'), function (el) {
      el.textContent = faltan > 0 ? faltan : Math.max(quedan + 1, 0);
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-nav-num-lab]'), function (el) {
      el.textContent = faltan > 0 ? (faltan === 1 ? 'día' : 'días') : (quedan === 0 ? 'último día' : 'quedan');
    });
    // Aviso mientras los Precios de Navidad no están cargados
    Array.prototype.forEach.call(document.querySelectorAll('[data-nav-aviso-precios]'), function (el) { el.hidden = N.conPrecios(); });
    // El árbol de ladrillos se apila cuando entra en pantalla (una sola vez)
    var arboles = document.querySelectorAll('.ladrillos:not(.ladrillos--mudo)');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('ladrillos--vista'); io.unobserve(e.target); } });
      }, { threshold: 0.35 });
      Array.prototype.forEach.call(arboles, function (el) {
        // orden de colocación: el tronco, después cada fila de abajo hacia arriba, de izquierda a derecha; la estrella al final
        var i = 0, tr = el.querySelector('.ladrillos__tronco');
        if (tr) tr.style.setProperty('--i', i++);
        var filas = Array.prototype.slice.call(el.querySelectorAll('.ladrillos__fila')).reverse();
        filas.forEach(function (f) { Array.prototype.forEach.call(f.querySelectorAll('.ladrillo'), function (l) { l.style.setProperty('--i', i++); }); });
        var es = el.querySelector('.ladrillos__estrella');
        if (es) es.style.setProperty('--i', i);
        el.classList.add('ladrillos--anim'); io.observe(el);
      });
    }
    Array.prototype.forEach.call(document.querySelectorAll('[data-dia-nav]'), function (el) {
      var d = el.getAttribute('data-dia-nav');
      if (d < hoy) el.classList.add('dianav--paso');
      if (d === hoy) el.classList.add('dianav--hoy');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', listo); else listo();
})();
