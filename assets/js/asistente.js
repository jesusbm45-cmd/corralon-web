/* Don Coco — asistente de la web y WhatsApp flotante (24/12/2026, Jesús: «atención primaria… que no tenga información sensible»).
   Contesta en este orden, y lo primero que alcanza es lo que sale:
   0) criterios.js: lo interno del corralón no se contesta; los trámites del cliente y la negociación van al vendedor;
   1) respuestas fijas de RESP (horario, envíos, pagos, Club…): no usan el servidor;
   2) artículos: busca con el buscador de la web y muestra el mismo precio y stock que ya están publicados;
   Cuánto material: calcula en el chat con calculadora.js. Cuál conviene: manda al servidor hasta 14 artículos publicados y la IA elige entre esos.
   3) lo demás va a /c/asistente, que solo conoce una hoja de información pública: no ve PalJet, clientes, chats ni correos;
   4) si nada alcanza, pasa al vendedor por WhatsApp con la pregunta escrita.
   La lista de materiales (escrita o en foto) usa lista.js y termina en el carrito. Nada de la charla se guarda. */
(function () {
  'use strict';
  var wa = document.querySelector('.wa'); if (!wa || document.querySelector('[data-lista]')) return;
  var VER = ((document.currentScript || {}).src || '').split('?')[1] || '', CAR = function () { return window.DONCOCO_CARRITO; };
  function crear(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function normal(t) { return (t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function pesos(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function linea() { var n = null; try { n = sessionStorage.getItem('doncoco-wa'); } catch (e) {} return n === '5493874452416' ? n : '5493874742440'; }
  var HOY = (location.search.match(/[?&]previa=(\d{4}-\d{2}-\d{2})/) || [])[1] || new Date(Date.now() - 108e5).toISOString().slice(0, 10);

  // Hoy y mañana con su horario. En FIJOS van los días distintos (los mismos que en la hoja del servidor)
  var FIJOS = { '2026-12-25': 0, '2026-12-31': [8.5, 13], '2027-01-01': 0 }, SEM = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  function abre(iso) { if (iso in FIJOS) return FIJOS[iso]; var w = new Date(iso + 'T12:00:00Z').getUTCDay(); return w === 0 ? 0 : w === 6 ? [8.5, 14] : [8.5, 18]; }
  function mas(iso, n) { return new Date(Date.parse(iso + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10); }
  function nomDia(iso) { return SEM[new Date(iso + 'T12:00:00Z').getUTCDay()] + ' ' + (+iso.slice(8)) + '/' + (+iso.slice(5, 7)); }
  function proximo() {
    var a = abre(HOY), h = new Date(Date.now() - 108e5), hora = h.getUTCHours() + h.getUTCMinutes() / 60, t;
    if (a && hora < a[1]) return hora < a[0] ? 'Hoy ' + nomDia(HOY) + ' abrimos de 8:30 a ' + a[1] + '.' : 'Ahora estamos abiertos, hasta las ' + a[1] + '.';
    t = a ? 'Por hoy ya cerramos.' : 'Hoy ' + nomDia(HOY) + ' está cerrado.';
    for (var k = 1; k < 8; k++) { var d2 = mas(HOY, k), b = abre(d2); if (b) return t + ' ' + (k === 1 ? 'Mañana ' : 'Volvemos el ') + nomDia(d2) + (k === 1 ? ' atendemos' : ',') + ' de 8:30 a ' + b[1] + '.'; }
    return t;
  }

  var RESP = [
    [/como (se )?(usa|uso|funciona|compro|se compra|hago (un |el |mi )?(pedido|compra))\b.{0,25}$|\btutorial\b|\bguia\b (de|para)|como (hago|puedo) (para )?compr/, 'Es así de simple:\n1. Buscá el artículo o entrá por rubro y tocá «Agregar».\n2. Abrí «Tu carrito» y elegí envío o retiro.\n3. Poné tus datos y cómo querés pagar.\n4. Mandalo por WhatsApp: tu vendedor lo confirma.\nSi ya sos cliente, en Mi cuenta ves tus compras, obras y envíos. También te calculo materiales o te leo una lista.', ['Ver productos', 'precios.html']],
    [/\bpag\w+\b.*\b(retir|busc|lleg|entreg|recib)|\b(retir|busc)\w*\b.*\bpag/, 'El pago lo coordinás con el vendedor cuando te confirma el pedido. En el carrito elegís cómo: contado, transferencia o cuotas.'],   // [qué preguntan, qué se contesta, [botón, enlace]]
    [/\b(horario|hora|abren|abiert|cierran|cerrad|atienden|domingo|feriado|fiestas)/, function () { return proximo() + ' Lo habitual: lunes a viernes de 8:30 a 18 y sábados de 8:30 a 14.'; }],
    [/\b(donde (estan|queda|es)|direccion|ubicacion|como llego|local|sucursal)/, 'Estamos en Barrio 31 de Octubre, Manzana 1B, Lote 1, zona sur de Salta.', ['Cómo llegar', 'index.html#contacto']],
    [/\b(cuota|tarjeta|visa|mastercard|mercado ?pago|hipotecario|debito|credito|promo|banco)/, 'Aceptamos tarjetas y Mercado Pago. En cada artículo ves el precio en 3 y 6 cuotas, y acá están las promos de hoy.', ['Ver las promos', 'index.html#tarjetas']],
    [/\b(forma[s]? de pago|medio[s]? de pago|como (puedo )?pag|efectivo|transferencia|contado)/, 'Podés pagar en efectivo, por transferencia, con tarjeta o con Mercado Pago. El precio grande de cada artículo es de contado o transferencia.', ['Ver las promos', 'index.html#tarjetas']],
    [/\b(club|pases?|cupon|sorteo)\b/, 'Con cada compra de $100.000 o más sumás un pase, hasta uno por día. Con 5 pases tenés un cupón de 10% para pinturas, herramientas y terminaciones, con tope de $15.000. No se usa en artículos de Liquidación.', ['Conocé el Club', 'club.html']],
    [/\b(factura|iva\b|cuit|monotribut)/, 'Todo lo de la web va con factura. En el carrito elegís si sos consumidor final, responsable inscripto, monotributista o exento.'],
    [/\b(retir(o|ar|an|arlo|arla)|pasar a buscar|paso a buscar|pasar (hoy|mañana))/, function () { return 'Sí, podés retirar en el local. Armá el pedido acá, elegí «Retiro en el corralón» y mandalo: cuando el vendedor te confirma, pasás directo. ' + proximo(); }],
    [/\b(vendedor|asesor|persona|humano|telefono|whatsapp|llamar|hablar)/, 'Te atienden Luisa (387 474-2440) y Dante (387 445-2416).', ['WhatsApp']],
    [/^(hola|buenas|buen dia|buenos dias|que tal)[\s!.,]*$/, 'Hola. Contame qué estás buscando.'],
    [/^(gracias|muchas gracias|ok|dale|listo|genial|perfecto)[\s!.,]*$/, 'De nada. Si te falta algo más, escribime.']
  ];
  function fija(r) { return typeof r[1] === 'function' ? r[1]() : r[1]; }
  var CUANTO = /\b(cuant[oa]s? .*(necesito|lleva|llevan|entra|entran|hace falta|hacen falta|uso|ocupo|van|preciso)|calcul[aoe]|calculadora|para (una|un|\d+) (pared|losa|techo|piso|patio|cielorraso|contrapiso|carpeta|revoque)?.*\d+ ?(x|por) ?\d)/;
  var CONSEJO = /\b(convien|recomend|aconsej|mejor|diferencia|sirve[ns]?|cual(es)?\b|que .{0,24}(uso|pongo|necesito|compro|llevo|va|lleva)\b|como (se )?(coloc|aplic|prepar|instal|limpi|hago|pinto|usa)|se puede|instrucciones|dura|rinde|resiste|puedo (usar|pintar|poner|colocar))/;

  /* ---------- botones flotantes ---------- */
  var flot = crear('div', 'flotan'), bA = crear('button', 'flota flota--asis', 'Asistente'); bA.type = 'button'; bA.setAttribute('aria-haspopup', 'dialog');
  wa.className = 'flota flota--wa'; wa.textContent = 'WhatsApp'; wa.setAttribute('aria-label', 'Pedir por WhatsApp'); wa.target = '_blank'; wa.rel = 'noopener';
  flot.appendChild(bA); flot.appendChild(wa); document.body.appendChild(flot);
  var enBarra = document.querySelector('.barra__op--wa');   // en el celular, WhatsApp flota y su lugar de la barra es para el asistente
  if (enBarra) { var bb = crear('button', 'barra__op barra__op--wa', 'Asistente'); bb.type = 'button'; bb.setAttribute('aria-haspopup', 'dialog'); enBarra.replaceWith(bb); bb.addEventListener('click', abrir); }
  bA.addEventListener('click', abrir);
  // Se corren al bajar y vuelven al subir (botones.css). El margen de 8 px evita que parpadeen con el dedo quieto
  var antesY = window.scrollY, pide = false;
  window.addEventListener('scroll', function () { if (pide) return; pide = true; requestAnimationFrame(function () { pide = false; var y = Math.max(0, window.scrollY), dif = y - antesY; if (Math.abs(dif) < 8) return; flot.classList.toggle('flotan--baja', dif > 0 && y > 200); antesY = y; clearTimeout(tTapa); tTapa = setTimeout(tapa, 140); }); }, { passive: true });
  // En el celular, si WhatsApp quedaría encima de «Agregar» o de «− cantidad +», se esconde (Jesús, 26/12/2026)
  var tTapa; function tapa() {
    var t = false, W = window.innerWidth, H = window.innerHeight; if (W <= 760) { var x = W - 82, y1 = H - 154, y2 = H - 72; document.querySelectorAll('.pone, a.tarj__btn, .calc__acciones .btn').forEach(function (e) { if (t) return; var r = e.getBoundingClientRect(); if (r.width && r.right > x && r.bottom > y1 && r.top < y2) t = true; }); }
    flot.classList.toggle('flotan--tapa', t);
  }
  window.addEventListener('doncoco-carrito', function () { setTimeout(tapa, 60); }); setTimeout(tapa, 1500);

  /* ---------- panel ---------- */
  var d = null, log, caja, campo, zona, turnos = [], ocupado = false, charla = false;
  function armar() {
    d = crear('dialog', 'asis'); d.setAttribute('aria-labelledby', 'asis-t');
    var cab = crear('div', 'asis__cab'), ic = crear('span', 'asis__ico'), tt = crear('div'), h = crear('h2', 'd asis__t', 'Asistente'); h.id = 'asis-t'; tt.appendChild(h); tt.appendChild(crear('p', 'asis__sub', 'Contesta un programa. Para algo puntual, te pasa con un vendedor.'));
    var x = crear('button', 'asis__x', 'Cerrar'); x.type = 'button'; x.addEventListener('click', function () { d.close(); }); ic.setAttribute('aria-hidden', 'true'); cab.appendChild(ic); cab.appendChild(tt); cab.appendChild(x); d.appendChild(cab);
    zona = crear('div', 'asis__zona'); log = crear('div', 'asis__log'); log.setAttribute('role', 'log'); log.setAttribute('aria-live', 'polite'); zona.appendChild(log); d.appendChild(zona);
    caja = crear('form', 'asis__caja'); campo = crear('input'); campo.type = 'text'; campo.maxLength = 400; campo.placeholder = 'Escribí tu consulta'; campo.setAttribute('aria-label', 'Tu consulta'); campo.autocomplete = 'off'; campo.enterKeyHint = 'send';
    var en = crear('button', 'btn btn--negro btn--chico btn--sin-flecha', 'Enviar'); en.type = 'submit'; caja.appendChild(campo); caja.appendChild(en); d.appendChild(caja);
    caja.addEventListener('submit', function (e) { e.preventDefault(); var t = campo.value.trim(); if (!t || ocupado) return; campo.value = ''; preguntar(t); });
    campo.addEventListener('paste', function (e) { var t = (e.clipboardData || { getData: function () { return ''; } }).getData('text'); if (t.trim().split(/\n/).length > 1) { e.preventDefault(); lista(t); } });   // una lista pegada va derecho al lector
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    document.body.appendChild(d);
    dice('Hola. Decime qué necesitás, o elegí:'); opciones();
  }
  function abrir() { if (!d) armar(); if (window.DONCOCO_CAPA) window.DONCOCO_CAPA.abrir(d); else d.showModal(); }
  function bajar() { zona.scrollTop = zona.scrollHeight; }
  function dice(t, boton, que) {
    var m = crear('div', 'asis__m', null); m.appendChild(crear('p', null, t));
    if (boton) { var a = crear('a', 'btn btn--chico ' + (boton[1] ? 'btn--linea' : 'btn--negro'), boton[1] ? boton[0] : 'Escribir por WhatsApp');
      if (boton[1]) { a.href = boton[1]; if (boton[1].charAt(0) === '#' || boton[1].split('#')[0] === (location.pathname.split('/').pop() || 'index.html')) a.addEventListener('click', function (e) { e.preventDefault(); var id = boton[1].split('#')[1]; d.addEventListener('close', function () { setTimeout(function () { var o = id && document.getElementById(id); if (o) o.scrollIntoView(); }, 80); }, { once: true }); d.close(); }); }
      else { a.href = 'https://wa.me/' + linea() + '?text=' + encodeURIComponent('Hola Don Coco' + (que ? ', ' + que : '')); a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('data-wa-fijo', ''); }
      m.appendChild(a); }
    log.appendChild(m); bajar(); return m;
  }
  function opciones() {
    var c = crear('div', 'asis__ops');
    var EN = document.querySelector('[data-cuenta]');
    (EN ? [['Resumen de mi obra'], ['Qué me falta retirar'], ['Mis notas de crédito'], ['Quiero pedir un cambio'], ['Exportar a Excel'], ['Cómo entrar a mi cuenta']].map(function (x) { return [x[0], function () { preguntar(x[0]); }]; }) : [['Tengo una lista de materiales', function () { lista(''); }], ['Cuánto sale el envío', function () { envio(); }], ['Cuánto material necesito', function () { calcular(''); }], ['Cuál me conviene', function () { charla = true; dice('Contame qué querés hacer y te digo cuál llevar. Por ejemplo: colgar estantes en una pared de ladrillo.'); campo.focus(); }],
      ['Horarios y dirección', function () { preguntar('Horarios y dirección'); }], ['Formas de pago', function () { preguntar('Formas de pago'); }], ['Hablar con un vendedor', function () { preguntar('Hablar con un vendedor'); }]]).forEach(function (o, i) {
      var b = crear('button', 'asis__op' + (i ? '' : ' asis__op--1'), o[0]); b.type = 'button'; b.addEventListener('click', o[1]); c.appendChild(b); });
    log.appendChild(c);
  }

  /* ---------- envío ---------- */
  function barrioEn(t) {   // busca un barrio de la lista adentro de la pregunta; el nombre más largo gana
    var F = window.DONCOCO_FLETES, n = ' ' + normal(t).replace(/[^a-z0-9ñ]+/g, ' ').trim() + ' ', m = null; if (!F) return null;
    F.lugares.forEach(function (l) { var k = normal(l[0]).replace(/\s*\(.*\)$/, '').replace(/[^a-z0-9ñ]+/g, ' ').trim(); if (k.length > 3 && n.indexOf(' ' + k + ' ') >= 0 && (!m || k.length > m.k)) m = { k: k.length, n: l[0] }; });
    if (m) return m.n; var C = CAR(); return C && C.zona && C.zona(t) ? t : null;
  }
  function envio(t) {
    t = t && t.replace(/[?!.,;\s]+$/, '');
    var b = t ? barrioEn(t.replace(/^.*\b(barrio|a|hasta|para)\s+/i, '')) || barrioEn(t) : null, z = b && CAR() && CAR().zona(b);
    if (z) return dice('El envío a ' + b.charAt(0).toUpperCase() + b.slice(1) + ' sale ' + pesos(z.flete) + ' y va bonificado desde ' + pesos(z.gratis) + ' de compra. El día lo confirma el vendedor.');
    if (!CAR()) return dice('Poné tu barrio en la página de inicio y ves el costo.', ['Ver el costo', 'index.html#envio']);
    esperaBarrio = true; dice(t ? 'No tengo ese barrio en la lista. Probá con el nombre de otro cercano, o mandale tu ubicación a un vendedor.' : 'Llevamos a la obra en Salta y alrededores. A qué barrio sería?', t ? ['WhatsApp'] : null, t ? 'quiero saber cuánto sale el envío a: ' + t : '');
  }
  var esperaBarrio = false;

  /* ---------- lista de materiales ---------- */
  function traer(etiqueta, donde) { return new Promise(function (ok, mal) { var e = document.createElement(etiqueta); if (etiqueta === 'link') { e.rel = 'stylesheet'; e.href = donde; } else e.src = donde; e.onload = ok; e.onerror = mal; document.head.appendChild(e); }); }
  function pedirLista() { return window.DONCOCO_LISTA_PEDIDO ? Promise.resolve() : Promise.all([window.DONCOCO_BUSCAR ? window.DONCOCO_BUSCAR.cargar() : null, traer('link', 'assets/css/lista.css?' + VER)]).then(function () { return traer('script', 'assets/js/lista.js?' + VER); }); }
  function lista(t) {
    if (!CAR()) { location.href = 'lista.html'; return; }
    var v = dice('Abriendo el lector de listas…');
    pedirLista().then(function () {
      v.remove(); var r = crear('div', 'asis__lista lis'); 
      r.innerHTML = '<form class="lis__form" data-lista-form><label class="lis__o" for="asis-lista">Escribí o pegá tu lista, un material por renglón</label><textarea id="asis-lista" rows="5" maxlength="4000" placeholder="10 bolsas de cemento&#10;6 hierros del 8"></textarea><p class="lis__err" role="alert" data-lista-err hidden></p><button class="btn btn--rojo" type="submit">Armar mi pedido</button><div class="lis__foto" data-lista-foto hidden><label class="btn btn--linea lis__subir">Subir una foto de la lista<input type="file" accept="image/*" data-lista-img></label></div><p class="lis__nota">La lee una inteligencia artificial de Anthropic y puede equivocarse: revisala antes de pedir. No guardamos la foto ni la lista.</p></form><div class="lis__res" data-lista-res aria-live="polite" hidden></div>';
      r.querySelector('textarea').value = t || ''; log.appendChild(r); window.DONCOCO_LISTA_PEDIDO.montar(r); r.scrollIntoView({ block: 'start' });
      if (t) r.querySelector('form').requestSubmit();
    }, function () { v.remove(); dice('No pudimos abrir el lector. Fijate la conexión, o mandale la lista a un vendedor.', ['WhatsApp'], 'te paso mi lista de materiales:'); });
  }

  /* ---------- cuál conviene ---------- */
  // Junta artículos publicados que tengan que ver con la pregunta; la IA elige entre esos y no puede nombrar otros
  var vistos = [], sumados = [], mostrados = '';   // lo último que se mostró y lo que ya fue al carrito: con eso la charla no pierde el hilo
  var NADA = /\b(conviene\w*|recomend\w*|aconsej\w*|mejor\w*|diferencia\w*|sirv\w*|entre|para|uso|usar|usarl\w*|pongo|poner|hacer|hago|como|casa|cuando|sobre|puede|puedo|tengo|quiero|colocar?|coloca|preparo?|llevo|compro|se|mi|mis|o|si|no|mas|menos|barat\w*|economic\w*|marca|buen[oa]?|ese|esa|esos|eso|este|esta|esto|primer[oa]?|segund[oa]?|dale|agreg\w*|sum\w*|carrito|dos|tres|vez|veces|gastar|entiendo|nada|algo|cosas?|trabajos?|soy|cliente|ya|retir\w*|esperar|sin|hoy|mañana|garantia|trae\w*|aparte|tambien|compra\w*|tiene|son|fue|cada|bien|igual|necesit\w*|llev\w*|alcanza)\b/g;
  var POR_USO = [[/pintura|pintar/, ['latex', 'sintetico', 'esmalte']], [/goter|filtra|humedad/, ['membrana', 'hidrofugo']], [/agua (fria|caliente)/, ['fusion']], [/desague|cloaca/, ['pvc']], [/pegar (ceramic|porcel)|pegamento/, ['pegamento']], [/taladr|agujer|colgar|estante/, ['taladro', 'mecha', 'tarugo']], [/amolad|cortar/, ['amoladora', 'disco']], [/lijar|lijador/, ['lijadora', 'lija']], [/atornill/, ['atornillador']], [/regar|manguera/, ['manguera']], [/biodigest|cloaca|pozo|efluente/, ['biodigestor', 'camara']], [/tanque|agua de lluvia|reserva/, ['tanque', 'bomba']], [/calefon|termotanque|agua caliente/, ['termotanque', 'calefon']], [/reja|soldar|soldad/, ['soldadora', 'electrodos', 'disco']], [/puerta/, ['puerta', 'cerradura', 'manija']], [/techo|chapa/, ['chapa', 'membrana', 'cumbrera']], [/ba(n|ñ)o/, ['inodoro', 'griferia', 'lavatorio']], [/cocina|bacha|mesada/, ['bacha', 'griferia']], [/vereda|entrada|patio|cochera/, ['adoquin', 'malla', 'cemento']], [/\bluz|electric|enchufe|toma/, ['toma', 'cable', 'termica']], [/jardin|pasto|riego/, ['manguera', 'bordeadora']], [/regal/, ['amoladora', 'lijadora', 'atornillador', 'llaves', 'pinza', 'linterna']]];
  function palabrasDe(n) {
    var ws = n.replace(RELLENO, ' ').replace(NADA, ' ').replace(/[^a-z0-9ñ.,/\s]/g, ' ').split(/\s+/).filter(function (w) { return w.length > 2; }).slice(0, 5);
    POR_USO.forEach(function (x) { if (x[0].test(n)) x[1].forEach(function (w) { if (ws.indexOf(w) < 0) ws.push(w); }); }); return ws;
  }
  function consejo(t, n) {
    if (!window.DONCOCO_BUSCAR) return servidor(t);
    ocupado = true;
    var HERR = /taladr|amolad|lijador|atornill|rotomart|sierra|soldador|herramienta/, MATER = /^(pared|ladrillo|ceramic|hierro|madera|hormigon|cuadro|colgar|estante|cable|bateria|agujer|cortar|lijar|herramienta|cuenta|cargar|datos|nuevo|pagar)/;   // si se habla de una herramienta, el material es el uso y no lo que busca
    var antes = turnos.filter(function (x) { return x.r === 'u'; }).slice(-5, -1).map(function (x) { return normal(x.t); }).join(' '), esHerr = HERR.test(antes + ' ' + n), saca = function (w) { return !(esHerr && MATER.test(w)); }, hoyW = palabrasDe(n).filter(saca), ws = hoyW.concat(palabrasDe(antes).filter(function (w) { return saca(w) && hoyW.indexOf(w) < 0; })).slice(0, 9);
    var F = window.DONCOCO_FICHAS ? Promise.resolve() : traer('script', 'assets/js/fichas.js?' + VER).catch(function () {});
    return F.then(function () { return Promise.all(ws.map(function (w) { return window.DONCOCO_BUSCAR(w, 12).catch(function () { return { r: [] }; }); })); }).then(function (rs) {
      rs = rs.filter(function (x) { return !x.q || ws.indexOf(x.q) >= 0; });   // sin las palabras que el buscador «corrigió»: acá confunden
      var l = [], ya = {}; vistos.forEach(function (e) { ya[e.p.codigo] = 1; });
      for (var k = 0; k < 12; k++) rs.forEach(function (x) { var e = x.r[k]; if (e && !ya[e.p.codigo]) { ya[e.p.codigo] = 1; l.push(e); } });
      var nota = function (e) { var k = normal(e.nombre + ' ' + (e.p.detalle || '')); return ws.reduce(function (s, w) { var p = hoyW.indexOf(w) >= 0 ? 2 : 1; if (k.indexOf(w.replace(/s$/, '')) === 0) p += 1; w = w.replace(/s$/, ''); return s + (new RegExp('(^|[^a-z0-9])' + w.replace(/[.\/]/g, '\\$&') + '(e?s)?($|[^a-z0-9])').test(k) ? p : 0); }, 0); };
      l = l.map(function (e, i) { return [nota(e), i, e]; }).sort(function (a, b) { return b[0] - a[0] || a[1] - b[1]; }).filter(function (x) { return x[0] > 0; }).map(function (x) { return x[2]; });
      return servidor(t, vistos.concat(l).slice(0, 20));
    });
  }

  /* ---------- cuánto material ---------- */
  var QUE = [[/membrana/, 'membrana'], [/ladrill/, 'ladrillones'], [/bloque/, 'bloques'], [/vigueta|bovedilla|\blosa/, 'losa'], [/revoque|contrapiso|carpeta|plasticor|revocar/, 'mezcla'], [/durlock|yeso|tabique/, 'seco'], [/cielorraso|\bpvc/, 'pvc'], [/chapa|cumbrera/, 'techo'], [/adoquin/, 'adoquines'], [/ceramic|porcel|pastina|pegamento/, 'ceramicos'], [/pint|sintetico|revestimiento/, 'pintura'], [/hormigon|concreto|vereda|columna|\bviga\b|platea|cemento/, 'hormigon']];
  function traerCalc() { return window.DONCOCO_CALC ? Promise.resolve() : (window.DONCOCO_BUSCAR ? window.DONCOCO_BUSCAR.cargar() : Promise.reject()).then(function () { return window.DONCOCO_CHAPAS ? 0 : traer('script', 'assets/js/calculadora-chapas.js?' + VER); }).then(function () { return traer('script', 'assets/js/calculadora.js?' + VER); }); }
  function calcular(t) {
    // las medidas y el trabajo pueden haber venido en mensajes anteriores
    ocupado = true; var n = normal(turnos.filter(function (x) { return x.r === 'u'; }).slice(-6).map(function (x) { return x.t; }).join(' ')).replace(/,/g, '.'), id = (QUE.filter(function (x) { return x[0].test(normal(t)); })[0] || [])[1] || (QUE.filter(function (x) { return x[0].test(n); })[0] || [])[1];
    traerCalc().then(function () {
      ocupado = false; var T = window.DONCOCO_CALC.tipos, tp = T.filter(function (x) { return x.id === id; })[0]; if (tp) return cuentas(tp, n);
      dice('Qué vas a hacer?'); var c = crear('div', 'asis__ops'); T.forEach(function (x) { var b = crear('button', 'asis__op', x.corto || x.nombre); b.type = 'button'; b.addEventListener('click', function () { cuentas(x, n); }); c.appendChild(b); }); log.appendChild(c); bajar();
    }).catch(function () { ocupado = false; dice('Eso lo resuelve la calculadora: ponés las medidas y te dice cuánto llevar.', ['Abrir la calculadora', 'calculadora.html']); });
  }
  function cuentas(tp, n) {
    var CA = window.DONCOCO_CALC, m = crear('div', 'asis__m asis__calc'), f = crear('div', 'asis__campos'), out = crear('div', 'asis__cuenta'), ent = {}, lin = [];
    out.setAttribute('aria-live', 'polite'); m.appendChild(crear('p', 'asis__nom', tp.nombre)); m.appendChild(crear('p', null, 'Poné tus medidas y te digo cuánto llevar.'));
    function campoDe(lab, e) { var l = crear('label', 'asis__campo'); l.appendChild(crear('span', null, lab)); l.appendChild(e); f.appendChild(l); }
    function combo(ops, alCambiar) { var s = crear('select'); ops.forEach(function (o) { var x = crear('option', null, o[1]); x.value = o[0]; s.appendChild(x); }); s.addEventListener('change', alCambiar); return s; }
    var op = combo(tp.opciones.map(function (o, i) { return [i, o[0]]; }), function () { armarCampos(); ver(); }), med = {}, frase = tp.frase.match(/\{\w+\}/g).map(function (x) { return x.slice(1, -1); });
    var par = /(\d+(?:\.\d+)?) ?(?:m|mts?|metros?)?\.? ?(?:x|por|de ancho por|de largo por) ?(\d+(?:\.\d+)?)/.exec(n), m2 = /(\d+(?:\.\d+)?) ?(?:m2|m²|mts2|metros cuadrados)/.exec(n), cm = /(\d+(?:\.\d+)?) ?(?:cm|centimetros)/.exec(n);
    if (par && +par[1] < 200 && +par[2] < 200) { med[frase[0]] = par[1]; med[frase[1]] = par[2]; }
    else if (m2 && ['ladrillones', 'bloques', 'ceramicos', 'pintura', 'adoquines', 'mezcla', 'hormigon'].indexOf(tp.id) >= 0) { med[frase[0]] = m2[1]; med[frase[1]] = 1; }   // con los m² solos: tantos metros por 1
    if (cm) med.esp = cm[1];
    function armarCampos() {
      var o = tp.opciones[+op.value]; for (var k in ent) med[k] = ent[k].value; f.textContent = ''; ent = {}; if (tp.opciones.length > 1) campoDe(tp.rotulo, op);
      (typeof tp.campos === 'function' ? tp.campos(o) : tp.campos).forEach(function (x) { var e; if (x.ops) { e = combo(x.ops, ver); if (med[x.id]) e.value = med[x.id]; } else { e = crear('input'); e.type = 'number'; e.inputMode = 'decimal'; e.min = '0'; e.step = x.paso || '0.1'; e.value = med[x.id] != null ? med[x.id] : x.deOpcion ? o[x.deOpcion] : x.def; e.addEventListener('input', ver); } ent[x.id] = e; campoDe(x.lab, e); });
    }
    function ver() {
      var o = tp.opciones[+op.value], v = {}; for (var k in ent) v[k] = ent[k].tagName === 'SELECT' ? ent[k].value : Math.max(0, parseFloat(ent[k].value) || 0);
      if (tp.id === 'pintura') v.color = CA.color(o);
      var r = tp.calc(v, o); lin = r.lineas || []; out.textContent = ''; bot.hidden = !lin.length;
      if (!lin.length) { out.appendChild(crear('p', null, r.aviso || 'Completá las medidas.')); return; }
      out.appendChild(crear('p', 'asis__pr', r.cant)); var ul = crear('ul'), tot = 0, sin = 0;
      lin.forEach(function (l) { var pr = l.p ? CA.contado(l.p) : 0; tot += pr * l.cant; if (!pr) sin++; ul.appendChild(crear('li', null, l.texto || l.cant.toLocaleString('es-AR') + ' × ' + (l.p ? l.p.nombre + (l.p.detalle ? ' · ' + l.p.detalle : '') : l.nombre))); }); out.appendChild(ul);
      if (tot && lin[0].p && CA.contado(lin[0].p)) out.appendChild(crear('p', null, pesos(tot) + ' de contado' + (sin ? ', más lo que confirma el vendedor.' : '.')));
      else out.appendChild(crear('p', null, 'El precio lo confirma el vendedor.'));
      (r.avisos || []).concat(r.nota || []).forEach(function (x) { out.appendChild(crear('p', 'asis__det', x)); });
    }
    var bot = crear('button', 'btn btn--negro btn--chico', CAR() ? 'Sumar todo al carrito' : 'Abrir la calculadora'); bot.type = 'button';
    bot.addEventListener('click', function () { if (!CAR()) { location.href = 'calculadora.html#' + tp.id; return; }
      lin.forEach(function (l) { if (l.p) CAR().agregar({ codigo: l.p.codigo, nombre: l.p.nombre, detalle: l.p.detalle, marca: l.p._m.nombre, precio: CA.contado(l.p), lista: l.p.lista, club: l.p.club, iva: window.DONCOCO_CATALOGO.ivaDe(l.p), foto: l.p.foto ? 'assets/img/black-coco/' + l.p.foto : '' }, l.cant); else CAR().agregar({ codigo: l.texto ? l.codigo + '-' + l.texto : l.codigo, nombre: l.texto || l.nombre, precio: 0 }, l.cant); }); CAR().abrir(); });
    armarCampos(); m.appendChild(f); m.appendChild(out); m.appendChild(bot); ver(); log.appendChild(m); m.scrollIntoView({ block: 'start' });
    turnos.push({ r: 'a', t: 'Le mostré la calculadora de ' + tp.nombre + '.' });
  }

  /* ---------- preguntas ---------- */
  var RELLENO = /\b(hola|buenas|buen dia|tenes|tienen|tienes|tendran|hay|venden|vendes|trabajan|precios?|cuanto|cuesta|cuestan|sale|salen|vale|valen|stock|en|de|del|el|la|los|las|un|una|unos|unas|me|por|para|favor|quiero|quisiera|busco|necesito|estoy|buscando|que|y|a|es|esta|con|algun|alguna|decime|saber|comprar|cual|son)\b/g;
  function clave(l) { return l.map(function (e) { return e.p.codigo; }).sort().join(); }
  function recordar(l) { mostrados = clave(l); vistos = l.concat(vistos.filter(function (v) { return !l.some(function (e) { return e.p.codigo === v.p.codigo; }); })).slice(0, 7); turnos.push({ r: 'a', t: '[Se le mostró, en este orden: ' + l.map(function (e, i) { return (i + 1) + ') ' + e.nombre + ' ' + (e.p.detalle || '') + ' ' + e.m.nombre + ' [' + e.p.codigo + ']'; }).join('; ') + ']' }); }
  function sumar(l) {   // l: [[artículo, cantidad]]
    var C = CAR(), CT = window.DONCOCO_CATALOGO, van = [], elegir = []; if (!C) return;
    l.forEach(function (x) { var e = x[0]; if (e.opciones > 1 && !e.p.detalle) { elegir.push(e); return; } var pr = CT.precioDe(e.p, e.m);
      C.agregar({ codigo: e.p.codigo, nombre: e.p.nombre, detalle: e.p.detalle, marca: CT.marcaVisible(e.m), precio: pr.n, lista: pr.lista, club: e.p.club, iva: CT.ivaDe(e.p), foto: e.p.foto ? 'assets/img/black-coco/' + (e.p.corte || e.p.foto) : '' }, x[1]); van.push((x[1] > 1 ? x[1] + ' × ' : '') + e.nombre + (e.opciones > 1 ? ' (' + e.p.detalle + ')' : '')); sumados.push(e.p.codigo); });
    if (elegir.length) articulos({ r: elegir, total: elegir.length, dice: 'Este viene en varias medidas o colores. Tocá «Elegir» y sumalo:' }, '');
    if (!van.length) return;
    var m = crear('div', 'asis__m asis__m--si'); m.appendChild(crear('p', null, 'Sumado al carrito: ' + van.join(' y ') + '.')); m.appendChild(botonCarrito()); log.appendChild(m); bajar(); turnos.push({ r: 'a', t: '[Ya está en el carrito: ' + van.join(', ') + ']' });
  }
  function botonCarrito() { var b = crear('button', 'btn btn--rojo btn--chico', 'Ver el carrito'); b.type = 'button'; b.addEventListener('click', function () { CAR().abrir(); }); return b; }
  function articulos(x, q) {
    var m = crear('div', 'asis__m asis__m--arts'); m.appendChild(crear('p', null, x.dice || (x.parcial ? 'Exacto no lo encontré. De «' + x.q + '» tengo esto:' : x.r.length === 1 ? 'Encontré esto:' : 'Esto es lo que tenemos:')));
    x.r.forEach(function (e) {
      var fila = crear('div', 'asis__fila'), a = crear('a', 'asis__art' + (e.p.foto ? '' : ' asis__art--sin')); a.href = e.url;
      if (e.p.foto) { var f = crear('span', 'asis__foto'), im = crear('img'); im.src = 'assets/img/black-coco/' + (e.p.corte || e.p.foto); im.alt = ''; im.width = 56; im.height = 56; f.appendChild(im); a.appendChild(f); }
      var t = crear('span', 'asis__txt'); t.appendChild(crear('span', 'asis__nom', e.nombre)); t.appendChild(crear('span', 'asis__det', [/otras marcas/i.test(e.m.nombre) ? '' : e.m.nombre, e.p.detalle, e.opciones > 1 ? 'hay ' + e.opciones + ' opciones' : ''].filter(Boolean).join(' · '))); t.appendChild(crear('span', 'asis__pr', e.p.conf || !e.precio ? 'Precio a confirmar' : pesos(e.precio))); a.appendChild(t); fila.appendChild(a);
      if (CAR()) { var b; if (e.opciones > 1) { b = crear('a', 'btn btn--linea btn--chico btn--sin-flecha', 'Elegir'); b.href = e.url; } else { b = crear('button', 'btn btn--negro btn--chico btn--sin-flecha', 'Agregar'); b.type = 'button'; b.addEventListener('click', function () { sumar([[e, 1]]); }); } b.setAttribute('aria-label', b.textContent + ': ' + e.nombre); fila.appendChild(b); }
      m.appendChild(fila); });
    if (x.total > x.r.length) { var v = crear('a', 'asis__todo', 'Ver todo'); v.href = 'precios.html?q=' + encodeURIComponent(q); m.appendChild(v); }
    log.appendChild(m); bajar(); recordar(x.r);
  }
  function rapidas(l) {   // respuestas para tocar, así el indeciso no tiene que escribir
    if (!l || !l.length) return; var c = crear('div', 'asis__ops asis__ops--rap'); l.forEach(function (o) { var b = crear('button', 'asis__op', o); b.type = 'button'; b.addEventListener('click', function () { if (ocupado) return; if (/^ver (el |mi )?carrito/i.test(o) && CAR()) return CAR().abrir(); if (/calcul/i.test(o)) return calcular(o); preguntar(o); }); c.appendChild(b); }); log.appendChild(c); bajar();
  }
  function stockDe(p) { return p.stock == null ? 'stock a confirmar' : p.stock <= 0 ? 'sin stock hoy' : p.stock <= 1 ? 'quedan pocas' : 'en stock'; }
  function servidor(t, arts) {
    var v = dice('Buscando…'); ocupado = true; arts = arts || [];
    var ult = mostrados;
    return pedirLista().then(function () { return fetch(window.DONCOCO_LISTA_PEDIDO.api + '/c/asistente', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ m: turnos.slice(-14), k: sumados.slice(-10), a: arts.map(function (e) { var f = (window.DONCOCO_FICHAS || {})[e.p.codigo] || {}; return { c: e.p.codigo, n: e.nombre, d: e.p.detalle || '', m: e.m.nombre, p: e.p.conf ? 0 : e.precio || 0, s: stockDe(e.p), o: e.opciones, f: (f.u || []).concat(f.c || []).slice(0, 9).join('; ') }; }) }) }); }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j.ok || !j.t) throw 0; v.remove(); j.t = j.t.replace(/\s*[\[(][A-Z]{2,4}\d{1,4}[\])]/g, ''); turnos.push({ r: 'a', t: j.t }); charla = true;
      var IR = { envio: ['Ver el costo', 'index.html#envio'], promos: ['Ver las promos', 'index.html#tarjetas'], club: ['Conocé el Club', 'club.html'], cuenta: ['Ir a Mi cuenta', 'mi-cuenta.html'], vendedor: ['WhatsApp'] };
      var de = function (c) { return arts.filter(function (e) { return e.p.codigo === c; })[0]; };
      var m = dice(j.t, IR[j.ir] || null, 'tengo una consulta: ' + t); if (j.ir === 'carrito' && CAR() && !(j.agregar || []).length) m.appendChild(botonCarrito());
      if (j.ir === 'lista' && /lista|foto|varios|materiales/.test(normal(t))) lista(''); if (j.ir === 'calculadora' && !log.querySelector('.asis__calc')) { calcular(t); j.opc = []; }
      var ag = (j.agregar || []).map(function (x) { return [de(x.c), x.n]; }).filter(function (x) { return x[0]; }); if (ag.length) sumar(ag);
      var el = (j.arts || []).map(de).filter(function (e) { return e && !ag.some(function (x) { return x[0] === e; }); });
      if (el.length && clave(el) !== ult) articulos({ r: el, total: el.length, dice: el.length === 1 ? 'Es este:' : 'Son estos:' }, t);   // lo mismo dos veces seguidas no se repite
      else if (!el.length && !ag.length && j.buscar && window.DONCOCO_BUSCAR) return window.DONCOCO_BUSCAR(j.buscar, 3).then(function (x) { if (x.r.length && clave(x.r) !== ult) articulos(x, x.q); rapidas(j.opc); });
      rapidas(j.opc);
    }).catch(function () { v.remove(); if (arts.length && !vistos.length) articulos({ r: arts.slice(0, 3), total: 3 }, t); dice('Eso te lo contesta mejor un vendedor. Tu pregunta ya va escrita.', ['WhatsApp'], 'tengo una consulta: ' + t); }).then(function () { ocupado = false; });
  }
  /* ---------- Mi cuenta: cómo entrar y, si ya entró, sus números (obra.js; no pasan por la IA) ---------- */
  var MIA = /\bmis (obras|proyectos)\b|(total|gasto|facturas?|separ\w*|asign\w*) .{0,25}\b(por |cada |a una |a un |de una |de un )(obra|proyecto)|\bacopi|(ped|solicit|quier|quer|necesit)\w* .{0,20}(envi\w*|lleven|manden|traigan) .{0,20}(ya compre|que compre|que tengo|que me falta|pendiente|guardad)|\bmi(s)? (cuenta(?! corriente)|compras?|pendientes?|saldo|cocos|obra|facturas?|acopios?|entregas?|remitos?|retiros?|envios?|notas? de credito|deuda)\b|cuanto (gaste|llevo gastad|compre|debo)|(que|cuanto) me (falta|queda) (por )?(retirar|pagar)|(numero|nro|n) ?(o|°|º)?\.? de cliente|(cre[ao]r?|abr[io]r?|hacer|hago|tener|tengo)(me)? (una |la |mi )?cuenta(?! corriente)|registr(ar|arme|o)\b|iniciar sesion|entr(ar|o) a (mi|la) cuenta|(donde|como) .{0,20}(numero|nro) (de|de la) factura|\bdevol(ver|ucion)|(hacer|pedir|quiero|como es) (un |el )?cambio\b|cambiar (un|el|lo|algo) .{0,25}(compre|roto|rota|fallad)|(vino|llego) (rot|fallad|mal)|resumen de (mi|la) obra|exportar|a excel/;
  function cuentaMia(t, n) {
    if (window.DONCOCO_USO) window.DONCOCO_USO('asistente');
    var O = window.DONCOCO_OBRA, r = O && O.hay() ? O.responder(t) : null;
    if (r) { turnos.pop(); var m = dice(r.t), bs = crear('div', 'asis__ops'); [r.b, r.c].forEach(function (x, i) { if (!x) return; var b = crear('button', 'btn btn--chico btn--sin-flecha ' + (i ? 'btn--linea' : 'btn--negro'), x[0]); b.type = 'button'; b.addEventListener('click', function () { if (/^Ver la obra$/.test(x[0])) d.close(); x[1](); }); bs.appendChild(b); }); if (bs.firstChild) m.appendChild(bs); bajar(); return; }
    var IR = ['Ir a Mi cuenta', 'mi-cuenta.html'];
    if (/acopi|guardad/.test(n) && !/(ped|solicit|quier|quer|necesit)\w* .{0,20}(envi|llev|mand|traig)/.test(n)) dice('El acopio es material que ya pagaste y te guardamos al precio de tu factura. El plazo sin costo figura en tu boleta. Después puede haber un recargo al retirar.\nEl ladrillón no va en acopio. En Mi cuenta ves la fecha de cada factura.', IR);
    else if (/(sum|agreg|varia|otr|dos|mas de un)\w* .{0,25}(ficha|numero de cliente|nro de cliente|empresa|cuenta)/.test(n)) dice('En Mi cuenta, en «Mis datos», tocá «Sumar otro N.º de cliente». Ponés ese número y su DNI o CUIT, o el número de una factura. Es una sola vez: después elegís arriba cuál ver.', IR);
    else if (/obra|proyecto/.test(n)) dice('En Mi cuenta creás tus obras y le asignás facturas a cada una. Ves el total con sus notas de crédito y débito, lo que falta pagar y retirar, y bajás el Excel de cada obra.', IR);
    else if (/(envi|llev|mand|traig)/.test(n) && /(ped|solicit|quier|quer|necesit)/.test(n)) dice('Lo pedís desde Mi cuenta: entrás, tocás «Pedir un envío», marcás qué te llevamos y ponés la dirección. Le llega armado a tu vendedor y él te confirma el día.', IR);
    else if (/factura/.test(n) && /donde|como|numero|nro/.test(n)) dice('El número de factura está arriba a la derecha. En Mi cuenta ponés los últimos números, sin los ceros.', IR);
    else if (/cliente/.test(n)) dice('El N.º de cliente está en tu presupuesto, a la izquierda, debajo del teléfono, donde dice «Nº CTA». Si no lo tenés a mano, te lo pasa tu vendedor. Si todavía no compraste, no lo necesitás: te registrás solo con tu correo.', ['WhatsApp'], 'necesito mi número de cliente para entrar a Mi cuenta.');
    else if (/cambi|devol|rot|fallad|mal/.test(n)) dice('El cambio se pide desde Mi cuenta: entrás, tocás «Pedir un cambio», elegís la factura y contás qué pasó. Le llega armado a tu vendedor y él te lo confirma. Se pide dentro de las 72 horas de recibido. El hierro, el cemento y el ladrillón no tienen devolución. Guardá la factura y el envase.', IR);
    else if (/cre[ao]|abr[io]|hac?go?|hacer|ten[eg]|registr|sesion|entr[ao]/.test(n)) { dice('Es una sola vez:\n1. Entrá a Mi cuenta y tocá «Es mi primera vez».\n2. Poné tu correo y una contraseña, o tocá «Continuar con Google».\n3. Si ya compraste, sumá tu N.º de cliente (en tu presupuesto dice «Nº CTA») y tu DNI o CUIT para ver tus compras.\nDespués entrás con tu correo. Si no te acordás la contraseña, tu vendedor te la renueva.', IR); }
    else dice('Eso lo ves en Mi cuenta: lo que gastaste, lo que falta pagar o retirar y tus notas de crédito. También podés descargar la planilla con tus compras, en pesos y en dólares. La primera vez te registrás con tu correo y sumás tu N.º de cliente; después entrás con tu correo.', IR);
    turnos.push({ r: 'a', t: 'Le expliqué cómo se usa Mi cuenta.' });
  }
  function preguntar(t) {
    Array.prototype.forEach.call(log.querySelectorAll('.asis__ops--rap'), function (x) { x.remove(); });
    log.appendChild(crear('p', 'asis__yo', t)); bajar(); turnos.push({ r: 'u', t: t.slice(0, 400) });
    var n = normal(t), eb = esperaBarrio, K = window.DONCOCO_CRITERIOS, que = K ? K.ver(t) : ''; esperaBarrio = false;
    if (window.DONCOCO_OBRA && window.DONCOCO_OBRA.hay() && window.DONCOCO_OBRA.conoce(t)) return cuentaMia(t, n);
    if (window.DONCOCO_OBRA && window.DONCOCO_OBRA.hay() && /(ped|solicit|quier|quer|necesit|coordin)\w* .{0,20}(envi|lleven|manden|traigan)|\bme (lo |la |los |las )?(traigan|lleven|manden|trae|mandan|llevan)\b/.test(n) && !/cuanto|costo|precio|vale/.test(n)) return cuentaMia(t, n);
    if (MIA.test(n) && !(que === 'interna' && /acopi/.test(n)) && !/(de|a) (otr|un vecino|mi vecin|la constructora)/.test(n)) return cuentaMia(t, n);
    // Cómo se entra y cómo se sigue en el Club: va antes que «interna» (por «socio») y que la dirección (por «llego»)
    if (/(manten|manteng|sigo|seguir|dejo de|pierd|perder|entro|entrar|llego|llegar|hago|hacerme|sumarme|\bser\b|soy)\w*.{0,40}\b(club|socio)|\b(club|socio)\b.{0,40}(manten|manteng|pierd|perder|entro|entrar)/.test(n)) return dice('Entrás al Club completando una tarjeta de pases y haciendo una compra de $600.000 o más. Seguís siendo cliente Club con una compra de $600.000 o más por trimestre.', ['Ver los beneficios', 'club.html#niveles']);
    if (que !== 'interna' && RESP[0][0].test(n) && !/(taladro|amoladora|soldadora|pistola|membrana|pegamento|producto|maquina|herramienta|articulo)/.test(n)) return dice(fija(RESP[0]), RESP[0][2]);
    if (que === 'interna') { turnos.pop(); return dice(K.NO); }   // ni siquiera queda en la charla que se manda
    if (que === 'vendedor') return dice('Eso lo ve un vendedor. Escribile y te contesta en horario de atención.', ['WhatsApp'], 'tengo una consulta: ' + t);
    if (/\b(foto|listado|lista) ?(de)?\b/.test(n) && /(material|foto|listado|tengo una lista|mi lista)/.test(n)) return lista('');
    if (/\b(envi[oa]|envios|flete|entrega|llevan|traen|domicilio)/.test(n)) return envio(/\b(a|al|hasta|barrio|en)\s+\S{3,}/.test(n) && !/domicilio\W*$/.test(n) ? t : '');
    if (eb && barrioEn(t)) return envio(t);
    // Con la charla empezada (ya se mostró algo o la IA preguntó), lo que sigue va con todo el contexto; salvo que pida otro artículo por su nombre
    var hilo = vistos.length > 0 || charla, pal = n.split(/\s+/).length, pide = /^(tenes|tienen|hay|precio|cuanto (sale|cuesta|vale)|busco|venden)\b/.test(n);
    if (CUANTO.test(n) && !/(cuant[oa]s? (cuesta|sale|vale)|personas|tanque)/.test(n)) return calcular(t);
    if (CONSEJO.test(n) && pal > 3 && !/\b(club|sorteo|pase|cuota|tarjeta|hora|horario)\b/.test(n)) return consejo(t, n);
    if (!hilo && pal > 6 && /\b(quiero|necesito|busco|comprar|ando buscando)\b/.test(n)) return consejo(t, n);
    if (pal <= 9 || !hilo) for (var i = 0; i < RESP.length; i++) if (RESP[i][0].test(n) && !(hilo && i >= RESP.length - 2)) { dice(fija(RESP[i]), RESP[i][2], RESP[i][2] && !RESP[i][2][1] && n !== 'hablar con un vendedor' ? 'tengo una consulta: ' + t : ''); if (n === 'horarios y direccion') { var dir = RESP.filter(function (x) { return x[0].test('donde estan'); })[0]; if (dir) dice(fija(dir), dir[2]); } turnos.push({ r: 'a', t: fija(RESP[i]) }); return; }
    var q = n.replace(RELLENO, ' ').replace(/[^a-z0-9ñ.,/\s]/g, ' ').replace(/\s+/g, ' ').trim();
    if (hilo && !(pide && palabrasDe(n).length)) return consejo(t, n);
    if (!window.DONCOCO_BUSCAR || q.length < 3 || q.split(' ').length > 5) return consejo(t, n);
    ocupado = true; window.DONCOCO_BUSCAR(q, 3).then(function (x) { ocupado = false; if (x.r.length && !(x.parcial && q.split(' ').length > 3)) articulos(x, x.q); else consejo(t, n); }, function () { ocupado = false; servidor(t); });
  }
})();
