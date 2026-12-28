/* ==========================================================
   Don Coco — datos del cliente para la nota de pedido (24/12/2026).
   Jesús: «que ya le manden al vendedor todo listo para pasar la nota de pedido»: teléfono, CUIT y qué factura necesita.
   Es el paso previo al pago del carrito. Va antes de carrito.js.
   Los datos van en el mensaje de WhatsApp: sin cuenta, la web no los guarda en ningún servidor. Quedan mientras la página está
   abierta y, solo si el cliente lo tilda, en su equipo para la próxima compra.
   Qué factura corresponde (ARCA, «Clases de comprobantes a emitir»): Don Coco es responsable inscripto, así que hace
   A a responsables inscriptos y monotributistas, y B a consumidores finales y exentos. La C la emiten los monotributistas.
   ========================================================== */
window.DONCOCO_DATOS = (function () {
  'use strict';
  var CLAVE = 'doncoco-datos';
  var FACTURAS = [
    { id: 'cf', nom: 'Consumidor final', det: 'Factura B', letra: 'B' },
    { id: 'ri', nom: 'Responsable inscripto', det: 'Factura A', letra: 'A', nota: 'En la Factura A el IVA va discriminado.' },
    { id: 'mono', nom: 'Monotributo', det: 'Factura A', letra: 'A', nota: 'A los monotributistas les hacemos Factura A, con el IVA discriminado.' },
    { id: 'exento', nom: 'Exento de IVA', det: 'Factura B', letra: 'B', nota: 'A los exentos les hacemos Factura B, con el IVA incluido en el precio.' }
  ];
  var d = { nom: '', doc: '', tel: '', fac: 'cf', recordar: false };

  function crear(tag, clase, texto) {
    var el = document.createElement(tag);
    if (clase) el.className = clase;
    if (texto != null) el.textContent = texto;
    return el;
  }
  // Lo personal vive en la sesión; en el equipo, solo si tildó «Recordar mis datos». Lo usa también la entrega (carrito.js)
  function guardar(clave, obj) {
    try { sessionStorage.setItem(clave, JSON.stringify(obj)); } catch (e) {}
    try { if (d.recordar) localStorage.setItem(clave, JSON.stringify(obj)); else localStorage.removeItem(clave); } catch (e) {}
  }
  function traer(clave) {
    var x = null;
    try { x = JSON.parse(sessionStorage.getItem(clave) || 'null'); } catch (e) {}
    if (!x) try { x = JSON.parse(localStorage.getItem(clave) || 'null'); } catch (e) {}
    return x && typeof x === 'object' ? x : null;
  }
  (function () { var x = traer(CLAVE); if (x) for (var k in d) if (typeof x[k] === typeof d[k]) d[k] = x[k]; if (!factura()) d.fac = 'cf'; })();
  function guardarDatos() { guardar(CLAVE, d); }
  function factura() { return FACTURAS.filter(function (f) { return f.id === d.fac; })[0]; }
  // Si entró por «Mi cuenta», el asesor ya tiene sus datos con el N.º de cliente
  function cuenta() { try { return JSON.parse(localStorage.getItem('doncoco-cliente') || 'null') || {}; } catch (e) { return {}; } }

  /* ---------- Direcciones y teléfono de la cuenta (Jesús, 26/12/2026: «que tenga memoria») ----------
     Con la sesión de Mi cuenta abierta se guardan en el servidor (/c/dir) y sirven en cualquier equipo; acá queda una copia para que aparezcan al toque.
     «Cerrar sesión» borra la copia. Un punto con link corto va sin coordenadas. */
  var API = window.DONCOCO_API || 'https://lively-daisy-196886.hostingersite.com', KD = 'doncoco-dirs', pedidas = null;
  function llave() { try { return localStorage.getItem('doncoco-cuenta') || ''; } catch (e) { return ''; } }
  function conCuenta() { return !!(llave() && (cuenta().cod || cuenta().nuevo)); }
  function copia(v) { try { if (v) localStorage.setItem(KD, JSON.stringify(v)); else if (v === null) localStorage.removeItem(KD); return JSON.parse(localStorage.getItem(KD) || 'null'); } catch (e) { return null; } }
  function dirs() { var c = conCuenta() && copia(); return c && (c.cod || '') === (cuenta().cod || '') && Array.isArray(c.l) ? c.l : []; }
  function tomar(r) { copia({ cod: cuenta().cod, l: r.l || [], tel: r.tel || '' }); if (r.tel && !telSolo(d.tel)) { d.tel = telLindo(r.tel); if (cTel && !cTel.inp.value) cTel.inp.value = d.tel; } return dirs(); }
  function hablar(b) { return fetch(API + '/c/dir', { method: b ? 'POST' : 'GET', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + llave() }, body: b ? JSON.stringify(b) : undefined }).then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.err || ''); return tomar(j); }); }); }
  // una sola vez por página; si no hay conexión queda la copia
  function traerDirs() { if (!conCuenta()) return Promise.resolve([]); return pedidas || (pedidas = hablar().catch(function () { pedidas = null; return dirs(); })); }
  // Cuenta nueva (28/12): lo que cargó en su primer pedido queda en su cuenta y no se le pide más
  function guardarPerfil() {
    var k = cuenta(); if (!llave() || !k.nuevo) return; var n = { nom: d.nom.trim(), doc: errorDoc() ? '' : solo(d.doc), tel: telSolo(d.tel).length === 10 ? telSolo(d.tel) : '' };
    if (n.nom === (k.nom || '') && n.doc === String(k.doc || '') && n.tel === String(k.tel || '')) return;
    fetch(API + '/c/perfil', { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + llave() }, body: JSON.stringify(n) }).then(function (r) { return r.ok && r.json(); }).then(function (j) { if (!j) return; k = cuenta(); k.nom = j.nom; k.doc = j.doc; k.tel = j.tel; try { localStorage.setItem('doncoco-cliente', JSON.stringify(k)); } catch (e) {} }).catch(function () {});
  }
  function guardarDir(b) { return conCuenta() ? hablar(b) : Promise.reject(new Error('')); }
  // Cuenta sin N.º de cliente (28/12): su nombre, documento y teléfono completan lo que esté vacío
  (function () { var k = cuenta(); if (!llave() || !k.nuevo) return; if (!d.nom) d.nom = k.nom || ''; if (!d.doc) d.doc = String(k.doc || ''); if (!d.tel && k.tel) d.tel = telLindo(k.tel); })();
  (function () { var c = conCuenta() && copia(); if (c && c.tel && !d.tel) d.tel = telLindo(c.tel); })();

  /* ---------- Revisar y dejar prolijo ---------- */
  function solo(t) { return String(t || '').replace(/\D/g, ''); }
  function cuitBien(n) {
    if (!/^\d{11}$/.test(n)) return false;
    var m = [5, 4, 3, 2, 7, 6, 5, 4, 3, 2], s = 0;
    for (var i = 0; i < 10; i++) s += +n[i] * m[i];
    var r = 11 - s % 11; if (r === 11) r = 0;
    return r === +n[10];
  }
  function docLindo(t) {
    var n = solo(t);
    if (n.length === 11) return n.slice(0, 2) + '-' + n.slice(2, 10) + '-' + n.slice(10);
    if (n.length === 7 || n.length === 8) return n.replace(/\B(?=(\d{3})+$)/g, '.');
    return String(t || '').trim();
  }
  // Deja característica y número: sin +54, sin 9, sin 0 y sin 15
  function telSolo(t) {
    var n = solo(t);
    if (/^549/.test(n) && n.length > 11) n = n.slice(3); else if (/^54/.test(n) && n.length > 11) n = n.slice(2);
    n = n.replace(/^0/, '');
    if (n.length === 12) { var m = /^(\d{2,4})15(\d{6,8})$/.exec(n); if (/^38715/.test(n)) n = '387' + n.slice(5); else if (m) n = m[1] + m[2]; }
    return n;
  }
  function telLindo(t) {
    var n = telSolo(t);
    if (n.length !== 10) return String(t || '').trim();
    return /^387[2-6]\d/.test(n) ? n.slice(0, 3) + ' ' + n.slice(3, 6) + '-' + n.slice(6) : /^38[67]\d/.test(n) ? n.slice(0, 4) + ' ' + n.slice(4, 6) + '-' + n.slice(6) : n.slice(0, 3) + ' ' + n.slice(3, 6) + '-' + n.slice(6);
  }
  function errorDoc() {
    var n = solo(d.doc), cf = d.fac === 'cf';
    if (cf && (n.length === 7 || n.length === 8)) return '';
    if (n.length === 11) return cuitBien(n) ? '' : 'Revisá el CUIT: hay un número que no coincide.';
    return cf ? 'Poné tu DNI (7 u 8 números) o tu CUIT (11 números).' : 'Para esta factura hace falta el CUIT, de 11 números.';
  }

  /* ---------- Campo de texto con su rótulo y su error ---------- */
  function campo(o) {
    var w = crear('div', 'campo' + (o.clase ? ' ' + o.clase : '')), lab = crear('label', 'campo__lab'), nom = crear('span', null, o.lab), inp = document.createElement('input'), err = crear('p', 'campo__err');
    inp.id = 'c-' + o.id; lab.htmlFor = inp.id; lab.appendChild(nom);
    if (o.opcional) lab.appendChild(crear('span', 'campo__opc', 'opcional'));
    inp.className = 'campo__in'; inp.type = o.tipo || 'text'; if (o.modo) inp.inputMode = o.modo;
    inp.autocomplete = o.auto || 'off'; if (o.ph) inp.placeholder = o.ph; inp.value = o.val || ''; inp.maxLength = o.max || 120;
    err.id = inp.id + '-err'; err.hidden = true;
    function error(t) {
      err.textContent = t || ''; err.hidden = !t;
      if (t) { inp.setAttribute('aria-invalid', 'true'); inp.setAttribute('aria-describedby', err.id); } else { inp.removeAttribute('aria-invalid'); inp.removeAttribute('aria-describedby'); }
    }
    inp.addEventListener('input', function () { o.al(inp.value); if (!err.hidden) error(''); });
    if (o.prolijo) inp.addEventListener('blur', function () { var v = o.prolijo(inp.value); if (v !== inp.value) { inp.value = v; o.al(v); } });
    w.appendChild(lab); w.appendChild(inp); w.appendChild(err);
    return { el: w, inp: inp, rotulo: function (t) { nom.textContent = t; }, error: error };
  }

  /* ---------- Formulario ---------- */
  var cNom, cDoc, cTel;
  function form() {
    var caja = crear('div', 'pdatos'), cl = cuenta(), f1 = crear('fieldset', 'carrito__pago pdatos__bloque');
    f1.appendChild(crear('legend', 'carrito__pago-tit', 'Tus datos'));
    cNom = cDoc = null;
    if (cl.cod) f1.appendChild(crear('p', 'carrito__flete', 'Entraste como ' + cl.nom + ', cliente N.º ' + cl.cod + '. Ya tenemos tus datos de facturación.'));
    else {
      if (!conCuenta()) { var ya = crear('p', 'pdatos__ya', '¿Ya sos cliente? '), en = crear('a', 'enlace', 'Entrá a tu cuenta y no los cargues más'); en.href = 'mi-cuenta.html?volver'; ya.appendChild(en); f1.appendChild(ya); }
      var ops = crear('div', 'pdatos__fac'); ops.setAttribute('role', 'radiogroup'); ops.setAttribute('aria-label', 'Qué factura necesitás');
      f1.appendChild(crear('p', 'campo__lab', 'Qué factura necesitás')); f1.appendChild(ops);
      var labs = FACTURAS.map(function (f) {
        var lab = crear('label', 'carrito__op'), r = document.createElement('input'), tx = crear('span', 'carrito__op-tx');
        r.type = 'radio'; r.name = 'datos-factura'; r.value = f.id; r.checked = f.id === d.fac;
        r.addEventListener('change', function () { d.fac = f.id; guardarDatos(); marcar(); });
        tx.appendChild(crear('span', 'carrito__op-nom', f.nom)); tx.appendChild(crear('span', 'carrito__op-det', f.det));
        lab.appendChild(r); lab.appendChild(tx); ops.appendChild(lab); return lab;
      });
      cNom = campo({ id: 'nom', lab: '', val: d.nom, auto: 'name', al: function (v) { d.nom = v; guardarDatos(); }, prolijo: function (v) { return v.trim().replace(/\s+/g, ' '); } });
      cDoc = campo({ id: 'doc', lab: '', val: d.doc, modo: 'numeric', max: 16, al: function (v) { d.doc = v; guardarDatos(); }, prolijo: docLindo });
      var nota = crear('p', 'campo__ayuda'); nota.setAttribute('aria-live', 'polite'); f1.appendChild(nota); f1.appendChild(cNom.el);
      var marcar = function () {
        FACTURAS.forEach(function (f, i) { labs[i].classList.toggle('carrito__op--activa', f.id === d.fac); });
        cNom.rotulo(d.fac === 'cf' ? 'Nombre y apellido' : d.fac === 'mono' ? 'Nombre o razón social' : 'Razón social');
        cDoc.rotulo(d.fac === 'cf' ? 'DNI o CUIT' : 'CUIT'); cDoc.error(''); cNom.error('');
        nota.textContent = factura().nota || ''; nota.hidden = !factura().nota;
      };
      marcar();
    }
    cTel = campo({ id: 'tel', lab: 'Teléfono', val: d.tel, tipo: 'tel', auto: 'tel', ph: '387 474 2440', max: 24, al: function (v) { d.tel = v; guardarDatos(); }, prolijo: telLindo });
    var fila = crear('div', 'pdatos__fila'); if (cDoc) fila.appendChild(cDoc.el); fila.appendChild(cTel.el); f1.appendChild(fila);
    f1.appendChild(crear('p', 'campo__ayuda', conCuenta() ? 'Queda guardado en tu cuenta para la próxima compra.' : 'Van en tu pedido para hacerte la factura y avisarte de la entrega. La web no los guarda.'));
    if (conCuenta()) { caja.appendChild(f1); return caja; }
    var rec = crear('label', 'pdatos__recordar'), ch = document.createElement('input'); ch.type = 'checkbox'; ch.checked = d.recordar;
    ch.addEventListener('change', function () { d.recordar = ch.checked; guardarDatos(); caja.dispatchEvent(new CustomEvent('recordar')); });
    rec.appendChild(ch); rec.appendChild(crear('span', null, 'Recordar mis datos en este equipo')); f1.appendChild(rec);
    caja.appendChild(f1);
    return caja;
  }
  // [[qué falta, el campo], …]; con mostrar, deja el error escrito debajo de cada uno
  function faltan(mostrar) {
    var l = [], cl = cuenta();
    function ver(c, nombre, t) { if (t) l.push([nombre, c]); if (mostrar && c) c.error(t); }
    if (!cl.cod) {
      ver(cNom, d.fac === 'cf' ? 'nombre' : 'razón social', d.nom.trim().length > 2 ? '' : d.fac === 'cf' ? 'Poné tu nombre y apellido.' : 'Poné la razón social, como figura en ARCA.');
      ver(cDoc, d.fac === 'cf' ? 'DNI o CUIT' : 'CUIT', errorDoc());
    }
    ver(cTel, 'teléfono', telSolo(d.tel).length === 10 ? '' : 'Ponelo con la característica, sin 0 ni 15. Ej.: 387 474 2440.');
    return l;
  }
  // Para el resumen del último paso: solo lo que está bien cargado
  function resumen() {
    var cl = cuenta(), l = [], t = telSolo(d.tel).length === 10 ? telLindo(d.tel) : '';
    if (cl.cod) l.push(cl.nom + ', cliente N.º ' + cl.cod); else { if (d.nom.trim()) l.push(d.nom.trim()); if (!errorDoc()) l.push((solo(d.doc).length === 11 ? 'CUIT ' : 'DNI ') + docLindo(d.doc)); }
    if (t) l.push('Tel. ' + t);
    if (!cl.cod) l.push('Factura ' + factura().letra + ', ' + factura().nom.charAt(0).toLowerCase() + factura().nom.slice(1));
    return l;
  }
  // Renglones del mensaje de WhatsApp, en el orden en que se carga el cliente en PalJet
  function lineas() {
    var cl = cuenta(), l = [], f = factura(), t = telSolo(d.tel).length === 10 ? telLindo(d.tel) : d.tel.trim();
    if (cl.cod) l.push('Cliente N.º ' + cl.cod + ': ' + cl.nom);
    else {
      if (d.nom.trim()) l.push((d.fac === 'cf' ? 'Nombre: ' : 'Razón social: ') + d.nom.trim());
      if (d.doc.trim()) l.push((solo(d.doc).length === 11 ? 'CUIT: ' : solo(d.doc).length > 8 ? 'CUIT (a revisar): ' : 'DNI: ') + docLindo(d.doc));
    }
    if (t) l.push('Teléfono: ' + t);
    if (!cl.cod) l.push('Factura ' + f.letra + ' · ' + f.nom);
    return l;
  }

  return { d: d, crear: crear, campo: campo, form: form, faltan: faltan, resumen: resumen, lineas: lineas, factura: factura, cuenta: cuenta, guardar: guardar, traer: traer, conCuenta: conCuenta, dirs: dirs, traerDirs: traerDirs, guardarDir: guardarDir, guardarPerfil: guardarPerfil, cuitBien: cuitBien, docLindo: docLindo, telSolo: telSolo, telLindo: telLindo };
})();
