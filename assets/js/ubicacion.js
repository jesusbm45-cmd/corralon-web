/* ==========================================================
   Don Coco — ubicación de la obra (24/12/2026).
   Jesús: «que puedan ingresar la dirección e incluso la ubicación, así ya le mandan al vendedor todo listo».
   Tres formas: el GPS del celular, marcar el punto en el mapa o pegar el link de Google Maps.
   La usan el carrito (paso «Entrega y datos») y «¿Cuánto sale el envío?» del inicio.
   El mapa (Leaflet, en assets/lib, con OpenStreetMap) se carga recién cuando se abre.
   Un punto es { lat, lng, prec } o { link } si pegaron un link corto que no trae las coordenadas.
   ========================================================== */
window.DONCOCO_UBICACION = (function () {
  'use strict';
  var LIB = 'assets/lib/leaflet-1.9.4/leaflet';
  var MOSAICO = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
  var CORRALON = { lat: -24.8555159, lng: -65.4599909 };
  var ZONA = '-66.3,-24.3,-64.8,-26.3';   // Capital, Valle de Lerma y Valles: ahí se buscan los barrios y las calles

  function crear(tag, clase, texto) {
    var el = document.createElement(tag);
    if (clase) el.className = clase;
    if (texto != null) el.textContent = texto;
    return el;
  }
  function boton(clase, texto, alTocar) {
    var b = crear('button', clase, texto); b.type = 'button';
    b.addEventListener('click', alTocar); return b;
  }
  function enSalta(p) { return p.lat > -27.5 && p.lat < -21.5 && p.lng > -69 && p.lng < -62; }
  function redondo(n) { return Math.round(n * 1e6) / 1e6; }

  // Lo que pegan: coordenadas sueltas, link largo de Google Maps (trae el punto) o link corto (va tal cual)
  function leer(t) {
    t = String(t || '').trim();
    var m = /!3d(-?\d{1,2}\.\d+)!4d(-?\d{1,3}\.\d+)/.exec(t) || /(-?\d{1,2}\.\d{3,})\s*(?:,|%2C)\s*(-?\d{1,3}\.\d{3,})/i.exec(t);
    if (m) {
      var p = { lat: redondo(+m[1]), lng: redondo(+m[2]) };
      if (enSalta(p)) return p;
    }
    var l = /https?:\/\/(?:maps\.app\.goo\.gl|goo\.gl\/maps|(?:www\.|maps\.)?google\.[a-z.]+\/maps|maps\.google\.[a-z.]+|(?:www\.)?waze\.com|ul\.waze\.com)[^\s]*/i.exec(t);
    return l ? { link: l[0] } : null;
  }
  // El mismo formato que usa WhatsApp cuando comparte una ubicación
  function enlace(p) { return p.link || 'https://maps.google.com/?q=' + p.lat + ',' + p.lng; }
  function coordenadas(p) { return p.link ? '' : p.lat + ', ' + p.lng; }

  /* ---------- GPS ---------- */
  function gps(bien, mal) {
    if (!navigator.geolocation) { mal('Este navegador no puede ver tu ubicación. Marcala en el mapa.'); return; }
    navigator.geolocation.getCurrentPosition(function (r) {
      bien({ lat: redondo(r.coords.latitude), lng: redondo(r.coords.longitude), prec: Math.round(r.coords.accuracy || 0) });
    }, function (e) {
      mal(e && e.code === 1 ? 'No tenemos permiso para ver tu ubicación. Marcala en el mapa.' : 'No pudimos encontrar tu ubicación. Marcala en el mapa.');
    }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 });
  }

  /* ---------- Vista chica del punto (sin biblioteca: mosaicos y pin) ---------- */
  function pin(clase) {
    var s = crear('span', 'pin' + (clase ? ' ' + clase : '')); s.setAttribute('aria-hidden', 'true');
    s.innerHTML = '<svg viewBox="0 0 40 52" width="40" height="52" focusable="false"><path d="M20 51 4.8 30.6A19 19 0 1 1 35.2 30.6Z" fill="#E30613" stroke="#fff" stroke-width="2"/><path d="M9.5 21 20 11.2 30.5 21h-5L20 15.9 14.5 21Z" fill="#fff"/><path d="M14.6 22.4h10.8v5.4H14.6Z" fill="#fff"/></svg>';
    return s;
  }
  function atribucion() {
    var a = crear('a', 'mapa__osm', '© OpenStreetMap'); a.href = 'https://www.openstreetmap.org/copyright'; a.target = '_blank'; a.rel = 'noopener'; return a;
  }
  function mini(p, ancho, alto) {
    var c = crear('div', 'mini-mapa'), z = 16, n = Math.pow(2, z), r = p.lat * Math.PI / 180;
    var x = (p.lng + 180) / 360 * n, y = (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * n;
    ancho = (ancho || 560) / 512; alto = (alto || 150) / 512;
    for (var i = Math.floor(x - ancho); i <= Math.floor(x + ancho); i++) for (var j = Math.floor(y - alto); j <= Math.floor(y + alto); j++) {
      var im = document.createElement('img'); im.alt = ''; im.width = im.height = 256;
      im.src = MOSAICO.replace('{z}', z).replace('{x}', i).replace('{y}', j);
      im.style.left = 'calc(50% + ' + Math.round((i - x) * 256) + 'px)'; im.style.top = 'calc(50% + ' + Math.round((j - y) * 256) + 'px)';
      c.appendChild(im);
    }
    c.appendChild(pin()); c.appendChild(atribucion());
    return c;
  }

  /* ---------- Mapa para marcar el punto: se mueve el mapa, el pin queda en el centro ---------- */
  var capa, mapaL, cartel, buscar, vista, alConfirmar, ok, cargando;
  function cargar(listo, mal) {
    if (window.L && window.L.map) { listo(); return; }
    if (cargando) { cargando.push([listo, mal]); return; }
    cargando = [[listo, mal]];
    var fin = function (i) { var c = cargando; cargando = null; c.forEach(function (x) { x[i](); }); };
    var css = document.createElement('link'); css.rel = 'stylesheet'; css.href = LIB + '.css'; document.head.appendChild(css);
    var s = document.createElement('script'); s.src = LIB + '.js';
    s.onload = function () { fin(0); }; s.onerror = function () { s.remove(); fin(1); };
    document.head.appendChild(s);
  }
  function decir(t, mal) { cartel.textContent = t; cartel.className = 'mapa__cartel' + (mal ? ' mapa__cartel--mal' : ''); }
  var AYUDA = 'Mové el mapa hasta que el pin quede justo en la entrada.';

  // Nominatim (OpenStreetMap): solo cuando el cliente toca «Buscar» o al abrir el mapa con el barrio ya escrito
  function ubicar(texto, bien, mal) {
    var u = 'https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=ar&bounded=1&viewbox=' + ZONA + '&q=' + encodeURIComponent(texto.replace(/\s*\(.*?\)\s*$/, ''));
    fetch(u).then(function (r) { return r.json(); }).then(function (d) { if (d && d[0]) bien({ lat: +d[0].lat, lng: +d[0].lon }); else mal(); }).catch(mal);
  }
  function armar() {
    if (capa) return;
    capa = crear('dialog', 'carrito mapa'); capa.setAttribute('aria-labelledby', 'mapa-titulo');
    var cab = crear('div', 'carrito__cab'), h = crear('h2', 'carrito__titulo', 'Marcá la ubicación'); h.id = 'mapa-titulo';
    cab.appendChild(h); cab.appendChild(boton('carrito__cerrar', 'Volver', function () { capa.close(); }));
    var f = crear('form', 'mapa__buscar'); f.setAttribute('role', 'search');
    buscar = document.createElement('input'); buscar.type = 'text'; buscar.className = 'campo__in'; buscar.placeholder = 'Barrio, calle o link de Google Maps'; buscar.setAttribute('aria-label', 'Buscá un barrio o una calle, o pegá el link de Google Maps'); buscar.autocomplete = 'off'; buscar.enterKeyHint = 'search';
    var bb = crear('button', 'btn btn--negro btn--chico btn--sin-flecha', 'Buscar'); bb.type = 'submit';
    f.appendChild(buscar); f.appendChild(bb);
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var t = buscar.value.trim(); if (!t) return;
      var p = leer(t);
      if (p && p.link) { terminar(p); return; }
      if (p) { ir(p, 17); return; }
      decir('Buscando…');
      ubicar(t, function (q) { ir(q, 16); }, function () { decir('No lo encontramos en el mapa. Probá con el barrio de al lado o movelo hasta tu obra.', true); });
    });
    var zona = crear('div', 'mapa__zona'); vista = crear('div', 'mapa__vista'); zona.appendChild(vista); zona.appendChild(pin('pin--centro'));
    zona.appendChild(boton('btn btn--chico btn--sin-flecha mapa__gps', 'Mi ubicación', function (e) {
      var b = e.currentTarget; b.disabled = true; decir('Buscando tu ubicación…');
      gps(function (p) { b.disabled = false; ir(p, 18); }, function (t) { b.disabled = false; decir(t.replace(' Marcala en el mapa.', ' Mové el mapa hasta tu obra.'), true); });
    }));
    cartel = crear('p', 'mapa__cartel', AYUDA); cartel.setAttribute('role', 'status');
    var pie = crear('div', 'mapa__pie');
    ok = boton('btn btn--rojo', 'Confirmar la ubicación', function () {
      // de lejos el pin puede errarle por varias cuadras: primero se acerca y recién ahí se confirma
      if (mapaL.getZoom() < 15) { mapaL.setZoom(16); decir('Te acercamos el mapa. Poné el pin justo en la entrada y confirmá.'); return; }
      var c = mapaL.getCenter(); terminar({ lat: redondo(c.lat), lng: redondo(c.lng) });
    });
    pie.appendChild(cartel); pie.appendChild(ok);
    capa.appendChild(cab); capa.appendChild(f); capa.appendChild(zona); capa.appendChild(pie);
    capa.addEventListener('click', function (e) { if (e.target === capa) capa.close(); });
    document.body.appendChild(capa);
  }
  function terminar(p) { var fn = alConfirmar; alConfirmar = null; capa.close(); if (fn) fn(p); }
  function ir(p, z) { if (mapaL) mapaL.setView([p.lat, p.lng], z); decir(enSalta(p) ? AYUDA : 'Ese punto queda lejos de Salta. Mové el mapa hasta tu obra.', !enSalta(p)); }
  // o: { punto, barrio }. alListo recibe el punto confirmado
  function mapa(o, alListo) {
    armar(); alConfirmar = alListo; ok.disabled = true; buscar.value = '';
    if (window.DONCOCO_CAPA) window.DONCOCO_CAPA.abrir(capa); else capa.showModal();
    decir('Cargando el mapa…');
    cargar(function () {
      var L = window.L, ini = o.punto && o.punto.lat != null ? o.punto : null;
      if (!mapaL) {
        mapaL = L.map(vista, { zoomControl: false, attributionControl: true, maxZoom: 19, minZoom: 9 }).setView([CORRALON.lat, CORRALON.lng], 13);
        mapaL.attributionControl.setPrefix(false);
        L.control.zoom({ position: 'topright', zoomInTitle: 'Acercar', zoomOutTitle: 'Alejar' }).addTo(mapaL);
        var fallas = 0, anda = false;
        L.tileLayer(MOSAICO, { maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>' })
          .on('tileload', function () { anda = true; }).on('tileerror', function () { if (!anda && ++fallas === 4) decir('El mapa no carga con esta conexión. Pegá arriba el link de Google Maps y tocá Buscar.', true); }).addTo(mapaL);
        mapaL.on('movestart', function () { capa.classList.add('mapa--mueve'); }).on('moveend', function () { capa.classList.remove('mapa--mueve'); });
      }
      mapaL.invalidateSize(); ok.disabled = false;
      if (ini) ir(ini, 17);
      else {
        mapaL.setView([CORRALON.lat, CORRALON.lng], 13); decir(AYUDA);
        if (o.barrio) { buscar.value = o.barrio; ubicar(o.barrio, function (q) { if (capa.open) ir(q, 16); }, function () { decir('No tenemos ' + o.barrio + ' en el mapa. Movelo hasta tu obra o buscá una calle cercana.'); }); }
      }
    }, function () { decir('El mapa no carga con esta conexión. Pegá arriba el link de Google Maps y tocá Buscar.', true); });
  }

  return { gps: gps, mapa: mapa, mini: mini, leer: leer, enlace: enlace, coordenadas: coordenadas, enSalta: enSalta };
})();
