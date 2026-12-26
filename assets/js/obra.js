/* Don Coco — «Tu obra» en Mi cuenta (25/12/2026, Jesús: «el mejor asistente de obra de clientes y arquitectos»).
   Resumen de lo gastado, pendientes, notas de crédito, Excel y pedido de cambio o devolución. Trabaja con lo que ya trajo /c/yo:
   nada de esto sale del equipo del cliente, ni va a la IA. La solicitud de cambio la manda el propio cliente por WhatsApp. */
(function () {
  'use strict';
  var D = null;   // lo que se está mirando: toda la cuenta o una sola obra
  var T = null, OB = { l: [], a: {} }, V = '', GUARDA = null, PER = '12', CAJA = null;   // toda la cuenta, las obras y la elegida
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function pesos(n) { return (n < 0 ? '−$' : '$') + Math.abs(Math.round(n)).toLocaleString('es-AR'); }
  function fecha(s) { var p = String(s).slice(0, 10).split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
  function nor(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function lindo(n) { n = String(n).trim(); if (n !== n.toUpperCase()) return n; n = n.toLowerCase(); return n.charAt(0).toUpperCase() + n.slice(1); }
  function num(n) { return Number(n).toLocaleString('es-AR', { maximumFractionDigits: 3 }); }
  function linea() { var n = null; try { n = sessionStorage.getItem('doncoco-wa'); } catch (e) {} return n === '5493874452416' ? n : '5493874742440'; }
  var MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  function hoy() { return new Date(Date.now() - 108e5).toISOString().slice(0, 10); }
  function desdeHace(m) { var h = hoy().split('-'), d = new Date(Date.UTC(+h[0], +h[1] - 1 - m, +h[2])); return d.toISOString().slice(0, 10); }
  function entre(a, b) { return D.compras.filter(function (x) { return x.f >= a && (!b || x.f < b); }); }
  function suma(l, k) { return l.reduce(function (s, x) { return s + (x[k] || 0); }, 0); }
  function entregas() { var o = []; (D.pend || []).forEach(function (x) { (x.mov || []).forEach(function (m) { if (m.c < 0) o.push({ f: m.f, d: m.d, n: x.n, c: -m.c, u: x.u }); }); }); return o.sort(function (a, b) { return a.f < b.f ? 1 : -1; }); }

  /* ---------- obras: facturas, notas y mercadería de cada proyecto (Jesús, 25/12: «como en PalJet») ----------
     Las guarda el servidor en la cuenta del cliente. La nota de crédito o débito va sola a la obra de su factura. */
  function notas() { return (T && T.nca) || []; }
  function obraDe(x) { return OB.a[x.n] || (x.o && OB.a[x.o]) || ''; }
  function obra(id) { return OB.l.filter(function (o) { return o.id === id; })[0] || null; }
  function nomObra(x) { var o = obra(obraDe(x)); return o ? o.nom : ''; }
  function vista(id) {
    if (!id) return T; var v = {}; for (var k in T) v[k] = T[k]; var es = function (x) { return obraDe(x) === id; };
    v.compras = T.compras.filter(es); v.nca = notas().filter(es);
    v.nc = T.nc.filter(function (x) { var y = notas().filter(function (z) { return z.n === x.n; })[0]; return es(y || x); }); v.cocos = suma(v.nc, 's');
    v.pend = T.pend && T.pend.map(function (x) {
      var o = (x.ori || [{ d: x.fac || (x.mov && x.mov[0].d), f: x.f || (x.mov && x.mov[0].f), s: x.cant }]).filter(function (y) { return OB.a[y.d] === id; }); if (!o.length) return null;
      var q = 0, m = (x.mov || []).filter(function (y) { return !y.o || OB.a[y.o] === id; }).map(function (y) { q = Math.round((q + y.c) * 1000) / 1000; return { q: y.q, d: y.d, f: y.f, c: y.c, s: q, o: y.o }; });
      return { n: x.n, u: x.u, cant: Math.round(suma(o, 's') * 1000) / 1000, ori: o, mov: m, fac: o[0].d, f: o[0].f };
    }).filter(Boolean); return v;
  }
  function con(id, fn) { var a = D, b = V; D = vista(id); V = id; try { return fn(); } finally { D = a; V = b; } }
  function tot(v) { var n = v.nca || [], f = suma(v.compras, 'm'), d = suma(n.filter(function (x) { return x.t === 'ND'; }), 'm'), c = suma(n.filter(function (x) { return x.t === 'NC'; }), 'm'); return { f: f, d: d, c: c, t: f + d - c, debe: suma(v.compras, 'debe') + suma(n, 'debe'), nf: v.compras.length, nn: n.length }; }
  // Cada factura con sus notas debajo; al final, las notas sin factura conocida
  function papeles(v) { var n = (v.nca || []).slice(), o = []; v.compras.forEach(function (x) { o.push({ n: x.n, f: x.f, m: x.m, debe: x.debe || 0, t: 'Factura', x: x }); n = n.filter(function (y) { if (y.o !== x.n) return true; o.push(nota(y, 1)); return false; }); }); return o.concat(n.map(function (y) { return nota(y); })); }
  function nota(y, h) { return { n: y.n, f: y.f, m: y.t === 'NC' ? -y.m : y.m, debe: y.debe || 0, t: y.t === 'NC' ? 'Nota de crédito' : 'Nota de débito', x: y, hija: h }; }
  function sueltos() { return papeles(T).filter(function (p) { return !obraDe(p.x) && !p.hija; }); }
  function asignar(n, id) { if (id) OB.a[n] = id; else delete OB.a[n]; notas().forEach(function (y) { if (y.o === n) { if (id) OB.a[y.n] = id; else delete OB.a[y.n]; } }); }
  function copia() { return JSON.stringify(OB); }
  function guardarObras(antes, bien, mal) { GUARDA({ l: OB.l, a: OB.a }).then(function (r) { if (r && r.obras) OB = r.obras; redibujar(); if (bien) bien(); }, function (e) { OB = JSON.parse(antes); redibujar(); if (mal) mal((e && e.message) || 'No se pudo guardar. Probá de nuevo.'); }); }
  function redibujar() { if (!T) return; if (V && !obra(V)) V = ''; D = vista(V); dibujar(); document.dispatchEvent(new Event('doncoco-obras')); }
  function elegir(id) { V = id; redibujar(); if (CAJA) CAJA.scrollIntoView({ block: 'start' }); }
  function capa(id, tit, baj) { var d = el('dialog', 'sol'), f = el('form', 'sol__form'), x = el('button', 'sol__x', 'Cerrar'), h = el('h2', null, tit); x.type = 'button'; x.addEventListener('click', function () { d.close(); }); h.id = id; d.setAttribute('aria-labelledby', id); f.appendChild(x); f.appendChild(h); f.appendChild(el('p', 'ent__baj', baj)); d.appendChild(f); d.addEventListener('close', function () { d.remove(); }); return { d: d, f: f }; }
  function mostrar(d) { document.body.appendChild(d); if (window.DONCOCO_CAPA) window.DONCOCO_CAPA.abrir(d); else d.showModal(); }
  function rotulo(p) { return p.t + ' ' + p.n; }
  // Crear o editar una obra
  function editar(id) {
    var o = obra(id), c = capa('obr-t', o ? 'Editar obra' : 'Nueva obra', 'Ponele un nombre y marcá qué comprobantes van en esta obra. Las notas de crédito de una factura se suman solas.'), f = c.f;
    function campo(v, ph, r, mx) { var i = el('input'); i.value = v || ''; i.placeholder = ph; i.required = !!r; i.maxLength = mx; i.autocomplete = 'off'; return i; }
    var iN = campo(o && o.nom, 'Ej.: Casa Santa Ana', 1, 60), iB = campo(o && o.bar, 'Ej.: Santa Ana I', 0, 80), iD = campo(o && o.dir, 'Calle y número, o manzana y lote', 0, 120);
    f.appendChild(caja('Nombre de la obra', iN)); f.appendChild(caja('Barrio (opcional)', iB)); f.appendChild(caja('Dirección (opcional)', iD, 'La usamos para completar el pedido de envío.'));
    var P = papeles(T).filter(function (p) { return !p.hija; }), L = [], fs = el('fieldset', 'sol__arts'); fs.appendChild(el('legend', null, 'Comprobantes de esta obra'));
    if (!P.length) fs.appendChild(el('p', 'aco__baj', 'Todavía no hay comprobantes para asignar.'));
    P.forEach(function (p) { var l = el('label', 'sol__pap'), k = el('input'), t = el('span', null, rotulo(p)), de = obraDe(p.x); k.type = 'checkbox'; k.checked = !!o && de === o.id; t.appendChild(el('small', null, fecha(p.f) + (de && !k.checked ? ' · hoy en ' + nomObra(p.x) : ''))); l.appendChild(k); l.appendChild(t); l.appendChild(el('b', null, pesos(p.m))); fs.appendChild(l); L.push([p, k]); k.addEventListener('change', sumar); });
    var su = el('p', 'sol__suma'); su.setAttribute('role', 'status'); function sumar() { var s = 0, n = 0; L.forEach(function (y) { if (!y[1].checked) return; n++; s += y[0].m; notas().forEach(function (z) { if (z.o === y[0].n) s += z.t === 'NC' ? -z.m : z.m; }); }); su.textContent = n ? 'Total de la obra: ' + pesos(s) : ''; } f.appendChild(fs); f.appendChild(su); sumar();
    var av = el('p', 'sol__aviso'), b = el('button', 'btn btn--negro sol__ir', o ? 'Guardar' : 'Crear obra'); av.hidden = true; av.setAttribute('role', 'alert'); b.type = 'submit'; f.appendChild(av); f.appendChild(b);
    if (o) { var q = el('button', 'res__cam sol__borra', 'Borrar esta obra'), seg = false; q.type = 'button'; q.addEventListener('click', function () { if (!seg) { seg = true; q.textContent = 'Tocá de nuevo para borrarla. Tus facturas quedan.'; return; } var an = copia(); OB.l = OB.l.filter(function (y) { return y.id !== o.id; }); for (var n in OB.a) if (OB.a[n] === o.id) delete OB.a[n]; mandar(an, ''); }); f.appendChild(q); }
    function mandar(an, va) { b.disabled = true; V = va; guardarObras(an, function () { c.d.close(); }, function (m) { b.disabled = false; av.hidden = false; av.textContent = m; }); }
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var n = iN.value.trim(); if (!n) return; if (OB.l.some(function (y) { return nor(y.nom) === nor(n) && (!o || y.id !== o.id); })) { av.hidden = false; av.textContent = 'Ya tenés una obra con ese nombre.'; return; }
      var an = copia(), z = { id: o ? o.id : 'o' + Date.now().toString(36), nom: n, dir: iD.value.trim(), bar: iB.value.trim() }; OB.l = o ? OB.l.map(function (y) { return y.id === o.id ? z : y; }) : OB.l.concat(z);
      L.forEach(function (y) { if (y[1].checked) asignar(y[0].n, z.id); else if (obraDe(y[0].x) === z.id) asignar(y[0].n, ''); }); mandar(an, z.id);
    });
    mostrar(c.d); return c.d;
  }
  // Repartir de una vez todo lo que no tiene obra
  function repartir() {
    if (!OB.l.length) return editar(); var P = sueltos(), L = [], c = capa('rep-t', 'Asignar facturas', P.length ? 'Elegí a qué obra va cada una.' : 'Todas tus facturas ya tienen obra.'), f = c.f;
    P.forEach(function (p) { var s = opciones(el('select'), [['', 'Sin obra']].concat(OB.l.map(function (o) { return [o.id, o.nom]; }))); f.appendChild(caja(rotulo(p) + ' · ' + fecha(p.f) + ' · ' + pesos(p.m), s)); L.push([p, s]); });
    if (P.length) { var av = el('p', 'sol__aviso'), b = el('button', 'btn btn--negro sol__ir', 'Guardar'); av.hidden = true; av.setAttribute('role', 'alert'); b.type = 'submit'; f.appendChild(av); f.appendChild(b); f.addEventListener('submit', function (e) { e.preventDefault(); var an = copia(); L.forEach(function (y) { if (y[1].value) asignar(y[0].n, y[1].value); }); b.disabled = true; guardarObras(an, function () { c.d.close(); }, function (m) { b.disabled = false; av.hidden = false; av.textContent = m; }); }); }
    mostrar(c.d); return c.d;
  }
  // El selector de cada factura en «Tus compras»
  function selector(n) {
    var l = el('label', 'obra__asig'), s = el('select'); l.appendChild(el('span', null, 'Obra')); l.appendChild(s); s.setAttribute('aria-label', 'Obra de la factura ' + n);
    function llenar() { s.textContent = ''; opciones(s, [['', 'Sin obra']].concat(OB.l.map(function (o) { return [o.id, o.nom]; }), [['+', 'Nueva obra…']])); s.value = OB.a[n] || ''; } llenar(); document.addEventListener('doncoco-obras', llenar);
    s.addEventListener('change', function () { if (s.value === '+') { llenar(); var d = editar(); Array.prototype.forEach.call(d.querySelectorAll('.sol__pap'), function (p) { if (p.textContent.indexOf(n) >= 0) p.querySelector('input').click(); }); return; } var an = copia(); asignar(n, s.value); guardarObras(an, null, function (m) { l.appendChild(el('small', 'res__debe', m)); }); }); return l;
  }

  /* ---------- acopio: vence por factura, según la boleta (manual del equipo, 04/12) ----------
     Principal: 6 meses sin costo, después 3% por mes, hasta 12. Secundario: 3 meses, después 10% fijo, hasta 6.
     PalJet no dice con qué esquema se vendió: se muestran las dos fechas y el cliente mira su boleta. */
  function masMeses(f, m) { var p = f.split('-'), d = new Date(Date.UTC(+p[0], +p[1] - 1 + m, 1)), u = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate(); d.setUTCDate(Math.min(+p[2], u)); return d.toISOString().slice(0, 10); }
  function dias(f) { return Math.round((Date.parse(f) - Date.parse(hoy())) / 864e5); }
  function origenes() { var o = []; (D.pend || []).forEach(function (x) { var l = x.ori || [{ d: x.fac || (x.mov && x.mov[0].d), f: x.f || (x.mov && x.mov[0].f), s: x.cant }]; l.forEach(function (y) { o.push({ n: x.n, u: x.u, d: y.d, f: y.f, s: y.s }); }); }); return o; }
  function acopios() {
    var G = {}, o = []; origenes().forEach(function (x) { if (!x.d || !x.f) return; if (!G[x.d]) o.push(G[x.d] = { d: x.d, f: x.f, p: masMeses(x.f, 6), pm: masMeses(x.f, 12), s: masMeses(x.f, 3), sm: masMeses(x.f, 6), arts: [] }); G[x.d].arts.push((x.s == null ? '' : num(x.s) + ' ') + lindo(x.n)); });
    return o.sort(function (a, b) { return a.f < b.f ? -1 : 1; });
  }
  function plazo(f) { var n = dias(f); return n < 0 ? ['Vencido', 'no'] : n === 0 ? ['Vence hoy', 'ojo'] : n <= 30 ? ['Vence en ' + n + (n === 1 ? ' día' : ' días'), 'ojo'] : ['En plazo', 'si']; }

  /* ---------- sugerencias: solo de lo que se ve en su cuenta ---------- */
  function sugerencias() {
    var o = [], p = (D.pend || []).map(function (x) { return nor(x.n); }).join(' | '), hay = function (r) { return r.test(p); };
    if (D.cocos >= 1) o.push(['Tenés ' + pesos(D.cocos) + ' a favor. Pedí que te los descuenten en la próxima compra.']);
    var deb = D.compras.filter(function (x) { return x.debe; }); if (deb.length) o.push(['Te queda por pagar ' + pesos(suma(deb, 'debe')) + (deb.length === 1 ? ' de la factura ' + deb[0].n : ' en ' + deb.length + ' facturas') + '.']);
    if (hay(/ladrill|bloque|cemento|hierro|adn/) && !hay(/membrana|chapa/)) o.push(['Si seguís con paredes, calculá cemento, cal y hierro antes de pedir, así va todo en un viaje.', 'Calcular', 'calculadora.html']);
    if (hay(/vigueta|bovedilla/)) o.push(['Para la losa te van a hacer falta malla y hormigón. Las medidas las define el profesional de la obra.', 'Calcular', 'calculadora.html#losa']);
    if (hay(/placa|montante|solera/)) o.push(['Para terminar el yeso sumá masilla, cinta y tornillos T1 y T2.', 'Ver', 'construccion-en-seco.html']);
    if (hay(/ceramic|porcel|pegamento/)) o.push(['Para los cerámicos no te olvides la pastina y los separadores.', 'Ver', 'precios.html?q=pastina']);
    return o;
  }

  /* ---------- Excel de verdad (.xlsx), sin librerías ---------- */
  var CRC = (function () { var t = []; for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc(b) { var c = 0xFFFFFFFF; for (var i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function zip(archivos) {
    var enc = new TextEncoder(), partes = [], central = [], pos = 0;
    function n2(v) { return [v & 255, v >>> 8 & 255]; } function n4(v) { return [v & 255, v >>> 8 & 255, v >>> 16 & 255, v >>> 24 & 255]; }
    archivos.forEach(function (a) {
      var nom = enc.encode(a[0]), dat = enc.encode(a[1]), c = crc(dat), cab = [].concat(n2(20), n2(0x800), n2(0), n2(0), n2(0x5A21), n4(c), n4(dat.length), n4(dat.length), n2(nom.length), n2(0));
      partes.push(new Uint8Array([80, 75, 3, 4].concat(cab)), nom, dat); central.push(new Uint8Array([80, 75, 1, 2].concat(n2(20), cab, n2(0), n2(0), n2(0), n4(0), n4(pos))), nom); pos += 30 + nom.length + dat.length; });
    var t = central.reduce(function (s, x) { return s + x.length; }, 0);
    return new Blob(partes.concat(central, [new Uint8Array([80, 75, 5, 6, 0, 0, 0, 0].concat(n2(archivos.length), n2(archivos.length), n4(t), n4(pos), n2(0)))]), { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }
  function xml(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, ''); }
  function col(i) { return String.fromCharCode(65 + i); }
  // Estilos del Excel: [formato, fuente, fondo, borde, alineación]. Los de cuerpo van de a dos: fila clara y fila crema
  var EST = {}, XFS = [];
  (function () {
    function e(n, nf, fo, fi, bo, al) { EST[n] = XFS.length; XFS.push('<xf numFmtId="' + nf + '" fontId="' + fo + '" fillId="' + fi + '" borderId="' + bo + '" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center"' + (al || '') + '/></xf>'); }
    var D1 = ' horizontal="right" indent="1"', I1 = ' horizontal="left" indent="1"', C1 = ' horizontal="center"', W = I1 + ' wrapText="1"';
    e('base', 0, 0, 0, 0); e('tit', 0, 1, 2, 0, I1); e('sub', 0, 7, 2, 0, I1); e('cabtxt', 0, 2, 3, 0, W); e('cabpesos', 0, 2, 3, 0, D1 + ' wrapText="1"'); e('cabnum', 0, 2, 3, 0, D1 + ' wrapText="1"'); e('cabfecha', 0, 2, 3, 0, C1 + ' wrapText="1"');
    [0, 1].forEach(function (z) { var f = z ? 4 : 0; e('txt' + z, 0, 0, f, 1, W); e('pesos' + z, 164, 0, f, 1, D1); e('num' + z, 165, 0, f, 1, D1); e('fecha' + z, 166, 0, f, 1, C1); e('debe' + z, 164, 5, f, 1, D1); e('favor' + z, 164, 6, f, 1, D1); });
    e('tottxt', 0, 3, 5, 2, I1); e('totpesos', 164, 3, 5, 2, D1); e('totnum', 165, 3, 5, 2, D1); e('sec', 0, 3, 0, 2, I1); e('nota', 0, 4, 0, 0, ' horizontal="left" indent="1" wrapText="1"'); e('fechaizq', 166, 0, 0, 1, I1);
  })();
  // celda: [valor, estilo]; el valor es texto, número, {f:'AAAA-MM-DD'} o {s: fórmula, v: valor}
  function celda(c, r, i) {
    if (!c) return ''; var v = c[0], ref = '<c r="' + col(i) + r + '" s="' + EST[c[1]] + '"';
    if (v == null || v === '') return ref + '/>'; if (typeof v === 'number') return ref + '><v>' + v + '</v></c>';
    if (v.s) return ref + '><f>' + v.s + '</f><v>' + v.v + '</v></c>'; if (v.f) return ref + '><v>' + Math.round(Date.parse(v.f + 'T00:00:00Z') / 864e5 + 25569) + '</v></c>';
    return ref + ' t="inlineStr"><is><t xml:space="preserve">' + xml(v) + '</t></is></c>';
  }
  // o: anchos, altos {fila: alto}, fija (fila de los títulos), filtro, unir [], barras (rango), ancha (apaisada)
  function hoja(filas, o) {
    var N = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="' + N + '"><sheetPr><tabColor rgb="FF' + o.color + '"/><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView workbookViewId="0" showGridLines="0"' + (o.primera ? ' tabSelected="1"' : '') + '>' + (o.fija ? '<pane ySplit="' + o.fija + '" topLeftCell="A' + (o.fija + 1) + '" activePane="bottomLeft" state="frozen"/>' : '') + '</sheetView></sheetViews><sheetFormatPr defaultRowHeight="20" customHeight="1"/><cols>' + o.anchos.map(function (a, i) { return '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + a + '" customWidth="1"/>'; }).join('') + '</cols><sheetData>' +
      filas.map(function (f, r) { var h = (o.altos || {})[r + 1]; return '<row r="' + (r + 1) + '" ht="' + (h || 20) + '" customHeight="1">' + f.map(function (c, i) { return celda(c, r + 1, i); }).join('') + '</row>'; }).join('') + '</sheetData>' +
      (o.filtro ? '<autoFilter ref="' + o.filtro + '"/>' : '') + (o.unir ? '<mergeCells count="' + o.unir.length + '">' + o.unir.map(function (u) { return '<mergeCell ref="' + u + '"/>'; }).join('') + '</mergeCells>' : '') +
      (o.barras ? '<conditionalFormatting sqref="' + o.barras + '"><cfRule type="dataBar" priority="1"><dataBar><cfvo type="num" val="0"/><cfvo type="max"/><color rgb="FFFFE500"/></dataBar></cfRule></conditionalFormatting>' : '') +
      '<pageMargins left="0.4" right="0.4" top="0.5" bottom="0.6" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="' + (o.ancha ? 'landscape' : 'portrait') + '" fitToWidth="1" fitToHeight="0"/><headerFooter><oddFooter>&amp;LDon Coco, corralón y ferretería&amp;RHoja &amp;P de &amp;N</oddFooter></headerFooter></worksheet>';
  }
  function tope(t, n) { var a = [[t, 'tit']], b = [[(V ? 'Obra: ' + obra(V).nom + ' · ' : '') + D.nom + ' · Cliente N.º ' + D.cod + ' · Al ' + fecha(hoy()), 'sub']]; for (var i = 1; i < n; i++) { a.push(['', 'tit']); b.push(['', 'sub']); } return [a, b]; }
  // cols: [título, ancho, tipo, suma]; cada fila trae los valores en ese orden
  function tabla(tit, cols, datos, vacio, color) {
    var n = cols.length, u = col(n - 1), F = tope(tit, n), al = { 1: 34, 2: 22, 3: 8, 4: 36 }, d0 = 5, d1 = 4 + datos.length; F.push([]);
    F.push(cols.map(function (c) { return [c[0], 'cab' + ({ debe: 'pesos', favor: 'pesos' }[c[2]] || c[2])]; }));
    datos.forEach(function (f, r) { F.push(f.map(function (v, i) { var k = cols[i][2]; if (k === 'debe' && !v) k = 'pesos'; if (typeof v === 'string') k = 'txt'; return [v, k + r % 2]; })); al[d0 + r] = Math.max.apply(null, f.map(function (v, i) { return typeof v === 'string' && v.length > cols[i][1] - 3 ? Math.ceil(v.length / (cols[i][1] - 3)) : 1; })) * 15 + 6; });
    var unir = ['A1:' + u + '1', 'A2:' + u + '2'];
    if (!datos.length) { F.push([[vacio, 'nota']]); unir.push('A5:' + u + '5'); }
    else if (cols.some(function (c) { return c[3]; })) F.push(cols.map(function (c, i) { return c[3] ? [{ s: 'SUM(' + col(i) + d0 + ':' + col(i) + d1 + ')', v: datos.reduce(function (s, f) { return s + (f[i] || 0); }, 0) }, 'totpesos'] : [i ? '' : 'Total', 'tottxt']; }));
    return hoja(F, { anchos: cols.map(function (c) { return c[1]; }), altos: al, fija: 4, filtro: datos.length ? 'A4:' + u + d1 : '', unir: unir, color: color, ancha: n > 4 });
  }
  function libro() {
    var C = papeles(D), H = [], Q = tot(D), PM = {}, A = acopios(), u1 = 4 + C.length, haob = OB.l.length > 0 && !V;
    D.compras.forEach(function (x) { var k = x.f.slice(0, 7); PM[k] = (PM[k] || 0) + x.m; }); var ks = Object.keys(PM).sort();
    function si(t, v) { return C.length ? { s: 'SUMIF(Compras!C5:C' + u1 + ',"' + t + '",Compras!E5:E' + u1 + ')', v: v } : 0; }
    var o = V && obra(V), R = tope(V ? 'Resumen de la obra' : 'Resumen de tus compras', 2).concat([[], [[V ? 'La obra' : 'Período', 'sec'], ['', 'sec']]]);
    if (o) { R.push([['Nombre', 'txt0'], [o.nom, 'txt0']]); if (o.bar || o.dir) R.push([['Dirección', 'txt0'], [[o.dir, o.bar].filter(Boolean).join(', '), 'txt0']]); }
    else R.push([['Desde', 'txt0'], [{ f: D.desde }, 'fechaizq']]);
    R.push([['Hasta', 'txt0'], [{ f: hoy() }, 'fechaizq']], [], [['Tus números', 'sec'], ['', 'sec']]); var r0 = R.length + 1;
    R.push([['Facturas', 'txt0'], [si('Factura', Q.f), 'pesos0']], [['Notas de débito', 'txt0'], [si('Nota de débito', Q.d), 'pesos0']], [['Notas de crédito', 'txt0'], [si('Nota de crédito', -Q.c), Q.c ? 'favor0' : 'pesos0']],
      [[V ? 'Total de la obra' : 'Total', 'tottxt'], [{ s: 'SUM(B' + r0 + ':B' + (r0 + 2) + ')', v: Q.t }, 'totpesos']], [['Falta pagar', 'txt0'], [C.length ? { s: 'SUM(Compras!F5:F' + u1 + ')', v: Q.debe } : 0, Q.debe ? 'debe0' : 'pesos0']], [['A favor para usar', 'txt0'], [D.cocos, 'favor0']], [['Artículos por retirar', 'txt0'], [(D.pend || []).length, 'num0']], [], [['Mes', 'cabtxt'], ['Facturado', 'cabpesos']]);
    var m0 = R.length + 1; ks.forEach(function (k) { R.push([[MES[+k.slice(5) - 1].replace(/^./, function (c) { return c.toUpperCase(); }) + ' ' + k.slice(0, 4), 'txt0'], [PM[k], 'pesos0']]); }); var m1 = R.length;
    R.push([['Total', 'tottxt'], [ks.length ? { s: 'SUM(B' + m0 + ':B' + m1 + ')', v: Q.f } : 0, 'totpesos']], [], [['Los montos incluyen IVA. Es un resumen para tu control: no reemplaza a la factura.', 'nota'], ['', 'nota']]);
    var al = { 1: 34, 2: 22, 3: 8 }; al[m0 - 1] = 26; al[R.length] = 34;
    H.push(['Resumen', hoja(R, { anchos: [44, 30], altos: al, unir: ['A1:B1', 'A2:B2', 'A' + R.length + ':B' + R.length], barras: ks.length ? 'B' + m0 + ':B' + m1 : '', color: 'FFE500', primera: 1 })]);
    if (haob) H.push(['Obras', tabla('Total por obra', [['Obra', 36, 'txt'], ['Comprobantes', 15, 'num'], ['Facturas', 17, 'pesos', 1], ['Notas de débito', 17, 'pesos', 1], ['Notas de crédito', 17, 'pesos', 1], ['Total', 18, 'pesos', 1], ['Falta pagar', 17, 'debe', 1]], porObra().map(function (y) { return [y.nom, y.q.nf + y.q.nn, y.q.f, y.q.d, -y.q.c, y.q.t, y.q.debe]; }), '', 'E30613')]);
    H.push(['Compras', tabla(V ? 'Comprobantes de la obra' : 'Tus compras', [['Fecha', 14, 'fecha'], ['Comprobante', 24, 'txt'], ['Tipo', 20, 'txt'], ['Obra', 28, 'txt'], ['Importe', 18, 'pesos', 1], ['Falta pagar', 18, 'debe', 1]], C.map(function (p) { return [{ f: p.f }, p.n, p.t, nomObra(p.x) || 'Sin obra', p.m, p.debe]; }), 'No hay comprobantes.', '141414')]);
    H.push(['Por retirar', tabla('Lo que te falta retirar', [['Artículo', 48, 'txt'], ['Cantidad', 14, 'num'], ['Unidad', 12, 'txt'], ['Factura', 24, 'txt'], ['Fecha', 14, 'fecha']], origenes().map(function (x) { return [lindo(x.n), x.s == null ? 'Consultá' : x.s, String(x.u || '').toLowerCase(), x.d || '', x.f ? { f: x.f } : '']; }), D.pend === null ? 'Ahora no se pudo consultar.' : 'No tenés nada por retirar.', '141414')]);
    H.push(['Acopio', tabla('Vencimiento de tu acopio', [['Factura', 22, 'txt'], ['Fecha', 13, 'fecha'], ['Material', 44, 'txt'], ['Principal: sin costo hasta', 17, 'fecha'], ['Principal: plazo máximo', 17, 'fecha'], ['Secundario: sin costo hasta', 17, 'fecha'], ['Secundario: plazo máximo', 17, 'fecha']], A.map(function (x) { return [x.d, { f: x.f }, x.arts.join('; '), { f: x.p }, { f: x.pm }, { f: x.s }, { f: x.sm }]; }), 'No tenés material en acopio.', 'E30613')]);
    var M = []; (D.pend || []).forEach(function (x) { (x.mov || []).forEach(function (m) { M.push([{ f: m.f }, lindo(x.n), m.q, m.d, m.c, m.s]); }); });
    H.push(['Retiros y entregas', tabla('Retiros y entregas', [['Fecha', 14, 'fecha'], ['Artículo', 46, 'txt'], ['Movimiento', 20, 'txt'], ['Comprobante', 24, 'txt'], ['Cantidad', 13, 'num'], ['Queda', 13, 'num']], M, 'No hay movimientos para mostrar.', '141414')]);
    H.push(['Notas de crédito', tabla('Notas de crédito a tu favor', [['Fecha', 14, 'fecha'], ['Nota de crédito', 26, 'txt'], ['Saldo a favor', 20, 'favor', 1]], D.nc.map(function (x) { return [{ f: x.f }, x.n, x.s]; }), 'No tenés notas de crédito con saldo.', '1F7A3A')]);
    var X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>', S = 'http://schemas.openxmlformats.org/', O = 'application/vnd.openxmlformats-officedocument.spreadsheetml.';
    function fu(t, c, n) { return '<font>' + (n ? '<b/>' : '') + '<sz val="' + t + '"/><color rgb="FF' + c + '"/><name val="Calibri"/></font>'; } function fo(c) { return '<fill><patternFill patternType="solid"><fgColor rgb="FF' + c + '"/><bgColor indexed="64"/></patternFill></fill>'; }
    var fuentes = [fu(11, '141414'), fu(18, 'FFE500', 1), fu(11, 'FFFFFF', 1), fu(11, '141414', 1), fu(10, '45413C'), fu(11, 'B8000F', 1), fu(11, '1F7A3A', 1), fu(10, 'FFFFFF')], fondos = ['<fill><patternFill patternType="none"/></fill>', '<fill><patternFill patternType="gray125"/></fill>', fo('141414'), fo('45413C'), fo('F6F3EC'), fo('EAE4D8')];
    var bordes = ['<border><left/><right/><top/><bottom/><diagonal/></border>', '<border><left/><right/><top/><bottom style="thin"><color rgb="FFDDD6CA"/></bottom><diagonal/></border>', '<border><left/><right/><top/><bottom style="medium"><color rgb="FF141414"/></bottom><diagonal/></border>'];
    return zip([['[Content_Types].xml', X + '<Types xmlns="' + S + 'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="' + O + 'sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="' + O + 'styles+xml"/>' + H.map(function (h, i) { return '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="' + O + 'worksheet+xml"/>'; }).join('') + '</Types>'],
      ['_rels/.rels', X + '<Relationships xmlns="' + S + 'package/2006/relationships"><Relationship Id="rId1" Type="' + S + 'officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
      ['xl/workbook.xml', X + '<workbook xmlns="' + S + 'spreadsheetml/2006/main" xmlns:r="' + S + 'officeDocument/2006/relationships"><sheets>' + H.map(function (h, i) { return '<sheet name="' + h[0] + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>'; }).join('') + '</sheets></workbook>'],
      ['xl/_rels/workbook.xml.rels', X + '<Relationships xmlns="' + S + 'package/2006/relationships">' + H.map(function (h, i) { return '<Relationship Id="rId' + (i + 1) + '" Type="' + S + 'officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>'; }).join('') + '<Relationship Id="rId99" Type="' + S + 'officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
      ['xl/styles.xml', X + '<styleSheet xmlns="' + S + 'spreadsheetml/2006/main"><numFmts count="3"><numFmt numFmtId="164" formatCode="&quot;$&quot;#,##0;-&quot;$&quot;#,##0"/><numFmt numFmtId="165" formatCode="#,##0.###"/><numFmt numFmtId="166" formatCode="dd/mm/yyyy"/></numFmts><fonts count="' + fuentes.length + '">' + fuentes.join('') + '</fonts><fills count="' + fondos.length + '">' + fondos.join('') + '</fills><borders count="3">' + bordes.join('') + '</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="' + XFS.length + '">' + XFS.join('') + '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>']]
      .concat(H.map(function (h, i) { return ['xl/worksheets/sheet' + (i + 1) + '.xml', h[1]]; })));
  }
  function porObra() { var l = OB.l.map(function (o) { return { id: o.id, nom: o.nom, q: tot(vista(o.id)) }; }), v = { compras: T.compras.filter(function (x) { return !obraDe(x); }), nca: notas().filter(function (x) { return !obraDe(x); }) }; if (v.compras.length + v.nca.length) l.push({ id: '', nom: 'Sin obra', q: tot(v) }); return l; }
  function excel() { var u = URL.createObjectURL(libro()), a = el('a'); a.href = u; a.download = (V ? obra(V).nom.replace(/[^\wáéíóúüñÁÉÍÓÚÜÑ .-]/g, '').trim() || 'Obra' : 'Mis compras') + ' - Don Coco - ' + hoy() + '.xlsx'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); if (window.dataLayer && window.gtag) window.gtag('event', 'excel_obra'); }

  /* ---------- pedido de cambio o devolución ---------- */
  var SIN = /\bhierro|\badn\b|\bcemento\b|ladrillon|malla/;   // decidido por Jesús (13/11): hierro, cemento y ladrillón no tienen devolución
  function opciones(s, l) { l.forEach(function (x) { var o = el('option', null, x[1]); o.value = x[0]; s.appendChild(o); }); return s; }
  function caja(lab, e, ayuda) { var l = el('label', 'ent__campo'); l.appendChild(el('span', null, lab)); l.appendChild(e); if (ayuda) l.appendChild(el('small', null, ayuda)); return l; }
  function cambio(fac) {
    var d = el('dialog', 'sol'), f = el('form', 'sol__form'), x = el('button', 'sol__x', 'Cerrar'); x.type = 'button'; x.addEventListener('click', function () { d.close(); }); d.setAttribute('aria-labelledby', 'sol-t');
    var h = el('h2', null, 'Pedí un cambio o una devolución'); h.id = 'sol-t'; f.appendChild(x); f.appendChild(h); f.appendChild(el('p', 'ent__baj', 'Completás esto y le llega armado a tu vendedor. Los cambios se piden dentro de las 72 horas de recibida la mercadería. Valen cuando él te lo confirma.'));
    var sF = opciones(el('select'), D.compras.map(function (c) { return [c.n, 'Factura ' + c.n + ' · ' + fecha(c.f) + ' · ' + pesos(c.m)]; }).concat([['otra', 'Es de una compra anterior']])); if (fac) sF.value = fac;
    var iA = el('input'); iA.required = true; iA.maxLength = 120; iA.placeholder = 'Ej.: canilla de cocina Peirano';
    var iC = el('input'); iC.type = 'number'; iC.min = '1'; iC.value = '1'; iC.inputMode = 'numeric'; iC.required = true;
    var sM = opciones(el('select'), [['Vino roto o fallado', 'Vino roto o fallado'], ['No es lo que pedí', 'No es lo que pedí'], ['Me sobró', 'Me sobró'], ['No me sirvió la medida', 'No me sirvió la medida'], ['Dejó de funcionar', 'Dejó de funcionar'], ['Otro motivo', 'Otro motivo']]);
    var sQ = opciones(el('select'), [['Que me lo cambien por el mismo', 'Que me lo cambien por el mismo'], ['Cambiarlo por otro artículo', 'Cambiarlo por otro artículo'], ['Una nota de crédito a favor', 'Una nota de crédito a favor'], ['Que me lo expliquen', 'Que me asesoren']]);
    var tD = el('textarea'); tD.rows = 3; tD.maxLength = 500; tD.placeholder = 'Contanos qué pasó';
    [['Factura', sF, 'El número está arriba a la derecha de la factura, al lado de la letra A o B.'], ['Artículo', iA], ['Cantidad', iC], ['Qué pasó', sM], ['Qué preferís', sQ], ['Detalle (opcional)', tD]].forEach(function (c) { f.appendChild(caja(c[0], c[1], c[2])); });
    var av = el('p', 'sol__aviso'); av.hidden = true; av.setAttribute('role', 'status'); f.appendChild(av);
    function mirar() { var no = SIN.test(nor(iA.value)) && /sobro|medida/.test(nor(sM.value)); av.hidden = !no; av.textContent = no ? 'El hierro, el cemento y el ladrillón no tienen devolución. Si hubo un error en la entrega, elegí «No es lo que pedí» y contanos.' : ''; }
    iA.addEventListener('input', mirar); sM.addEventListener('change', mirar);
    var b = el('button', 'btn btn--negro sol__ir', 'Mandar a mi vendedor'); b.type = 'submit'; f.appendChild(b); f.appendChild(el('p', 'sol__pie', 'Se abre WhatsApp con el pedido escrito. Si tenés fotos, mandalas ahí mismo: ayudan a resolverlo más rápido. Guardá el producto con su envase y la factura. Lo pedido por encargo no tiene cambio y lo de liquidación, solo si falla.'));
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var c = D.compras.filter(function (y) { return y.n === sF.value; })[0];
      var t = ['Hola Don Coco, quiero pedir un cambio o una devolución.', '', 'Cliente: ' + D.nom + ' (N.º ' + D.cod + ')', 'Factura: ' + (c ? c.n + ' del ' + fecha(c.f) + (nomObra(c) ? ' (obra ' + nomObra(c) + ')' : '') : 'de una compra anterior'), 'Artículo: ' + iA.value.trim(), 'Cantidad: ' + iC.value, 'Qué pasó: ' + sM.value, 'Prefiero: ' + sQ.value.charAt(0).toLowerCase() + sQ.value.slice(1)].concat(tD.value.trim() ? ['Detalle: ' + tD.value.trim()] : [], ['', 'Te mando fotos por acá si hacen falta. Pedido hecho desde Mi cuenta.']).join('\n');
      window.open('https://wa.me/' + linea() + '?text=' + encodeURIComponent(t), '_blank', 'noopener'); d.close();
    });
    d.appendChild(f); d.addEventListener('close', function () { d.remove(); }); document.body.appendChild(d); if (window.DONCOCO_CAPA) window.DONCOCO_CAPA.abrir(d); else d.showModal(); return d;
  }

  /* ---------- pedido de envío de lo que falta retirar (Jesús, 25/12) ---------- */
  function envio(fac) {
    var F = window.DONCOCO_FLETES, U = window.DONCOCO_UBICACION, punto = null;
    var d = el('dialog', 'sol'), f = el('form', 'sol__form'), x = el('button', 'sol__x', 'Cerrar'); x.type = 'button'; x.addEventListener('click', function () { d.close(); }); d.setAttribute('aria-labelledby', 'env-t');
    var h = el('h2', null, 'Pedí el envío de tu mercadería'); h.id = 'env-t'; f.appendChild(x); f.appendChild(h); f.appendChild(el('p', 'ent__baj', 'Elegís qué te llevamos y a dónde. Le llega armado a tu vendedor, que te confirma el día.'));
    var P = (D.pend || []).filter(function (y) { return y.cant > 0; }), L = [], tx = null;
    if (P.length) {
      var fs = el('fieldset', 'sol__arts'); fs.appendChild(el('legend', null, 'Qué te llevamos'));
      P.forEach(function (y) {
        var r = el('div', 'sol__art'), l = el('label'), c = el('input'), n = el('input'); c.type = 'checkbox'; c.checked = !fac || origenes().some(function (q) { return q.n === y.n && q.d === fac; });
        n.type = 'number'; n.min = y.cant < 1 ? String(y.cant) : '1'; n.max = String(y.cant); n.step = 'any'; n.value = String(y.cant); n.inputMode = 'decimal'; n.disabled = !c.checked; n.setAttribute('aria-label', 'Cantidad de ' + lindo(y.n));
        c.addEventListener('change', function () { n.disabled = !c.checked; aviso(''); }); var t = el('span', null, lindo(y.n)); t.appendChild(el('small', null, 'Te quedan ' + num(y.cant))); l.appendChild(c); l.appendChild(t); r.appendChild(l); r.appendChild(n); fs.appendChild(r); L.push([y, c, n]);
      }); f.appendChild(fs);
    } else { tx = el('textarea'); tx.rows = 3; tx.maxLength = 500; tx.required = true; tx.placeholder = 'Ej.: 200 ladrillos huecos de la factura de octubre'; f.appendChild(caja('Qué te llevamos', tx)); }
    function campo(o) { var i = el('input'); for (var k in o) i[k] = o[k]; return i; }
    var iB = campo({ required: true, maxLength: 80, placeholder: 'Ej.: Santa Ana I', autocomplete: 'off' }), dl = el('datalist'); dl.id = 'env-barrios'; iB.setAttribute('list', dl.id); if (F) F.lugares.forEach(function (y) { var o = el('option'); o.value = y[0]; dl.appendChild(o); });
    var iD = campo({ required: true, maxLength: 120, placeholder: 'Calle y número, o manzana y lote', autocomplete: 'street-address' }), iR = campo({ maxLength: 140, placeholder: 'Ej.: portón verde, frente a la plaza' });
    var ob = V || (fac && OB.a[fac]) || '', oo = obra(ob); if (oo) { iB.value = oo.bar || ''; iD.value = oo.dir || ''; }
    var cB = caja('Barrio', iB), fl = el('small', 'sol__flete'); fl.setAttribute('role', 'status'); cB.appendChild(fl); f.appendChild(cB); f.appendChild(dl);
    iB.addEventListener('input', flete); function flete() { var z = zona(iB.value); fl.textContent = z ? 'Flete a ' + z.n + ': ' + pesos(z.flete) + '. Bonificado desde ' + pesos(z.gratis) + ' de mercadería en el viaje. Te lo confirma tu vendedor.' : iB.value.trim().length > 3 ? 'El flete a ese barrio te lo pasa tu vendedor.' : ''; }
    function zona(b) { var n = nor(b).trim(), l = F && F.lugares.filter(function (y) { return nor(y[0]) === n; })[0]; return l ? F.zonas.filter(function (z) { return z.id === l[1]; })[0] : null; }
    flete(); f.appendChild(caja('Dirección', iD)); f.appendChild(caja('Referencia (opcional)', iR));
    var iL = campo({ maxLength: 400, placeholder: 'Pegá el link de Google Maps' }), cL = caja('Ubicación (opcional)', iL);
    f.appendChild(cL);
    if (U && navigator.geolocation) { var g = el('button', 'btn btn--linea btn--sin-flecha sol__gps', 'Estoy en la obra: usar mi ubicación'); g.type = 'button'; g.addEventListener('click', function () { g.disabled = true; g.textContent = 'Buscando…'; U.gps(function (q) { punto = q; g.disabled = false; g.textContent = U.enSalta(punto) ? 'Ubicación lista' : 'Lista, pero queda lejos de Salta'; }, function () { g.disabled = false; g.textContent = 'No la pudimos leer. Probar de nuevo'; }); }); f.appendChild(g); }
    var iF = campo({ type: 'date', min: hoy() }), sH = opciones(el('select'), [['', 'Cualquier horario, de 8 a 18'], ['a la mañana', 'A la mañana'], ['a la tarde', 'A la tarde']]);
    var par = el('div', 'sol__par'); par.appendChild(caja('Día que preferís', iF)); par.appendChild(caja('Horario', sH)); f.appendChild(par);
    var iQ = campo({ required: true, maxLength: 80, autocomplete: 'name' }), iT = campo({ required: true, type: 'tel', maxLength: 30, inputMode: 'tel', autocomplete: 'tel', placeholder: '387 …' }); par = el('div', 'sol__par'); par.appendChild(caja('Quién recibe', iQ)); par.appendChild(caja('Teléfono', iT)); f.appendChild(par);
    var av = el('p', 'sol__aviso'); av.hidden = true; av.setAttribute('role', 'alert'); f.appendChild(av); function aviso(t) { av.hidden = !t; av.textContent = t; }
    var b = el('button', 'btn btn--negro sol__ir', 'Mandar a mi vendedor'); b.type = 'submit'; f.appendChild(b); f.appendChild(el('p', 'sol__pie', 'Se abre WhatsApp con el pedido escrito. Entregamos dentro de las 72 horas hábiles desde que se confirma, de 8 a 18 h. Se descarga al pie del camión y tiene que recibir el titular o alguien autorizado.'));
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var S = L.filter(function (y) { return y[1].checked; }); if (P.length && !S.length) { aviso('Elegí al menos un artículo.'); return; }
      var z = zona(iB.value), ub = punto ? 'https://maps.google.com/?q=' + punto.lat + ',' + punto.lng : iL.value.trim();
      var t = ['Hola Don Coco, quiero pedir el envío de mercadería que ya compré.', '', 'Cliente: ' + D.nom + ' (N.º ' + D.cod + ')'].concat(oo ? ['Obra: ' + oo.nom] : [], ['', 'Para llevar:'], tx ? [tx.value.trim()] : S.map(function (y) { return '- ' + num(y[2].value) + ' ' + lindo(y[0].n) + ' (factura ' + origenes().filter(function (q) { return q.n === y[0].n; }).map(function (q) { return q.d; }).join(' y ') + ')'; }),
        ['', 'Barrio: ' + iB.value.trim() + (z ? ' (' + z.n + ', flete ' + pesos(z.flete) + ')' : ''), 'Dirección: ' + iD.value.trim()], iR.value.trim() ? ['Referencia: ' + iR.value.trim()] : [], ub ? ['Ubicación: ' + ub] : [], ['Prefiero: ' + (iF.value ? 'el ' + fecha(iF.value) : 'lo antes posible') + (sH.value ? ', ' + sH.value : ''), 'Recibe: ' + iQ.value.trim() + ', ' + iT.value.trim(), '', 'Pedido hecho desde Mi cuenta.']).join('\n');
      window.open('https://wa.me/' + linea() + '?text=' + encodeURIComponent(t), '_blank', 'noopener'); d.close();
    });
    d.appendChild(f); d.addEventListener('close', function () { d.remove(); }); document.body.appendChild(d); if (window.DONCOCO_CAPA) window.DONCOCO_CAPA.abrir(d); else d.showModal(); return d;
  }

  /* ---------- lo que se ve en la página ---------- */
  function verAcopios() {
    var A = acopios(); if (!A.length) return null; var s = el('section', 'aco'), g = el('div', 'aco__l'); s.id = 'acopio'; s.appendChild(el('h3', 'obra__h3', 'Hasta cuándo te lo guardamos'));
    s.appendChild(el('p', 'aco__baj', 'Depende del esquema con que compraste: está escrito en tu boleta.'));
    A.forEach(function (x) {
      var c = el('article', 'aco__c'); c.appendChild(el('h4', null, 'Factura ' + x.d)); c.appendChild(el('p', 'aco__m', 'Del ' + fecha(x.f) + ': ' + x.arts.join('; ')));
      var dl = el('dl'); [['Esquema principal', x.p], ['Esquema secundario', x.s]].forEach(function (y) { var z = plazo(y[1]), q = el('div'); q.appendChild(el('dt', null, y[0])); var v = el('dd'); v.appendChild(el('span', null, 'Sin costo hasta el ')); v.appendChild(el('b', null, fecha(y[1]))); v.appendChild(el('i', 'aco__p aco__p--' + z[1], z[0])); q.appendChild(v); dl.appendChild(q); }); c.appendChild(dl);
      var b = el('button', 'res__cam', 'Pedir el envío'); b.type = 'button'; b.setAttribute('aria-label', 'Pedir el envío de la factura ' + x.d); b.addEventListener('click', function () { envio(x.d); }); c.appendChild(b); g.appendChild(c);
    }); s.appendChild(g); s.appendChild(el('p', 'aco__baj', 'Pasada esa fecha se suma un recargo al retirar, sobre el total: 3% por mes en el principal, con un máximo de 12 meses desde la compra; 10% fijo en el secundario, con un máximo de 6.')); return s;
  }
  function boton(c, t, fn) { var b = el('button', c, t); b.type = 'button'; b.addEventListener('click', fn); return b; }
  function verPapeles() {
    var P = papeles(D), s = el('section', 'aco'), w = el('div', 'pap__w'), t = el('table', 'pap'), h = el('tr'), th = el('thead'), tb = el('tbody'), tf = el('tfoot'), Q = tot(D); s.appendChild(el('h3', 'obra__h3', 'Comprobantes'));
    if (!P.length) { s.appendChild(el('p', 'aco__baj', 'Esta obra todavía no tiene facturas.')); s.appendChild(boton('btn btn--negro btn--sin-flecha res__env', 'Elegir facturas', function () { editar(V); })); return s; }
    ['Comprobante', 'Importe', 'Falta pagar'].forEach(function (x, i) { var c = el('th', i ? 'mov__n' : '', x); c.scope = 'col'; h.appendChild(c); }); th.appendChild(h); t.appendChild(th);
    P.forEach(function (p) { var r = el('tr', p.hija ? 'pap__h' : ''), c = el('th', null, rotulo(p)); c.scope = 'row'; c.appendChild(el('small', null, fecha(p.f))); r.appendChild(c); r.appendChild(el('td', 'mov__n' + (p.m < 0 ? ' pap__nc' : ''), (p.m < 0 ? '−' : '') + pesos(Math.abs(p.m)))); r.appendChild(el('td', 'mov__n' + (p.debe ? ' pap__debe' : ''), p.x.arch ? 'Consultá' : p.debe ? pesos(p.debe) : '—')); tb.appendChild(r); });
    var r = el('tr'), c = el('th', null, 'Total de la obra'); c.scope = 'row'; r.appendChild(c); r.appendChild(el('td', 'mov__n', pesos(Q.t))); r.appendChild(el('td', 'mov__n', pesos(Q.debe))); tf.appendChild(r); t.appendChild(tb); t.appendChild(tf); w.appendChild(t); s.appendChild(w);
    if (T.nca === null) s.appendChild(el('p', 'aco__baj', 'Ahora no pudimos traer las notas de crédito y débito: el total es solo de facturas. Probá en unos minutos.')); return s;
  }
  function montar(d, op) {
    op = op || {}; T = d; OB = { l: (d.obras && d.obras.l) || [], a: (d.obras && d.obras.a) || {} }; GUARDA = op.guardar || function () { return Promise.resolve(null); }; V = ''; PER = '12'; D = T;
    CAJA = el('section', 'obra'); CAJA.setAttribute('aria-label', 'Tus obras'); dibujar(); return CAJA;
  }
  function dibujar() {
    if (!CAJA) return; CAJA.textContent = ''; var o = obra(V), k = el('div', 'contenedor'), h = el('div', 'obra__cab'), sel = opciones(el('select', 'obra__per'), [['12', 'Últimos 12 meses'], ['6', 'Últimos 6 meses'], ['3', 'Últimos 3 meses'], ['1', 'Último mes']]); sel.setAttribute('aria-label', 'Período'); sel.value = PER;
    h.appendChild(el('h2', null, 'Tus obras')); k.appendChild(h);
    if (OB.l.length) { var ch = el('div', 'obra__chips'); ch.setAttribute('role', 'group'); ch.setAttribute('aria-label', 'Elegí una obra'); [{ id: '', nom: 'Todas' }].concat(OB.l).forEach(function (y) { var c = boton('obra__chip', y.nom, function () { elegir(y.id); }); c.setAttribute('aria-pressed', String(y.id === V)); ch.appendChild(c); }); ch.appendChild(boton('obra__chip obra__chip--mas', '+ Nueva obra', function () { editar(); })); k.appendChild(ch); }
    else { var ini = el('div', 'obra__ini'), tx = el('div'); tx.appendChild(el('h3', null, 'Separá tus compras por obra')); tx.appendChild(el('p', null, 'Creá una obra, elegí sus facturas y ves el total de cada una, con sus notas de crédito, lo que falta pagar y lo que falta retirar.')); ini.appendChild(tx); ini.appendChild(boton('btn btn--amarillo btn--sin-flecha', 'Crear una obra', function () { editar(); })); k.appendChild(ini); }
    var sub = el('div', 'obra__cab obra__cab--sub'), st = el('div'); st.appendChild(el('h3', 'obra__tit', o ? o.nom : 'Todas tus compras')); if (o && (o.dir || o.bar)) st.appendChild(el('p', 'aco__baj', [o.dir, o.bar].filter(Boolean).join(', '))); sub.appendChild(st); sub.appendChild(o ? boton('btn btn--linea btn--chico btn--sin-flecha', 'Editar obra', function () { editar(V); }) : sel); k.appendChild(sub);
    var g = el('dl', 'obra__n'), m = el('div', 'obra__meses'); k.appendChild(g);
    var SL = !o && OB.l.length ? sueltos() : []; if (SL.length) { var av = el('p', 'obra__falta', (SL.length === 1 ? 'Hay 1 comprobante sin obra. ' : 'Hay ' + SL.length + ' comprobantes sin obra. ')); av.appendChild(boton('res__cam', 'Asignar', function () { repartir(); })); k.appendChild(av); }
    if (!o && OB.l.length) { var po = el('div', 'obra__por'), PO = porObra(), mo = Math.max.apply(null, PO.map(function (y) { return y.q.t; }).concat(1)); k.appendChild(el('h3', 'obra__h3', 'Total por obra')); PO.forEach(function (y) { var f = y.id ? boton('obra__mes obra__mes--ob', null, function () { elegir(y.id); }) : el('div', 'obra__mes obra__mes--ob'), t = el('span', 'obra__barra'), i = el('i'); i.style.setProperty('--w', Math.max(0, y.q.t / mo * 100).toFixed(1) + '%'); t.appendChild(i); f.appendChild(el('span', 'obra__nom', y.nom)); f.appendChild(t); f.appendChild(el('b', null, pesos(y.q.t))); po.appendChild(f); }); k.appendChild(po); }
    if (o) k.appendChild(verPapeles()); var hm = el('h3', 'obra__h3', 'Compras por mes'); k.appendChild(hm); k.appendChild(m);
    function pintar() {
      var a = o ? '0' : desdeHace(+sel.value), l = entre(a), P = {}, Q = tot(D); PER = sel.value; g.textContent = ''; m.textContent = '';
      [[o ? 'Total de la obra' : 'Compraste', pesos(o ? Q.t : suma(l, 'm')), l.length + (l.length === 1 ? ' factura' : ' facturas') + (o && Q.nn ? ' y ' + Q.nn + (Q.nn === 1 ? ' nota' : ' notas') : ''), 'compra'], ['Falta pagar', pesos(Q.debe), o ? 'de esta obra' : 'de todas tus compras', Q.debe ? 'debe' : 'nada'], ['Por retirar', D.pend === null ? '—' : String(D.pend.length), D.pend && D.pend.length === 1 ? 'artículo' : 'artículos', 'retira'], ['A favor', pesos(D.cocos), 'en notas de crédito', 'favor']].forEach(function (x) { var q = el('div', 'obra__k obra__k--' + x[3]); q.appendChild(el('dt', null, x[0])); var v = el('dd'); v.appendChild(el('b', null, x[1])); v.appendChild(el('small', null, x[2])); q.appendChild(v); g.appendChild(q); });
      l.forEach(function (x) { var y = x.f.slice(0, 7); P[y] = (P[y] || 0) + x.m; }); var ks = Object.keys(P).sort(), mx = Math.max.apply(null, ks.map(function (y) { return P[y]; }).concat(1)); hm.hidden = ks.length < 2;
      if (ks.length > 1) ks.forEach(function (y) { var f = el('div', 'obra__mes'), t = el('span', 'obra__barra'), i = el('i'); i.style.setProperty('--w', (P[y] / mx * 100).toFixed(1) + '%'); t.appendChild(i); f.appendChild(el('span', null, MES[+y.slice(5) - 1].slice(0, 3) + ' ' + y.slice(2, 4))); f.appendChild(t); f.appendChild(el('b', null, pesos(P[y]))); m.appendChild(f); });
    }
    sel.addEventListener('change', pintar); pintar();
    var b = el('div', 'obra__bot'); b.appendChild(boton('btn btn--amarillo btn--sin-flecha', 'Pedir un envío', function () { envio(); })); b.appendChild(boton('btn btn--negro btn--sin-flecha', o ? 'Excel de esta obra' : 'Bajar en Excel', excel)); b.appendChild(boton('btn btn--linea btn--sin-flecha', 'Pedir un cambio', function () { cambio(); })); k.appendChild(b); var va = verAcopios(); if (va) k.appendChild(va);
    var sg = sugerencias(); if (sg.length) { var u = el('ul', 'obra__sug'); sg.forEach(function (x) { var li = el('li', null, x[0] + ' '); if (x[1]) { var a = el('a', null, x[1]); a.href = x[2]; li.appendChild(a); } u.appendChild(li); }); k.appendChild(el('h3', 'obra__h3', 'Te sugerimos')); k.appendChild(u); }
    CAJA.appendChild(k);
  }

  /* ---------- lo que contesta el asistente con los datos de la cuenta (acá mismo, sin IA) ---------- */
  var OBR = /\bobras?\b|proyecto/;
  function nombrada(n) { return OB.l.filter(function (o) { return n.indexOf(nor(o.nom)) >= 0; }).sort(function (a, b) { return b.nom.length - a.nom.length; })[0] || OB.l.filter(function (o) { var p = nor(o.nom).split(/\s+/).filter(function (w) { return w.length > 3 && !/^(casa|obra|depto|edificio|lote|local|barrio)$/.test(w); }); return p.length && p.some(function (w) { return new RegExp('\\b' + w.replace(/[^a-z0-9ñ]/g, '') + '\\b').test(n); }) && OB.l.filter(function (q) { return p.some(function (w) { return nor(q.nom).indexOf(w) >= 0; }); }).length === 1; })[0] || null; }
  function conoce(t) { var n = nor(t); return !!T && (OB.l.some(function (o) { return n.indexOf(nor(o.nom)) >= 0; }) || (OBR.test(n) && !!nombrada(n)) || /(mis|cada|por|una|nueva|otra|esta|la|mi) (obras?|proyectos?)\b.{0,40}(total|gast|deb|pag|retir|factur|excel|cre|asign|cuant)|(total|gast|deb|pag|retir|factur|excel|cre[ao]|asign|abr[io]|arm|separ|cuant)\w* .{0,40}\b(obras?|proyectos?)\b|asign\w* .{0,20}factura|no me (cierra|coincide|cuadra|da el total)|no (aparece|veo|encuentro|esta|figura) .{0,20}(factura|compra|nota|remito|retiro)|falta (una|la) (factura|compra|nota)|(total|numero|importe|monto|saldo) .{0,20}(esta mal|no coincide|no cierra)/.test(n)); }
  function deObra(o) { return con(o.id, function () { var Q = tot(D), l = [o.nom + ': ' + pesos(Q.t) + ' en total.', Q.nf + (Q.nf === 1 ? ' factura' : ' facturas') + ' por ' + pesos(Q.f) + (Q.d ? ', más ' + pesos(Q.d) + ' de notas de débito' : '') + (Q.c ? ', menos ' + pesos(Q.c) + ' de notas de crédito' : '') + '.', Q.debe ? 'Falta pagar ' + pesos(Q.debe) + '.' : 'No tiene facturas sin pagar.']; if (D.pend) l.push(D.pend.length ? 'Por retirar: ' + D.pend.slice(0, 6).map(function (x) { return (x.cant == null ? '' : num(x.cant) + ' ') + lindo(x.n); }).join('; ') + '.' : 'No queda nada por retirar.'); if (D.cocos) l.push('A favor: ' + pesos(D.cocos) + '.'); return l.join('\n'); }); }
  function responder(t) {
    if (!T) return null; var n = nor(t), o = nombrada(n) || (V && /esta obra|la obra|este proyecto/.test(n) ? obra(V) : null);
    if (/no me (cierra|coincide|cuadra|da el total)|no (aparece|veo|encuentro|esta|figura) .{0,20}(factura|compra|nota|remito|retiro)|falta (una|la) (factura|compra|nota)|(total|numero|importe|monto|saldo) .{0,20}(esta mal|no coincide|no cierra)/.test(n)) {
      var S = sueltos(), sn = notas().filter(function (x) { return !x.o && !OB.a[x.n]; }), li = ['Lo reviso con lo que tengo de tu cuenta:']; li.push('Mostramos compras desde el ' + fecha(T.desde) + '. Las anteriores las ve tu vendedor.'); if (OB.l.length) li.push(S.length ? (S.length === 1 ? 'Hay 1 comprobante sin obra' : 'Hay ' + S.length + ' comprobantes sin obra') + ', y no suman en ninguna: ' + S.slice(0, 4).map(function (p) { return p.n + ' (' + pesos(p.m) + ')'; }).join(', ') + '.' : 'Todos los comprobantes tienen obra asignada.'); if (sn.length && OB.l.length) li.push('Hay notas que no traen su factura: asignalas a mano.'); if (T.nca === null) li.push('Ahora no puedo ver las notas de crédito y débito, así que los totales pueden cambiar.'); li.push('Si es otra cosa, escribile a tu vendedor con el número de factura.');
      return { t: li.join('\n'), b: S.length && OB.l.length ? ['Asignar', function () { repartir(); }] : ['Escribir a mi vendedor', function () { window.open('https://wa.me/' + linea() + '?text=' + encodeURIComponent('Hola Don Coco, soy ' + T.nom + ' (cliente N.º ' + T.cod + '). Quiero revisar algo de mi cuenta: ' + t), '_blank', 'noopener'); }] };
    }
    if (/asign|repart/.test(n)) return { t: OB.l.length ? (sueltos().length ? 'Te abro lo que no tiene obra para que elijas dónde va cada uno. Las notas de crédito siguen a su factura.' : 'Todas tus facturas ya tienen obra. Para cambiar una, tocá «Editar obra».') : 'Primero creá la obra y marcá sus facturas. Las notas de crédito de esas facturas se suman solas.', b: OB.l.length ? (sueltos().length ? ['Asignar facturas', function () { repartir(); }] : null) : ['Crear una obra', function () { editar(); }] };
    if (OBR.test(n) && /(cre[ao]|nuev|agreg|abr[io]|arm[ao]|separ|sum[ao]r)/.test(n) && !o) return { t: 'Ponele un nombre a la obra y marcá sus facturas. Ahí ves el total, lo que falta pagar y lo que falta retirar.', b: ['Crear una obra', function () { editar(); }] };
    if (o && /(edit|cambi|modific|borr|renombr)\w* .{0,25}(obra|proyecto|nombre|direcc)/.test(n)) return { t: 'Desde acá cambiás el nombre, la dirección o las facturas de ' + o.nom + '.', b: ['Editar obra', function () { editar(o.id); }] };
    if (o) { var xs = /excel|exporta|planilla|descarg|bajar/.test(n), otra = !xs && (/envi|\bllev(ar|en|an|ame|enme)|\bmand|traig|acopi|venc|plazo|entrega|remito|cambio|devol|este mes/.test(n) || MES.some(function (m) { return new RegExp('\\b' + m + '\\b').test(n); })); if (otra) { var z = con(o.id, function () { return contestar(n); }); if (z) { if (z.b && /envío/i.test(z.b[0])) z.b[1] = function () { elegir(o.id); envio(); }; z.t = o.nom + '\n' + z.t; return z; } } return { t: xs ? 'Te armo el Excel de ' + o.nom + ', con sus facturas, notas, lo que falta retirar y los vencimientos.' : deObra(o), b: ['Excel de esta obra', function () { con(o.id, excel); }], c: xs ? null : ['Ver la obra', function () { elegir(o.id); }] }; }
    if (/(obras|proyectos|cada obra|por obra|cada proyecto|por proyecto)/.test(n) && !/excel|exporta|planilla/.test(n)) return OB.l.length ? { t: porObra().map(function (y) { return y.nom + ': ' + pesos(y.q.t) + (y.q.debe ? ', falta pagar ' + pesos(y.q.debe) : '') + '.'; }).join('\n'), b: ['Bajar en Excel', function () { con('', excel); }] } : { t: 'Todavía no creaste obras. Creá una, marcá sus facturas y te digo el total de cada una.', b: ['Crear una obra', function () { editar(); }] };
    return con('', function () { return contestar(n); });
  }
  function contestar(n) {
    var a = desdeHace(12), b = null, cuando = 'en los últimos 12 meses', h = hoy();
    MES.forEach(function (m, i) { if (n.indexOf(m) >= 0) { var an = +h.slice(0, 4) - (i + 1 > +h.slice(5, 7) ? 1 : 0); a = an + '-' + ('0' + (i + 1)).slice(-2) + '-01'; b = i === 11 ? an + 1 + '-01-01' : an + '-' + ('0' + (i + 2)).slice(-2) + '-01'; cuando = 'en ' + m; } });
    if (/este mes/.test(n)) { a = h.slice(0, 7) + '-01'; b = null; cuando = 'este mes'; }
    if (/excel|exporta|planilla|descarg|bajar/.test(n)) return { t: 'Te armo un Excel con tus compras, lo que falta retirar, los retiros y las notas de crédito.', b: ['Bajar en Excel', excel] };
    if (/(ped|solicit|quier|quer|necesit|coordin|program|mand|hac)\w* .{0,30}(envi|entreg|llev|traig|traer|manden)|mandame|(me|nos) (lo |la |los |las )?(llev|mand|traig|trae|envi)|me (traigan|lleven|manden)/.test(n)) return { t: 'Te abro el pedido de envío: marcás qué te llevamos, ponés la dirección y le llega armado a tu vendedor. Él te confirma el día.', b: ['Pedir un envío', function () { envio(); }] };
    if (/venc|plazo|guard|hasta cuando|acopi/.test(n)) { var A = acopios(); return { t: A.length ? 'Sin costo hasta estas fechas, según el esquema que figura en tu boleta:\n' + A.slice(0, 6).map(function (x) { return 'Factura ' + x.d + ' (' + x.arts.join('; ') + '): principal ' + fecha(x.p) + ', secundario ' + fecha(x.s) + '.'; }).join('\n') + '\nDespués se suma un recargo al retirar.' : D.pend === null ? 'Ahora no puedo ver tu acopio. Probá en unos minutos o preguntale a tu vendedor.' : 'No tenés material en acopio.', b: A.length ? ['Pedir un envío', function () { envio(); }] : null }; }
    if (/cambi|devol|devuel|fallad|\brot[oa]|no funciona|reclam/.test(n)) return { t: 'Te abro el pedido de cambio: elegís la factura, ponés el artículo y qué pasó, y le llega armado a tu vendedor. Él te confirma el cambio.', b: ['Pedir un cambio', function () { cambio(); }] };
    if (/sugeren|suger|recomenda.*(obra|compra)|que me falta comprar/.test(n)) { var s = sugerencias(); return { t: s.length ? s.map(function (x) { return x[0]; }).join('\n') : 'Por ahora no tengo nada para sugerirte. Contame en qué etapa está la obra y te digo qué suele hacer falta.' }; }
    var partes = [], todo = /resumen|mi obra|todo|como (voy|estoy)/.test(n);
    if (todo || /gast|compre|comprado|compras|invert|factura/.test(n)) { var l = entre(a, b); partes.push('Compraste ' + pesos(suma(l, 'm')) + ' ' + cuando + ', en ' + l.length + (l.length === 1 ? ' factura.' : ' facturas.')); }
    if (todo || /\bdebo\b|falta pagar|deuda|saldo|adeud|pagar/.test(n)) { var q = suma(D.compras, 'debe'); partes.push(q ? 'Te falta pagar ' + pesos(q) + '.' : 'No tenés facturas sin pagar.'); }
    if (todo || /pendient|retirar|acopio|falta (llevar|entregar)/.test(n)) partes.push(D.pend === null ? 'Ahora no puedo ver lo que falta retirar.' : D.pend.length ? 'Por retirar: ' + D.pend.slice(0, 6).map(function (x) { return (x.cant == null ? '' : num(x.cant) + ' ') + lindo(x.n); }).join('; ') + '.' : 'No tenés nada por retirar.');
    if (todo || /nota|credito|coco|a favor/.test(n)) partes.push(D.cocos ? 'Tenés ' + pesos(D.cocos) + ' a favor en notas de crédito.' : 'No tenés notas de crédito con saldo.');
    if (todo || /envio|entrega|remito|llevaron|retire/.test(n)) { var e = entregas(); partes.push(e.length ? 'Último retiro o entrega: ' + fecha(e[0].f) + ', ' + num(e[0].c) + ' ' + lindo(e[0].n) + ' (' + e[0].d + ').' : 'No veo retiros de lo que tenés pendiente. El día de un envío te lo dice tu vendedor.'); }
    return partes.length ? { t: partes.join('\n'), b: todo ? ['Bajar en Excel', excel] : null } : null;
  }
  window.DONCOCO_OBRA = { montar: montar, responder: responder, excel: excel, libro: libro, cambio: cambio, envio: envio, acopios: acopios, selector: selector, editar: editar, repartir: repartir, conoce: conoce, hay: function () { return !!T; }, salir: function () { D = T = CAJA = null; OB = { l: [], a: {} }; V = ''; } };
})();
