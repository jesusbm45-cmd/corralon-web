/* Mi cuenta Don Coco (21/12/2026). Habla con el módulo cuenta.js del servidor (solo lee PalJet).
   1 coco = $1 de nota de crédito. Con ?ejemplo muestra datos inventados y lo avisa arriba.
   API vacía = todavía no está conectada: la página solo muestra el ejemplo. */
(function () {
  'use strict';
  var API = '';
  var raiz = document.querySelector('[data-cuenta] .cta__caja'); if (!raiz) return;
  var EJ = /[?&]ejemplo/.test(location.search) || !API, K = 'doncoco-cuenta', mail = '', modo = 'entrar';
  function token(v) { try { if (v === undefined) return localStorage.getItem(K); if (v) localStorage.setItem(K, v); else localStorage.removeItem(K); } catch (e) {} return null; }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function mil(n) { return Math.round(n).toLocaleString('es-AR'); }
  function fecha(s) { var p = String(s).slice(0, 10).split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
  function pedir(ruta, cuerpo) {
    if (EJ) return ejemplo(ruta);
    return fetch(API + ruta, { method: cuerpo ? 'POST' : 'GET', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + (token() || '') }, body: cuerpo ? JSON.stringify(cuerpo) : undefined })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) { var e = new Error(j.err || 'No pudimos conectarnos.'); e.c = r.status; throw e; } return j; }); }, function () { throw new Error('No pudimos conectarnos. Revisá tu conexión y probá de nuevo.'); });
  }
  function ejemplo(ruta) {
    var d = { nom: 'Cliente de ejemplo', cod: '00000', desde: '2025-12-21', cocos: 48500, nc: [{ n: 'B 0005-00000002', f: '2026-12-10', s: 36000 }, { n: 'B 0005-00000001', f: '2026-11-18', s: 12500 }],
      compras: [{ n: 'B 0005-00000014', f: '2026-12-18', m: 214300, debe: 0 }, { n: 'B 0005-00000013', f: '2026-12-02', m: 86900, debe: 86900 }, { n: 'B 0005-00000012', f: '2026-10-27', m: 530000, debe: 0 }],
      pend: [{ n: 'Ladrillo hueco 12 × 18 × 33', cant: 200, u: 'un', fac: 'B 0005-00000014', f: '2026-12-18' }, { n: 'Cemento x 50 kg', cant: 6, u: 'bolsas', fac: 'B 0005-00000012', f: '2026-10-27' }] };
    return Promise.resolve(ruta === '/c/yo' ? { ok: true, nov: true, d: d } : { ok: true, t: 'ejemplo' });
  }
  function limpiar() { raiz.textContent = ''; if (EJ) raiz.appendChild(el('p', 'cta__ej', 'Vista de ejemplo: los datos son inventados.')); }

  function campo(lab, nombre, ayuda, op) {
    var l = el('label', 'ent__campo', lab), i = el('input'); i.name = nombre; i.required = !EJ;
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

  function entrar() {
    limpiar();
    var g = el('div', 'ent'), t = el('div', 'ent__txt');
    t.appendChild(el('h1', null, 'Tu obra, tu cuenta'));
    t.appendChild(el('p', null, 'Mirá tus compras sin llamar ni esperar respuesta.'));
    var ul = el('ul', 'ent__lista'); ['Lo que compraste en los últimos 12 meses', 'Lo que te falta retirar o recibir', 'Tus cocos: el saldo a favor que podés usar en el corralón'].forEach(function (x) { ul.appendChild(el('li', null, x)); }); t.appendChild(ul); g.appendChild(t);
    var f = el('form', 'ent__form'), m = el('div', 'ent__modos'); m.setAttribute('role', 'group'); m.setAttribute('aria-label', 'Cómo querés entrar');
    [['entrar', 'Ya tengo cuenta'], ['alta', 'Primera vez']].forEach(function (x) { var b = el('button', 'ent__modo', x[1]); b.type = 'button'; b.setAttribute('aria-pressed', modo === x[0] ? 'true' : 'false'); b.addEventListener('click', function () { modo = x[0]; entrar(); }); m.appendChild(b); });
    f.appendChild(m);
    if (modo === 'alta') {
      f.appendChild(campo('N.º de cliente', 'cod', 'Si no lo sabés, pedíselo a tu vendedor.', { inputmode: 'numeric', autocomplete: 'off' }));
      f.appendChild(campo('DNI o CUIT', 'doc', '', { inputmode: 'numeric', autocomplete: 'off' }));
      f.appendChild(campo('Número de una factura tuya', 'fac', 'Cualquiera de los últimos 12 meses. Así nadie más puede ver tus compras.', { inputmode: 'numeric', autocomplete: 'off' }));
    }
    f.appendChild(campo('Correo', 'mail', modo === 'alta' ? 'Te mandamos un código para confirmar.' : 'Te mandamos un código para entrar. Sin contraseñas.', { type: 'email', autocomplete: 'email' }));
    if (modo === 'alta') f.appendChild(acepto('Quiero recibir novedades y promociones de Don Coco por correo. Es opcional y te podés dar de baja cuando quieras.'));
    var b = boton('Mandame el código'); f.appendChild(b);
    if (modo === 'alta') f.appendChild(el('p', 'ent__nota', 'Usamos tus datos solo para mostrarte tu cuenta y, si marcaste la casilla, mandarte novedades. Podés pedir que los corrijamos o los borremos en el corralón o por WhatsApp.'));
    enviar(f, b, function (d) {
      mail = String(d.get('mail') || '').trim().toLowerCase();
      var c = { mail: mail }; if (modo === 'alta') { c.cod = d.get('cod'); c.doc = d.get('doc'); c.fac = d.get('fac'); c.nov = d.get('nov') === 'on'; }
      return pedir(modo === 'alta' ? '/c/alta' : '/c/entrar', c).then(codigo);
    });
    g.appendChild(f); raiz.appendChild(g);
  }
  function codigo() {
    limpiar(); var f = el('form', 'ent__form'); f.appendChild(el('h1', null, 'Revisá tu correo'));
    f.appendChild(el('p', null, (mail ? 'Si ' + mail + ' está registrado, te llegó' : 'Te llegó') + ' un código de 6 números. Vence en 15 minutos.'));
    var c = campo('Código', 'codigo', 'Si no lo ves, buscalo en correo no deseado.', { inputmode: 'numeric', autocomplete: 'one-time-code', maxlength: '6' }); c.classList.add('ent__cod'); f.appendChild(c);
    var b = boton('Entrar'); f.appendChild(b);
    var v = el('button', 'ent__link', 'Volver'); v.type = 'button'; v.addEventListener('click', entrar); f.appendChild(v);
    enviar(f, b, function (d) { return pedir('/c/codigo', { mail: mail, codigo: d.get('codigo') }).then(function (r) { if (!EJ) token(r.t); return panel(); }); });
    raiz.appendChild(f); c.querySelector('input').focus();
  }

  // la moneda: el techo de Don Coco en relieve, dibujo propio con la paleta
  var MONEDA = '<svg viewBox="0 0 200 200" role="img" aria-label="Moneda coco"><circle cx="100" cy="106" r="90" fill="#141414"/><circle cx="100" cy="98" r="90" fill="#FFE500"/><circle cx="100" cy="98" r="74" fill="none" stroke="#141414" stroke-width="5"/><path d="M50 92 100 45l50 47" fill="none" stroke="#E30613" stroke-width="15" stroke-linecap="square"/><path d="M128 46v18" stroke="#E30613" stroke-width="13"/><text x="100" y="130" text-anchor="middle" font-family="Montserrat,sans-serif" font-weight="900" font-size="38" letter-spacing="-2" fill="#141414">coco</text><text x="100" y="153" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="19" fill="#141414">VALE $1</text></svg>';

  function bloque(tit, filas, vacio) {
    var s = el('section', 'blo'); s.appendChild(el('h2', null, tit));
    if (!filas.length) { s.appendChild(el('p', 'blo__vacio', vacio)); return s; }
    var ul = el('ul'); filas.forEach(function (x) { var li = el('li'); li.appendChild(el('b', null, x[0])); li.appendChild(el('span', 'blo__m', x[1])); li.appendChild(el('small', x[3] ? 'blo__debe' : null, x[2])); ul.appendChild(li); }); s.appendChild(ul); return s;
  }
  function panel() {
    return pedir('/c/yo').then(function (r) {
      var d = r.d; limpiar();
      var cab = el('div', 'pan__cab'); cab.appendChild(el('h1', null, 'Hola, ' + d.nom)); cab.appendChild(el('p', null, 'Cliente N.º ' + d.cod)); raiz.appendChild(cab);
      var b = el('section', 'bil'), i = el('div', 'bil__izq'); b.setAttribute('aria-label', 'Tus cocos');
      i.appendChild(el('p', 'bil__u', 'Tenés')); i.appendChild(el('p', 'bil__n', mil(d.cocos))); i.appendChild(el('p', 'bil__u', d.cocos === 1 ? 'coco' : 'cocos'));
      i.appendChild(el('p', 'bil__p', d.cocos ? 'Son $' + mil(d.cocos) + ' en notas de crédito a tu nombre. Usalos en tu próxima compra: avisale a tu vendedor o en caja.' : 'Un coco vale $1. Cuando tengas una nota de crédito a favor, la vas a ver acá.'));
      b.appendChild(i); var mo = el('div', 'bil__moneda'); mo.innerHTML = MONEDA; b.appendChild(mo); raiz.appendChild(b);
      var dos = el('div', 'pan__dos');
      dos.appendChild(d.pend === null ? bloque('Te falta retirar', [], 'No pudimos consultarlo ahora. Probá en unos minutos o preguntale a tu vendedor.')
        : bloque('Te falta retirar', d.pend.map(function (x) { return [x.n, x.cant == null ? 'Consultá' : mil(x.cant) + ' ' + String(x.u).toLowerCase(), 'Factura ' + x.fac + ' del ' + fecha(x.f)]; }), 'No tenés nada pendiente de tus compras de los últimos 12 meses.'));
      if (d.nc.length) dos.appendChild(bloque('De dónde salen tus cocos', d.nc.map(function (x) { return ['Nota de crédito', mil(x.s), x.n + ' del ' + fecha(x.f)]; }), ''));
      raiz.appendChild(dos);
      raiz.appendChild(bloque('Tus compras', d.compras.map(function (x) { return ['Factura ' + x.n, '$' + mil(x.m), fecha(x.f) + (x.debe ? ' · Falta pagar $' + mil(x.debe) : ''), x.debe]; }), 'No encontramos compras en los últimos 12 meses.'));
      var p = el('div', 'pan__pie'); p.appendChild(el('p', 'ent__nota', 'Mostramos los últimos 12 meses, desde el ' + fecha(d.desde) + '. Por compras anteriores, consultá con tu vendedor.'));
      var l = acepto('Quiero recibir novedades y promociones por correo'), ck = l.querySelector('input'); ck.checked = r.nov; ck.addEventListener('change', function () { pedir('/c/nov', { nov: ck.checked }).catch(function () { ck.checked = !ck.checked; }); }); p.appendChild(l);
      var s = el('button', 'ent__link', 'Cerrar sesión'); s.type = 'button'; s.addEventListener('click', function () { var fin = function () { token(''); modo = 'entrar'; entrar(); }; pedir('/c/salir', {}).then(fin, fin); }); p.appendChild(s); raiz.appendChild(p);
      window.scrollTo(0, 0);
    }).catch(function (e) { if (e.c === 401) { token(''); entrar(); return; } if (token() && !raiz.querySelector('form')) { limpiar(); raiz.appendChild(el('p', 'ent__err', e.message)); var z = el('button', 'btn btn--rojo', 'Probar de nuevo'); z.type = 'button'; z.addEventListener('click', panel); raiz.appendChild(z); return; } throw e; });
  }
  if (token() && !EJ) { limpiar(); raiz.appendChild(el('p', null, 'Buscando tu cuenta…')); panel(); } else entrar();
})();
