/* Mi cuenta Don Coco (21/12/2026). Habla con el módulo cuenta.js del servidor (solo lee PalJet).
   El saldo a favor (campo `cocos` del servidor) es la suma de las notas de crédito, en pesos. Con ?ejemplo muestra datos inventados y lo avisa arriba.
   API vacía = solo ejemplo. */
(function () {
  'use strict';
  var API = 'https://lively-daisy-196886.hostingersite.com';
  var raiz = document.querySelector('[data-cuenta] .cta__caja'); if (!raiz) return;
  var EJ = /[?&]ejemplo/.test(location.search) || !API, K = 'doncoco-cuenta', EJN = /[?&]nuevo/.test(location.search);
  function token(v) { try { if (v === undefined) return localStorage.getItem(K); if (v) localStorage.setItem(K, v); else localStorage.removeItem(K); } catch (e) {} return null; }
  // Cliente recordado en este dispositivo: completa la entrada y va en el pedido del carrito. «Cerrar sesión» lo borra.
  function cliente(v) { var C = 'doncoco-cliente'; try { if (v === undefined) return JSON.parse(localStorage.getItem(C) || 'null') || {}; if (v) localStorage.setItem(C, JSON.stringify(v)); else localStorage.removeItem(C); } catch (e) {} return {}; }
  // Los comprobantes se muestran solo con sus últimos números (Jesús, 26/12: «basta con el nro»): ni la letra ni el punto de venta. Adentro se sigue usando el número entero.
  function corto(t) { return typeof t === 'string' ? t.replace(/(?:\b[A-Z] )?\b\d{4,5}-\d{4}(\d{4})\b/g, '$1') : t; }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = corto(x); return e; }
  function mil(n) { return Math.round(n).toLocaleString('es-AR'); }
  function fecha(s) { var p = String(s).slice(0, 10).split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
  function pedir(ruta, cuerpo) {
    if (EJ) return ejemplo(ruta, cuerpo);
    return fetch(API + ruta, { method: cuerpo ? 'POST' : 'GET', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + (token() || '') }, body: cuerpo ? JSON.stringify(cuerpo) : undefined })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) { var e = new Error(j.err || 'No pudimos conectarnos.'); e.c = r.status; throw e; } return j; }); }, function () { throw new Error('No pudimos conectarnos. Revisá tu conexión y probá de nuevo.'); });
  }
  // Métricas: qué función se usa, sin datos del cliente. A Analytics va solo el nombre de la función.
  window.DONCOCO_USO = function (e) { if (window.gtag) window.gtag('event', 'cuenta_' + e); if (!EJ && token()) pedir('/c/uso', { e: e }).catch(function () {}); };
  var EJNV = false;
  var EJF = [['00000', 'Cliente de ejemplo']], EJA = '00000';
  function ejemplo(ruta, b) {
    if (ruta === '/c/sumar' && EJF.length < 2) EJF.push(['00001', 'Obra de ejemplo']); if (ruta === '/c/ficha') EJA = b.cod; if (ruta === '/c/quitar') { EJF = EJF.slice(0, 1); EJA = '00000'; }
    var d = { parte: /[?&]parte/.test(location.search), ccv: /[?&]ccv/.test(location.search), nom: 'Cliente de ejemplo', cod: '00000', desde: '2025-12-21', cocos: 48500, nc: [{ n: 'B 0005-00000002', f: '2026-12-10', s: 36000 }, { n: 'B 0005-00000001', f: '2026-11-18', s: 12500 }],
      compras: [{ n: 'B 0005-00000014', f: '2026-12-18', m: 214300, debe: 0 }, { n: 'B 0005-00000013', f: '2026-12-02', m: 86900, debe: 86900 }, { n: 'B 0005-00000012', f: '2026-10-27', m: 530000, debe: 0 }],
      nca: [{ n: 'B 0005-00000002', f: '2026-12-10', m: 36000, t: 'NC', o: 'B 0005-00000012', debe: 0 }, { n: 'B 0005-00000001', f: '2026-11-18', m: 12500, t: 'NC', o: null, debe: 0 }], obras: { l: [], a: {} }, entf: 0, ent: [{ n: 'R 0001-00000052', f: '2026-12-19', o: 'B 0005-00000014', l: 'LOS OLIVOS 120', loc: 'SALTA' }, { n: 'R 0001-00000047', f: '2026-12-02', o: 'B 0005-00000013', l: 'Bº SANTA ANA MZA 5 LOTE 3', loc: 'SALTA' }, { n: 'R 0001-00000044', f: '2026-12-02', o: 'B 0005-00000012', l: 'BARRIO SANTA ANA MZ 5 LTE 3', loc: 'SALTA' }, { n: 'R 0001-00000031', f: '2026-11-04', o: 'B 0005-00000012', l: '', loc: '' }], cc: { saldo: 86900, lim: 1500000, ch: 0, cal: 3 }, cr: [{ n: 'B 0005-00000014', f: '2026-12-18', m: 64000, est: '', vale: '1203' }],
      desp: [{ d: 'B 0005-00000014', n: 'CEMENTO BOLSA X 25 KG', c: 6 }],
      pend: [{ n: 'LADRILLO HUECO 12 X 18 X 33', cant: 200, u: 'UNIDAD', mov: [{ q: 'Compra', d: 'B 0005-00000012', f: '2026-10-27', c: 600, s: 600 }, { q: 'Retiro o entrega', d: 'R 0001-00000031', f: '2026-11-04', c: -250, s: 350 }, { q: 'Retiro o entrega', d: 'R 0001-00000044', f: '2026-12-02', c: -150, s: 200 }] },
        { n: 'CEMENTO BOLSA X 25 KG', cant: 6, u: 'UNIDAD', mov: [{ q: 'Compra', d: 'B 0005-00000014', f: '2026-12-18', c: 10, s: 10 }, { q: 'Retiro o entrega', d: 'R 0001-00000052', f: '2026-12-19', c: -4, s: 6 }] }] };
    if (ruta === '/c/detalle') return Promise.resolve({ ok: true, faltan: 0, mal: 0, det: {
      'B 0005-00000014': [['CEM017', 'CEMENTO BOLSA X 25 KG', 10, 'UNIDAD', 95000], ['ADN003', 'HIERRO ADN 8 MM X 12 M', 8, 'UNIDAD', 86000], ['SER003', 'FLETE', 1, '', 33300]],
      'B 0005-00000013': [['', 'CAÑO PVC 110 X 4 M', 2, 'UNIDAD', 45800], ['CAB017', 'CABLE UNIPOLAR 2,5 MM', 30, 'METRO', 41100]],
      'B 0005-00000012': [['', 'LADRILLO HUECO 12 X 18 X 33', 600, 'UNIDAD', 456000], ['CEM017', 'CEMENTO BOLSA X 25 KG', 4, 'UNIDAD', 38000], ['CAL004', 'CAL HIDRATADA X 25 KG', 5, 'UNIDAD', 36000]] } });
    if (ruta === '/c/nueva') EJNV = true; if (ruta === '/c/vincular') EJNV = false;
    if (ruta === '/c/yo' && EJNV) return Promise.resolve({ ok: true, nuevo: true, nom: 'Ana Ejemplo', mail: 'ana@ejemplo.com', doc: '30555666', tel: '3874123456', ver: true, contacto: null });
    return Promise.resolve(ruta === '/c/yo' ? { ok: true, cambia: true, fichas: EJF.map(function (x, i) { return { cod: x[0], nom: x[1], p: !i, a: x[0] === EJA }; }), contacto: null, d: (d.cod = EJA, d.nom = EJF.filter(function (x) { return x[0] === EJA; })[0][1], d) } : { ok: true, t: 'ejemplo' });
  }
  function limpiar() { raiz.textContent = ''; if (EJ) { var a = el('div', 'cta__ej'), b = el('p', 'contenedor', 'Vista de ejemplo: los datos son inventados.'); a.appendChild(b); raiz.appendChild(a); } }

  function campo(lab, nombre, ayuda, op) {
    var l = el('label', 'ent__campo'), i = el('input'); l.appendChild(el('span', null, lab)); i.name = nombre; i.required = !EJ;
    Object.keys(op || {}).forEach(function (k) { i.setAttribute(k, op[k]); });
    l.appendChild(i); if (ayuda) l.appendChild(el('small', null, ayuda)); return l;
  }
  function enviar(f, boton, hacer) {
    var err = el('p', 'ent__err'); err.hidden = true; err.setAttribute('role', 'alert'); f.insertBefore(err, boton);
    f.noValidate = EJ;
    f.addEventListener('submit', function (ev) {
      ev.preventDefault(); err.hidden = true; boton.disabled = true; var t = boton.textContent; boton.textContent = 'Un momento…';
      hacer(new FormData(f)).catch(function (e) { err.textContent = e.message; err.hidden = false; boton.disabled = false; boton.textContent = t; });
    });
  }
  function boton(t) { var b = el('button', 'btn btn--rojo', t); b.type = 'submit'; return b; }
  function acepto(txt) { var l = el('label', 'ent__acepto'), i = el('input'); i.type = 'checkbox'; i.name = 'nov'; l.appendChild(i); l.appendChild(el('span', null, txt)); return l; }

  // Entrada. Con correo: registro una sola vez (cliente + documento + factura + correo) y después correo + código.
  // Si el correo todavía no está cargado en el servidor (/c/modo), se entra con cliente + documento + factura.
  var NUM = { inputmode: 'numeric', autocomplete: 'off' };
  function marco(hacerForm) {
    limpiar();
    var s = el('div', 'ent'), t = el('div', 'ent__lado'), x = el('div', 'ent__txt');
    x.appendChild(el('h1', null, 'Tu cuenta en el corralón'));
    x.appendChild(el('p', null, 'Consultá tus compras, entregas pendientes y saldo a favor.'));
    var vs = el('div', 'miras'); [['mi-cuenta', 'Mirá para qué sirve', 51], ['varias-obras', 'Para arquitectos', 36]].forEach(function (y) {
      var vb = el('button', 'mira'), vi = el('img'), vt = el('span'); vb.type = 'button'; vb.setAttribute('data-video', y[0]); vi.src = 'assets/video/' + y[0] + '.webp?v=20261230d'; vi.alt = ''; vi.width = 720; vi.height = 1280; vt.appendChild(el('strong', null, y[1])); vt.appendChild(el('small', null, 'Video de ' + y[2] + ' segundos')); vb.appendChild(vi); vb.appendChild(vt); vs.appendChild(vb);
    }); x.appendChild(vs);
    t.appendChild(logoClub()); t.appendChild(x); s.appendChild(t);
    var d = el('div', 'ent__der'), f = el('form', 'ent__form'); hacerForm(f); d.appendChild(f); s.appendChild(d); raiz.appendChild(s);
  }
  function cambio(txt, bot, hacer) { var p = el('p', 'ent__cambio', txt + ' '), b = el('button', 'ent__link', bot); b.type = 'button'; b.addEventListener('click', hacer); p.appendChild(b); return p; }
  function datosCliente(f) {
    f.appendChild(campo('N.º de cliente', 'cod', 'Está en tu presupuesto, a la izquierda, donde dice «Nº CTA». Si no lo tenés a mano, te lo pasa tu vendedor.', NUM));
    f.appendChild(campo('DNI o CUIT', 'doc', '', NUM));
    f.appendChild(campo('Número de una factura tuya', 'fac', 'Está arriba a la derecha de la factura. Poné los últimos números, sin los ceros. Sirve una de los últimos 24 meses.', NUM));
  }
  // Si vino desde el carrito (?volver), al entrar vuelve al pedido
  function adentro(r) { if (!EJ) token(r.t); return panel().then(function (x) { if (!EJ && /[?&]volver\b/.test(location.search) && window.DONCOCO_CARRITO && window.DONCOCO_CARRITO.cantidad()) window.DONCOCO_CARRITO.abrir(); return x; }); }
  // Direcciones guardadas: se cargan al armar un pedido; acá se ven y se borran
  function direcciones() {
    var D = window.DONCOCO_DATOS, s = seccion('Tus direcciones', 'Disponibles al hacer un pedido.'), z = el('div'); s.appendChild(z); s.id = 'direcciones';
    function pintar(l) {
      z.textContent = ''; if (!l.length) { z.appendChild(el('p', 'res__vacio', 'No tenés direcciones guardadas.')); return; }
      var ul = el('ul', 'res__filas'); l.forEach(function (x) {
        var li = el('li'), t = el('div'); t.appendChild(el('b', null, x.nom)); t.appendChild(el('small', null, [x.lugar, x.dir, x.ref].filter(Boolean).join(' · ') + (x.punto ? ' · con ubicación' : ''))); li.appendChild(t);
        if (x.obra) li.appendChild(el('small', null, 'De tus obras')); else { var b = el('button', 'res__cam', 'Borrar'); b.type = 'button'; b.setAttribute('aria-label', 'Borrar la dirección ' + x.nom); b.addEventListener('click', function () { b.disabled = true; if (EJ) return pintar(l.filter(function (y) { return y !== x; })); D.guardarDir({ quitar: x.id }).then(pintar, function () { b.disabled = false; b.textContent = 'No se pudo. Probá de nuevo'; }); }); li.appendChild(b); }
        ul.appendChild(li); }); z.appendChild(ul);
    }
    if (EJ) pintar([{ id: 'd1', nom: 'Casa', lugar: 'San Silvestre', dir: 'Manzana 3, lote 4', punto: {} }, { id: 'd2', nom: 'Obra Limache', lugar: 'Limache Sector 1', dir: 'Calle de ejemplo 100', obra: true }]); else if (D) { pintar(D.dirs()); D.traerDirs().then(pintar); }
    return s;
  }
  function recordado(f, n) { var i = f.querySelector('[name=' + n + ']'), v = EJ ? '' : cliente()[n]; if (i && v) i.value = v; }
  function entrar() { if (EJ) return EJN ? crear() : conClave(); return pedir('/c/modo').then(function (r) { GID = r.google || ''; NUEVA = !!r.nueva; if (r.clave) { if (cliente().mail) conClave(); else primera(); } else if (r.correo) ingreso(); else directo(); }, directo); }
  // 26/12/2026 (Jesús): se registra una vez con N.º de cliente, DNI o CUIT, correo y contraseña; después, correo y contraseña.
  // El navegador sugiere la contraseña (autocomplete="new-password"), la guarda en la cuenta de Google o de Apple y después la completa solo.
  function clave(lab, ac, ayuda) {
    var l = campo(lab, 'clave', ayuda, { type: 'password', autocomplete: ac, minlength: 8, id: 'ent-clave' }), i = l.querySelector('input'), c = el('div', 'ent__clave'), v = el('button', 'ent__ver', 'Ver');
    v.type = 'button'; v.setAttribute('aria-label', 'Ver la contraseña'); v.setAttribute('aria-pressed', 'false'); l.insertBefore(c, i); c.appendChild(i); c.appendChild(v);
    v.addEventListener('click', function () { var ve = i.type === 'password'; i.type = ve ? 'text' : 'password'; v.textContent = ve ? 'Ocultar' : 'Ver'; v.setAttribute('aria-pressed', ve ? 'true' : 'false'); });
    return l;
  }
  /* «Continuar con Google» (26/12/2026, Jesús). Aparece solo si el servidor tiene cargado el identificador de Google. El botón lo dibuja Google.
     Google da el nombre y el correo; el N.º de cliente y el DNI o CUIT se piden una sola vez. */
  var GID = EJ && EJN ? 'ejemplo' : '', NUEVA = EJ;
  function conGoogle(f, antes) {
    if (!GID) return; var c = el('div', 'ent__google'), z = el('div'), e = el('p', 'ent__err'); e.hidden = true; e.setAttribute('role', 'alert'); c.appendChild(z); c.appendChild(e); c.appendChild(el('p', 'ent__o', 'o'));
    f.insertBefore(c, antes || null); if (EJ) { var b = el('button', 'btn btn--linea', 'Continuar con Google'); b.type = 'button'; b.addEventListener('click', function () { completar('', 'cliente@ejemplo.com', 'Ana'); }); z.appendChild(b); return; }
    function dibujar() {
      if (!c.isConnected) return; var G = window.google.accounts.id;
      G.initialize({ client_id: GID, ux_mode: 'popup', callback: function (x) { e.hidden = true;
        pedir('/c/google', { pase: x.credential }).then(function (r) { if (r.nuevo) return completar(x.credential, r.mail, r.nom); recuerda(r.mail); return adentro(r); }).catch(function (y) { e.textContent = y.message; e.hidden = false; }); } });
      G.renderButton(z, { type: 'standard', theme: 'outline', size: 'large', text: 'continue_with', shape: 'pill', logo_alignment: 'center', locale: 'es-419', width: Math.min(400, Math.max(220, Math.floor(c.clientWidth))) });
    }
    if (window.google && window.google.accounts) return void setTimeout(dibujar, 0);
    var j = el('script'); j.src = 'https://accounts.google.com/gsi/client'; j.async = true; j.onload = dibujar; j.onerror = function () { c.remove(); }; document.head.appendChild(j);
  }
  function recuerda(m) { if (!EJ) { var k = cliente(); k.mail = m; cliente(k); } }
  function completar(pase, mail, nom) {
    if (NUEVA) return pedir('/c/nueva', { pase: pase }).then(function (r) { recuerda(mail); return adentro(r); });   // con Google no se pide nada más (28/12)
    marco(function (f) {
      f.appendChild(el('h2', null, 'Hola' + (nom ? ', ' + nom.split(' ')[0] : '') + '. Falta un paso')); f.appendChild(el('p', 'ent__baj', 'Es una sola vez. Después entrás con Google (' + mail + ') y listo.'));
      f.appendChild(campo('N.º de cliente', 'cod', 'Está en tu cupón Club y en tu presupuesto, donde dice «Nº CTA». Si no lo tenés, te lo pasa tu vendedor.', NUM)); recordado(f, 'cod'); f.appendChild(campo('DNI o CUIT', 'doc', '', NUM));
      f.appendChild(acepto('Quiero recibir novedades y promociones por correo. Es opcional y me puedo dar de baja cuando quiera.'));
      var b = boton('Entrar a mi cuenta'); f.appendChild(b); f.appendChild(cambio('¿Preferís usar una contraseña?', 'Creá tu cuenta', crear));
      enviar(f, b, function (d) { return pedir('/c/google', { pase: pase, cod: d.get('cod'), doc: d.get('doc'), nov: !!d.get('nov') }).then(function (r) { recuerda(mail); return adentro(r); }); });
    });
  }
  function correoDe(f) { f.appendChild(campo('Correo', 'mail', '', { type: 'email', inputmode: 'email', autocomplete: 'username', id: 'ent-mail', autocapitalize: 'none' })); }
  function guardarClave(m, c) {   // Chrome ofrece guardarla; en los demás navegadores la guarda el propio formulario
    if (!EJ) { var k = cliente(); k.mail = m; cliente(k); }
    try { if (!EJ && window.PasswordCredential) navigator.credentials.store(new PasswordCredential({ id: m, password: c, name: 'Don Coco' })).catch(function () {}); } catch (e) {}
  }
  function primera() {
    marco(function (f) {
      f.appendChild(el('h2', null, 'Entrá a tu cuenta'));
      var a = el('button', 'btn btn--rojo', 'Es mi primera vez'), b = el('button', 'btn btn--linea', 'Ya tengo cuenta'); a.type = b.type = 'button';
      a.addEventListener('click', crear); b.addEventListener('click', conClave);
      f.appendChild(a); conGoogle(f, a); f.appendChild(el('p', 'ent__baj ent__nota', NUEVA ? 'Te registrás una sola vez, con tu correo.' : 'Te registrás una sola vez, con tu N.º de cliente.')); f.appendChild(b);
    });
  }
  function conClave() {
    marco(function (f) {
      f.appendChild(el('h2', null, 'Entrá a tu cuenta')); conGoogle(f); correoDe(f); recordado(f, 'mail'); f.appendChild(clave('Contraseña', 'current-password', ''));
      var b = boton('Entrar'); f.appendChild(b); f.appendChild(cambio('¿Es tu primera vez?', 'Creá tu cuenta', crear));
      var o = cambio('¿No te acordás la contraseña?', 'Pedile una nueva a tu vendedor', function () { window.open('https://wa.me/5493874742440?text=' + encodeURIComponent('Hola Don Coco, no me acuerdo la contraseña de Mi cuenta en la web. Me la pueden renovar?'), '_blank', 'noopener'); }); f.appendChild(o);
      enviar(f, b, function (d) { var m = String(d.get('mail')).trim().toLowerCase(), c = d.get('clave'); return pedir('/c/clave', { mail: m, clave: c }).then(function (r) { guardarClave(m, c); return adentro(r); }); });
    });
  }
  function crear() {
    marco(function (f) {
      f.appendChild(el('h2', null, 'Creá tu cuenta')); f.appendChild(el('p', 'ent__baj', NUEVA ? 'Solo necesitás tu correo. Si ya sos cliente, después sumás tu número y ves tus compras.' : 'Es una sola vez. Después entrás con tu correo.')); conGoogle(f);
      if (!NUEVA) { f.appendChild(campo('N.º de cliente', 'cod', 'Está en tu cupón Club y en tu presupuesto, donde dice «Nº CTA».', NUM)); recordado(f, 'cod'); f.appendChild(campo('DNI o CUIT', 'doc', '', NUM)); }
      correoDe(f);
      f.appendChild(clave('Contraseña', 'new-password', 'Mínimo 8 caracteres. Podés usar la que sugiere tu navegador.'));
      f.appendChild(acepto('Quiero recibir novedades y promociones por correo. Es opcional y me puedo dar de baja cuando quiera.'));
      var b = boton('Crear mi cuenta'); f.appendChild(b); f.appendChild(cambio('¿Ya tenés cuenta?', 'Entrá', conClave));
      enviar(f, b, function (d) { var m = String(d.get('mail')).trim().toLowerCase(), c = d.get('clave'); return pedir(NUEVA ? '/c/nueva' : '/c/crear', { cod: d.get('cod'), doc: d.get('doc'), mail: m, clave: c, nov: !!d.get('nov') }).then(function (r) { guardarClave(m, c); return adentro(r); }); });
    });
  }
  function directo() {
    marco(function (f) {
      f.appendChild(el('h2', null, 'Entrá a tu cuenta')); datosCliente(f); recordado(f, 'cod');
      var b = boton('Ver mi cuenta'); f.appendChild(b);
      enviar(f, b, function (d) { return pedir('/c/entrar', { cod: d.get('cod'), doc: d.get('doc'), fac: d.get('fac') }).then(adentro); });
    });
  }
  function ingreso() {
    marco(function (f) {
      f.appendChild(el('h2', null, 'Entrá a tu cuenta')); f.appendChild(el('p', 'ent__baj', 'Te mandamos un código al correo. No hace falta contraseña.'));
      f.appendChild(campo('Correo', 'mail', '', { type: 'email', autocomplete: 'email' }));
      recordado(f, 'mail');
      var b = boton('Mandame el código'); f.appendChild(b); f.appendChild(cambio('¿Es tu primera vez?', 'Registrate', registro));
      enviar(f, b, function (d) { var m = d.get('mail'); return pedir('/c/entrar', { mail: m }).then(function () { codigo(m, false); }); });
    });
  }
  function registro() {
    marco(function (f) {
      f.appendChild(el('h2', null, 'Registrate')); f.appendChild(el('p', 'ent__baj', 'Es una sola vez. Después entrás con tu correo.'));
      datosCliente(f); f.appendChild(campo('Correo', 'mail', '', { type: 'email', autocomplete: 'email' }));
      f.appendChild(acepto('Quiero recibir novedades y promociones por correo. Es opcional y me puedo dar de baja cuando quiera.'));
      var b = boton('Crear mi cuenta'); f.appendChild(b); f.appendChild(cambio('¿Ya tenés cuenta?', 'Entrá', ingreso));
      enviar(f, b, function (d) { var m = d.get('mail'); return pedir('/c/alta', { cod: d.get('cod'), doc: d.get('doc'), fac: d.get('fac'), mail: m, nov: !!d.get('nov') }).then(function () { codigo(m, true); }); });
    });
  }
  function codigo(m, nuevo) {
    marco(function (f) {
      f.appendChild(el('h2', null, 'Revisá tu correo'));
      f.appendChild(el('p', 'ent__baj', nuevo ? 'Mandamos un código de 6 números a ' + (m || 'tu correo') + '. Vence en 15 minutos.' : 'Si ' + (m || 'ese correo') + ' tiene una cuenta, ya le mandamos un código de 6 números. Vence en 15 minutos.'));
      var c = campo('Código', 'codigo', 'Si no llega, mirá en correo no deseado.', { inputmode: 'numeric', autocomplete: 'one-time-code', maxlength: 6 }); c.classList.add('ent__campo--cod'); f.appendChild(c);
      var b = boton('Entrar'); f.appendChild(b); f.appendChild(cambio('¿No te llegó?', 'Pedí otro', nuevo ? registro : ingreso));
      enviar(f, b, function (d) { return pedir('/c/codigo', { mail: m, codigo: d.get('codigo') }).then(function (r) { if (!EJ) { var c = cliente(); c.mail = m; cliente(c); } return adentro(r); }); });
      setTimeout(function () { c.querySelector('input').focus({ preventScroll: true }); }, 60);
    });
  }

  function logoClub() { var i = el('img', 'ent__club'); i.src = 'assets/img/club/club-don-coco-horizontal-oscuro.svg'; i.alt = 'Club Don Coco'; return i; }
  function caja(c) { return el('div', 'contenedor' + (c ? ' ' + c : '')); }
  function seccion(tit, ayuda) { var s = el('section', 'res'); s.appendChild(el('h2', null, tit)); if (ayuda) s.appendChild(el('p', 'res__ayuda', ayuda)); return s; }
  function lista(s, filas, vacio) {
    if (!filas.length) { s.appendChild(el('p', 'res__vacio', vacio)); return s; }
    var ul = el('ul', 'res__filas'); filas.forEach(function (x) { var li = el('li'), t = el('div'); t.appendChild(el('b', null, x[0])); t.appendChild(el('small', null, x[2])); if (x[3]) t.appendChild(el('small', 'res__debe', x[3])); li.appendChild(t); li.appendChild(el('span', 'res__m', x[1])); ul.appendChild(li); });
    s.appendChild(ul); return s;
  }
  // PalJet escribe todo en mayúsculas
  function lindo(n) { n = String(n).trim(); if (n !== n.toUpperCase()) return n; n = n.toLowerCase().replace(/\b(adn|pvc|ppr|led|mdf|osb|epdm|upn|ipn)\b/g, function (x) { return x.toUpperCase(); }); return n.charAt(0).toUpperCase() + n.slice(1); }
  function unidad(u, n) { u = String(u || '').toLowerCase(); if (u === 'unidad' || u === 'unid') return n === 1 ? 'unidad' : 'unidades'; return u; }
  function cant(n) { return Number(n).toLocaleString('es-AR', { maximumFractionDigits: 3 }); }
  // Cada artículo con sus movimientos: compra, retiros con fecha y cómo va quedando el saldo
  function pendientes(l) {
    var s = seccion(l && l.length ? 'Movimientos de cada artículo' : 'Te falta retirar');
    if (!l || !l.length) return lista(s, [], l === null ? 'No pudimos consultarlo ahora. Probá en unos minutos o preguntale a tu vendedor.' : 'No tenés nada pendiente de los últimos 12 meses.');
    l.forEach(function (x) {
      var d = el('details', 'mov'), t = el('summary'); d.open = l.length <= 2; t.appendChild(el('b', null, lindo(x.n)));
      t.appendChild(el('span', 'res__m', x.cant == null ? 'Consultá' : cant(x.cant) + ' ' + unidad(x.u, x.cant))); d.appendChild(t);
      if (x.mov) { var tb = el('table'), h = el('thead'), r0 = el('tr'), b = el('tbody'); [['Fecha'], ['Movimiento'], ['Cantidad', 1], ['Saldo', 1]].forEach(function (c) { var th = el('th', c[1] ? 'mov__n' : '', c[0]); th.scope = 'col'; r0.appendChild(th); }); h.appendChild(r0); tb.appendChild(h);
        x.mov.forEach(function (m) { var r = el('tr'); r.appendChild(el('td', null, fecha(m.f))); var q = el('td', null, m.q); q.appendChild(el('small', null, m.d)); r.appendChild(q); r.appendChild(el('td', 'mov__n', (m.c < 0 ? '−' : '+') + cant(Math.abs(m.c)))); r.appendChild(el('td', 'mov__n', cant(m.s))); b.appendChild(r); });
        tb.appendChild(b); var f = el('tfoot'), rf = el('tr'), l1 = el('th', null, 'Te falta retirar'); l1.colSpan = 3; l1.scope = 'row'; rf.appendChild(l1); rf.appendChild(el('td', 'mov__n', cant(x.cant))); f.appendChild(rf); tb.appendChild(f); d.appendChild(tb); }
      s.appendChild(d);
    });
    return s;
  }
  // Correo para novedades: opcional, con permiso y se borra cuando quiera
  function correoNov(c) {
    var s = el('section', 'nove'), k = caja('nove__c'), t = el('div'), f = el('form', 'nove__f'); s.appendChild(k); k.appendChild(t); k.appendChild(f); s.setAttribute('aria-label', 'Novedades por correo');
    function pintar() {
      t.textContent = ''; f.textContent = ''; t.appendChild(el('h2', null, c ? 'Ya te sumaste' : 'Enterate primero')); t.appendChild(el('p', null, c ? 'Las novedades van a ' + c.mail + '.' : 'Recibí promociones, sorteos del Club y novedades por correo.')); var er = el('p', 'nove__e'); er.setAttribute('role', 'alert');
      if (c) { var q = el('button', 'btn btn--negro btn--sin-flecha', 'No quiero recibir más'); q.type = 'button'; q.addEventListener('click', function () { pedir('/c/correo', { mail: '' }).then(function () { c = null; pintar(); }, function (e) { er.textContent = e.message; }); }); f.appendChild(q); f.appendChild(er); f.onsubmit = null; return; }
      var i = el('input'), a = acepto('Acepto recibir novedades y promociones por correo. Me puedo dar de baja cuando quiera.'), b = el('button', 'btn btn--amarillo btn--sin-flecha', 'Sumarme'); i.type = 'email'; i.required = true; i.maxLength = 120; i.autocomplete = 'email'; i.placeholder = 'tu@correo.com'; i.setAttribute('aria-label', 'Tu correo'); a.querySelector('input').required = true; b.type = 'submit';
      var fi = el('div', 'nove__i'); fi.appendChild(i); fi.appendChild(b); f.appendChild(fi); f.appendChild(a); f.appendChild(er);
      f.onsubmit = function (e) { e.preventDefault(); b.disabled = true; var m = i.value.trim(); pedir('/c/correo', { mail: m, nov: true }).then(function () { c = { mail: m }; pintar(); }, function (x) { b.disabled = false; er.textContent = x.message; }); };
    } pintar(); return s;
  }
  function salirDe(pie) { var z = el('button', 'ent__link', 'Cerrar sesión'); z.type = 'button'; z.addEventListener('click', function () { var fin = function () { if (window.DONCOCO_OBRA) window.DONCOCO_OBRA.salir(); token(''); if (!EJ) { cliente(null); try { ['doncoco-dirs', 'doncoco-datos', 'doncoco-carrito-obra', 'doncoco-carrito-envio'].forEach(function (k) { localStorage.removeItem(k); sessionStorage.removeItem(k); }); } catch (e) {} } entrar(); }; pedir('/c/salir', {}).then(fin, fin); }); pie.appendChild(z); }
  // Sumar o cambiar el N.º de cliente sin registrarse de nuevo (Jesús, 28/12). Pide número y documento, como el registro; conserva correo, contraseña, direcciones y obras
  function numero(tit, ayuda, bot, doc, ruta) {
    var q = seccion(tit, ayuda), f = el('form', 'ent__form ent__form--chico'); f.appendChild(campo('N.º de cliente', 'cod', '', NUM)); f.appendChild(campo('DNI, CUIT o número de una factura', 'doc', 'El documento con el que está registrado, o una factura de los últimos 24 meses. De la factura, los últimos números, sin los ceros.', NUM)); if (doc) f.querySelector('[name=doc]').value = doc;
    var o = el('button', 'btn btn--negro', bot); o.type = 'submit'; f.appendChild(o); enviar(f, o, function (d) { return pedir(ruta || '/c/vincular', { cod: d.get('cod'), doc: d.get('doc') }).then(function (x) { return ruta ? panel() : adentro(x); }); }); q.appendChild(f); return q;
  }
  /* Una entrada con varias fichas (Jesús, 28/12: Eko B2 y Eko B3; arquitectos con varias obras). Arriba se elige cuál mirar; todo lo de abajo, y el pedido, es de esa */
  // Se recarga para que el carrito tampoco arrastre la dirección ni las obras de la otra
  function otra() { if (window.DONCOCO_OBRA) window.DONCOCO_OBRA.salir(); if (EJ) return panel(); try { ['doncoco-dirs', 'doncoco-carrito-obra', 'doncoco-carrito-envio'].forEach(function (k) { localStorage.removeItem(k); sessionStorage.removeItem(k); }); } catch (e) {} location.reload(); return new Promise(function () {}); }
  function ir(cod) { return pedir('/c/ficha', { cod: cod }).then(otra); }
  function elegirFicha(l) {
    var c = el('label', 'fic'), s = el('select'), e = el('p', 'fic__e'); c.appendChild(el('span', null, 'Estás viendo')); e.setAttribute('role', 'alert');
    l.forEach(function (x) { var o = el('option', null, x.nom + ' · N.º ' + x.cod); o.value = x.cod; o.selected = !!x.a; s.appendChild(o); });
    s.addEventListener('change', function () { s.disabled = true; ir(s.value).catch(function (y) { s.disabled = false; e.textContent = y.message; }); }); c.appendChild(s); c.appendChild(e); return c;
  }
  function numeros(l) {
    var s = seccion(l.length > 1 ? 'Tus N.º de cliente' : 'Tu N.º de cliente'), ul = el('ul', 'res__filas'), er = el('p', 'ent__err'), mira = l.filter(function (x) { return x.a; })[0]; s.id = 'numero'; er.hidden = true; er.setAttribute('role', 'alert');
    function falla(b) { return function (e) { b.disabled = false; er.textContent = e.message; er.hidden = false; }; }
    function abrir(n) { n.id = 'numero'; n.dataset.sec = 'dat'; var v = el('button', 'ent__link', 'Cancelar'); v.type = 'button'; v.addEventListener('click', function () { n.replaceWith(s); }); n.querySelector('form').appendChild(v); s.replaceWith(n); n.querySelector('input').focus(); }
    l.forEach(function (x) {
      var li = el('li'), t = el('div'), b = el('button', 'res__cam', x.p ? 'Cambiar' : 'Quitar'); t.appendChild(el('b', null, x.nom)); t.appendChild(el('small', null, 'N.º ' + x.cod + (l.length > 1 && x.p ? ' · principal' : ''))); li.appendChild(t); b.type = 'button'; b.setAttribute('aria-label', (x.p ? 'Cambiar' : 'Quitar') + ' el N.º de cliente ' + x.cod);
      b.addEventListener('click', function () {
        if (!x.p) { b.disabled = true; return void pedir('/c/quitar', { cod: x.cod }).then(x.a ? otra : panel).catch(falla(b)); }
        abrir(numero('Cambiá tu N.º de cliente', 'Si tenés más de uno, poné el que usás ahora. Está en tu último presupuesto, donde dice «Nº CTA», o te lo pasa tu vendedor. Tu correo y tu contraseña siguen iguales.', 'Cambiar'));
      });
      if (!x.p || (mira && mira.p)) li.appendChild(b); ul.appendChild(li);
    });
    s.appendChild(ul); s.appendChild(er); var m = el('button', 'btn btn--linea', 'Sumar otro N.º de cliente'); m.type = 'button'; s.appendChild(m);
    s.appendChild(el('p', 'res__ayuda', 'Para ver otra obra o empresa que administrás sin salir de tu cuenta.'));
    m.addEventListener('click', function () { abrir(numero('Sumá otro N.º de cliente', 'Cada uno guarda sus compras, obras y direcciones por separado.', 'Sumar', '', '/c/sumar')); }); return s;
  }
  // Cuenta de quien todavía no compró: sus datos, sus direcciones y cómo sumar el N.º de cliente. No hay compras que mostrar
  function panelNuevo(r) {
    limpiar(); if (!EJ) cliente({ mail: r.mail, cod: '', nom: r.nom, doc: r.doc, tel: r.tel, nuevo: 1 });
    var s = el('section', 'sal'), c = caja('sal__caja'), i = el('div', 'sal__txt'); s.setAttribute('aria-label', 'Tu cuenta'); i.appendChild(el('h1', null, r.nom || 'Tu cuenta')); i.appendChild(el('p', 'sal__cli', r.mail));
    i.appendChild(el('p', 'sal__p', r.doc ? 'Tus datos y direcciones se cargan solos en cada pedido.' : 'Tu cuenta está lista. Tus datos se guardan con tu primer pedido y no los cargás más.')); var v = el('a', 'btn btn--amarillo', 'Ver productos'); v.href = 'precios.html'; i.appendChild(v); c.appendChild(i); s.appendChild(c); raiz.appendChild(s);
    var p = caja('pan'), a = el('div', 'pan__izq'), b = el('aside', 'pan__der'); p.appendChild(a); p.appendChild(b); raiz.appendChild(p); a.appendChild(direcciones());
    b.appendChild(numero('Sumá tu N.º de cliente', 'Si ya compraste en el corralón, ves tus compras, tus entregas y tu saldo a favor. Está en tu presupuesto, donde dice «Nº CTA».', 'Sumar', r.doc));
    var cn = correoNov(r.contacto), pie = el('div', 'pan__pie'); raiz.appendChild(cn); salirDe(pie); p.appendChild(pie); window.scrollTo(0, 0);
  }
  function panel() {
    return pedir('/c/yo').then(function (r) {
      if (r.nuevo) return panelNuevo(r);
      var d = r.d; limpiar(); if (!EJ) { var c0 = cliente(); cliente({ mail: c0.mail || '', cod: d.cod, nom: d.nom }); }
      var s = el('section', 'sal'), c = caja('sal__caja'), i = el('div', 'sal__txt'); s.setAttribute('aria-label', 'Tu saldo a favor');
      i.appendChild(el('h1', null, d.nom)); i.appendChild(el('p', 'sal__cli', 'Cliente N.º ' + d.cod)); if (r.fichas && r.fichas.length > 1) i.appendChild(elegirFicha(r.fichas));
      if (d.cocos) { i.appendChild(el('p', 'sal__rot', 'Saldo a favor')); i.appendChild(el('p', 'sal__n', '$' + mil(d.cocos))); }
      i.appendChild(el('p', 'sal__p', d.cocos ? 'Pedí que te lo descuenten en tu próxima compra.' : 'Hoy no tenés saldo a favor. Mirá cómo sumar en «Compras y pagos».'));
      c.appendChild(i); s.appendChild(c); raiz.appendChild(s);

      if (window.DONCOCO_OBRA) raiz.appendChild(window.DONCOCO_OBRA.montar(d, { guardar: function (o) { return pedir('/c/obras', o); }, detalle: function () { return pedir('/c/detalle'); } }));
      var p = caja('pan'), izq = el('div', 'pan__izq'), der = el('aside', 'pan__der'); p.appendChild(izq); p.appendChild(der); raiz.appendChild(p);
      var LP = pendientes(d.pend); LP.id = 'retirar'; LP.dataset.sec = 'env'; LP.dataset.todas = '1'; izq.appendChild(LP); p.dataset.junta = '1';
      var VIG = d.compras.filter(function (x) { return !x.arch; }), LC = lista(seccion('Tus compras'), VIG.map(function (x) { return [fecha(x.f), '$' + mil(x.m), 'Factura ' + x.n, x.debe ? 'Falta pagar $' + mil(x.debe) : '']; }), 'No encontramos compras en los últimos 12 meses.');
      if (window.DONCOCO_OBRA) Array.prototype.forEach.call(LC.querySelectorAll('.res__filas li'), function (li, i) { var b = el('button', 'res__cam', 'Pedir un cambio'); b.type = 'button'; b.setAttribute('aria-label', 'Pedir un cambio de la factura ' + corto(VIG[i].n)); b.addEventListener('click', function () { window.DONCOCO_OBRA.cambio(VIG[i].n); }); var re = el('button', 'res__cam res__rep', 'Repetir pedido'); re.type = 'button'; re.setAttribute('aria-label', 'Repetir el pedido de la factura ' + corto(VIG[i].n)); re.addEventListener('click', function () { window.DONCOCO_OBRA.repetir(VIG[i].n); }); li.firstChild.appendChild(re); li.firstChild.appendChild(b); li.firstChild.appendChild(window.DONCOCO_OBRA.selector(VIG[i].n)); if (i >= 12) li.hidden = true; });
      if (window.DONCOCO_OBRA && VIG.length > 12) { var mas = el('button', 'ent__link', 'Ver las ' + VIG.length + ' compras'); mas.type = 'button'; mas.addEventListener('click', function () { Array.prototype.forEach.call(LC.querySelectorAll('li[hidden]'), function (x) { x.hidden = false; }); mas.remove(); }); LC.appendChild(mas); }
      LC.id = 'compras'; LC.dataset.sec = 'com'; LC.dataset.todas = '1'; izq.appendChild(LC);
      der.id = 'favor'; der.dataset.sec = 'com'; der.appendChild(lista(seccion('Tu saldo a favor'), d.nc.map(function (x) { return [fecha(x.f), '$' + mil(x.s), 'Nota de crédito ' + x.n]; }), 'No tenés notas de crédito a favor.'));
      var su = seccion('Cómo sumar más');
      [['$50.000 a favor', 'Si sos profesional y nos recomendás un cliente que compra $600.000 o más. Hasta 2 por mes.'], ['El 1% a favor', 'De una compra única de más de $5.000.000.']].forEach(function (x) { var q = el('p', 'sumar'); q.appendChild(el('b', null, x[0])); q.appendChild(document.createTextNode(x[1])); su.appendChild(q); }); der.appendChild(su);

      if (r.cambia) { var nu = numeros(r.fichas || [{ cod: d.cod, nom: d.nom, p: 1, a: 1 }]); nu.dataset.sec = 'dat'; izq.appendChild(nu); }
      var di = direcciones(); di.dataset.sec = 'dat'; izq.appendChild(di);
      if (r.nov === undefined) { var cn = correoNov(r.contacto); cn.dataset.sec = 'dat'; raiz.appendChild(cn); }
      var pie = el('div', 'pan__pie'); pie.dataset.sec = 'dat'; pie.appendChild(el('p', null, 'Mostramos desde el ' + fecha(d.desde) + '. Por compras anteriores, consultá con tu vendedor. Contamos qué funciones se usan para mejorar esta página.'));
      if (r.nov !== undefined) { var l = acepto('Recibir novedades y promociones por correo'), ck = l.querySelector('input'); ck.checked = r.nov; ck.addEventListener('change', function () { pedir('/c/nov', { nov: ck.checked }).catch(function () { ck.checked = !ck.checked; }); }); pie.appendChild(l); }
      salirDe(pie); p.appendChild(pie);
      if (window.DONCOCO_OBRA) window.DONCOCO_OBRA.solapas(); window.scrollTo(0, 0); if (window.DONCOCO_OBRA && (!EJ || /[?&]guia\b/.test(location.search))) window.DONCOCO_OBRA.bienvenida();
    }).catch(function (e) { if (e.c === 401) { token(''); entrar(); return; } if (token() && !raiz.querySelector('form')) { limpiar(); var k = caja('pan'); k.appendChild(el('p', 'ent__err', e.message)); var z = el('button', 'btn btn--rojo', 'Probar de nuevo'); z.type = 'button'; z.addEventListener('click', panel); k.appendChild(z); raiz.appendChild(k); return; } throw e; });
  }
  if (token() && !EJ) { limpiar(); raiz.appendChild(el('p', 'contenedor pan', 'Buscando tu cuenta…')); panel(); } else entrar();
})();
