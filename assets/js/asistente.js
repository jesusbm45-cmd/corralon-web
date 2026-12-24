/* Don Coco — asistente de la web y WhatsApp flotante (24/12/2026, Jesús: «atención primaria… que no tenga información sensible»).
   Contesta en este orden, y lo primero que alcanza es lo que sale:
   1) respuestas fijas de RESP (horario, envíos, pagos, Club…): no usan el servidor;
   2) artículos: busca con el buscador de la web y muestra el mismo precio y stock que ya están publicados;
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

  var RESP = [   // [qué preguntan, qué se contesta, [botón, enlace]]
    [/\b(mi pedido|mi acopio|acopio|mi cuenta|mi saldo|mi deuda|debo|mi factura|mi presupuesto|mi compra|por retirar|reclam|devol|cambi(o|ar|e) (un|una|el|la|de)|fallad|rot[oa]s?\b)/, 'Eso lo ve un vendedor con tus datos a la vista. Escribile y te contesta en horario de atención.', ['WhatsApp']],
    [/\b(cheque|cuenta corriente|alias|cbu|descuento|mejor precio|presupuesto|cotiza)/, 'Eso lo arma un vendedor. Escribile y te contesta en horario de atención.', ['WhatsApp']],
    [/\b(horario|hora|abren|abiert|cierran|cerrad|atienden|domingo|feriado|fiestas)/, 'Atendemos de lunes a viernes de 8:30 a 18 y los sábados de 8:30 a 14.' + (HOY <= '2027-01-01' ? ' El 24 y el 31 de diciembre, de 8:30 a 14 y sin entregas. El 25/12 y el 1/1, cerrado.' : '')],
    [/\b(donde (estan|queda|es)|direccion|ubicacion|como llego|local|sucursal)/, 'Estamos en Barrio 31 de Octubre, Manzana 1B, Lote 1, zona sur de Salta.', ['Cómo llegar', 'index.html#contacto']],
    [/\b(cuota|tarjeta|visa|mastercard|mercado ?pago|hipotecario|debito|credito|promo|banco)/, 'Aceptamos tarjetas y Mercado Pago. En cada artículo ves el precio en 3 y 6 cuotas, y acá están las promos de hoy.', ['Ver las promos', 'index.html#tarjetas']],
    [/\b(forma[s]? de pago|medio[s]? de pago|como (puedo )?pag|efectivo|transferencia|contado)/, 'Podés pagar en efectivo, por transferencia, con tarjeta o con Mercado Pago. El precio grande de cada artículo es de contado o transferencia.', ['Ver las promos', 'index.html#tarjetas']],
    [/\b(club|pases?|cupon|sorteo)\b/, 'Con cada compra de $100.000 o más sumás un pase, hasta uno por día. Con 5 pases tenés un cupón de 10% para pinturas, herramientas y terminaciones, con tope de $15.000.', ['Conocé el Club', 'club.html']],
    [/\b(factura|iva\b|cuit|monotribut)/, 'Todo lo de la web va con factura. En el carrito elegís si sos consumidor final, responsable inscripto, monotributista o exento.'],
    [/\b(retir(o|ar|an)|pasar a buscar|paso a buscar)/, 'Podés retirar en el local. Si hacés el pedido por WhatsApp, pasás directo cuando el vendedor te confirma.'],
    [/\b(vendedor|asesor|persona|humano|telefono|whatsapp|llamar|hablar)/, 'Te atienden Luisa (387 474-2440) y Dante (387 445-2416).', ['WhatsApp']],
    [/^(hola|buenas|buen dia|buenos dias|que tal)[\s!.,]*$/, 'Hola. Contame qué estás buscando.'],
    [/^(gracias|muchas gracias|ok|dale|listo|genial|perfecto)[\s!.,]*$/, 'De nada. Si te falta algo más, escribime.']
  ];
  var CUANTO = /\b(cuant[oa]s? .*(necesito|lleva|llevan|entra|entran|hace falta|hacen falta|uso)|calcular|calculadora)/;

  /* ---------- botones flotantes ---------- */
  var flot = crear('div', 'flotan'), bA = crear('button', 'flota flota--asis', 'Asistente'); bA.type = 'button'; bA.setAttribute('aria-haspopup', 'dialog');
  wa.className = 'flota flota--wa'; wa.textContent = 'WhatsApp'; wa.setAttribute('aria-label', 'Pedir por WhatsApp'); wa.target = '_blank'; wa.rel = 'noopener';
  flot.appendChild(bA); flot.appendChild(wa); document.body.appendChild(flot);
  var enBarra = document.querySelector('.barra__op--wa');   // en el celular, WhatsApp flota y su lugar de la barra es para el asistente
  if (enBarra) { var bb = crear('button', 'barra__op barra__op--wa', 'Asistente'); bb.type = 'button'; bb.setAttribute('aria-haspopup', 'dialog'); enBarra.replaceWith(bb); bb.addEventListener('click', abrir); }
  bA.addEventListener('click', abrir);

  /* ---------- panel ---------- */
  var d = null, log, caja, campo, zona, turnos = [], ocupado = false;
  function armar() {
    d = crear('dialog', 'asis'); d.setAttribute('aria-labelledby', 'asis-t');
    var cab = crear('div', 'asis__cab'), tt = crear('div'), h = crear('h2', 'd asis__t', 'Asistente'); h.id = 'asis-t'; tt.appendChild(h); tt.appendChild(crear('p', 'asis__sub', 'Contesta un programa. Para algo puntual, te pasa con un vendedor.'));
    var x = crear('button', 'asis__x', 'Cerrar'); x.type = 'button'; x.addEventListener('click', function () { d.close(); }); cab.appendChild(tt); cab.appendChild(x); d.appendChild(cab);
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
    [['Tengo una lista de materiales', function () { lista(''); }], ['Cuánto sale el envío', function () { envio(); }], ['Cuánto material necesito', function () { dice('Poné las medidas y la calculadora te dice cuánto llevar.', ['Abrir la calculadora', 'calculadora.html']); }],
      ['Horarios y dirección', function () { preguntar('Horarios y dirección'); }], ['Formas de pago', function () { preguntar('Formas de pago'); }], ['Hablar con un vendedor', function () { preguntar('Hablar con un vendedor'); }]].forEach(function (o, i) {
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

  /* ---------- preguntas ---------- */
  var RELLENO = /\b(hola|buenas|buen dia|tenes|tienen|tienes|tendran|hay|venden|vendes|trabajan|precios?|cuanto|cuesta|cuestan|sale|salen|vale|valen|stock|en|de|del|el|la|los|las|un|una|unos|unas|me|por|para|favor|quiero|quisiera|busco|necesito|estoy|buscando|que|y|a|es|esta|con|algun|alguna|decime|saber|comprar|cual|son)\b/g;
  function articulos(x, q) {
    var m = crear('div', 'asis__m'); m.appendChild(crear('p', null, x.parcial ? 'Exacto no lo encontré. De «' + x.q + '» tengo esto:' : x.r.length === 1 ? 'Encontré esto:' : 'Esto es lo que tenemos:'));
    x.r.forEach(function (e) { var a = crear('a', 'asis__art' + (e.p.foto ? '' : ' asis__art--sin')); a.href = e.url; var f = crear('span', 'asis__foto'); if (e.p.foto) { var im = crear('img'); im.src = 'assets/img/black-coco/' + (e.p.corte || e.p.foto); im.alt = ''; im.width = 56; im.height = 56; f.appendChild(im); } if (e.p.foto) a.appendChild(f);
      var t = crear('span', 'asis__txt'); t.appendChild(crear('span', 'asis__nom', e.nombre)); t.appendChild(crear('span', 'asis__det', [/otras marcas/i.test(e.m.nombre) ? '' : e.m.nombre, e.opciones > 1 ? e.opciones + ' opciones' : e.p.detalle].filter(Boolean).join(' · '))); t.appendChild(crear('span', 'asis__pr', e.p.conf || !e.precio ? 'Precio a confirmar' : pesos(e.precio))); a.appendChild(t); m.appendChild(a); });
    if (x.total > x.r.length) { var v = crear('a', 'asis__todo', 'Ver todo'); v.href = 'precios.html?q=' + encodeURIComponent(q); m.appendChild(v); }
    log.appendChild(m); bajar();
  }
  function servidor(t) {
    var v = dice('Buscando…'); ocupado = true;
    return pedirLista().then(function () { return fetch(window.DONCOCO_LISTA_PEDIDO.api + '/c/asistente', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ m: turnos.slice(-6) }) }); }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j.ok || !j.t) throw 0; v.remove(); turnos.push({ r: 'a', t: j.t });
      var IR = { calculadora: ['Abrir la calculadora', 'calculadora.html'], envio: ['Ver el costo', 'index.html#envio'], promos: ['Ver las promos', 'index.html#tarjetas'], club: ['Conocé el Club', 'club.html'], vendedor: ['WhatsApp'] };
      dice(j.t, IR[j.ir] || null, 'tengo una consulta: ' + t); if (j.ir === 'lista') lista('');
      if (j.buscar && window.DONCOCO_BUSCAR) return window.DONCOCO_BUSCAR(j.buscar, 3).then(function (x) { if (x.r.length) articulos(x, x.q); });
    }).catch(function () { v.remove(); dice('Eso te lo contesta mejor un vendedor. Tu pregunta ya va escrita.', ['WhatsApp'], 'tengo una consulta: ' + t); }).then(function () { ocupado = false; });
  }
  function preguntar(t) {
    log.appendChild(crear('p', 'asis__yo', t)); bajar(); turnos.push({ r: 'u', t: t.slice(0, 400) });
    var n = normal(t), eb = esperaBarrio; esperaBarrio = false;
    if (/\b(foto|listado|lista) ?(de)?\b/.test(n) && /(material|foto|listado|tengo una lista|mi lista)/.test(n)) return lista('');
    if (/\b(envi[oa]|envios|flete|entrega|llevan|traen|domicilio)/.test(n)) return envio(/\b(a|al|hasta|barrio|en)\s+\S{3,}/.test(n) && !/domicilio\W*$/.test(n) ? t : '');
    if (eb && barrioEn(t)) return envio(t);
    if (CUANTO.test(n)) return dice('Eso lo resuelve la calculadora: ponés las medidas y te dice cuánto llevar.', ['Abrir la calculadora', 'calculadora.html']);
    for (var i = 0; i < RESP.length; i++) if (RESP[i][0].test(n)) { dice(RESP[i][1], RESP[i][2], RESP[i][2] && !RESP[i][2][1] && n !== 'hablar con un vendedor' ? 'tengo una consulta: ' + t : ''); if (n === 'horarios y direccion') dice(RESP[3][1], RESP[3][2]); turnos.push({ r: 'a', t: RESP[i][1] }); return; }
    var q = n.replace(RELLENO, ' ').replace(/[^a-z0-9ñ.,/\s]/g, ' ').replace(/\s+/g, ' ').trim();
    if (!window.DONCOCO_BUSCAR || q.length < 3 || q.split(' ').length > 5) return servidor(t);
    ocupado = true; window.DONCOCO_BUSCAR(q, 3).then(function (x) { ocupado = false; if (x.r.length && !(x.parcial && q.split(' ').length > 3)) articulos(x, x.q); else servidor(t); }, function () { ocupado = false; servidor(t); });
  }
})();
