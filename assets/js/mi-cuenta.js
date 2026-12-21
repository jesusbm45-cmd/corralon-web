/* Mi cuenta Don Coco (21/12/2026). Habla con el módulo cuenta.js del servidor (solo lee PalJet).
   1 coco = $1 de nota de crédito. Con ?ejemplo muestra datos inventados y lo avisa arriba.
   API vacía = todavía no está conectada: la página solo muestra el ejemplo. */
(function () {
  'use strict';
  var API = '';
  var raiz = document.querySelector('[data-cuenta] .cta__caja'); if (!raiz) return;
  var EJ = /[?&]ejemplo/.test(location.search) || !API, K = 'doncoco-cuenta', mail = '', modo = 'entrar', PW = 1400, PH = 792, CW = 542, CH = 600;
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
  function limpiar() { raiz.textContent = ''; if (EJ) { var a = el('div', 'cta__ej'), b = el('p', 'contenedor', 'Vista de ejemplo: los datos son inventados.'); a.appendChild(b); raiz.appendChild(a); } }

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
    var fondo = el('div', 'ent-fondo'), g = caja('ent'), t = el('div', 'ent__txt');
    t.appendChild(el('h1', null, 'Tu cuenta en el corralón'));
    t.appendChild(el('p', 'ent__baj', 'Tus compras, lo que te falta retirar y tus cocos, la moneda de Don Coco: cada uno vale $1 en tu próxima compra.'));
    t.appendChild(pilas()); g.appendChild(t); fondo.appendChild(g);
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
    g.appendChild(f); raiz.appendChild(fondo);
  }
  function codigo() {
    limpiar(); var fo = el('div', 'ent-fondo'), ca = caja('ent ent--solo'), f = el('form', 'ent__form'); f.appendChild(foto('coco.webp', CW, CH, 'ent__coco')); f.appendChild(el('h1', null, 'Revisá tu correo'));
    f.appendChild(el('p', null, (mail ? 'Si ' + mail + ' está registrado, te llegó' : 'Te llegó') + ' un código de 6 números. Vence en 15 minutos.'));
    var c = campo('Código', 'codigo', 'Si no lo ves, buscalo en correo no deseado.', { inputmode: 'numeric', autocomplete: 'one-time-code', maxlength: '6' }); c.classList.add('ent__cod'); f.appendChild(c);
    var b = boton('Entrar'); f.appendChild(b);
    var v = el('button', 'ent__link', 'Volver'); v.type = 'button'; v.addEventListener('click', entrar); f.appendChild(v);
    enviar(f, b, function (d) { return pedir('/c/codigo', { mail: mail, codigo: d.get('codigo') }).then(function (r) { if (!EJ) token(r.t); return panel(); }); });
    ca.appendChild(f); fo.appendChild(ca); raiz.appendChild(fo); c.querySelector('input').focus();
  }

  // Moneda y pilas: render 3D propio con el isotipo oficial (fuente: /home/claude/moneda/coin.html)
  function foto(arch, w, h, clase, alt) { var i = el('img', clase); i.src = 'assets/img/cuenta/' + arch; i.width = w; i.height = h; i.alt = alt || ''; return i; }
  function pilas() { return foto('cocos.webp', PW, PH, 'cocos', 'Monedas coco de Don Coco, con el techo y ladrillos en relieve'); }
  function caja(c) { var d = el('div', 'contenedor' + (c ? ' ' + c : '')); return d; }

  function bloque(tit, filas, vacio) {
    var s = el('section', 'blo'); s.appendChild(el('h2', null, tit));
    if (!filas.length) { s.appendChild(el('p', 'blo__vacio', vacio)); return s; }
    var ul = el('ul'); filas.forEach(function (x) { var li = el('li'); li.appendChild(el('b', null, x[0])); li.appendChild(el('span', 'blo__m', x[1])); li.appendChild(el('small', null, x[2])); if (x[3]) li.appendChild(el('span', 'blo__debe', x[3])); ul.appendChild(li); }); s.appendChild(ul); return s;
  }
  function panel() {
    return pedir('/c/yo').then(function (r) {
      var d = r.d; limpiar();
      var b = el('section', 'bil'), bc = caja('bil__fila'), i = el('div', 'bil__izq'); b.setAttribute('aria-label', 'Tus cocos');
      var hola = el('div', 'bil__hola'); hola.appendChild(el('h1', null, 'Hola, ' + d.nom)); hola.appendChild(el('p', null, 'Cliente N.º ' + d.cod)); i.appendChild(hola);
      var n = el('p', 'bil__n', mil(d.cocos)); n.appendChild(el('span', 'bil__u', d.cocos === 1 ? 'coco' : 'cocos')); i.appendChild(n);
      i.appendChild(el('p', 'bil__p', d.cocos ? 'Son $' + mil(d.cocos) + ' a tu favor. Usalos en tu próxima compra: avisale a tu vendedor o en caja.' : 'Todavía no tenés cocos. Cada uno vale $1 en tus compras: mirá abajo cómo se suman.'));
      bc.appendChild(i); bc.appendChild(pilas()); b.appendChild(bc); raiz.appendChild(b);
      var cu = caja('pan'); raiz.appendChild(cu); var dos = el('div', 'pan__dos'); cu.appendChild(dos);
      dos.appendChild(d.pend === null ? bloque('Te falta retirar', [], 'No pudimos consultarlo ahora. Probá en unos minutos o preguntale a tu vendedor.')
        : bloque('Te falta retirar', d.pend.map(function (x) { return [x.n, x.cant == null ? 'Consultá' : mil(x.cant) + ' ' + String(x.u).toLowerCase(), 'Factura ' + x.fac + ' del ' + fecha(x.f)]; }), 'No tenés nada pendiente de tus compras de los últimos 12 meses.'));
      var de = bloque('Tus cocos', d.nc.map(function (x) { return ['Nota de crédito', '+' + mil(x.s), x.n + ' del ' + fecha(x.f)]; }), 'Cuando tengas una nota de crédito a favor, la vas a ver acá.');
      de.classList.add('blo--cocos');
      var su = el('div', 'suma'); su.appendChild(el('h3', null, 'Cómo sumar más'));
      [['50.000', 'Sos profesional y nos recomendás un cliente que compra $600.000 o más. Hasta 2 por mes.'], ['1%', 'De una compra única de más de $5.000.000.']].forEach(function (x) { var r = el('p', 'suma__r'); r.appendChild(el('b', null, x[0])); r.appendChild(el('span', null, x[1])); su.appendChild(r); });
      de.appendChild(su); dos.appendChild(de);
      var com = bloque('Tus compras', d.compras.map(function (x) { return ['Factura ' + x.n, '$' + mil(x.m), fecha(x.f), x.debe ? 'Falta pagar $' + mil(x.debe) : '']; }), 'No encontramos compras en los últimos 12 meses.'); com.classList.add('blo--ancho'); cu.appendChild(com);
      var p = el('div', 'pan__pie'); p.appendChild(el('p', 'ent__nota', 'Mostramos los últimos 12 meses, desde el ' + fecha(d.desde) + '. Por compras anteriores, consultá con tu vendedor.'));
      var l = acepto('Quiero recibir novedades y promociones por correo'), ck = l.querySelector('input'); ck.checked = r.nov; ck.addEventListener('change', function () { pedir('/c/nov', { nov: ck.checked }).catch(function () { ck.checked = !ck.checked; }); }); p.appendChild(l);
      var s = el('button', 'ent__link', 'Cerrar sesión'); s.type = 'button'; s.addEventListener('click', function () { var fin = function () { token(''); modo = 'entrar'; entrar(); }; pedir('/c/salir', {}).then(fin, fin); }); p.appendChild(s); cu.appendChild(p);
      window.scrollTo(0, 0);
    }).catch(function (e) { if (e.c === 401) { token(''); entrar(); return; } if (token() && !raiz.querySelector('form')) { limpiar(); var k = caja('pan'); k.appendChild(el('p', 'ent__err', e.message)); var z = el('button', 'btn btn--rojo', 'Probar de nuevo'); z.type = 'button'; z.addEventListener('click', panel); k.appendChild(z); raiz.appendChild(k); return; } throw e; });
  }
  if (token() && !EJ) { limpiar(); raiz.appendChild(el('p', 'contenedor pan', 'Buscando tu cuenta…')); panel(); } else entrar();
})();
