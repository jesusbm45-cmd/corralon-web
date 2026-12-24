/* Don Coco — bloque «Elegidos de la semana» del inicio (13/12/2026). Primera pestaña de la vidriera del inicio.
   Por qué: con los márgenes del tablero (Power BI, enero al 11/12/2026), ferretería, herramientas manuales,
   pinturas, sanitarios y griferías dejan 27 a 34 %, contra 12 a 14 % de construcción y hierros.
   Una tarjeta de cada cola: herramientas, griferías, pinturas, sanitarios, puertas y tanques, de black-coco-productos.js
   (solo con foto y con stock). Cambian solas cada lunes. 24/12: colas con los artículos que más se lucen.
   Va después de navidad.js y black-coco-productos.js y ANTES de v3.js (v3.js reparte los WhatsApp y anima). */
(function () {
  'use strict';
  var BC = window.DONCOCO_BLACKCOCO;
  if (!BC || !document.querySelector('[data-vidriera]')) return;
  var vigente = window.DONCOCO_VIGENTE || function () { return true; };
  // Cada fila es una «cola»: marca, grupos y (opcional) palabras del nombre. Sale uno de cada cola, en este orden.
  // (24/12) intercaladas, para que la primera fila muestre un poco de cada rubro
  var COLAS = [
    ['jadever', ['inal']], ['mozart', ['lav']], ['polacrin', ['pint'], /l[aá]tex/i], ['roca', ['san'], /inodoro|bidet/i],
    ['lusqtoff', ['elec']], ['peirano', ['coc']], ['oblak', ['abe']], ['tinacos', ['tan']],
    ['polacrin', ['imp']], ['mipileta', ['bach']], ['jadever', ['man'], /set|juego|kit/i], ['ferrum', ['san'], /inodoro|lavatorio/i]
  ];
  var marca = function (id) { for (var i = 0; i < BC.marcas.length; i++) if (BC.marcas[i].id === id) return BC.marcas[i]; return null; };
  var orden = function (p) { return p.vidriera != null ? p.vidriera : p.destacado != null ? 20 + p.destacado : 100; };
  // semana del año: para que la selección cambie sola cada lunes
  var hoy = new Date(window.DONCOCO_HOY ? window.DONCOCO_HOY + 'T12:00:00' : Date.now());
  var semana = Math.floor((hoy - new Date('2026-01-05T00:00:00')) / (7 * 864e5));

  var base = function (n) { return n.toLowerCase().replace(/[\d.,]+\s*(mm|cm|m|l|kg|"|\\|w|v)?/g, '').replace(/\s+/g, ' ').trim(); };
  var elegidos = [], usados = {};
  COLAS.forEach(function (cola) {
    var m = marca(cola[0]);
    if (!m || !vigente(m.desde || null, null)) return;
    var pool = [], vistos = {};
    m.productos.filter(function (p) { return p.foto && !p.pedido && p.stock !== 0 && cola[1].indexOf(p.grupo) >= 0 && !/liquidaci|combo|promo/i.test(p.nombre) && (!cola[2] || cola[2].test(p.nombre)); })
      .sort(function (x, y) { return orden(x) - orden(y); })
      .forEach(function (p) {
        var k = m.id + '|' + base(p.nombre); // una sola presentación o medida por artículo
        if (vistos[k]) return; vistos[k] = 1; pool.push(p);
      });
    for (var i = 0; i < pool.length; i++) {
      var p = pool[(semana + i) % pool.length], k = m.id + '|' + base(p.nombre);
      if (usados[k]) continue;
      usados[k] = 1; elegidos.push({ p: p, m: m }); break;
    }
  });

  // Las tarjetas las arma v3.js (24/12): todas las del inicio salen iguales
  window.DONCOCO_ELEGIDOS = elegidos;
})();
