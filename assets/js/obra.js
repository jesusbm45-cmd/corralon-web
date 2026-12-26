/* Don Coco — «Tu obra» en Mi cuenta (25/12/2026, Jesús: «el mejor asistente de obra de clientes y arquitectos»).
   Resumen de lo gastado, pendientes, notas de crédito, Excel y pedido de cambio o devolución. Trabaja con lo que ya trajo /c/yo:
   nada de esto sale del equipo del cliente, ni va a la IA. La solicitud de cambio la manda el propio cliente por WhatsApp. */
(function () {
  'use strict';
  var D = null;
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function pesos(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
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
  // celda: texto, {p: pesos}, {n: número}, {f: 'AAAA-MM-DD'}, {t: título}, {b: negrita}, {s: fórmula, v: valor}
  function celda(v, r, i) {
    var ref = ' r="' + col(i) + r + '"', T = function (x, s) { return '<c' + ref + ' t="inlineStr"' + (s ? ' s="' + s + '"' : '') + '><is><t xml:space="preserve">' + xml(x) + '</t></is></c>'; };
    if (v == null || v === '') return ''; if (typeof v === 'string') return T(v, 0); if ('t' in v) return T(v.t, 4); if ('b' in v) return T(v.b, 1);
    if ('s' in v) return '<c' + ref + ' s="5"><f>' + v.s + '</f><v>' + v.v + '</v></c>'; if ('p' in v) return '<c' + ref + ' s="2"><v>' + v.p + '</v></c>'; if ('n' in v) return '<c' + ref + ' s="6"><v>' + v.n + '</v></c>';
    return '<c' + ref + ' s="3"><v>' + Math.round(Date.parse(v.f + 'T00:00:00Z') / 864e5 + 25569) + '</v></c>';
  }
  function hoja(filas, anchos, fija) {
    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0" showGridLines="0">' + (fija ? '<pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>' : '') + '</sheetView></sheetViews><cols>' + anchos.map(function (a, i) { return '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + a + '" customWidth="1"/>'; }).join('') + '</cols><sheetData>' + filas.map(function (f, r) { return '<row r="' + (r + 1) + '">' + f.map(function (v, i) { return celda(v, r + 1, i); }).join('') + '</row>'; }).join('') + '</sheetData></worksheet>';
  }
  function cab(l) { return l.map(function (x) { return { t: x }; }); }
  function libro() {
    var C = D.compras, H = [], nC = C.length + 1, tot = suma(C, 'm'), deb = suma(C, 'debe');
    var porMes = {}; C.forEach(function (x) { var k = x.f.slice(0, 7); porMes[k] = (porMes[k] || 0) + x.m; });
    var R = [[{ b: 'Don Coco, corralón y ferretería' }], [{ b: 'Resumen de tu obra' }], ['Cliente', D.nom], ['N.º de cliente', String(D.cod)], ['Desde', { f: D.desde }], ['Hasta', { f: hoy() }], [],
      ['Total comprado', { s: 'SUM(Compras!C2:C' + Math.max(2, nC) + ')', v: tot }], ['Falta pagar', { s: 'SUM(Compras!D2:D' + Math.max(2, nC) + ')', v: deb }], ['A favor (notas de crédito)', { p: D.cocos }], ['Artículos por retirar', { n: (D.pend || []).length }], [], cab(['Mes', 'Comprado'])];
    Object.keys(porMes).sort().forEach(function (k) { R.push([MES[+k.slice(5) - 1] + ' ' + k.slice(0, 4), { p: porMes[k] }]); });
    R.push([], ['Los montos incluyen IVA. Es un resumen para tu control: no reemplaza a la factura.']);
    H.push(['Resumen', hoja(R, [30, 24])]);
    H.push(['Compras', hoja([cab(['Fecha', 'Factura', 'Total', 'Falta pagar'])].concat(C.map(function (x) { return [{ f: x.f }, x.n, { p: x.m }, { p: x.debe || 0 }]; })), [13, 22, 16, 16], 1)]);
    H.push(['Por retirar', hoja([cab(['Artículo', 'Cantidad', 'Unidad', 'Factura', 'Fecha'])].concat((D.pend || []).map(function (x) { return [lindo(x.n), x.cant == null ? 'Consultá' : { n: x.cant }, String(x.u || '').toLowerCase(), x.fac || (x.mov && x.mov[0].d) || '', x.f || (x.mov && x.mov[0].f) ? { f: x.f || x.mov[0].f } : '']; })), [46, 12, 12, 22, 13], 1)]);
    var M = []; (D.pend || []).forEach(function (x) { (x.mov || []).forEach(function (m) { M.push([{ f: m.f }, lindo(x.n), m.q, m.d, { n: m.c }, { n: m.s }]); }); });
    H.push(['Retiros y entregas', hoja([cab(['Fecha', 'Artículo', 'Movimiento', 'Comprobante', 'Cantidad', 'Queda'])].concat(M), [13, 46, 20, 22, 12, 12], 1)]);
    H.push(['Notas de crédito', hoja([cab(['Fecha', 'Nota de crédito', 'Saldo a favor'])].concat(D.nc.map(function (x) { return [{ f: x.f }, x.n, { p: x.s }]; })), [13, 22, 16], 1)]);
    var X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>', S = 'http://schemas.openxmlformats.org/', O = 'application/vnd.openxmlformats-officedocument.spreadsheetml.';
    return zip([['[Content_Types].xml', X + '<Types xmlns="' + S + 'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="' + O + 'sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="' + O + 'styles+xml"/>' + H.map(function (h, i) { return '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="' + O + 'worksheet+xml"/>'; }).join('') + '</Types>'],
      ['_rels/.rels', X + '<Relationships xmlns="' + S + 'package/2006/relationships"><Relationship Id="rId1" Type="' + S + 'officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
      ['xl/workbook.xml', X + '<workbook xmlns="' + S + 'spreadsheetml/2006/main" xmlns:r="' + S + 'officeDocument/2006/relationships"><sheets>' + H.map(function (h, i) { return '<sheet name="' + h[0] + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>'; }).join('') + '</sheets></workbook>'],
      ['xl/_rels/workbook.xml.rels', X + '<Relationships xmlns="' + S + 'package/2006/relationships">' + H.map(function (h, i) { return '<Relationship Id="rId' + (i + 1) + '" Type="' + S + 'officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>'; }).join('') + '<Relationship Id="rId99" Type="' + S + 'officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
      ['xl/styles.xml', X + '<styleSheet xmlns="' + S + 'spreadsheetml/2006/main"><numFmts count="2"><numFmt numFmtId="164" formatCode="&quot;$&quot;#,##0"/><numFmt numFmtId="165" formatCode="#,##0.###"/></numFmts><fonts count="3"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="13"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF232220"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="7"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf fontId="1" applyFont="1"/><xf numFmtId="164" applyNumberFormat="1"/><xf numFmtId="14" applyNumberFormat="1"/><xf fontId="2" fillId="2" applyFont="1" applyFill="1"/><xf numFmtId="164" applyNumberFormat="1"/><xf numFmtId="165" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>']]
      .concat(H.map(function (h, i) { return ['xl/worksheets/sheet' + (i + 1) + '.xml', h[1]]; })));
  }
  function excel() { var u = URL.createObjectURL(libro()), a = el('a'); a.href = u; a.download = 'Mi obra - Don Coco - ' + hoy() + '.xlsx'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); if (window.dataLayer && window.gtag) window.gtag('event', 'excel_obra'); }

  /* ---------- pedido de cambio o devolución ---------- */
  var SIN = /\bhierro|\badn\b|\bcemento\b|ladrillon|malla/;   // decidido por Jesús (13/11): hierro, cemento y ladrillón no tienen devolución
  function opciones(s, l) { l.forEach(function (x) { var o = el('option', null, x[1]); o.value = x[0]; s.appendChild(o); }); return s; }
  function caja(lab, e, ayuda) { var l = el('label', 'ent__campo'); l.appendChild(el('span', null, lab)); l.appendChild(e); if (ayuda) l.appendChild(el('small', null, ayuda)); return l; }
  function cambio(fac) {
    var d = el('dialog', 'sol'), f = el('form', 'sol__form'), x = el('button', 'sol__x', 'Cerrar'); x.type = 'button'; x.addEventListener('click', function () { d.close(); }); d.setAttribute('aria-labelledby', 'sol-t');
    var h = el('h2', null, 'Pedí un cambio o una devolución'); h.id = 'sol-t'; f.appendChild(x); f.appendChild(h); f.appendChild(el('p', 'ent__baj', 'Completás esto y le llega armado a tu vendedor. El cambio vale cuando él te lo confirma.'));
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
    var b = el('button', 'btn btn--negro sol__ir', 'Mandar a mi vendedor'); b.type = 'submit'; f.appendChild(b); f.appendChild(el('p', 'sol__pie', 'Se abre WhatsApp con el pedido escrito. Si tenés fotos, mandalas ahí mismo: ayudan a resolverlo más rápido. Guardá el producto con su envase y la factura.'));
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var c = D.compras.filter(function (y) { return y.n === sF.value; })[0];
      var t = ['Hola Don Coco, quiero pedir un cambio o una devolución.', '', 'Cliente: ' + D.nom + ' (N.º ' + D.cod + ')', 'Factura: ' + (c ? c.n + ' del ' + fecha(c.f) : 'de una compra anterior'), 'Artículo: ' + iA.value.trim(), 'Cantidad: ' + iC.value, 'Qué pasó: ' + sM.value, 'Prefiero: ' + sQ.value.charAt(0).toLowerCase() + sQ.value.slice(1)].concat(tD.value.trim() ? ['Detalle: ' + tD.value.trim()] : [], ['', 'Te mando fotos por acá si hacen falta. Pedido hecho desde Mi cuenta.']).join('\n');
      window.open('https://wa.me/' + linea() + '?text=' + encodeURIComponent(t), '_blank', 'noopener'); d.close();
    });
    d.appendChild(f); d.addEventListener('close', function () { d.remove(); }); document.body.appendChild(d); if (window.DONCOCO_CAPA) window.DONCOCO_CAPA.abrir(d); else d.showModal(); return d;
  }

  /* ---------- lo que se ve en la página ---------- */
  function montar(d) {
    D = d; var s = el('section', 'obra'), k = el('div', 'contenedor'), h = el('div', 'obra__cab'), sel = opciones(el('select', 'obra__per'), [['12', 'Últimos 12 meses'], ['6', 'Últimos 6 meses'], ['3', 'Últimos 3 meses'], ['1', 'Último mes']]); sel.setAttribute('aria-label', 'Período');
    h.appendChild(el('h2', null, 'Tu obra en números')); h.appendChild(sel); k.appendChild(h); var g = el('dl', 'obra__n'), m = el('div', 'obra__meses'); k.appendChild(g); k.appendChild(m);
    function pintar() {
      var a = desdeHace(+sel.value), l = entre(a), P = {}; g.textContent = ''; m.textContent = '';
      [['Compraste', pesos(suma(l, 'm')), l.length + (l.length === 1 ? ' factura' : ' facturas')], ['Falta pagar', pesos(suma(D.compras, 'debe')), 'de todas tus compras'], ['Por retirar', D.pend === null ? '—' : String(D.pend.length), D.pend && D.pend.length === 1 ? 'artículo' : 'artículos'], ['A favor', pesos(D.cocos), 'en notas de crédito']].forEach(function (x) { var q = el('div'); q.appendChild(el('dt', null, x[0])); var v = el('dd'); v.appendChild(el('b', null, x[1])); v.appendChild(el('small', null, x[2])); q.appendChild(v); g.appendChild(q); });
      l.forEach(function (x) { var y = x.f.slice(0, 7); P[y] = (P[y] || 0) + x.m; }); var ks = Object.keys(P).sort(), mx = Math.max.apply(null, ks.map(function (y) { return P[y]; }).concat(1));
      if (ks.length > 1) ks.forEach(function (y) { var f = el('div', 'obra__mes'), t = el('span', 'obra__barra'), i = el('i'); i.style.setProperty('--w', (P[y] / mx * 100).toFixed(1) + '%'); t.appendChild(i); f.appendChild(el('span', null, MES[+y.slice(5) - 1].slice(0, 3) + ' ' + y.slice(2, 4))); f.appendChild(t); f.appendChild(el('b', null, pesos(P[y]))); m.appendChild(f); });
    }
    sel.addEventListener('change', pintar); pintar();
    var b = el('div', 'obra__bot'), e1 = el('button', 'btn btn--negro btn--sin-flecha', 'Bajar en Excel'), e2 = el('button', 'btn btn--linea btn--sin-flecha', 'Pedir un cambio'); e1.type = e2.type = 'button'; e1.addEventListener('click', excel); e2.addEventListener('click', function () { cambio(); }); b.appendChild(e1); b.appendChild(e2); k.appendChild(b);
    var sg = sugerencias(); if (sg.length) { var u = el('ul', 'obra__sug'); sg.forEach(function (x) { var li = el('li', null, x[0] + ' '); if (x[1]) { var a = el('a', null, x[1]); a.href = x[2]; li.appendChild(a); } u.appendChild(li); }); k.appendChild(el('h3', 'obra__h3', 'Te sugerimos')); k.appendChild(u); }
    s.appendChild(k); return s;
  }

  /* ---------- lo que contesta el asistente con los datos de la cuenta (acá mismo, sin IA) ---------- */
  function responder(t) {
    if (!D) return null; var n = nor(t), a = desdeHace(12), b = null, cuando = 'en los últimos 12 meses', h = hoy();
    MES.forEach(function (m, i) { if (n.indexOf(m) >= 0) { var an = +h.slice(0, 4) - (i + 1 > +h.slice(5, 7) ? 1 : 0); a = an + '-' + ('0' + (i + 1)).slice(-2) + '-01'; b = i === 11 ? an + 1 + '-01-01' : an + '-' + ('0' + (i + 2)).slice(-2) + '-01'; cuando = 'en ' + m; } });
    if (/este mes/.test(n)) { a = h.slice(0, 7) + '-01'; b = null; cuando = 'este mes'; }
    if (/excel|exporta|planilla|descarg|bajar/.test(n)) return { t: 'Te armo un Excel con tus compras, lo que falta retirar, los retiros y las notas de crédito.', b: ['Bajar en Excel', excel] };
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
  window.DONCOCO_OBRA = { montar: montar, responder: responder, excel: excel, libro: libro, cambio: cambio, hay: function () { return !!D; }, salir: function () { D = null; } };
})();
