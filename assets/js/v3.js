/* Don Coco — sistema v3: menú, reparto de WhatsApp, reglas, promos con tarjeta y destacados Jadever.
   Va después de vigencia.js, promos-bancarias.js y jadever-productos.js. */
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
      var logos = crear('div', 'promo__logos');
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

  // Vidriera del inicio: los 8 marcados con "vidriera" en black-coco-productos.js (5 marcas), con el logo de su marca.
  // Hasta el 28/11 con el precio de Black Coco; desde el 29/11 con el de contado o transferencia de siempre (contado_normal).
  // Si faltan esos datos: los destacados de jadever-productos.js con el precio de lista.
  var vid = document.querySelector('[data-vidriera]');
  var BC = window.DONCOCO_BLACKCOCO;
  var pesos = function (n) { return '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
  var vigenteBC = (window.DONCOCO_VIGENTE || function () { return true; })(null, '2026-11-28');
  // Tarjeta del inicio (24/12, Jesús: «tomar lo mejor de ml»): foto, marca, nombre, un precio grande, 6 cuotas y un botón.
  // 3 cuotas, precio de lista, código, características y «Consultar» están en el detalle (se abre con la foto o el nombre).
  var tarjetaProducto = function (o) {
    var a = crear('article', 'tarj');
    var foto = crear('a', 'tarj__foto'); foto.href = o.ver; foto.tabIndex = -1; foto.setAttribute('aria-hidden', 'true');
    if (o.mejor) { // etiqueta de precio colgante (21/12, Jesús: el chip negro «está horrible, sin alma»)
      var et = crear('span', 'etiq-mejor');
      et.appendChild(crear('span', 'etiq-mejor__a', 'Acá está'));
      et.appendChild(crear('span', 'etiq-mejor__b', 'más barato'));
      a.classList.add('tarj--mejor'); foto.appendChild(et);
    } else if (o.chip) foto.appendChild(crear('span', 'tarj__chip' + (o.chipLiq ? ' tarj__chip--negro' : ''), o.chip));
    var img = document.createElement('img');
    img.src = o.img; img.alt = ''; img.width = 400; img.height = 400; img.loading = 'lazy';
    foto.appendChild(img); a.appendChild(foto);
    var c = crear('div', 'tarj__cuerpo');
    c.appendChild(crear('p', 'tarj__marca', /otras marcas/i.test(o.marca) ? '\u00a0' : o.marca));
    var h3 = crear('h3', 'tarj__nombre'), nl = crear('a', null, o.nombre + (o.detalle ? ' ' + o.detalle : '')); nl.href = o.ver; h3.appendChild(nl); c.appendChild(h3);
    var pr = crear('div', 'tarj__precio');
    if (o.antes && o.antes > o.precio) { var an = crear('p', 'tarj__antes'); an.appendChild(crear('span', 'visually-hidden', 'Antes ')); an.appendChild(crear('del', null, pesos(o.antes))); pr.appendChild(an); }
    pr.appendChild(crear('p', 'd tarj__num', pesos(o.precio)));
    if (o.antes && o.antes > o.precio) pr.appendChild(crear('p', 'tarj__ahorro', 'Ahorrás ' + pesos(Math.round(o.antes) - Math.round(o.precio))));
    if (o.lista) {   // Mercado Pago, sobre el precio de lista
      var cu = crear('p', 'tarj__cuotas cuotas-mp'), mp = document.createElement('img');
      mp.src = 'assets/img/pagos/mercado-pago.png'; mp.alt = 'Mercado Pago'; mp.width = 276; mp.height = 71; mp.loading = 'lazy';
      cu.appendChild(mp); cu.appendChild(crear('span', null, '6 cuotas de ' + pesos(Math.ceil(o.lista * 0.948 / 6)))); pr.appendChild(cu);
    }
    c.appendChild(pr);
    var CAR = window.DONCOCO_CARRITO, b;
    if (CAR) { b = CAR.boton(function () { return o.item; }, 'btn--negro tarj__btn'); b.setAttribute('aria-label', 'Agregar al carrito: ' + o.nombre + ' ' + o.marca); }
    else { b = crear('a', 'btn btn--negro btn--chico btn--sin-flecha tarj__btn', 'Ver'); b.href = o.ver; }
    c.appendChild(b);
    a.appendChild(c);
    return a;
  };
  if (vid && BC) {
    // Desde el 9/12: la vidriera va por rubro, con pestañas (Jesús: «exhibí más productos y clasificá por rubros»).
    // En cada rubro, hasta 8 artículos de sus marcas, alternando marca por marca: primero los marcados con "vidriera",
    // después los "destacado", después el resto con foto; los "A pedido" van al final.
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
      { id: 'terminaciones', nombre: 'Puertas', cat: 'aberturas', marcas: ['oblak', 'cielofacil'] }
    ];
    var POR_RUBRO = 10;
    var vigente = window.DONCOCO_VIGENTE || function () { return true; };
    var grupoBC = function (id) { for (var i = 0; i < BC.grupos.length; i++) if (BC.grupos[i].id === id) return BC.grupos[i].nombre; return ''; };
    var marcaBC = function (id) { for (var i = 0; i < BC.marcas.length; i++) if (BC.marcas[i].id === id) return BC.marcas[i]; return null; };
    var orden = function (p) { return (p.pedido ? 1000 : 0) + (p.vidriera != null ? p.vidriera : p.destacado != null ? 20 + p.destacado : 100); };
    var elegir = function (r) {
      if (r.mejor) {
        // Mejor precio (21/12): más baratos que las tiendas online grandes (comparación del 19/12); sin los que ya son oportunidad
        var todosM = [], vistosM = {};
        BC.marcas.forEach(function (m) { if (!vigente(m.desde || null, null)) return; m.productos.forEach(function (p) { if (p.mejor_precio != null && !p.oportunidad && p.stock !== 0 && p.foto) todosM.push({ p: p, m: m, mejor: true }); }); });
        todosM.sort(function (a, b) { return a.p.mejor_precio - b.p.mejor_precio; });
        return todosM.filter(function (e) { var k = e.m.id + '|' + e.p.nombre; if (vistosM[k]) return false; vistosM[k] = 1; return true; }).slice(0, 10);
      }
      if (r.opor) {
        // Oportunidades (19/12): artículos parados, contado −15 %, en el orden de oportunidad_orden; uno por artículo
        var todosO = [], vistosO = {};
        BC.marcas.forEach(function (m) { if (!vigente(m.desde || null, null)) return; m.productos.forEach(function (p) { if (p.oportunidad && p.stock !== 0 && p.foto) todosO.push({ p: p, m: m }); }); });
        todosO.sort(function (a, b) { return a.p.oportunidad_orden - b.p.oportunidad_orden; });
        return todosO.filter(function (e) { var k = e.m.id + '|' + e.p.nombre; if (vistosO[k]) return false; vistosO[k] = 1; return true; }).slice(0, 10);
      }
      if (r.grupos) {
        // Rubros de mostrador (24/12): por familia, alternando, con foto distinta y precio al día
        var fams = [], porFam = {}, fotos = {}, salen = [];
        BC.marcas.forEach(function (m) { m.productos.forEach(function (p) {
          if (r.grupos.indexOf(p.grupo) < 0 || !p.foto || p.pedido || p.stock === 0 || !(p.contado_normal || p.contado)) return;
          var f = p.sub || p.grupo; if (!porFam[f]) { porFam[f] = []; fams.push(f); } porFam[f].push({ p: p, m: m });
        }); });
        for (var v = 0; v < 40 && salen.length < POR_RUBRO; v++) fams.forEach(function (f) {
          while (porFam[f].length && salen.length < POR_RUBRO) { var e = porFam[f].shift(); if (fotos[e.p.foto]) continue; fotos[e.p.foto] = 1; salen.push(e); break; }
        });
        return salen;
      }
      var colas = r.marcas.map(marcaBC).filter(function (m) { return m && vigente(m.desde || null, null); }).map(function (m) {
        return m.productos.filter(function (p) { return p.foto; }).slice().sort(function (x, y) { return orden(x) - orden(y); }).map(function (p) { return { p: p, m: m }; });
      });
      var sale = [], vistos = {};
      // alternando marcas; dentro de cada marca, lo que es a pedido va último
      [null].forEach(function () {
        var hay = true;
        while (sale.length < POR_RUBRO && hay) {
          hay = false;
          colas.forEach(function (c) {
            if (sale.length >= POR_RUBRO) return;
            for (var i = 0; i < c.length; i++) {
              var e = c[i], k = e.m.id + e.p.codigo;
              if (vistos[k]) continue;
              // una sola presentación por artículo (mismo nombre)
              var kn = e.m.id + '|' + e.p.nombre;
              if (vistos[kn]) { vistos[k] = 1; continue; }
              vistos[k] = vistos[kn] = 1; sale.push(e); hay = true; break;
            }
          });
        }
      });
      return sale;
    };
    var tarjetaBC = function (e) {
      var p = e.p, m = e.m, promo = m.tipo === '23', liq = m.tipo === 'liq';
      var NV = window.DONCOCO_NAVIDAD, nav = NV && NV.activa() ? NV.precio(p, m.id) : null;
      var bc = promo && vigenteBC;
      var op = p.oportunidad && p.stock !== 0 ? p.oportunidad : null;
      if (op) nav = null;
      var precio = op || (nav != null ? nav : bc ? p.contado : (p.contado_normal || p.contado));
      return tarjetaProducto({
        mejor: !!e.mejor && !op,
        img: 'assets/img/black-coco/' + p.foto, nombre: p.nombre, detalle: p.detalle, marca: m.nombre,
        chip: op ? '25% menos' : nav != null ? '23% menos' : liq ? 'Liquidación' : p.pedido ? 'A pedido' : '', chipLiq: nav == null && !op,
        precio: precio, lista: p.lista, ver: 'precios.html?art=' + encodeURIComponent(p.codigo),
        antes: op || nav != null ? p.contado_normal : null,
        item: { codigo: p.codigo, nombre: p.nombre, detalle: p.detalle, marca: m.nombre, precio: precio, lista: p.lista, club: p.club, foto: 'assets/img/black-coco/' + p.foto }
      });
    };
    var tabs = document.querySelector('[data-vidriera-rubros]');
    var rubros = RUBROS.map(function (r) { return { r: r, items: elegir(r) }; }).filter(function (x) { return x.items.length; });
    var ver = crear('p', 'vidriera__ver');
    var verA = crear('a', 'btn btn--linea btn--chico', '');
    ver.appendChild(verA);
    var notaMejor = crear('p', 'vidriera__nota', 'Comparamos el mismo artículo con el precio publicado en tiendas online grandes el 19/12/2026. Los precios pueden cambiar.'); notaMejor.hidden = true; ver.appendChild(notaMejor);
    vid.id = 'vidriera-panel';
    vid.setAttribute('role', 'tabpanel');
    vid.parentNode.insertBefore(ver, vid.nextSibling);
    // Destacados de la semana (los elige elegidos.js): primera pestaña
    var dest = window.DONCOCO_ELEGIDOS || [];
    if (dest.length) rubros.unshift({ r: { id: 'destacados', nombre: 'Destacados', dest: true }, items: dest.slice(0, 10) });
    var mostrar = function (i, foco) {
      var x = rubros[i];
      vid.innerHTML = '';
      x.items.forEach(function (e) { vid.appendChild(tarjetaBC(e)); });
      verA.textContent = x.r.dest ? 'Ver todos los precios' : x.r.opor ? 'Ver todas las oportunidades' : x.r.mejor ? 'Ver todos los de mejor precio' : 'Ver todos los precios de ' + x.r.nombre.toLowerCase();
      var primera = x.r.opor ? 'oportunidades' : x.r.mejor ? 'mejor-precio' : x.r.cat;
      verA.href = x.r.dest ? 'precios.html' : 'precios.html#' + primera;
      notaMejor.hidden = !x.r.mejor;
      if (tabs) Array.prototype.forEach.call(tabs.children, function (b, j) {
        b.setAttribute('aria-selected', j === i ? 'true' : 'false');
        b.tabIndex = j === i ? 0 : -1;
        if (j === i) { vid.setAttribute('aria-labelledby', b.id); if (foco) b.focus(); }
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
    var tpl = car.querySelector('[data-slides-tarjeta]');
    if (tpl && P) {
      var vig = window.DONCOCO_VIGENTE || function () { return true; };
      P.promos.filter(function (p) { return p.vitrina && vig(p.desde, p.hasta); }).forEach(function (p) {
        var sl = crear('article', 'slide slide--rojo slide--tarjeta');
        sl.setAttribute('aria-roledescription', 'diapositiva');
        var logoDe = function (n, clase) {
          var l = P.logos[n]; if (!l) return null;
          var caja = crear('span', clase + ' ' + clase + '--' + n);
          var img = document.createElement('img'); img.src = l.src; img.alt = l.alt; img.width = l.ancho; img.height = l.alto; img.loading = 'lazy';
          caja.appendChild(img); return caja;
        };
        // franja de arriba: los logos de la tarjeta o el banco en placas blancas y el «cuándo» en negro
        var vi = crear('div', 'slide__visual slide__visual--pago');
        var fila = crear('div', 'pago__logos' + ((p.logos || []).length === 1 ? ' pago__logos--uno' : ''));
        (p.logos || []).forEach(function (n) { var c = logoDe(n, 'pago__logo'); if (c) fila.appendChild(c); });
        (p.marcas || []).forEach(function (m) { fila.appendChild(crear('span', 'pago__logo lab', m)); });
        vi.appendChild(fila);
        var cu = crear('p', 'pago__dias');
        cu.appendChild(crear('span', 'lab', 'Cuándo'));
        cu.appendChild(crear('span', 'd', p.dias));
        if (p.hasta) { var f = p.hasta.split('-'); cu.appendChild(crear('span', 'pago__hasta', 'Hasta el ' + Number(f[2]) + '/' + Number(f[1]))); }
        vi.appendChild(cu);
        sl.appendChild(vi);
        // texto: el plan y el descuento en una línea, y al pie con qué más hay promo
        var tx = crear('div', 'slide__texto');
        var et = crear('p', 'lab amarillo', 'Promo con tarjeta');
        if (p.quien) et.appendChild(crear('span', 'pago__quien', ' · ' + p.quien));
        tx.appendChild(et);
        var of = crear('p', 'pago__oferta');
        of.appendChild(crear('span', 'd slide__plan', p.plan));
        of.appendChild(crear('span', 'slide__extra', p.extra));
        tx.appendChild(of);
        tx.appendChild(crear('p', 'slide__bajada', p.para));
        var ac = crear('div', 'acciones');
        var bt = crear('a', 'btn btn--amarillo', 'Ver todas las promos'); bt.href = '#tarjetas';
        ac.appendChild(bt); tx.appendChild(ac);
        var vistos = {}, otros = [];
        (p.logos || []).forEach(function (n) { vistos[n] = 1; });
        P.promos.forEach(function (o) {
          if (o === p || !vig(o.desde, o.hasta)) return;
          (o.logos || []).forEach(function (n) { if (!vistos[n]) { vistos[n] = 1; otros.push(n); } });
        });
        if (otros.length) {
          var mas = crear('div', 'pago__mas');
          mas.appendChild(crear('p', 'lab', 'También hay promos con'));
          var tira = crear('div', 'pago__tira');
          otros.forEach(function (n) { var c = logoDe(n, 'pago__mini'); if (c) tira.appendChild(c); });
          mas.appendChild(tira); tx.appendChild(mas);
        }
        sl.appendChild(tx);
        car.insertBefore(sl, tpl);
      });
      tpl.parentNode.removeChild(tpl);
    }
    var slides = car.querySelectorAll('.slide');
    var cont = document.querySelector('[data-contador]');
    var puntos = document.querySelector('[data-puntos]');
    var actual = 0, dos = function (n) { return (n < 10 ? '0' : '') + n; };
    var ir = function (i) { actual = (i + slides.length) % slides.length; car.scrollTo({ left: actual * car.clientWidth, behavior: 'smooth' }); marcar(); };
    var marcar = function () {
      if (cont) cont.textContent = dos(actual + 1) + ' / ' + dos(slides.length);
      if (puntos) Array.prototype.forEach.call(puntos.children, function (b, k) { b.setAttribute('aria-current', String(k === actual)); });
    };
    if (puntos) Array.prototype.forEach.call(slides, function (s, k) {
      var b = crear('button', 'carrusel__punto'); b.type = 'button'; b.setAttribute('aria-label', 'Ir a la promoción ' + (k + 1));
      b.addEventListener('click', function () { ir(k); parar(); });
      puntos.appendChild(b);
    });
    car.addEventListener('scroll', function () {
      var i = Math.round(car.scrollLeft / car.clientWidth);
      if (i !== actual) { actual = i; marcar(); }
    }, { passive: true });
    var prev = document.querySelector('[data-prev]'), next = document.querySelector('[data-next]');
    if (prev) prev.addEventListener('click', function () { ir(actual - 1); parar(); });
    if (next) next.addEventListener('click', function () { ir(actual + 1); parar(); });
    car.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); ir(actual + 1); parar(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); ir(actual - 1); parar(); }
    });
    var timer = null, parar = function () { clearInterval(timer); timer = null; };
    var quieto = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!quieto && slides.length > 1) {
      timer = setInterval(function () { ir(actual + 1); }, 6000);
      ['mouseenter', 'focusin', 'touchstart'].forEach(function (ev) { car.addEventListener(ev, parar, { passive: true }); });
    }
    window.addEventListener('resize', function () { car.scrollTo({ left: actual * car.clientWidth }); });
    marcar();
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

  // Aparición suave al entrar en pantalla
  var items = document.querySelectorAll('.aparece');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else items.forEach(function (el) { el.classList.add('visto'); });
})();
