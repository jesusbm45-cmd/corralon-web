/* Don Coco — sistema v3: menú, reparto de WhatsApp, reglas, promos con tarjeta y destacados Jadever.
   Va después de vigencia.js, promos-bancarias.js, elegidos.js, carrito.js y tarjeta.js. */
(function () {
  'use strict';

  function crear(tag, clase, texto) {
    var el = document.createElement(tag);
    if (clase) el.className = clase;
    if (texto != null) el.textContent = texto;
    return el;
  }

  // Menú de celular
  var boton = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');
  if (boton && menu) {
    var cerrar = function () { menu.classList.remove('abierto'); boton.setAttribute('aria-expanded', 'false'); boton.textContent = 'Menú'; };
    boton.addEventListener('click', function () {
      var abierto = menu.classList.toggle('abierto');
      boton.setAttribute('aria-expanded', String(abierto));
      boton.textContent = abierto ? 'Cerrar' : 'Menú';
    });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) cerrar(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(); });
  }

  var anio = document.querySelector('[data-anio]');
  if (anio) anio.textContent = new Date().getFullYear();

  // Reparto de pedidos entre Luisa y Dante (uno al azar por visita). Los data-wa-fijo no se tocan.
  var WA_LUISA = '5493874742440', WA_DANTE = '5493874452416', asesor = null;
  try { asesor = sessionStorage.getItem('doncoco-wa'); } catch (e) {}
  // Quien eligió vendedor en Mi cuenta va siempre con el mismo (Jesús, 25/12)
  try { var pref = localStorage.getItem('doncoco-vendedor'); if (pref === WA_LUISA || pref === WA_DANTE) { asesor = pref; sessionStorage.setItem('doncoco-wa', pref); } } catch (e) {}
  if (asesor !== WA_LUISA && asesor !== WA_DANTE) {
    asesor = Math.random() < 0.5 ? WA_LUISA : WA_DANTE;
    try { sessionStorage.setItem('doncoco-wa', asesor); } catch (e) {}
  }

  // Cinta métrica: números cada 10 cm (120 px)
  document.querySelectorAll('[data-regla]').forEach(function (r) {
    var vertical = r.classList.contains('regla-v');
    var largo = vertical ? r.offsetHeight : r.offsetWidth;
    for (var i = 1; i * 120 < largo; i++) {
      var n = crear('span', 'regla__n', String(i * 10));
      if (vertical) n.style.top = (i * 120) + 'px'; else n.style.left = (i * 120) + 'px';
      r.appendChild(n);
    }
  });

  // Promos con tarjeta
  var P = window.DONCOCO_PROMOS, caja = document.querySelector('[data-promos]');
  if (P && caja) {
    var vigente = window.DONCOCO_VIGENTE || function () { return true; };
    caja.textContent = '';
    P.promos.filter(function (p) { return vigente(p.desde, p.hasta); }).forEach(function (p) {
      var a = crear('article', 'promo promo--' + ['rojo', 'negro', 'amarillo'][caja.children.length % 3] + ' aparece');
      var logos = crear('div', 'promo__logos promo__logos--' + ((p.logos || [])[0] || 'otra'));
      (p.logos || []).forEach(function (n) {
        var l = P.logos[n]; if (!l) return;
        var img = document.createElement('img');
        img.src = l.src; img.alt = l.alt; img.width = l.ancho; img.height = l.alto; img.loading = 'lazy';
        logos.appendChild(img);
      });
      (p.marcas || []).forEach(function (m) { logos.appendChild(crear('span', 'texto', m)); });
      a.appendChild(logos);
      var cuerpo = crear('div', 'promo__cuerpo');
      cuerpo.appendChild(crear('p', 'lab promo__dias', p.dias));
      cuerpo.appendChild(crear('p', 'd promo__plan', p.plan));
      cuerpo.appendChild(crear('p', 'promo__extra', p.extra));
      cuerpo.appendChild(crear('p', 'promo__para', p.para));
      if (p.tabla) { // 11/12: la tabla completa del plan (ej. Mercado Pago de 1 a 12 cuotas, con el recargo de 9 y 12)
        var tb = crear('dl', 'promo__tabla');
        p.tabla.forEach(function (f) { var fila = crear('div', 'promo__fila' + (/más/.test(f[1]) ? ' promo__fila--rec' : '')); fila.appendChild(crear('dt', null, f[0])); fila.appendChild(crear('dd', null, f[1])); tb.appendChild(fila); });
        cuerpo.appendChild(tb); a.classList.add('promo--tabla');
      }
      a.appendChild(cuerpo);
      if (p.hasta) { var f = p.hasta.split('-'); cuerpo.appendChild(crear('p', 'lab promo__hasta', 'Hasta el ' + Number(f[2]) + '/' + Number(f[1]))); }
      caja.appendChild(a);
    });
    var legal = document.querySelector('[data-promos-legal]');
    if (legal && P.legal) legal.textContent = P.legal;
  }

  /* ---------- Vidriera del inicio: pestañas por rubro con las tarjetas de tarjeta.js ----------
     Entran artículos con foto, con precio y con stock; uno por artículo (no por medida o color).
     Rubros por marca: se alternan las marcas, primero los «vidriera» y los «destacado». Rubros de mostrador: se alternan las familias. */
  var vid = document.querySelector('[data-vidriera]');
  var BC = window.DONCOCO_BLACKCOCO, CAT = window.DONCOCO_CATALOGO, TAR = window.DONCOCO_TARJETA;
  var vigente = window.DONCOCO_VIGENTE || function () { return true; };
  if (vid && BC && CAT && TAR) (function () {   // función aparte: con «var» sueltos, el resto del archivo pisaba «tabs» y «pagina» y las pestañas no se marcaban (27/12)
    var RUBROS = [
      { id: 'oportunidades', nombre: 'Oportunidades', opor: true },
      { id: 'obra', nombre: 'Obra gruesa', cat: 'obra-gruesa', grupos: ['cem', 'lad', 'bloq'] },
      { id: 'hierros', nombre: 'Hierros y chapas', cat: 'hierros', grupos: ['hie', 'chap'] },
      { id: 'herramientas', nombre: 'Herramientas', cat: 'herramientas-electricas', marcas: ['jadever', 'lusqtoff', 'total'] },
      { id: 'luz', nombre: 'Electricidad', cat: 'electricidad', grupos: ['luz'] },
      { id: 'griferias', nombre: 'Griferías', cat: 'griferias', marcas: ['mozart', 'peirano', 'fv'] },
      { id: 'sanitarios', nombre: 'Sanitarios', cat: 'sanitarios', marcas: ['roca', 'ferrum', 'mipileta', 'capea'] },
      { id: 'pinturas', nombre: 'Pinturas', cat: 'pinturas', marcas: ['polacrin', 'casablanca', 'talento', 'megaflex'] },
      { id: 'agua', nombre: 'Tanques', cat: 'agua', marcas: ['tinacos', 'mym'] },
      { id: 'terminaciones', nombre: 'Puertas', cat: 'aberturas', grupos: ['abe'], solo: /puerta|port[oó]n/i }
    ];
    var CUANTOS = 10;   // el CSS muestra 8, 9 o 10 según cuántas columnas entran
    var ARTS = {}, todosA = [];
    BC.marcas.forEach(function (m) { if (!vigente(m.desde || null, m.hasta || null)) return; ARTS[m.id] = CAT.agrupar(m); todosA = todosA.concat(ARTS[m.id]); });
    var grupoBC = function (id) { for (var i = 0; i < BC.grupos.length; i++) if (BC.grupos[i].id === id) return BC.grupos[i].nombre; return ''; };
    var hay = function (p) { return p.foto && p.stock !== 0 && !p.pedido && (p.contado_normal || p.contado); };
    var copia = function (a, p) { return { m: a.m, vars: a.vars, colores: a.colores, hermanos: a.hermanos, sub: a.sub, grupo: a.grupo, top: a.top, v: a.v, p: p }; };
    // la variante que se muestra: con foto, precio y stock (la preferida de catalogo.js si cumple)
    var conStock = function (a) { var q = hay(a.pref) ? a.pref : a.vars.filter(hay)[0]; return q ? copia(a, q) : null; };
    var orden = function (a) { var p = a.p; return p.vidriera != null ? p.vidriera : p.destacado != null ? 20 + p.destacado : 100; };
    var alternar = function (colas) {
      var sale = [], fotos = {}, quedan = true;
      while (sale.length < CUANTOS && quedan) {
        quedan = false;
        colas.forEach(function (c) {
          while (c.length && sale.length < CUANTOS) { var x = c.shift(); if (fotos[x.p.foto]) continue; fotos[x.p.foto] = 1; sale.push(x); quedan = true; break; }
        });
      }
      return sale;
    };
    var elegir = function (r) {
      if (r.opor) {
        var l = []; todosA.forEach(function (a) { var q = a.vars.filter(function (p) { return p.oportunidad && hay(p); })[0]; if (q) l.push(copia(a, q)); });
        return l.sort(function (x, y) { return x.p.oportunidad_orden - y.p.oportunidad_orden; }).slice(0, CUANTOS);
      }
      if (r.grupos) {
        var fams = [], por = {};
        todosA.forEach(function (a) { if (r.grupos.indexOf(a.grupo) < 0) return; var x = conStock(a); if (!x || (r.solo && !r.solo.test(x.p.nombre))) return; var f = a.sub.id; if (!por[f]) { por[f] = []; fams.push(por[f]); } por[f].push(x); });
        fams.forEach(function (l) { l.sort(function (x, y) { return y.v - x.v; }); });   // de cada familia, lo que más se pide
        return alternar(fams.sort(function (x, y) { return y[0].v - x[0].v; }));
      }
      return alternar(r.marcas.filter(function (id) { return ARTS[id]; }).map(function (id) {
        return ARTS[id].map(conStock).filter(Boolean).sort(function (x, y) { return orden(x) - orden(y); });
      }));
    };
    var opciones = { ver: function (p) { return 'precios.html?art=' + encodeURIComponent(p.codigo); }, grupo: grupoBC, simple: true };
    var tabs = document.querySelector('[data-vidriera-rubros]');
    var unRubro = vid.getAttribute('data-grupos');   // páginas de rubro: una sola lista, sin pestañas
    if (unRubro) RUBROS = [{ id: 'rubro', grupos: unRubro.split(' ') }];
    var rubros = RUBROS.map(function (r) { return { r: r, items: elegir(r) }; }).filter(function (x) { return x.items.length >= (unRubro ? 1 : 4); });
    // Destacados de la semana (los elige elegidos.js): primera pestaña
    var dest = (window.DONCOCO_ELEGIDOS || []).map(function (e) {
      var a = (ARTS[e.m.id] || []).filter(function (x) { return x.vars.indexOf(e.p) >= 0; })[0];
      return a ? copia(a, e.p) : null;
    }).filter(Boolean);
    if (dest.length && !unRubro) rubros.unshift({ r: { id: 'destacados', nombre: 'Destacados', dest: true }, items: dest.slice(0, CUANTOS) });
    var arriba = vid.parentNode.querySelector('.ini__cabeza .btn');
    var ver = crear('p', 'vidriera__ver'), verA = crear('a', 'btn btn--linea btn--chico', '');
    ver.appendChild(verA);
    vid.id = 'vidriera-panel';
    if (!unRubro) vid.setAttribute('role', 'tabpanel');
    if (!unRubro) vid.parentNode.insertBefore(ver, vid.nextSibling);
    var mostrar = function (i, foco) {
      var x = rubros[i];
      vid.textContent = '';
      x.items.forEach(function (a) { vid.appendChild(TAR.tarjeta(a, opciones)); });
      if (unRubro) return;
      verA.textContent = x.r.dest ? 'Ver todo el catálogo' : x.r.opor ? 'Ver todas las oportunidades' : 'Ver todo en ' + x.r.nombre.toLowerCase();
      verA.href = x.r.dest ? 'precios.html' : 'precios.html#' + (x.r.opor ? 'oportunidades' : x.r.cat);
      if (arriba) arriba.href = verA.href;   // «Ver todos los precios» lleva al mismo rubro (Jesús, 27/12)
      if (tabs) Array.prototype.forEach.call(tabs.children, function (b, j) {
        b.setAttribute('aria-selected', j === i ? 'true' : 'false');
        b.tabIndex = j === i ? 0 : -1;
        if (j === i) { vid.setAttribute('aria-labelledby', b.id); if (foco) b.focus(); if (tabs.scrollWidth > tabs.clientWidth) tabs.scrollTo({ left: b.offsetLeft - tabs.offsetLeft - 16, behavior: 'smooth' }); }
      });
    };
    if (tabs) {
      tabs.setAttribute('role', 'tablist');
      tabs.setAttribute('aria-label', 'Rubros');
      rubros.forEach(function (x, i) {
        var b = crear('button', 'vidriera-rubros__tab', x.r.nombre);
        b.type = 'button'; b.id = 'vr-' + x.r.id;
        b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'vidriera-panel');
        b.addEventListener('click', function () { mostrar(i); });
        b.addEventListener('keydown', function (ev) {
          var n = ev.key === 'ArrowRight' ? i + 1 : ev.key === 'ArrowLeft' ? i - 1 : null;
          if (n == null) return;
          ev.preventDefault(); mostrar((n + rubros.length) % rubros.length, true);
        });
        tabs.appendChild(b);
      });
    }
    mostrar(0);
  })();

  /* ---------- Menú: cuántos artículos hay en el carrito · Celular: barra de abajo ---------- */
  var abrirCarrito = function (e) { if (window.DONCOCO_CARRITO) { e.preventDefault(); window.DONCOCO_CARRITO.abrir(); } };
  var pagina = (location.pathname.split('/').pop() || 'index.html');
  var barra = crear('nav', 'barra'); barra.setAttribute('aria-label', 'Accesos rápidos');
  [['Productos', 'precios.html', ['precios.html', 'navidad.html', 'jadever.html']], ['Calcular', 'calculadora.html', ['calculadora.html']], ['Carrito', 'precios.html?carrito', []],
    ['WhatsApp', 'https://wa.me/' + WA_LUISA + '?text=Hola%20Don%20Coco', []]].forEach(function (o, i) {
    var l = crear('a', 'barra__op' + (i === 3 ? ' barra__op--wa' : ''), o[0]); l.href = o[1];
    if (o[2].indexOf(pagina) >= 0) l.setAttribute('aria-current', 'page');
    if (i === 2) { l.setAttribute('data-carrito', ''); var n = crear('span', 'nav__n'); n.setAttribute('data-carrito-n', ''); n.hidden = true; l.appendChild(n); }
    barra.appendChild(l);
  });
  document.body.appendChild(barra);
  document.querySelectorAll('[data-carrito]').forEach(function (l) { l.addEventListener('click', abrirCarrito); });
  var contarCarrito = function (n) {
    document.querySelectorAll('[data-carrito-n]').forEach(function (e) { var sube = n && e.textContent !== String(n); e.textContent = n; e.hidden = !n; if (sube) { e.classList.remove('nav__n--salta'); void e.offsetWidth; e.classList.add('nav__n--salta'); } });
    document.querySelectorAll('[data-carrito]').forEach(function (l) { l.setAttribute('aria-label', 'Tu carrito: ' + (n === 1 ? '1 artículo' : (n || 'sin') + ' artículos')); });
  };
  var guardados = 0; try { var gs = JSON.parse(localStorage.getItem('doncoco-carrito') || '[]'); guardados = Array.isArray(gs) ? gs.length : 0; } catch (e) {}
  contarCarrito(guardados);
  window.addEventListener('doncoco-carrito', function (e) { contarCarrito(e.detail); });

  /* ---------- Costo del envío por barrio (inicio) ---------- */
  var zona = document.querySelector('[data-zona]'), CARR = window.DONCOCO_CARRITO;
  if (zona && CARR && CARR.zona) {
    CARR.barrios();
    var zi = zona.querySelector('input'), zr = zona.querySelector('[data-zona-res]'), plata = function (n) { return '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
    // Loteo o barrio que no está en la lista (Jesús, 24/12): marca la ubicación y la consulta sale con el punto en el mapa
    var fueraDeLista = function (t) {
      var U = window.DONCOCO_UBICACION, pedir = function (p) {
        zr.textContent = ''; zr.appendChild(document.createTextNode(p ? 'Listo, ya tenemos el punto en el mapa. ' : 'El barrio no está en la lista. Marcá la ubicación y consultá el costo. '));
        if (!p && U) { var b = crear('button', 'enlace', 'Marcar la ubicación en el mapa'); b.type = 'button'; b.addEventListener('click', function () { U.mapa({ barrio: t }, pedir); }); zr.appendChild(b); zr.appendChild(document.createTextNode(' ')); }
        var a = crear('a', 'enlace', 'Preguntar el costo por WhatsApp'); a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('data-wa-fijo', '');
        a.href = 'https://wa.me/' + asesor + '?text=' + encodeURIComponent('Hola Don Coco, quiero saber cuánto sale el envío a ' + t + '.' + (p ? '\nUbicación: ' + U.enlace(p) + (U.coordenadas(p) ? '\nLat y long: ' + U.coordenadas(p) : '') : ''));
        zr.appendChild(a); if (p) a.focus();
      };
      pedir();
    };
    var verZona = function () {
      var t = zi.value.trim(); if (!t) { zr.textContent = 'Ingresá tu barrio para ver el costo y desde qué monto va bonificado.'; return; }
      var z = CARR.zona(t); zr.textContent = '';
      if (!z) { fueraDeLista(t); return; }
      zr.appendChild(crear('strong', null, plata(z.flete))); zr.appendChild(document.createTextNode(' a ' + t + ' (' + z.n + ').'));
      zr.appendChild(document.createElement('br')); zr.appendChild(document.createTextNode('Bonificado en compras desde ' + plata(z.gratis) + '. Entrega a pie de camión.'));
    };
    zona.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); verZona(); });
    zi.addEventListener('change', verZona);
  }

  if (asesor === WA_DANTE) {
    document.querySelectorAll('a[href^="https://wa.me/' + WA_LUISA + '"]:not([data-wa-fijo])').forEach(function (a) {
      a.href = a.href.replace('wa.me/' + WA_LUISA, 'wa.me/' + WA_DANTE);
    });
  }


  // «Tu pedido»: el formulario está plegado en el inicio; lo abren el botón y cualquier enlace a #pedido (24/12)
  var cajaP = document.getElementById('pedido'), abreP = document.querySelector('[data-abre-pedido]');
  if (cajaP && abreP) {
    var abrirPedido = function (si, foco) {
      cajaP.hidden = !si; abreP.setAttribute('aria-expanded', String(si));
      if (si) { cajaP.scrollIntoView({ block: 'center' }); if (foco) cajaP.querySelector('input').focus({ preventScroll: true }); }
    };
    abreP.addEventListener('click', function () { abrirPedido(cajaP.hidden, true); });
    document.addEventListener('click', function (e) { var l = e.target.closest('a[href$="#pedido"]'); if (l) { e.preventDefault(); if (history.replaceState) history.replaceState(null, '', '#pedido'); abrirPedido(true, true); } });
    if (location.hash === '#pedido') window.addEventListener('load', function () { abrirPedido(true); });
  }

  // Consultá tu pedido o acopio: va al WhatsApp del vendedor elegido
  var fp = document.querySelector('[data-pedido]');
  if (fp) fp.addEventListener('submit', function (e) {
    e.preventDefault();
    var fac = fp.factura.value.trim(), nom = fp.nombre.value.trim();
    var err = fp.querySelector('[data-pedido-error]');
    if (!fac && !nom) { err.hidden = false; fp.factura.focus(); return; }
    err.hidden = true;
    var num = fp.vendedor.value || asesor;
    var t = 'Hola Don Coco, quiero consultar ' + fp.tipo.value + '.';
    if (fac) t += '\nFactura o remito: ' + fac;
    if (nom) t += '\nNombre: ' + nom;
    var url = 'https://wa.me/' + num + '?text=' + encodeURIComponent(t);
    var a = document.createElement('a');
    a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('data-wa-fijo', '');
    a.textContent = 'Consultar pedido'; a.hidden = true;
    fp.appendChild(a); a.click(); a.remove();
  });


  // Carrusel de promociones
  var car = document.querySelector('[data-pista]');
  if (car) {
    // Lámina «Pagá en cuotas»: todas las promos vigentes de promos-bancarias.js, una por renglón
    var lamP = car.querySelector('[data-lamina-pagos]'), ulP = car.querySelector('[data-pagos]');
    if (lamP && ulP && P) {
      P.promos.filter(function (p) { return vigente(p.desde, p.hasta); }).slice(0, 4).forEach(function (p) {
        var li = crear('li'), lo = crear('span', 'pagos__logos'), tx = crear('div');
        (p.logos || []).forEach(function (n) { var l = P.logos[n]; if (!l) return; var i = document.createElement('img'); i.src = l.src; i.alt = l.alt; i.width = l.ancho; i.height = l.alto; lo.appendChild(i); });
        var pl = crear('p', 'pagos__plan', p.plan + ' '); if (!/^con /i.test(p.extra)) pl.appendChild(crear('b', null, p.extra)); tx.appendChild(pl);   // «Con Mercado Pago» ya lo dice el logo
        tx.appendChild(crear('p', 'pagos__dias', p.dias));
        li.appendChild(lo); li.appendChild(tx); ulP.appendChild(li);
      });
      if (ulP.children.length) lamP.hidden = false; else lamP.parentNode.removeChild(lamP);
    } else if (lamP) lamP.parentNode.removeChild(lamP);
    // Pasarela (Jesús, 24/12: «que vaya cambiando a medida que pasa el tiempo»): cambia sola cada 6 s; abajo, una pestaña
    // por placa que se va llenando. Se detiene mientras tiene el mouse o el foco encima y después sigue.
    var slides = car.querySelectorAll('.lam'), pasos = document.querySelector('[data-pasos]'), marco = car.parentNode;
    var actual = -1, DURA = 6000, timer = null, resta = DURA, desde = 0, encima = false;
    var quieto = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches), pausa = quieto;
    var tabs = Array.prototype.map.call(slides, function (s, k) {
      var b = crear('button', 'paso-carrusel'); b.type = 'button'; b.setAttribute('aria-label', 'Ver: ' + (s.getAttribute('data-rotulo') || k + 1));
      b.appendChild(crear('span', 'paso-carrusel__barra')); b.appendChild(crear('span', 'paso-carrusel__txt', s.getAttribute('data-rotulo') || ''));
      b.addEventListener('click', function () { ir(k); }); if (pasos) pasos.appendChild(b); return b;
    });
    var correr = function () {
      clearTimeout(timer); timer = null; var si = !pausa && !encima && !document.hidden && slides.length > 1;
      marco.classList.toggle('carrusel--anda', si);
      if (si) { desde = Date.now(); timer = setTimeout(function () { ir(actual + 1); }, resta); }
    };
    var frenar = function () { if (timer) resta = Math.max(400, resta - (Date.now() - desde)); correr(); };
    // Cada placa baja su foto recién cuando le va a tocar (la de ahora y la que sigue). Lo que no se muestra por fecha no se baja
    var traer = function (s) { if (!s) return; s.classList.add('lam--lista'); Array.prototype.forEach.call(s.querySelectorAll('img[data-src]'), function (im) { if (im.closest('[hidden]')) return; im.src = im.getAttribute('data-src'); im.removeAttribute('data-src'); }); };
    var ir = function (i) {
      actual = (i + slides.length) % slides.length; resta = DURA; traer(slides[actual]);
      var sigue = slides[(actual + 1) % slides.length]; if (document.readyState === 'complete') traer(sigue); else window.addEventListener('load', function () { traer(sigue); }, { once: true });
      Array.prototype.forEach.call(slides, function (s, k) { s.classList.toggle('lam--ve', k === actual); s.inert = k !== actual; });
      tabs.forEach(function (b, k) { b.classList.remove('paso-carrusel--va'); if (k === actual) { void b.offsetWidth; b.classList.add('paso-carrusel--va'); } b.setAttribute('aria-current', String(k === actual)); });
      correr();
    };
    if (pasos && slides.length > 1) {
      var bp = crear('button', 'pausa-carrusel', pausa ? 'Seguir' : 'Pausa'); bp.type = 'button';
      bp.addEventListener('click', function () { pausa = !pausa; bp.textContent = pausa ? 'Seguir' : 'Pausa'; frenar(); }); pasos.appendChild(bp);
    }
    car.addEventListener('mouseenter', function () { encima = true; frenar(); });
    car.addEventListener('mouseleave', function () { encima = false; correr(); });
    car.addEventListener('focusin', function (e) { if (e.target.matches(':focus-visible')) { encima = true; frenar(); } });
    car.addEventListener('focusout', function () { encima = false; correr(); });
    document.addEventListener('visibilitychange', frenar);
    car.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); ir(actual + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); ir(actual - 1); }
    });
    var x0 = null, y0 = 0;   // en el celular se pasa con el dedo
    car.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    car.addEventListener('touchend', function (e) {
      if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) ir(actual + (dx < 0 ? 1 : -1));
    }, { passive: true });
    ir(0);
  }


  // Cinta de beneficios: cada tramo mide un múltiplo de 10 cm (120 px) para que las marcas empalmen al dar la vuelta
  var cintaPista = document.querySelector('.cinta__pista');
  if (cintaPista) {
    var medir = function () {
      Array.prototype.forEach.call(cintaPista.children, function (li) {
        li.style.minWidth = '';
        li.style.minWidth = Math.ceil(li.getBoundingClientRect().width / 120) * 120 + 'px';
      });
    };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(medir); else medir();
    window.addEventListener('resize', medir);
  }

  // Videos cortos (27/12): cualquier botón con data-video="archivo" lo abre en una capa. Se baja recién al tocarlo y nunca arranca solo con la página
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-video]'); if (!b) return;
    var n = b.getAttribute('data-video'), t = b.querySelector('strong'), d = crear('dialog', 'video'), v = crear('video'), x = crear('button', 'video__x', 'Cerrar');
    x.type = 'button'; d.setAttribute('aria-label', t ? t.textContent : 'Video'); v.controls = true; v.preload = 'none'; v.setAttribute('playsinline', ''); v.width = 720; v.height = 1280; v.poster = 'assets/video/' + n + '.webp?v=20261229h'; v.src = 'assets/video/' + n + '.mp4?v=20261229h';
    d.appendChild(x); d.appendChild(v); document.body.appendChild(d);
    x.addEventListener('click', function () { d.close(); }); d.addEventListener('click', function (ev) { if (ev.target === d) d.close(); });
    d.addEventListener('close', function () { v.pause(); v.removeAttribute('src'); v.load(); d.remove(); b.focus(); });
    if (window.DONCOCO_CAPA) window.DONCOCO_CAPA.abrir(d); else d.showModal();
    var q = v.play(); if (q && q.catch) q.catch(function () {});
    if (window.gtag) window.gtag('event', 'video', { video: n });
  });

  // Aparición suave al entrar en pantalla
  var items = document.querySelectorAll('.aparece');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else items.forEach(function (el) { el.classList.add('visto'); });
})();
