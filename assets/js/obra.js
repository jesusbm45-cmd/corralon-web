/* Don Coco — «Tu obra» en Mi cuenta (25/12/2026, Jesús: «el mejor asistente de obra de clientes y arquitectos»).
   Resumen de lo gastado, pendientes, notas de crédito, Excel y pedido de cambio o devolución. Trabaja con lo que ya trajo /c/yo:
   nada de esto sale del equipo del cliente, ni va a la IA. La solicitud de cambio la manda el propio cliente por WhatsApp. */
(function () {
  'use strict';
  var D = null;   // lo que se está mirando: toda la cuenta o una sola obra
  var T = null, OB = { l: [], a: {} }, V = '', GUARDA = null, PER = '12', CAJA = null;   // toda la cuenta, las obras y la elegida
  // Los comprobantes se muestran solo con sus últimos números (Jesús, 26/12: «basta con el nro»): ni la letra ni el punto de venta. Adentro se sigue usando el número entero.
  function corto(t) { return typeof t === 'string' ? t.replace(/(?:\b[A-Z] )?\b\d{4,5}-\d{4}(\d{4})\b/g, '$1') : t; }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = corto(x); return e; }
  function pesos(n) { return (n < 0 ? '−$' : '$') + Math.abs(Math.round(n)).toLocaleString('es-AR'); }
  function fecha(s) { var p = String(s).slice(0, 10).split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
  function nor(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function lindo(n) { n = String(n).trim(); if (n !== n.toUpperCase()) return n; n = n.toLowerCase(); return n.charAt(0).toUpperCase() + n.slice(1); }
  function num(n) { return Number(n).toLocaleString('es-AR', { maximumFractionDigits: 3 }); }
  var VEND = [['5493874742440', 'Luisa'], ['5493874452416', 'Dante']];
  function vendedor() { var n = linea(); return VEND.filter(function (x) { return x[0] === n; })[0]; }
  function recordar(n) { try { if (n) { localStorage.setItem('doncoco-vendedor', n); sessionStorage.setItem('doncoco-wa', n); } } catch (e) {} }
  function linea() { if (OB.ven) return OB.ven; var n = null; try { n = sessionStorage.getItem('doncoco-wa'); } catch (e) {} return n === '5493874452416' ? n : '5493874742440'; }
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
  /* ---------- en dólares (Jesús, 26/12/2026): cada comprobante al dólar oficial del BCRA de su día (dolar.js) ----------
     Si ese día no hubo cotización, vale la anterior. La nota va con el dólar de su factura: así anula lo mismo que se compró. */
  function dolar(f) { var X = window.DONCOCO_DOLAR && window.DONCOCO_DOLAR.d, k = null; if (!X || !f) return null; if (X[f]) return X[f]; if (!dolar.k) dolar.k = Object.keys(X).sort(); dolar.k.every(function (y) { if (y > f) return false; k = y; return true; }); return k ? X[k] : null; }
  function dolarDe(p) { var o = p.x && p.x.o, c = o && T.compras.filter(function (y) { return y.n === o; })[0]; return dolar(c ? c.f : p.f); }
  function enUsd(l) { var s = 0; return l.every(function (p) { var q = dolarDe(p); if (!q) return false; s += p.m / q; return true; }) && l.length ? s : null; }
  function usd(n) { return 'US$ ' + n.toLocaleString('es-AR', { maximumFractionDigits: 0 }); }
  function sueltos() { return papeles(T).filter(function (p) { return !obraDe(p.x) && !p.hija; }); }
  function asignar(n, id) { if (id) OB.a[n] = id; else delete OB.a[n]; notas().forEach(function (y) { if (y.o === n) { if (id) OB.a[y.n] = id; else delete OB.a[y.n]; } }); }
  // Lo que nace de una factura va siempre con ella: notas de crédito y débito, y remitos (Jesús, 26/12). PalJet informa los remitos de lo que todavía tiene saldo por retirar
  function remitosDe(n) { var o = []; ((T && T.pend) || []).forEach(function (x) { var m = x.mov || []; m.forEach(function (y) { if (y.c < 0 && (y.o || (m[0] && m[0].d)) === n && o.indexOf(y.d) < 0) o.push(y.d); }); }); ((T && T.ent) || []).forEach(function (y) { if (y.o === n && o.indexOf(y.n) < 0) o.push(y.n); }); return o.sort(); }
  /* ---------- compras por lugar de entrega (Jesús, 27/12/2026: «si el remito trae el domicilio, podemos tomarlo de ahí y clasificar») ----------
     Cada remito trae a dónde fue. Se juntan los lugares iguales aunque estén escritos distinto; con lotes, casas o números distintos, son lugares distintos.
     Es una propuesta: nada pasa a una obra hasta que el cliente lo confirma. Una factura que fue a dos lugares no se propone. */
  function partes(t) { return nor(t).replace(/[ºª°.]/g, ' ').replace(/\bmanzana\b|\bmz(na)?\b/g, 'mza').replace(/\blt(e)?\b/g, 'lote').replace(/^\s*(bo?|b\/)\s+(?=\w{3})/, ' ').replace(/\b(barrio|calle|av|avda|avenida|nro|numero)\b(?! *$)/g, ' ').replace(/\bn\s+(?=\d)/g, ' ').replace(/([a-z])(\d)|(\d)([a-z])/g, '$1$3 $2$4').split(/[^a-z0-9]+/).filter(Boolean); }
  function casi(a, b) { if (a === b) return true; if (/\d/.test(a + b) || Math.min(a.length, b.length) < 5 || Math.abs(a.length - b.length) > 1) return false; var i = 0, j = 0, d = 0; while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; continue; } if (++d > 1) return false; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } } return d + (a.length - i) + (b.length - j) <= 1; }
  function mismo(a, b) { var x = partes(a), y = partes(b); return !!x.length && x.length === y.length && x.every(function (q, i) { return casi(q, y[i]); }); }
  // Casi seguro es la misma, con un error de tipeo («Mza B2 Lote 3» y «Mza B 2 Lote B3»): mismos números y en el mismo orden, y a lo sumo una letra suelta de más o la palabra «mza» o «lote» que falta (Jesús, 30/12).
  // Con otro número o con una letra cambiada por otra es otro lugar. Siempre se propone: lo confirma el cliente.
  function parecido(a, b) {
    if (mismo(a, b)) return true; var x = partes(a), y = partes(b), nu = function (q) { return /^\d+$/.test(q); }, i, j, s, l; if (!x.length || !y.length || x.filter(nu).join() !== y.filter(nu).join()) return false;
    if (x.length === y.length) return false; if (x.length > y.length) { l = x; x = y; y = l; } if (y.length - x.length > 1 || x.length < 3) return false;
    for (i = 0; i < y.length; i++) { s = y[i]; if (!/^([a-z]|mza|lote|casa)$/.test(s)) continue; l = y.slice(0, i).concat(y.slice(i + 1)); for (j = 0; j < l.length && casi(l[j], x[j]); j++); if (j === l.length) return true; } return false;
  }
  function misma(o, q) { return parecido(o.nom, q.nom) || !!(o.dir && q.dir && /\d/.test(o.dir) && parecido([o.bar, o.dir].join(' '), [q.bar, q.dir].join(' '))); }
  function lugares() {
    var G = [], F = {}; ((T && T.ent) || []).forEach(function (e) { if (!e.l || /^(es )?para /i.test(e.l)) return; var g = G.filter(function (x) { return mismo(x.l, e.l); })[0] || G.filter(function (x) { return parecido(x.l, e.l); })[0]; if (!g) G.push(g = { l: e.l, loc: e.loc || '', p: [], q: {}, v: [] }); if (!mismo(g.l, e.l) && !g.v.some(function (q) { return mismo(q, e.l); })) g.v.push(e.l); if (e.o) { F[e.o] = F[e.o] || []; if (F[e.o].indexOf(g) < 0) F[e.o].push(g); } });
    if (G.length < 2) return [];
    papeles(T).forEach(function (p) { if (p.t !== 'Factura') return; var g = F[p.n], o = obraDe(p.x); if (!g || g.length > 1) return; if (o) g[0].q[o] = (g[0].q[o] || 0) + 1; else g[0].p.push(p); });
    G.forEach(function (g) { var k = Object.keys(g.q).filter(obra).sort(function (a, b) { return g.q[b] - g.q[a]; })[0]; g.obra = k || (OB.l.filter(function (o) { return parecido(o.nom, g.l) || (o.dir && parecido(o.dir, g.l)) || (o.bar && parecido(o.bar + ' ' + o.dir, g.l)); })[0] || {}).id || ''; });
    return G.filter(function (g) { return g.p.length; }).sort(function (a, b) { return b.p.length - a.p.length; });
  }
  function dirLinda(t) { return String(t || '').toLowerCase().replace(/\s+/g, ' ').trim().replace(/(^|[\s.(/])([a-zñáéíóú])/g, function (m, a, b) { return a + b.toUpperCase(); }).replace(/^(B[º°.]|Bo\.?)\s*/i, 'B.º '); }
  function junto(l) { return l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' y ' + l[l.length - 1]; }
  function van(p) { var r = remitosDe(p.n), l = notas().filter(function (y) { return y.o === p.n; }).map(function (y) { return (y.t === 'NC' ? 'nota de crédito ' : 'nota de débito ') + corto(y.n) + ' (' + (y.t === 'NC' ? '−' : '') + pesos(y.m) + ')'; }); if (r.length) l.push((r.length > 1 ? 'remitos ' : 'remito ') + junto(r.map(corto))); return l; }
  function conNotas(p) { return notas().reduce(function (a, y) { return y.o === p.n ? a + (y.t === 'NC' ? -y.m : y.m) : a; }, p.m); }
  function copia() { return JSON.stringify(OB); }
  function guardarObras(antes, bien, mal) { GUARDA({ l: OB.l, a: OB.a, ven: OB.ven || '', env: OB.env || [] }).then(function (r) { if (r && r.obras) OB = r.obras; redibujar(); if (bien) bien(); }, function (e) { OB = JSON.parse(antes); redibujar(); if (mal) mal((e && e.message) || 'No se pudo guardar. Probá de nuevo.'); }); }
  function redibujar() { if (!T) return; if (V && !obra(V)) V = ''; D = vista(V); dibujar(); document.dispatchEvent(new Event('doncoco-obras')); }
  function elegir(id) { if (id) uso('obra_ver'); QUITO = null; V = id; redibujar(); if (CAJA) CAJA.scrollIntoView({ block: 'start' }); }
  function capa(id, tit, baj) { var d = el('dialog', 'sol'), f = el('form', 'sol__form'), x = el('button', 'sol__x', 'Cerrar'), h = el('h2', null, tit); x.type = 'button'; x.addEventListener('click', function () { d.close(); }); h.id = id; d.setAttribute('aria-labelledby', id); f.appendChild(x); f.appendChild(h); f.appendChild(el('p', 'ent__baj', baj)); d.appendChild(f); d.addEventListener('close', function () { d.remove(); }); return { d: d, f: f }; }
  function mostrar(d) { document.body.appendChild(d); if (window.DONCOCO_CAPA) window.DONCOCO_CAPA.abrir(d); else d.showModal(); }
  function uso(e) { if (window.DONCOCO_USO) window.DONCOCO_USO(e); }
  function elegirVendedor(n, mal) { uso('vendedor'); var an = copia(); OB.ven = n; recordar(n); guardarObras(an, null, mal); }

  /* ---------- envíos: las solicitudes hechas desde acá y lo que PalJet ya muestra como entregado ----------
     Desde el 28/12 PalJet informa si el vendedor ya cargó el despacho (T.desp: factura, artículo y cantidad): eso es «Confirmado». El remito es la salida:
     hoy y ayer dice «Despachado» y después «Entregado». No informa el día del reparto ni el camión: el mapa sigue como próximo. */
  function remitos(n) { var x = ((T && T.pend) || []).filter(function (y) { return y.n === n; })[0]; return x ? (x.mov || []).filter(function (m) { return m.c < 0; }) : null; }
  function programado(n) { return suma(((T && T.desp) || []).filter(function (y) { return y.n === n; }), 'c'); }
  function programados() { var G = []; ((T && T.desp) || []).forEach(function (y) { if (V && OB.a[y.d] !== V) return; var g = G.filter(function (x) { return x.d === y.d; })[0]; if (!g) G.push(g = { d: y.d, l: [] }); g.l.push(y); }); return G; }
  function estado(e) {
    if (T.pend === null) return ['Ahora no podemos ver el estado', 'nada', 0]; var ok = 0, algo = 0, conf = 0, ult = '';
    e.arts.forEach(function (a) { var l = remitos(a.n), q = l === null ? a.c : suma(l.filter(function (m) { return m.f >= e.f && (e.r || []).indexOf(m.d) < 0; }).map(function (m) { return { c: -m.c }; }), 'c'); if (q >= a.c) ok++; if (q > 0) algo++; if (q >= a.c || programado(a.n) > 0) conf++; (l || []).forEach(function (m) { if (m.f >= e.f && (e.r || []).indexOf(m.d) < 0 && m.f > ult) ult = m.f; }); });
    if (e.arts.length && ok === e.arts.length) return ult && dias(ult) >= -1 ? ['Despachado', 'si', 3] : ['Entregado', 'si', 4];
    return algo ? ['Entregado en parte', 'ojo', 2] : e.arts.length && conf === e.arts.length ? ['Confirmado', 'si', 2] : ['Solicitado', 'espera', 1];
  }
  function anotar(S, dia) { uso('envio'); var an = copia(), f = hoy(), r = []; S.forEach(function (y) { (remitos(y[0].n) || []).forEach(function (m) { if (m.f >= f && r.indexOf(m.d) < 0) r.push(m.d); }); }); OB.env = [{ id: 'e' + Date.now().toString(36), f: f, dia: dia || '', o: V || '', r: r, arts: S.map(function (y) { return { n: y[0].n, c: +y[2].value }; }) }].concat(OB.env || []).slice(0, 30); guardarObras(an); }
  function solicitudes() { return (OB.env || []).filter(function (e) { return !V || e.o === V; }); }

  /* ---------- artículos para la etapa que sigue: salen del catálogo publicado, con su precio ---------- */
  var ETAPAS = [
    ['cim', 'Cimientos', /ripio|arena|piedra|hormig/, [['cemento', /^cemento bolsa/], ['hierro 8', /^hierro adn/], ['malla', /^malla sima/], ['alambre negro', /^alambre negro/], ['hidrofugo', /^hidrofugo/]]],
    ['par', 'Paredes', /ladrill|bloque|cemento|hierro|adn|malla|cal hidrat|plasticor/, [['ladrillo hueco', /^ladrill/], ['plasticor', /^plasticor/], ['cal hidratada', /^cal /], ['cemento', /^cemento bolsa/], ['hierro 6', /^hierro adn/]]],
    ['tec', 'Techo', /chapa|perfil c|vigueta|bovedilla|membrana|autoperf/, [['chapa', /^chapa/], ['perfil c', /^perfil c /], ['autoperforante', /autoperforante/], ['membrana', /^membrana/], ['vigueta', /^vigueta/]]],
    ['ins', 'Agua y luz', /\bcano|cable|termof|tanque|termica|corrugado|desag/, [['caño corrugado', /corrugado/], ['cable unipolar', /^cable unipolar/], ['caja rectangular', /^caja/], ['termomagnetica', /termomag/], ['caño 110', /^cano/], ['tanque', /^tanque/]]],
    ['rev', 'Revoque y yeso', /placa|montante|solera|masilla|revoque|fino/, [['plasticor', /^plasticor/], ['placa de yeso', /^placa/], ['montante', /^montante/], ['masilla', /^masilla para placa/], ['hidrofugo', /^hidrofugo/]]],
    ['pis', 'Pisos y baños', /ceramic|porcel|pegamento|pastina|inodoro|grifer|bacha/, [['pegamento ceramico', /^pegamento/], ['pastina', /^pastina/], ['inodoro', /^inodoro/], ['griferia de lavatorio', /^griferia de lavatorio/], ['bacha', /^bacha/]]],
    ['pin', 'Pintura y puertas', /latex|pintura|enduido|puerta|rodillo/, [['latex', /^latex/], ['enduido', /^enduido/], ['rodillo', /^rodillo/], ['fijador', /fijador/], ['puerta', /^puerta/]]]];
  function etapa() {   // la que eligió el cliente o la que sigue a lo último que tiene comprado
    var o = obra(V), p = (D.pend || []).map(function (x) { return nor(x.n); }).join(' | '), u = -1; if (o && o.eta) return o.eta; if (!V && ETA) return ETA;
    ETAPAS.forEach(function (e, i) { if (e[2].test(p)) u = i; }); return u < 0 ? '' : ETAPAS[Math.min(u + 1, ETAPAS.length - 1)][0];
  }
  var ETA = '', CACHE = {};
  function buscarEtapa(id) {
    if (CACHE[id]) return Promise.resolve(CACHE[id]); var e = ETAPAS.filter(function (x) { return x[0] === id; })[0]; if (!e || !window.DONCOCO_BUSCAR) return Promise.resolve([]);
    return Promise.all(e[3].map(function (q) { return window.DONCOCO_BUSCAR(q[0], 12).then(function (x) { var l = x.r.filter(function (y) { return q[1].test(nor(y.nombre)) && y.precio && y.p.stock !== 0; }); return l.filter(function (y) { return y.p.foto; })[0] || l[0] || null; }); })).then(function (l) { l = l.filter(Boolean); var f = l.filter(function (y) { return y.p.foto; }); return (CACHE[id] = f.length >= 4 ? f : f.concat(l.filter(function (y) { return !y.p.foto; })).slice(0, 5)); });
  }
  /* ---------- cuenta corriente y contrarreembolsos (Jesús, 25/12). Se paga el viernes de la semana siguiente (manual del equipo) ---------- */
  function viernes(f) { var d = new Date(f + 'T00:00:00Z'), n = (d.getUTCDay() + 6) % 7; d.setUTCDate(d.getUTCDate() - n + 11); return d.toISOString().slice(0, 10); }
  function impagas() { return papeles(T).filter(function (p) { return p.debe > 0; }).map(function (p) { p.v = viernes(p.f); return p; }).sort(function (a, b) { return a.v < b.v ? -1 : 1; }); }
  function vencido() { return suma(impagas().filter(function (p) { return dias(p.v) < 0; }), 'debe'); }
  /* Calificación: la misma del tablero (A, B o C de gerencia), en casas: 5, 3 o 1. Llega ya convertida y sin motivos (Jesús, 26/12). */
  function pagador() {
    var n = T.cc && T.cc.cal, v = vencido(); return n === 5 ? { n: 5, t: 'Cuenta impecable', x: v ? 'Pagá lo vencido para mantenerla así.' : 'Gracias por cumplir.' } : n === 3 ? { n: 3, t: 'Cuenta en marcha', x: v ? 'Pagá lo vencido para seguir sumando casas.' : 'Con tus pagos al día podés llegar a las cinco casas.' } : n === 1 ? { n: 1, t: 'Cuenta para poner al día', x: 'Por ahora comprás de contado. Hablá con tu vendedor y vemos cómo seguir.' } : null;
  }
  function tarjetaCuenta(I, ve, prox) {
    var c = el('div', 'cred'), t = el('div', 'cred__izq'), L = T.cc.lim || 0, disp = Math.max(0, L - Math.max(0, T.cc.saldo) - (T.cc.ch || 0)), q = pagador(), im = el('img', 'cred__logo'); im.src = 'assets/img/club/club-don-coco-horizontal-oscuro.svg'; im.alt = 'Club Don Coco'; im.width = 190; im.height = 62;
    t.appendChild(im); t.appendChild(el('p', 'cred__rot', ve ? 'Cuenta en pausa' : L ? 'Tenés disponible' : 'Saldo por pagar')); t.appendChild(el('p', 'cred__n', ve ? pesos(ve) : pesos(L ? disp : Math.max(0, T.cc.saldo)))); t.appendChild(el('p', 'cred__baj', ve ? (L ? 'Es lo vencido. Al pagarlo volvés a comprar a cuenta.' : 'Es lo vencido.') : L ? 'para comprar a cuenta' : 'de tu cuenta corriente'));
    if (L) { var b = el('div', 'cred__barra'), i = el('i'); i.style.setProperty('--w', Math.min(100, (Math.max(0, T.cc.saldo) + (T.cc.ch || 0)) / L * 100).toFixed(1) + '%'); b.appendChild(i); t.appendChild(b); }
    var dl = el('dl', 'cred__d'); (L ? [['Límite', pesos(L)]] : []).concat([['Usado', pesos(Math.max(0, T.cc.saldo))]], T.cc.ch ? [['Cheques por cobrar', pesos(T.cc.ch)]] : []).concat(T.cc.saldo < 0 ? [['A tu favor', pesos(-T.cc.saldo)]] : [], ve && L ? [['Disponible al pagar', pesos(Math.min(L, disp + ve))]] : [], [['Próximo vencimiento', prox ? fecha(prox.v) : 'Ninguno']]).forEach(function (x) { var d = el('div'); d.appendChild(el('dt', null, x[0])); d.appendChild(el('dd', null, x[1])); dl.appendChild(d); }); t.appendChild(dl); c.appendChild(t);
    if (q) { var p = el('div', 'cred__cal'); p.appendChild(el('h4', null, 'Tu calificación')); var h = el('div', 'casas'); h.setAttribute('role', 'img'); h.setAttribute('aria-label', q.n + ' de 5 casas'); for (var k = 1; k < 6; k++) h.appendChild(el('span', 'casa' + (k <= q.n ? ' casa--si' : ''), String(k))); p.appendChild(h); p.appendChild(el('p', 'cred__t', q.t)); p.appendChild(el('p', null, q.x)); c.appendChild(p); }
    return c;
  }
  function crs() { return (T.cr || []).filter(function (x) { return x.est !== 'pago' && (!V || OB.a[x.n] === V); }); }
  function pagoAviso() { uso('pago_aviso'); window.open('https://wa.me/' + linea() + '?text=' + encodeURIComponent('Hola Don Coco, quiero avisar un pago de mi cuenta.\n\nCliente: ' + T.nom + ' (N.º ' + T.cod + ')\nImporte: \nForma de pago: \n\nAhora te mando el comprobante.'), '_blank', 'noopener'); }
  function verCuenta() {
    var R = crs(); if ((!(T.cc || T.ccv) || V) && !R.length) return null; var s = el('section', 'aco'), w, t, tb; s.id = 'cuenta';
    function pill(q) { return el('i', 'aco__p aco__p--' + q[1], q[0]); }
    if (T.ccv && !V) { s.appendChild(el('h3', 'obra__h3', 'Cuenta corriente')); s.appendChild(el('p', 'aco__baj', 'Pedile a tu vendedor el saldo de tu cuenta corriente.')); }
    if (T.cc && !V) {
      var I = impagas(), ve = vencido(), su = suma(I, 'debe'), prox = I.filter(function (p) { return dias(p.v) >= 0; })[0]; s.appendChild(el('h3', 'obra__h3', 'Cuenta corriente'));
      s.appendChild(tarjetaCuenta(I, ve, prox));
      if (I.length) {
        w = el('div', 'pap__w'); t = el('table', 'pap'); var h = el('tr'), th = el('thead'); ['Comprobante', 'Vence', 'Falta pagar'].forEach(function (x, i) { var c = el('th', i === 2 ? 'mov__n' : i ? 'pap__v' : '', x); c.scope = 'col'; h.appendChild(c); }); th.appendChild(h); t.appendChild(th); tb = el('tbody');
        I.forEach(function (p) { var r = el('tr'), c = el('th', null, rotulo(p)), z = el('td', 'pap__v', fecha(p.v)); c.scope = 'row'; c.appendChild(el('small', null, 'Del ' + fecha(p.f))); z.appendChild(pill(plazo(p.v))); r.appendChild(c); r.appendChild(z); r.appendChild(el('td', 'mov__n', pesos(p.debe))); tb.appendChild(r); }); t.appendChild(tb); w.appendChild(t); s.appendChild(w);
      }
      if (Math.abs(T.cc.saldo - su) >= 100) s.appendChild(el('p', 'aco__baj', 'El saldo y las facturas de acá no suman igual: puede haber compras anteriores o pagos sin aplicar. Consultalo con tu vendedor.'));
      s.appendChild(el('p', 'aco__baj', 'Cada compra se paga el viernes de la semana siguiente. Con saldo vencido no se cargan compras nuevas a la cuenta. Los cheques sin cobrar también ocupan tu límite.')); s.appendChild(boton('btn btn--negro btn--sin-flecha res__env', 'Avisar un pago', pagoAviso));
    }
    if (R.length) {
      s.appendChild(el('h3', 'obra__h3', 'Boletas a contrarreembolso (CR)')); w = el('div', 'pap__w'); t = el('table', 'pap'); tb = el('tbody');
      R.forEach(function (x) { var r = el('tr'), c = el('th', null, 'Factura ' + x.n), z = el('td', 'mov__n', pesos(x.m)); c.scope = 'row'; c.appendChild(el('small', null, 'Del ' + fecha(x.f) + (x.vale ? ' · CR N.º ' + x.vale : ''))); if (x.est === 'debe') z.appendChild(pill(['Falta pagar', 'no'])); r.appendChild(c); r.appendChild(z); tb.appendChild(r); }); t.appendChild(tb); w.appendChild(t); s.appendChild(w);
      s.appendChild(el('p', 'aco__baj', 'El saldo se paga dentro de las 48 horas y el material sale cuando está todo pago.' + (R.some(function (x) { return !x.est; }) ? ' Si ya lo pagaste, puede seguir figurando: confirmalo con tu vendedor.' : '')));
    }
    return s;
  }
  function verEtapa() {
    var s = el('section', 'aco eta'), ch = el('div', 'obra__chips'), g = el('div', 'eta__l'), act = etapa(); s.id = 'etapa'; s.appendChild(el('h3', 'obra__h3', 'Para tu siguiente etapa')); s.appendChild(el('p', 'aco__baj', act ? 'Según tus compras. Podés elegir otra etapa.' : 'Elegí la etapa para ver los materiales recomendados.'));
    ch.setAttribute('role', 'group'); ch.setAttribute('aria-label', 'Etapa de la obra'); g.setAttribute('aria-live', 'polite');
    ETAPAS.forEach(function (e) { var b = boton('obra__chip', e[1], function () { uso('etapa'); if (V) { var an = copia(); OB.l = OB.l.map(function (o) { if (o.id !== V) return o; var z = {}; for (var k in o) z[k] = o[k]; z.eta = e[0]; return z; }); GUARDA({ l: OB.l, a: OB.a, ven: OB.ven || '', env: OB.env || [] }).then(function (r) { if (r && r.obras) OB = r.obras; }, function () { OB = JSON.parse(an); }); } else ETA = e[0]; marcar(e[0]); }); b.dataset.e = e[0]; ch.appendChild(b); }); s.appendChild(ch); s.appendChild(g);
    function marcar(id) { act = id; Array.prototype.forEach.call(ch.children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.e === id)); }); if (id) llenar(id); }
    function llenar(id) {
      g.textContent = ''; g.appendChild(el('p', 'aco__baj', 'Buscando…'));
      buscarEtapa(id).then(function (l) {
        if (act !== id) return; g.textContent = ''; if (!l.length) { g.appendChild(el('p', 'aco__baj', 'Preguntale a tu vendedor qué te conviene para esta etapa.')); return; }
        l.forEach(function (x) { var a = el('a', 'eta__a'), f = el('span', 'eta__f'); a.href = x.url; a.addEventListener('click', function () { uso('etapa_articulo'); }); if (x.p.foto) { var im = el('img'); im.src = 'assets/img/black-coco/' + (x.p.corte || x.p.foto); im.alt = ''; im.width = im.height = 160; im.loading = 'lazy'; f.appendChild(im); } else f.appendChild(el('span', 'eta__s', x.nombre.split(' ').slice(0, 2).join(' '))); a.appendChild(f); a.appendChild(el('span', 'eta__t', x.nombre)); if (x.p.detalle) a.appendChild(el('small', null, x.p.detalle)); a.appendChild(el('b', null, pesos(x.precio))); g.appendChild(a); });
      }).catch(function () { g.textContent = ''; g.appendChild(el('p', 'aco__baj', 'No pudimos traer los artículos. Probá en unos minutos.')); });
    }
    marcar(''); if (act = etapa()) { var id = act; marcar(''); act = id; Array.prototype.forEach.call(ch.children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.e === id)); });
      if (window.IntersectionObserver) { var io = new IntersectionObserver(function (v) { if (v[0].isIntersecting) { io.disconnect(); if (act === id) llenar(id); } }, { rootMargin: '300px' }); io.observe(g); } else llenar(id); }
    if (/^(cim|tec|par)$/.test(act)) s.appendChild(el('p', 'aco__baj', 'Las medidas de hierros, vigas y techo las define el profesional de la obra.')); return s;
  }
  function verEnvios() {
    var s = el('section', 'aco'), g = el('div', 'env'), a = el('div', 'env__sol'), v = vendedor(); s.id = 'envios'; s.appendChild(el('h3', 'obra__h3', 'Envíos')); s.appendChild(g);
    a.appendChild(el('h4', null, 'Solicitud de despacho')); a.appendChild(el('p', null, 'Elegí los materiales, la dirección y el día. La solicitud se envía por WhatsApp.'));
    var fs = el('div', 'env__ven'), er = el('p', 'res__debe'); fs.setAttribute('role', 'group'); fs.setAttribute('aria-label', 'Tu vendedor'); fs.appendChild(el('span', null, 'Tu vendedor')); VEND.forEach(function (x) { var b = boton('obra__chip', x[1], function () { elegirVendedor(x[0], function (m) { er.textContent = m; }); }); b.setAttribute('aria-pressed', String(OB.ven === x[0])); fs.appendChild(b); }); a.appendChild(fs);
    a.appendChild(el('p', 'env__nota', OB.ven ? 'Todos tus mensajes de la web van a ' + v[1] + '.' : 'Tus consultas se envían al vendedor elegido.')); a.appendChild(er); a.appendChild(boton('btn btn--amarillo btn--sin-flecha', 'Completar solicitud', function () { envio(); })); g.appendChild(a);
    var c = el('div', 'env__est'), L = solicitudes(), E = entregas().slice(0, 4); c.appendChild(el('h4', null, 'Estado de mis envíos'));
    var P = programados(); if (P.length) { c.appendChild(el('h5', null, 'Envíos programados')); P.slice(0, 6).forEach(function (g) { var k = el('article', 'env__c'), h = el('div', 'env__h'); h.appendChild(el('b', null, 'Factura ' + g.d)); h.appendChild(el('i', 'aco__p aco__p--si', 'Confirmado')); k.appendChild(h); k.appendChild(el('p', null, g.l.map(function (y) { return num(y.c) + ' ' + lindo(y.n); }).join('; ') + '.')); c.appendChild(k); });
      c.appendChild(el('p', 'env__nota', 'Tu envío ya está cargado. El día te lo confirma tu vendedor por WhatsApp.')); if (L.length) c.appendChild(el('h5', null, 'Tus solicitudes')); }
    L.slice(0, 6).forEach(function (e) {
      var q = estado(e), k = el('article', 'env__c'), h = el('div', 'env__h'); h.appendChild(el('b', null, 'Solicitud del ' + fecha(e.f))); h.appendChild(el('i', 'aco__p aco__p--' + q[1], q[0])); k.appendChild(h); k.appendChild(el('p', null, e.arts.map(function (y) { return num(y.c) + ' ' + lindo(y.n); }).join('; ') + (e.dia ? '. Preferís el ' + fecha(e.dia) : '') + '.'));
      var ol = el('ol', 'env__p'); ['Solicitado', 'Confirmado', 'Despachado', 'Entregado'].forEach(function (y, i) { var li = el('li', q[2] > i ? 'env__ok' : ''); li.appendChild(el('span', null, y)); ol.appendChild(li); }); k.appendChild(ol);
      if (q[2] < 2) k.appendChild(boton('res__cam', 'Quitar de la lista', function () { var an = copia(); OB.env = OB.env.filter(function (y) { return y.id !== e.id; }); guardarObras(an); })); c.appendChild(k);
    });
    if (!L.length) { if (!P.length) c.appendChild(el('p', null, 'No hay solicitudes.')); } else c.appendChild(el('p', 'env__nota', 'El día te lo confirma tu vendedor por WhatsApp. Si no llegaste a mandar el mensaje, hacé la solicitud de nuevo.'));
    if (E.length) { c.appendChild(el('h5', null, 'Últimos retiros y entregas')); var u = el('ul', 'env__u'); E.forEach(function (x) { var li = el('li'); li.appendChild(el('b', null, fecha(x.f))); li.appendChild(el('span', null, num(x.c) + ' ' + lindo(x.n))); li.appendChild(el('small', null, 'Remito ' + x.d)); u.appendChild(li); }); c.appendChild(u); }
    g.appendChild(c); var p = el('div', 'env__prox'); p.appendChild(el('span', null, 'Próximamente')); p.appendChild(el('b', null, 'Seguimiento en tiempo real')); p.appendChild(el('p', null, 'Vas a poder ver el camión en el mapa y recibir un aviso cuando esté por llegar.')); g.appendChild(p); return s;
  }
  function rotulo(p) { return p.t + ' ' + p.n; }
  // Qué tiene una factura, sin salir de la lista: se abre abajo del renglón (Jesús, 26/12)
  function verDetalle(p) {
    var d = el('details', 'pap__ver'), s = el('summary', null, 'Ver qué tiene'), g = el('div'), k = (p.x && p.x.t ? p.x.t + ' ' : '') + p.n, listo = false; g.setAttribute('aria-live', 'polite'); s.setAttribute('aria-label', 'Ver qué tiene ' + corto(rotulo(p))); d.appendChild(s); d.appendChild(g);
    function pinta() {
      if (!d.isConnected) return document.removeEventListener('doncoco-detalle', pinta); if (listo || !d.open) return; var l = DETA && DETA[k]; g.textContent = '';
      if (!l && DEST === 'carga') { g.appendChild(el('p', null, 'Leyendo la factura…')); return; }
      if (!l || !l.length) { g.appendChild(el('p', null, 'Ahora no pudimos leer el detalle. Probá en unos minutos o pedíselo a tu vendedor.')); return; }
      listo = true; var u = el('ul'); l.forEach(function (y) { var li = el('li'); li.appendChild(el('span', null, num(y[2]) + ' × ' + lindo(y[1]))); li.appendChild(el('b', null, pesos(y[4]))); u.appendChild(li); }); g.appendChild(u);
    }
    d.addEventListener('toggle', function () { if (!d.open) return; uso('factura_ver'); if (!DETA || !DETA[k]) traerDetalle(); pinta(); }); document.addEventListener('doncoco-detalle', pinta); return d;
  }
  // Renglones para tildar: fecha, importe y detalle. «marcada» dice cuáles vienen tildadas; «libre», cuáles alcanza el filtro por fecha
  function filas(fs, P, L, marcada, libre, avisa) {
    var una = P.every(function (p) { return obraDe(p.x) === obraDe(P[0].x); }), to = el('input'), tl = el('label', 'sol__pap sol__todas'), lib = function () { return L.filter(function (y) { return libre(y[0]); }); }; to.type = 'checkbox';
    function estado_() { var l = lib(), n = l.filter(function (y) { return y[1].checked; }).length; to.checked = !!n && n === l.length; to.indeterminate = !!n && n < l.length; }
    function sumar() { estado_(); avisa(); }
    if (P.length > 1) { var q = P.filter(libre).length; if (q > 1) { tl.appendChild(to); tl.appendChild(el('span', null, 'Marcar todas' + (q < P.length ? ' las que no están en otra obra' : '') + ' (' + q + ')')); fs.appendChild(tl); to.addEventListener('change', function () { var si = to.checked; lib().forEach(function (y) { y[1].checked = si; }); sumar(); }); } }
    if (P.length > 5) {   // muchas facturas: se marcan por fecha (26/12)
      var fe = el('div', 'sol__fe'), d1 = el('input'), d2 = el('input'), mk = function () { L.forEach(function (y) { var q = y[0].f; if ((!d1.value || q >= d1.value) && (!d2.value || q <= d2.value) && libre(y[0])) y[1].checked = true; }); sumar(); }; d1.type = d2.type = 'date'; d1.min = d2.min = P[P.length - 1].f; d1.max = d2.max = P[0].f;
      fe.appendChild(caja('Desde', d1)); fe.appendChild(caja('Hasta', d2)); fe.appendChild(boton('btn btn--negro btn--chico btn--sin-flecha', 'Marcar esas fechas', mk)); fs.appendChild(fe);
    }
    P.forEach(function (p) { var r = el('div', 'pap__fila'), l = el('label', 'sol__pap'), k = el('input'), t = el('span', null, rotulo(p)), de = obraDe(p.x); l.dataset.n = p.n; k.type = 'checkbox'; k.checked = marcada(p); t.appendChild(el('small', null, fecha(p.f) + (p.t !== 'Factura' ? ' · sin factura informada' : '') + (de && !k.checked && !una ? ' · hoy en ' + nomObra(p.x) : ''))); l.appendChild(k); l.appendChild(t); l.appendChild(el('b', null, pesos(p.m))); r.appendChild(l); if (p.t === 'Factura') { var j = van(p); if (j.length) r.appendChild(el('p', 'pap__van', 'Con ella van: ' + junto(j) + '.')); } r.appendChild(verDetalle(p)); fs.appendChild(r); L.push([p, k]); k.addEventListener('change', sumar); }); estado_();
  }
  // Crear o editar una obra
  function editar(id) {
    var o = obra(id), c = capa('obr-t', o ? 'Editar obra' : 'Nueva obra', 'Ponele un nombre y marcá qué comprobantes van en esta obra. Los remitos y las notas de crédito de cada factura van solos con ella.'), f = c.f;
    function campo(v, ph, r, mx) { var i = el('input'); i.value = v || ''; i.placeholder = ph; i.required = !!r; i.maxLength = mx; i.autocomplete = 'off'; return i; }
    var iN = campo(o && o.nom, 'Ej.: Casa Santa Ana', 1, 60), iB = campo(o && o.bar, 'Ej.: Santa Ana I', 0, 80), iD = campo(o && o.dir, 'Calle y número, o manzana y lote', 0, 120);
    f.appendChild(caja('Nombre de la obra', iN)); f.appendChild(caja('Barrio (opcional)', iB)); f.appendChild(caja('Dirección (opcional)', iD, 'La usamos para completar el pedido de envío.'));
    var P = papeles(T).filter(function (p) { return !p.hija; }), L = [], fs = el('fieldset', 'sol__arts'); fs.appendChild(el('legend', null, 'Comprobantes de esta obra'));
    if (!P.length) fs.appendChild(el('p', 'aco__baj', 'Todavía no hay comprobantes para asignar.'));
    filas(fs, P, L, function (p) { return !!o && obraDe(p.x) === o.id; }, function (p) { return !obraDe(p.x) || (o && obraDe(p.x) === o.id); }, function () { sumar(); });
    var su = el('p', 'sol__suma'); su.setAttribute('role', 'status'); function sumar() { var s = 0, n = 0; L.forEach(function (y) { if (!y[1].checked) return; n++; s += conNotas(y[0]); }); su.textContent = n ? 'Total de la obra: ' + pesos(s) + (n > 5 ? ', en ' + n + ' comprobantes' : '') : ''; } f.appendChild(fs); f.appendChild(su); sumar();
    var av = el('p', 'sol__aviso'), b = el('button', 'btn btn--negro sol__ir', o ? 'Guardar' : 'Crear obra'); av.hidden = true; av.setAttribute('role', 'alert'); b.type = 'submit'; f.appendChild(av); f.appendChild(b);
    if (o && OB.l.length > 1) f.appendChild(boton('res__cam', 'Unir con otra obra', function () { c.d.close(); setTimeout(function () { unir(o.id); }, 60); }));
    if (o) { var q = el('button', 'res__cam sol__borra', 'Borrar esta obra'), seg = false; q.type = 'button'; q.addEventListener('click', function () { if (!seg) { seg = true; q.textContent = 'Tocá de nuevo para borrarla. Tus facturas quedan.'; return; } uso('obra_borrar'); var an = copia(); borrar(o.id); mandar(an, ''); }); f.appendChild(q); }
    function mandar(an, va) { b.disabled = true; V = va; guardarObras(an, function () { c.d.close(); }, function (m) { b.disabled = false; av.hidden = false; av.textContent = m; }); }
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var n = iN.value.trim(); if (!n) return; if (OB.l.some(function (y) { return nor(y.nom) === nor(n) && (!o || y.id !== o.id); })) { av.hidden = false; av.textContent = 'Ya tenés una obra con ese nombre.'; return; }
      var an = copia(), z = { id: o ? o.id : 'o' + Date.now().toString(36), eta: (o && o.eta) || '', m2: (o && o.m2) || 0, nom: n, dir: iD.value.trim(), bar: iB.value.trim() }; uso(o ? 'obra_asignar' : 'obra_crear'); OB.l = o ? OB.l.map(function (y) { return y.id === o.id ? z : y; }) : OB.l.concat(z);
      L.forEach(function (y) { if (y[1].checked) asignar(y[0].n, z.id); else if (obraDe(y[0].x) === z.id) asignar(y[0].n, ''); }); mandar(an, z.id);
    });
    mostrar(c.d); return c.d;
  }
  function borrar(id) { OB.l = OB.l.filter(function (y) { return y.id !== id; }); for (var n in OB.a) if (OB.a[n] === id) delete OB.a[n]; }
  // Unir dos obras que son la misma: todo pasa a la que se elige y la otra se borra. Lo que la primera no tenía cargado (barrio, dirección, superficie) lo toma de la otra (Jesús, 30/12)
  function unir(id, con_) {
    var o = obra(id), c = capa('uni-t', 'Unir obras', 'Las compras, los envíos y los datos de las dos quedan en una sola.'), f = c.f, fs = el('fieldset', 'sol__arts'), s, su = el('p', 'aco__baj'), av = el('p', 'sol__aviso'), b = el('button', 'btn btn--negro sol__ir', 'Unir las dos'), q = 0; b.type = 'submit'; av.hidden = true; av.setAttribute('role', 'alert');
    s = opciones(el('select'), otras(id).map(function (y) { return [y.id, y.nom]; })); if (con_) s.value = con_; f.appendChild(con_ ? el('span') : caja('Unir ' + o.nom + ' con', s));
    fs.appendChild(el('legend', null, 'Con qué nombre queda')); f.appendChild(fs); f.appendChild(su); f.appendChild(av); f.appendChild(b);
    function pinta() {
      Array.prototype.slice.call(fs.querySelectorAll('label')).forEach(function (x) { x.remove(); }); var m = 0;
      [o, obra(s.value)].forEach(function (y, i) { var l = el('label', 'sol__pap'), k = el('input'), t = el('span', null, y.nom), w = tot(vista(y.id)); m += w.t; t.appendChild(el('small', null, w.nf === 1 ? '1 factura' : w.nf + ' facturas')); k.type = 'radio'; k.name = 'queda'; k.value = y.id; k.checked = !i; l.appendChild(k); l.appendChild(t); l.appendChild(el('b', null, pesos(w.t))); fs.appendChild(l); }); su.textContent = 'Total de las dos: ' + pesos(m) + '.';
    }
    pinta(); s.addEventListener('change', pinta);
    f.onsubmit = function (e) {
      e.preventDefault(); var k = fs.querySelector('input:checked').value, x = k === o.id ? s.value : o.id, a = obra(k), z = obra(x), an = copia(), n; uso('obra_asignar'); b.disabled = true;
      if (!a.dir && !a.bar) { a.dir = z.dir || ''; a.bar = z.bar || ''; } if (!a.m2) a.m2 = z.m2 || 0; if (!a.eta) a.eta = z.eta || '';
      for (n in OB.a) if (OB.a[n] === x) OB.a[n] = k; (OB.env || []).forEach(function (y) { if (y.o === x) y.o = k; }); borrar(x); V = k;
      guardarObras(an, function () { c.d.close(); }, function (m) { b.disabled = false; av.hidden = false; av.textContent = m; });
    };
    mostrar(c.d); return c.d;
  }
  // Dos obras que parecen la misma: se avisa y se unen con un toque. «No son la misma» queda anotado en el equipo
  var DISNO = 'doncoco-obras-distintas';
  function verIguales() {
    var no = [], i, j, R = null; try { no = JSON.parse(localStorage.getItem(DISNO) || '[]'); } catch (e) {}
    for (i = 0; i < OB.l.length && !R; i++) for (j = i + 1; j < OB.l.length && !R; j++) if (no.indexOf(OB.l[i].id + OB.l[j].id) < 0 && misma(OB.l[i], OB.l[j]) && (!V || V === OB.l[i].id || V === OB.l[j].id)) R = [OB.l[i], OB.l[j]];
    if (!R) return null; var s = el('section', 'igu'), a = el('div', 'lug__a'); s.appendChild(el('h3', null, 'Estas dos obras parecen la misma')); s.appendChild(el('p', null, '«' + R[0].nom + '» y «' + R[1].nom + '»'));
    a.appendChild(boton('btn btn--negro btn--chico btn--sin-flecha', 'Unirlas', function () { unir(R[0].id, R[1].id); })); a.appendChild(boton('res__cam', 'Son distintas', function () { no.push(R[0].id + R[1].id); try { localStorage.setItem(DISNO, JSON.stringify(no.slice(-60))); } catch (e) {} redibujar(); })); s.appendChild(a); return s;
  }
  // Repartir lo que no tiene obra: se tildan varias, se elige la obra y pasan juntas; la lista queda abierta con las que faltan (Jesús, 26/12)
  // Con «de», lo mismo pero desde una obra: pasa sus compras a otra o las saca (Jesús, 30/12)
  function otras(de) { return OB.l.filter(function (o) { return o.id !== de; }); }
  function repartir(de) {
    if (!OB.l.length) return editar(); var c = capa('rep-t', de ? 'Pasar compras a otra obra' : 'Asignar facturas', de ? 'Hoy están en ' + obra(de).nom + '. Tildá cuáles y elegí a qué obra van. Sus remitos y notas de crédito van solos con cada una.' : 'Tildá las facturas, elegí la obra y pasalas todas juntas. Sus remitos y notas de crédito van solos con cada una.'), f = c.f, z = el('div', 'rep-z'), av = el('p', 'sol__aviso'), OT = otras(de), ult = de ? (OT.filter(function (q) { return misma(q, obra(de)); })[0] || OT[0] || { id: '+' }).id : V || OB.l[0].id; av.setAttribute('role', 'status'); av.hidden = true; f.appendChild(av); f.appendChild(z);
    function decir(t, mal) { av.hidden = !t; av.textContent = t || ''; av.classList.toggle('sol__aviso--ok', !mal); }
    function pinta() {
      var P = de ? papeles(T).filter(function (p) { return !p.hija && obraDe(p.x) === de; }) : sueltos(), L = []; z.textContent = ''; if (!P.length) { z.appendChild(el('p', 'aco__baj', de ? 'No quedan compras en ' + obra(de).nom + '.' : 'Todas tus facturas ya tienen obra.')); if (de) z.appendChild(boton('btn btn--linea sol__ir btn--sin-flecha', 'Borrar esa obra vacía', function () { var an = copia(); borrar(de); V = ''; guardarObras(an, function () { c.d.close(); }, function (m) { decir(m, true); }); })); z.appendChild(boton('btn btn--negro sol__ir', 'Listo', function () { c.d.close(); })); return; }
      var fs = el('fieldset', 'sol__arts'), s = opciones(el('select'), otras(de).map(function (o) { return [o.id, o.nom]; }).concat([['+', 'Nueva obra…']], de ? [['-', 'Sin obra']] : [])), su = el('p', 'sol__suma'), b = el('button', 'btn btn--negro sol__ir'), pie = el('div', 'rep-pie'); b.type = 'submit'; su.setAttribute('role', 'status'); if (obra(ult)) s.value = ult;
      function van() { return L.filter(function (y) { return y[1].checked; }).map(function (y) { return y[0]; }); }
      function sumar() { var v = van(), t = 0; v.forEach(function (p) { t += conNotas(p); }); su.textContent = v.length ? (v.length === 1 ? '1 marcada: ' : v.length + ' marcadas: ') + pesos(t) : 'Todavía no marcaste ninguna.'; b.disabled = !v.length; b.textContent = s.value === '+' ? 'Crear la obra con estas' : s.value === '-' ? 'Dejarlas sin obra' : 'Pasar a ' + obra(s.value).nom; }
      fs.appendChild(el('legend', null, (P.length === 1 ? '1 comprobante' : P.length + ' comprobantes') + (de ? ' en esta obra' : ' sin obra'))); filas(fs, P, L, function () { return false; }, function () { return true; }, function () { decir(''); sumar(); }); z.appendChild(fs);
      pie.appendChild(caja(de ? 'Pasar a' : 'Obra', s)); pie.appendChild(su); pie.appendChild(b); z.appendChild(pie); s.addEventListener('change', function () { ult = s.value; sumar(); }); sumar();
      f.onsubmit = function (e) {
        e.preventDefault(); var v = van(), id = s.value; if (!v.length) return;
        if (id === '+') { c.d.close(); setTimeout(function () { var d = editar(); Array.prototype.forEach.call(d.querySelectorAll('.sol__pap'), function (l) { if (v.some(function (p) { return p.n === l.dataset.n; })) l.querySelector('input').click(); }); }, 60); return; }
        uso('obra_asignar'); var an = copia(); v.forEach(function (p) { asignar(p.n, id === '-' ? '' : id); }); b.disabled = true;
        guardarObras(an, function () { pinta(); decir(id === '-' ? (v.length === 1 ? 'Quedó 1 comprobante sin obra.' : 'Quedaron ' + v.length + ' comprobantes sin obra.') : (v.length === 1 ? 'Pasó 1 comprobante a ' : 'Pasaron ' + v.length + ' comprobantes a ') + obra(id).nom + '.'); c.d.scrollTop = 0; }, function (m) { b.disabled = false; decir(m, true); });
      };
    }
    pinta(); mostrar(c.d); return c.d;
  }
  // Un lugar de entrega: sus facturas vienen tildadas; se confirma y pasan a la obra que ya tiene ese lugar o a una nueva
  function porLugar(g) {
    var nom = dirLinda(g.l), c = capa('lug-t', nom, 'Según tus remitos, estas compras se entregaron acá. Destildá las que no van.' + (g.v.length ? ' También figura como ' + junto(g.v.map(function (q) { return '«' + dirLinda(q) + '»'; })) + '.' : '')), f = c.f, L = [], fs = el('fieldset', 'sol__arts'), s = opciones(el('select'), OB.l.map(function (o) { return [o.id, o.nom]; }).concat([['+', 'Nueva obra…']])), i = el('input'), cn, av = el('p', 'sol__aviso'), su = el('p', 'sol__suma'), b = el('button', 'btn btn--negro sol__ir'), pie = el('div', 'rep-pie');
    fs.appendChild(el('legend', null, g.p.length === 1 ? '1 factura' : g.p.length + ' facturas')); filas(fs, g.p, L, function () { return true; }, function () { return true; }, function () { sumar(); }); f.appendChild(fs);
    s.value = g.obra || '+'; i.value = nom.slice(0, 60); i.maxLength = 60; i.autocomplete = 'off'; cn = caja('Nombre de la obra', i); b.type = 'submit'; su.setAttribute('role', 'status'); av.hidden = true; av.setAttribute('role', 'alert');
    if (OB.l.length) pie.appendChild(caja('Obra', s)); pie.appendChild(cn); pie.appendChild(su); pie.appendChild(av); pie.appendChild(b); f.appendChild(pie);
    function van() { return L.filter(function (y) { return y[1].checked; }).map(function (y) { return y[0]; }); }
    function sumar() { var v = van(), t = 0, n = s.value === '+'; v.forEach(function (p) { t += conNotas(p); }); cn.hidden = !n; i.required = n; su.textContent = v.length ? (v.length === 1 ? '1 marcada: ' : v.length + ' marcadas: ') + pesos(t) : 'Todavía no marcaste ninguna.'; b.disabled = !v.length; b.textContent = n ? 'Crear la obra' : 'Pasar a ' + obra(s.value).nom; }
    s.addEventListener('change', sumar); sumar();
    f.onsubmit = function (e) {
      e.preventDefault(); var v = van(), id = s.value, n = i.value.trim(); if (!v.length) return; if (id === '+') { if (!n) return; if (OB.l.some(function (y) { return nor(y.nom) === nor(n); })) { av.hidden = false; av.textContent = 'Ya tenés una obra con ese nombre. Elegila arriba o cambiale el nombre.'; return; } }
      var an = copia(); if (id === '+') { id = 'o' + Date.now().toString(36); OB.l = OB.l.concat({ id: id, nom: n, dir: nom, bar: '', eta: '', m2: 0 }); } uso('obra_lugar'); v.forEach(function (p) { asignar(p.n, id); }); b.disabled = true; guardarObras(an, function () { c.d.close(); }, function (m) { b.disabled = false; av.hidden = false; av.textContent = m; });
    };
    mostrar(c.d); return c.d;
  }
  var LUGNO = 'doncoco-lugar-no', LUGT = false;
  function verLugares() {
    var G = lugares(), no = []; try { no = JSON.parse(localStorage.getItem(LUGNO) || '[]'); } catch (e) {} G = G.filter(function (g) { return no.indexOf(partes(g.l).join(' ')) < 0; }); if (!G.length) return null;
    var s = el('section', 'lug'), u = el('ul'); s.appendChild(el('h3', null, 'Ordená tus compras por lugar de entrega')); s.appendChild(el('p', null, 'Según el domicilio de tus remitos. Revisá y asigná cada compra a su obra.'));
    G.forEach(function (g, i) {
      var li = el('li'), t = el('div'), a = el('div', 'lug__a'), m = 0, b = boton('btn btn--negro btn--chico btn--sin-flecha', 'Revisar', function () { porLugar(g); }), x = boton('res__cam', 'No es una obra', function () { no.push(partes(g.l).join(' ')); try { localStorage.setItem(LUGNO, JSON.stringify(no.slice(-60))); } catch (e) {} redibujar(); });
      g.p.forEach(function (p) { m += conNotas(p); }); t.appendChild(el('b', null, dirLinda(g.l))); t.appendChild(el('small', null, (g.p.length === 1 ? '1 factura' : g.p.length + ' facturas') + ', ' + pesos(m) + (g.obra ? '. Va con ' + obra(g.obra).nom : ''))); b.setAttribute('aria-label', 'Revisar las compras de ' + dirLinda(g.l)); x.setAttribute('aria-label', dirLinda(g.l) + ' no es una obra'); a.appendChild(b); a.appendChild(x); li.appendChild(t); li.appendChild(a); u.appendChild(li); li.hidden = i > 4 && !LUGT;
    });
    s.appendChild(u); if (G.length > 5 && !LUGT) { var vm = boton('res__cam lug__mas', 'Ver ' + (G.length - 5) + ' más', function () { LUGT = true; Array.prototype.forEach.call(u.children, function (y) { y.hidden = false; }); vm.remove(); }); s.appendChild(vm); } if (T.entf) s.appendChild(el('p', 'aco__baj', 'Todavía estamos leyendo ' + (T.entf === 1 ? '1 remito' : T.entf + ' remitos') + '. En unos minutos puede aparecer algo más.')); return s;
  }
  // El selector de cada factura en «Tus compras»
  function selector(n) {
    var l = el('label', 'obra__asig'), s = el('select'); l.appendChild(el('span', null, 'Obra')); l.appendChild(s); s.setAttribute('aria-label', 'Obra de la factura ' + corto(n));
    function llenar() { s.textContent = ''; opciones(s, [['', 'Sin obra']].concat(OB.l.map(function (o) { return [o.id, o.nom]; }), [['+', 'Nueva obra…']])); s.value = OB.a[n] || ''; l.hidden = !OB.l.length; } llenar(); document.addEventListener('doncoco-obras', llenar);
    s.addEventListener('change', function () { if (s.value === '+') { llenar(); var d = editar(); Array.prototype.forEach.call(d.querySelectorAll('.sol__pap'), function (p) { if (p.dataset.n === n) p.querySelector('input').click(); }); return; } uso('obra_asignar'); var an = copia(); asignar(n, s.value); guardarObras(an, null, function (m) { l.appendChild(el('small', 'res__debe', m)); }); }); return l;
  }

  /* ---------- en qué gastaste: barras que se tocan, por rubro, artículo, obra o mes (Jesús, 25/12) ----------
     El detalle de cada factura llega de a tandas (/c/detalle). El rubro sale del catálogo de la web por código; si no está, por el nombre. */
  var DETA = null, FALTAN = 0, DEST = '', PEDIDO = null, TRAE = null, RUB = null, CON = { por: '', que: 'plata', ord: 'mayor', fil: [], todo: false };
  var POR = [['rubro', 'Rubro'], ['articulo', 'Artículo'], ['obra', 'Obra'], ['mes', 'Mes']];
  var ADIVINA = [[/flete|envio|acarreo/, 'Fletes'], [/cement|ladrill|bloque|\bcal\b|plasticor|arena|ripio|vigueta|bovedilla|hormig/, 'Obra gruesa'], [/hierro|\badn\b|malla|chapa|perfil|alambre|clavo|estribo/, 'Hierros y chapas'], [/placa|montante|solera|durlock|masilla/, 'Construcción en seco'], [/cable|lampara|llave de luz|toma|termica|disyuntor|corrugado|led\b/, 'Electricidad e iluminación'], [/\bgas\b/, 'Gas'], [/tanque|bomba|biodigestor|cisterna/, 'Tanques, bombas y agua'], [/grifer|canilla|monocomando/, 'Griferías'], [/inodoro|bidet|bacha|lavatorio|deposito|vanitory/, 'Sanitarios y baño'], [/cano|codo|\btee\b|cupla|desague|termofusion|sifon|canaleta/, 'Plomería y canaletas'], [/latex|pintura|esmalte|membrana|enduido|rodillo|pincel|fijador/, 'Pinturas y membranas'], [/ceramic|porcel|pastina|pegamento|zocalo/, 'Pisos y revestimientos'], [/puerta|ventana|marco|cielorraso/, 'Aberturas, pisos y cielorrasos']];
  function rubroDe(c, n) { if (/^SER/.test(c)) return 'Fletes'; if (RUB && RUB[c]) return RUB[c]; n = nor(n); var x = ADIVINA.filter(function (y) { return y[0].test(n); })[0]; return x ? x[1] : 'Otros'; }
  function traerDetalle() {
    if (PEDIDO || !TRAE) return PEDIDO || Promise.resolve(); DEST = 'carga'; var v = 0;
    function tanda() { return TRAE().then(function (r) { if (!T) return; DETA = r.det || {}; FALTAN = r.faltan || 0; if (r.ent) { T.ent = r.ent; T.entf = r.entf || 0; } var K = r.org || {}; notas().forEach(function (y) { if (!y.o && K[y.n]) y.o = K[y.n]; }); DEST = r.faltan ? 'carga' : r.mal ? 'parcial' : 'listo'; if (r.faltan && ++v < 25) { avisar(); return tanda(); } if (r.faltan) DEST = 'parcial'; }); }
    var cat = window.DONCOCO_BUSCAR ? window.DONCOCO_BUSCAR.cargar().then(function () { var C = window.DONCOCO_CATALOGO, g = {}; RUB = {}; if (!C) return; C.RUBROS.forEach(function (x) { x.grupos.forEach(function (y) { g[y] = x.nombre; }); }); [window.DONCOCO_BLACKCOCO, window.DONCOCO_MOSTRADOR].forEach(function (B) { ((B && B.marcas) || []).forEach(function (m) { (m.productos || []).forEach(function (p) { if (p.codigo && g[p.grupo]) RUB[p.codigo] = g[p.grupo]; }); }); }); }).catch(function () {}) : Promise.resolve();
    PEDIDO = cat.then(tanda).catch(function () { DEST = DETA ? 'parcial' : 'mal'; }).then(avisar); return PEDIDO;
  }
  function leyendo() { var n = Object.keys(DETA || {}).length; return 'Leyendo tus facturas' + (FALTAN ? ': van ' + n + ' de ' + (n + FALTAN) : '') + '. Los números pueden subir.'; }
  function avisar() { document.dispatchEvent(new Event('doncoco-detalle')); }
  // PalJet no siempre manda la unidad: si el nombre dice «X MT», «X KG» o «X M3», es esa
  function unidad(y) { var u = String(y[3] || '').toLowerCase(), m = u ? null : /^x (mts?|metros?|kgs?|kilos?|m3|mt3|lts?|litros?)\b/.exec(nor(y[1])); return m ? (/^(mt3|m3)/.test(m[1]) ? 'm³' : /^m/.test(m[1]) ? 'metro' : /^k/.test(m[1]) ? 'kg' : 'litros') : /^viaje/.test(nor(y[1])) ? 'viaje' : u; }
  function renglones(desde) {
    var o = []; D.compras.forEach(function (x) { if (desde && x.f < desde) return; var l = DETA && DETA[x.n], base = { f: x.n, d: x.f, mes: x.f.slice(0, 7), obra: nomObra(x) || 'Sin obra' };
      function mas(a, r, c, u, p, k) { var z = { cod: k || '' }; for (var k in base) z[k] = base[k]; z.articulo = a; z.rubro = r; z.c = c; z.u = u; z.p = p; o.push(z); }
      if (l) l.forEach(function (y) { mas(lindo(y[1]), rubroDe(y[0], y[1]), y[2], unidad(y), y[4], y[0]); }); else mas('', '', 0, '', x.m); }); return o;
  }
  function agruparPor(R, por, que, ord) {
    var G = {}, l = []; R.forEach(function (x) { var k = x[por]; if (!k) return; var g = G[k]; if (!g) l.push(g = G[k] = { k: k, p: 0, c: 0, F: {}, u: {} }); g.p += x.p; g.c += x.c; g.F[x.f] = 1; if (x.u) g.u[x.u] = 1; });
    l.forEach(function (g) { g.v = Object.keys(g.F).length; var u = Object.keys(g.u); g.un = u.length === 1 ? u[0] : ''; g.n = por === 'mes' ? MES[+g.k.slice(5) - 1].replace(/^./, function (c) { return c.toUpperCase(); }) + ' ' + g.k.slice(0, 4) : g.k; g.x = que === 'plata' ? g.p : que === 'cantidad' ? g.c : g.v; });
    return l.sort(ord === 'nombre' ? function (a, b) { return por === 'mes' ? (a.k < b.k ? -1 : 1) : a.n.localeCompare(b.n, 'es'); } : ord === 'menor' ? function (a, b) { return a.x - b.x || b.p - a.p; } : function (a, b) { return b.x - a.x || b.p - a.p; });
  }
  function cuantos(c, u) { u = u === 'unidad' || u === 'unid' || !u ? (c === 1 ? 'unidad' : 'unidades') : u === 'metro' || u === 'viaje' ? u + (c === 1 ? '' : 's') : u; return num(c) + ' ' + u; }
  function filtrados(R) { return R.filter(function (x) { return CON.fil.every(function (f) { return x[f[0]] === f[1]; }); }); }
  function verConsumos(desde) {
    var s = el('section', 'aco con'), cab = el('div', 'con__cab'), mi = el('div', 'con__mi'), g = el('div', 'con__l'), nota = el('p', 'aco__baj'), opo = POR.filter(function (x) { return x[0] !== 'obra' || (!V && OB.l.length); }); s.id = 'consumos'; s.appendChild(el('h3', 'obra__h3', 'En qué gastaste')); s.appendChild(cab); s.appendChild(mi); s.appendChild(g); s.appendChild(nota); g.setAttribute('aria-live', 'polite');
    if (!opo.some(function (x) { return x[0] === CON.por; })) CON.por = 'rubro'; CON.fil = CON.fil.filter(function (f) { return f[0] !== 'obra' || !V; });
    function grupo(tit, l, k) { var d = el('div', 'con__g'); d.setAttribute('role', 'group'); d.setAttribute('aria-label', tit); d.appendChild(el('span', null, tit)); l.forEach(function (x) { var b = boton('obra__chip', x[1], function () { uso('consumo'); CON[k] = x[0]; if (k === 'por') { CON.todo = false; CON.ord = x[0] === 'mes' ? 'nombre' : CON.ord === 'nombre' ? 'mayor' : CON.ord; if (x[0] !== 'articulo' && CON.que === 'cantidad') CON.que = 'plata'; } pintar(k); }); b.dataset.k = k + x[0]; b.setAttribute('aria-pressed', String(CON[k] === x[0])); d.appendChild(b); }); return d; }
    function pintar(foco) {
      cab.textContent = mi.textContent = g.textContent = nota.textContent = ''; var sinDet = !DETA && CON.por !== 'mes' && CON.por !== 'obra';
      cab.appendChild(grupo('Ver por', opo, 'por')); cab.appendChild(grupo('Medir en', [['plata', 'Plata']].concat(CON.por === 'articulo' ? [['cantidad', 'Cantidad']] : [], [['veces', 'Compras']]), 'que')); cab.appendChild(grupo('Ordenar', [['mayor', 'Mayor a menor'], ['menor', 'Menor a mayor'], ['nombre', CON.por === 'mes' ? 'Por fecha' : 'A a Z']], 'ord'));
      CON.fil.forEach(function (f, i) { var b = boton('con__f', f[2] + ' · quitar', function () { CON.fil.splice(i, 1); CON.por = f[0]; CON.ord = f[0] === 'mes' ? 'nombre' : 'mayor'; if (CON.que === 'cantidad' && f[0] !== 'articulo') CON.que = 'plata'; pintar('por'); }); mi.appendChild(b); });
      if (sinDet) { g.appendChild(el('p', 'aco__baj', DEST === 'mal' ? 'Ahora no pudimos leer el detalle de tus facturas. Mirá por mes o probá en unos minutos.' : 'Leyendo tus facturas…')); if (DEST === 'mal') { PEDIDO = null; } }
      else {
        var R = filtrados(renglones(desde)), l = agruparPor(R, CON.por, CON.que, CON.ord), mx = Math.max.apply(null, l.map(function (x) { return x.x; }).concat(0)) || 1, to = l.reduce(function (a, x) { return a + x.p; }, 0) || 1, ve = CON.todo ? l : l.slice(0, 8);
        if (!l.length) g.appendChild(el('p', 'aco__baj', DEST === 'carga' ? 'Leyendo tus facturas…' : R.length && DEST === 'parcial' ? 'El detalle de estas facturas no se pudo leer ahora. Probá en unos minutos, o mirá por mes.' : 'No hay compras para mostrar en este período.'));
        ve.forEach(function (x) {
          var b = boton('con__r', null, function () { uso('consumo'); CON.fil = CON.fil.filter(function (f) { return f[0] !== CON.por; }).concat([[CON.por, x.k, x.n]]); var ya = CON.fil.map(function (f) { return f[0]; }), sig = ['articulo', 'mes', 'rubro', 'obra'].filter(function (q) { return ya.indexOf(q) < 0 && opo.some(function (y) { return y[0] === q; }); })[0]; if (!sig) { CON.fil.pop(); return; } CON.por = sig; CON.ord = sig === 'mes' ? 'nombre' : 'mayor'; if (sig !== 'articulo' && CON.que === 'cantidad') CON.que = 'plata'; CON.todo = false; pintar('por'); });
          var t = el('span', 'obra__barra'), i = el('i'); i.style.setProperty('--w', Math.max(1, x.x / mx * 100).toFixed(1) + '%'); t.appendChild(i); b.appendChild(el('span', 'con__n', x.n)); b.appendChild(el('b', null, CON.que === 'plata' ? pesos(x.p) : CON.que === 'cantidad' ? cuantos(x.c, x.un) : x.v + (x.v === 1 ? ' compra' : ' compras'))); b.appendChild(t);
          b.appendChild(el('small', null, [CON.que === 'plata' ? Math.round(x.p / to * 100) + '% del total' : pesos(x.p), CON.que === 'veces' ? '' : x.v + (x.v === 1 ? ' compra' : ' compras'), CON.por === 'articulo' && CON.que !== 'cantidad' ? cuantos(x.c, x.un) : ''].filter(Boolean).join(' · '))); g.appendChild(b);
        });
        if (l.length > ve.length) g.appendChild(boton('btn btn--linea btn--sin-flecha', 'Ver los ' + l.length, function () { CON.todo = true; pintar(); }));
        nota.textContent = (DEST === 'carga' && (CON.por === 'rubro' || CON.por === 'articulo') ? leyendo() + ' ' : DEST === 'parcial' && (CON.por === 'rubro' || CON.por === 'articulo') ? 'Algunas facturas no se pudieron leer ahora y no están en este gráfico. ' : '') + 'Tocá una barra para ver qué hay adentro. Son facturas con IVA, sin restar las notas de crédito.';
      }
      if (foco) { var z = cab.querySelector('[data-k="' + foco + CON[foco] + '"]'); if (z) z.focus({ preventScroll: true }); }
    }
    pintar(); document.addEventListener('doncoco-detalle', function oir() { if (!s.isConnected) { document.removeEventListener('doncoco-detalle', oir); return; } pintar(); });
    if (!DETA && !PEDIDO) { if (window.IntersectionObserver) { var io = new IntersectionObserver(function (v) { if (v[0].isIntersecting) { io.disconnect(); traerDetalle(); } }, { rootMargin: '400px' }); io.observe(s); } else traerDetalle(); }
    return s;
  }

  /* ---------- comparar cantidades entre obras (Jesús, 26/12/2026): «esto es muy útil para usar las mismas cantidades en otro proyecto de dúplex» ----------
     Lo comprado menos lo devuelto, por material. El cemento y la cal se suman en kilos aunque cambie la marca o la bolsa.
     Con la superficie de cada obra se ve cuánto llevó por m² y se calcula para una obra de otro tamaño. */
  var CMP = { ids: null, r: '', q: '', todo: false }, KM2 = 'doncoco-m2';
  function kilos(n) { var m = /(\d+(?:[.,]\d+)?) ?kgs?\b/.exec(n); return m ? +m[1].replace(',', '.') : 0; }
  function nomArt(y) { var e = delCatalogo(y[0]); return e ? e.p.nombre + (e.p.detalle ? ' · ' + e.p.detalle : '') : lindo(y[1]).replace(/^X (mt|kg|m3) (.)/i, function (a, b, c) { return c.toUpperCase(); }); }
  function material(y) {
    var n = nor(y[1]).replace(/^x \d+ ?kg (bolsa )?/, ''), k = kilos(nor(y[1])), g = !k ? '' : /^cemento (bolsa|portland|x|cpc|cpf|loma|holcim|avellaneda|minetti)\b/.test(n) ? 'Cemento' : /^(bolsa )?cal (hidrat|viva|aerea|comun)/.test(n) ? 'Cal' : '';
    return g ? { k: g, n: g, u: 'kg', c: y[2] * k, kg: k } : { k: y[0] || n, n: nomArt(y), u: unidad(y), c: y[2], kg: 0 };
  }
  // id de la obra, o '' para toda la cuenta. a = por artículo (para pedir), m = por material (para comparar)
  function llevo(id) {
    var A = {}, M = {}, v = vista(id);
    function va(n, sg) { ((DETA && DETA[n]) || []).forEach(function (y) {
      var r = rubroDe(y[0] || '', y[1]); if (r === 'Fletes' || !(y[2] > 0)) return; var z = material(y), k = y[0] || nor(y[1]), a = A[k] = A[k] || { y: y, r: r, c: 0 }, m = M[z.k] = M[z.k] || { k: z.k, n: z.n, u: z.u, r: r, c: 0, p: 0, b: {} };
      a.c += sg * y[2]; m.c += sg * z.c; m.p += sg * y[4]; if (z.kg) m.b[z.kg] = (m.b[z.kg] || 0) + sg * y[2]; }); }
    v.compras.forEach(function (x) { va(x.n, 1); }); (v.nca || []).forEach(function (x) { if (x.t === 'NC') va('NC ' + x.n, -1); });
    [A, M].forEach(function (G) { for (var k in G) { G[k].c = Math.round(G[k].c * 1000) / 1000; if (G[k].c <= 0) delete G[k]; } }); return { a: A, m: M, id: id };
  }
  function medidas() { try { return JSON.parse(localStorage.getItem(KM2)) || {}; } catch (e) { return {}; } }
  function m2De(id) { var o = obra(id); return o ? +o.m2 || 0 : +medidas()[T.cod] || 0; }
  function ponerM2(id, v, mal) {
    v = v > 0 && v < 1e5 ? Math.round(v * 100) / 100 : 0; if (v === m2De(id)) return; if (!id) { var x = medidas(); x[T.cod] = v; try { localStorage.setItem(KM2, JSON.stringify(x)); } catch (e) {} return; }
    var an = copia(); OB.l = OB.l.map(function (o) { if (o.id !== id) return o; var z = {}; for (var k in o) z[k] = o[k]; z.m2 = v; return z; });
    GUARDA({ l: OB.l, a: OB.a, ven: OB.ven || '', env: OB.env || [] }).then(function (r) { if (r && r.obras) OB = r.obras; }, function (e) { OB = JSON.parse(an); mal((e && e.message) || 'No se pudo guardar. Probá de nuevo.'); });
  }
  function nomCol(id) { var o = obra(id); return o ? o.nom : (T.parte ? 'Tus compras con factura electrónica' : 'Todas tus compras'); }
  function bolsas(m) { var l = Object.keys(m.b).filter(function (k) { return m.b[k] > 0; }); return l.map(function (k) { return num(Math.round(m.b[k] * 100) / 100) + (m.b[k] === 1 ? ' bolsa' : ' bolsas') + ' de ' + num(k) + ' kg'; }).join(' y '); }
  function columnas() {
    if (V) { if (!CMP.ids || CMP.ids.indexOf(V) < 0) CMP.ids = [V]; } else if (!CMP.ids) CMP.ids = OB.l.slice(0, 2).map(function (o) { return o.id; });
    CMP.ids = CMP.ids.filter(function (i) { return obra(i); }); return CMP.ids.length ? CMP.ids : [''];
  }
  function filasCmp(C, r, q) {
    var G = {}, l = []; C.forEach(function (c, i) { for (var k in c.m) { var m = c.m[k]; if (!G[k]) l.push(G[k] = { k: k, n: m.n, u: m.u, r: m.r, p: 0, v: [] }); G[k].v[i] = m; G[k].p += m.p; } }); q = nor(q).trim().split(/\s+/).filter(Boolean);
    return l.filter(function (x) { var n = nor(x.n + ' ' + x.r); return q.length ? q.every(function (w) { return n.indexOf(w) >= 0; }) : !r || x.r === r; }).sort(function (a, b) { return b.p - a.p; });
  }
  function verComparar() {
    var s = el('section', 'aco cmp'), sel = el('div', 'obra__chips'), sup = el('div', 'cmp__sup'), fil = el('div', 'cmp__fil'), w = el('div', 'pap__w cmp__w'), nota = el('p', 'aco__baj'), bot = el('div', 'cmp__bot'), C = [], ya = null; s.id = 'comparar'; w.setAttribute('aria-live', 'polite');
    s.appendChild(el('h3', 'obra__h3', 'Compará cantidades')); s.appendChild(el('p', 'aco__baj', OB.l.length > 1 ? 'Cuánto material llevó cada obra, ya restado lo que devolviste. Elegí hasta tres.' : OB.l.length ? 'Cuánto material llevó esta obra, ya restado lo que devolviste. Con otra obra cargada las ves lado a lado.' : 'Cuánto material llevás comprado, ya restado lo que devolviste. Si creás una obra por cada casa, las ves lado a lado.'));
    s.appendChild(sel); s.appendChild(sup); s.appendChild(fil); s.appendChild(w); s.appendChild(nota); s.appendChild(bot);
    var iq = el('input'), rs = el('select'); iq.type = 'search'; iq.placeholder = 'Ej.: cemento'; iq.value = CMP.q; iq.setAttribute('enterkeyhint', 'search'); fil.appendChild(caja('Buscar un material', iq)); fil.appendChild(caja('Rubro', rs));
    iq.addEventListener('input', function () { if (!CMP.q && iq.value) uso('comparar'); CMP.q = iq.value; CMP.todo = false; tabla_(); }); rs.addEventListener('change', function () { uso('comparar'); CMP.r = rs.value; CMP.q = iq.value = ''; CMP.todo = false; tabla_(); });
    function todo() {
      var ids = columnas(); C = DETA ? ids.map(llevo) : []; sel.textContent = bot.textContent = '';
      if (OB.l.length > 1) { sel.setAttribute('role', 'group'); sel.setAttribute('aria-label', 'Obras para comparar'); OB.l.forEach(function (o) { var si = ids.indexOf(o.id) >= 0, b = boton('obra__chip', o.nom, function () { uso('comparar'); if (si) { if (ids.length < 2 || o.id === V) return; CMP.ids = ids.filter(function (i) { return i !== o.id; }); } else CMP.ids = ids.concat(o.id).slice(-3); if (V && CMP.ids.indexOf(V) < 0) CMP.ids[0] = V; todo(); var z = sel.querySelector('[data-o="' + o.id + '"]'); if (z) z.focus({ preventScroll: true }); }); b.dataset.o = o.id; b.setAttribute('aria-pressed', String(si)); sel.appendChild(b); }); }
      if (ya !== ids.join()) { sup.textContent = ''; ya = ids.join(); ids.forEach(function (id) { var i = el('input'), e = el('small', 'res__debe'); i.type = 'number'; i.min = '0'; i.step = 'any'; i.inputMode = 'decimal'; i.placeholder = 'Ej.: 120'; i.value = m2De(id) || ''; i.addEventListener('change', function () { e.textContent = ''; ponerM2(id, +i.value, function (m) { e.textContent = m; }); tabla_(); }); var c = caja(id ? 'm² de ' + nomCol(id) : 'm² construidos (opcional)', i); c.appendChild(e); sup.appendChild(c); }); }
      var R = {}; C.forEach(function (c) { for (var k in c.m) R[c.m[k].r] = (R[c.m[k].r] || 0) + c.m[k].p; }); var l = Object.keys(R).sort(function (a, b) { return R[b] - R[a]; }); if (CMP.r && l.indexOf(CMP.r) < 0) CMP.r = ''; if (!CMP.v && l.indexOf('Obra gruesa') >= 0) { CMP.r = 'Obra gruesa'; CMP.v = 1; } rs.textContent = ''; opciones(rs, [['', 'Todos los rubros']].concat(l.map(function (x) { return [x, x]; }))); rs.value = CMP.r;
      if (l.length) { bot.appendChild(boton('btn btn--negro btn--sin-flecha', 'Usar estas cantidades', function () { usar(C); })); bot.appendChild(boton('btn btn--linea btn--sin-flecha', C.length > 1 ? 'Bajar la comparación' : 'Bajar las cantidades', function () { bajarCmp(C); })); } fil.hidden = !l.length; tabla_();
    }
    function tabla_() {
      w.textContent = nota.textContent = ''; if (!DETA) { w.appendChild(el('p', 'aco__baj', DEST === 'mal' ? 'Ahora no pudimos leer el detalle de tus facturas. Probá en unos minutos.' : 'Leyendo tus facturas…')); return; }
      var F = filasCmp(C, CMP.r, CMP.q), ve = CMP.todo ? F : F.slice(0, 10), dif = C.length === 2, S = C.map(function (c) { return m2De(c.id); }), porM = S.every(Boolean);
      if (!F.length) { w.appendChild(el('p', 'aco__baj', CMP.q ? 'No encontramos «' + CMP.q + '» en estas compras.' : DEST === 'carga' ? 'Leyendo tus facturas…' : 'Todavía no hay materiales para comparar.')); }
      else {
        var t = el('table', 'pap cmp__t'), h = el('tr'), th = el('thead'), tb = el('tbody'); t.dataset.c = C.length; ['Material'].concat(C.map(function (c) { return C.length === 1 && !c.id ? 'Cantidad' : nomCol(c.id); }), dif ? ['Diferencia'] : []).forEach(function (x, i) { var c = el('th', i ? 'mov__n' : '', x); c.scope = 'col'; h.appendChild(c); }); th.appendChild(h); t.appendChild(th);
        ve.forEach(function (f) {
          var r = el('tr'), n = el('th', null, f.n); n.scope = 'row'; r.appendChild(n);
          C.forEach(function (c, i) { var m = f.v[i], d = el('td', 'mov__n'); d.dataset.l = C.length === 1 && !c.id ? '' : nomCol(c.id); var q = el('span'); q.appendChild(el('b', null, m ? cuantos(Math.round(m.c * 100) / 100, m.u) : '—')); if (m && bolsas(m)) q.appendChild(el('small', null, bolsas(m))); if (m && S[i]) q.appendChild(el('small', null, porMetro(m, S[i]))); d.appendChild(q); r.appendChild(d); });
          if (dif) { var a = f.v[0], b = f.v[1], d = el('td', 'mov__n cmp__d'), x = a && b ? (porM ? b.c / S[1] / (a.c / S[0]) : b.c / a.c) - 1 : null, p = x === null ? 0 : Math.round(x * 100); d.dataset.l = 'Diferencia'; d.appendChild(el('span', null, x === null ? (a ? 'Solo en la primera' : 'Solo en la segunda') : p ? (p > 0 ? '+' : '−') + Math.abs(p) + '%' : 'Igual')); r.appendChild(d); } tb.appendChild(r);
        }); t.appendChild(tb); w.appendChild(t); if (F.length > ve.length) w.appendChild(boton('btn btn--linea btn--sin-flecha', 'Ver los ' + F.length, function () { CMP.todo = true; tabla_(); }));
      }
      var viejas = C.some(function (c) { return c.id && vista(c.id).compras.some(function (x) { return x.arch; }); });
      nota.textContent = [DEST === 'carga' ? leyendo() : DEST === 'parcial' ? 'Algunas facturas no se pudieron leer ahora y no están sumadas.' : '', dif && F.length ? 'La diferencia es de ' + nomCol(C[1].id) + ' contra ' + nomCol(C[0].id) + (porM ? ', por m².' : '. Con los m² de las dos, compara por m².') : '', viejas ? 'Las facturas de más de 12 meses no están sumadas.' : '', 'Son materiales comprados acá en los últimos 12 meses.'].filter(Boolean).join(' ');
    }
    todo(); document.addEventListener('doncoco-detalle', function oir() { if (!s.isConnected) { document.removeEventListener('doncoco-detalle', oir); return; } todo(); }); return s;
  }
  function porMetro(m, s) { var x = m.c / s; return num(x >= 10 ? Math.round(x * 10) / 10 : Math.round(x * 100) / 100 || Math.round(x * 1000) / 1000) + (m.u === 'kg' ? ' kg' : m.u === 'metro' ? ' m' : m.u && m.u !== 'unidad' && m.u !== 'unid' ? ' ' + m.u + (m.u === 'viaje' ? 's' : '') : '') + ' por m²'; }
  function bajarCmp(C) {
    uso('comparar_excel'); var S = C.map(function (c) { return m2De(c.id); }), cols = [['Rubro', 28, 'txt'], ['Material', 48, 'txt'], ['Unidad', 12, 'txt']]; C.forEach(function (c, i) { cols.push([C.length === 1 && !c.id ? 'Cantidad' : nomCol(c.id), 20, 'num']); if (S[i]) cols.push(['Por m² (' + num(S[i]) + ' m²)', 16, 'num']); });
    var B = [], F = filasCmp(C, '', '').sort(function (a, b) { return a.r.localeCompare(b.r, 'es') || b.p - a.p; }).map(function (f) { var l = [f.r, f.n, f.u || 'unidad']; C.forEach(function (c, i) { var m = f.v[i]; l.push(m ? m.c : ''); if (S[i]) l.push(m ? Math.round(m.c / S[i] * 1000) / 1000 : ''); }); return l; });
    C.forEach(function (c) { for (var k in c.a) { var x = c.a[k]; B.push([nomCol(c.id), x.r, x.y[0] || '', lindo(x.y[1]), x.c, unidad(x.y) || 'unidad']); } });
    var u = URL.createObjectURL(empaquetar([['Materiales', tabla('Cantidades por material', cols, F, 'No hay materiales.', 'FFE500')], ['Por artículo', tabla('Cantidades por artículo', [['Obra', 28, 'txt'], ['Rubro', 28, 'txt'], ['Código', 12, 'txt'], ['Artículo', 48, 'txt'], ['Cantidad', 13, 'num'], ['Unidad', 12, 'txt']], B, 'No hay artículos.', '141414')]])), a = el('a');
    a.href = u; a.download = 'Cantidades de materiales - Don Coco - ' + hoy() + '.xlsx'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
  }
  // Las mismas cantidades para otra obra: por m² si se sabe la superficie, o por cantidad de casas iguales
  function usar(C) {
    uso('usar_cantidades'); var c = capa('usa-t', 'Usar estas cantidades', 'Partimos de lo que ya compraste. Ajustá lo que haga falta y sumalo al carrito, con los precios de hoy.'), f = c.f, L = [], sb = opciones(el('select'), C.map(function (x, i) { return [String(i), nomCol(x.id)]; })), sr = el('select'), iF = el('input'), cF = caja('', iF), g = el('div'), su = el('p', 'sol__suma'), b = el('button', 'btn btn--amarillo sol__ir', 'Sumar al carrito');
    if (C.length > 1) f.appendChild(caja('Partir de', sb)); f.appendChild(caja('Materiales', sr)); f.appendChild(cF); f.appendChild(g); su.setAttribute('aria-live', 'polite'); b.type = 'submit'; f.appendChild(su); f.appendChild(b); f.appendChild(el('p', 'sol__pie', 'Es una referencia de tu obra anterior. Las cantidades de losa y estructura las define el profesional.')); iF.type = 'number'; iF.min = '0'; iF.step = 'any'; iF.inputMode = 'decimal';
    function base() { return C[+sb.value || 0]; } function factor() { var s = m2De(base().id), v = +iF.value; return v > 0 ? (s ? v / s : v) : 0; }
    function van() { return L.filter(function (l) { return l.ck.checked && +l.ca.value > 0; }); }
    function sumar() { var v = van(), t = 0, sin = 0; v.forEach(function (l) { if (l.pr) t += l.pr * Math.round(+l.ca.value); else sin++; }); su.textContent = !v.length ? '' : t ? v.length + (v.length === 1 ? ' artículo. ' : ' artículos. ') + 'Total de contado hoy: ' + pesos(t) + (sin ? ', más lo que te confirma el vendedor' : '') : 'El precio te lo confirma el vendedor'; b.disabled = !v.length; }
    function empezar() { var x = base(), R = {}, s = m2De(x.id), an = sr.value; for (var k in x.a) R[x.a[k].r] = 1; var l = Object.keys(R).sort(function (a, b) { return a.localeCompare(b, 'es'); }); sr.textContent = ''; opciones(sr, [['', 'Todos los rubros']].concat(l.map(function (y) { return [y, y]; }))); sr.value = R[an] ? an : R[CMP.r] ? CMP.r : ''; cF.firstChild.textContent = s ? 'm² de la obra nueva' : 'Cuántas casas iguales vas a hacer'; iF.value = s || 1; listar(); }
    function listar() { g.textContent = ''; L = []; var x = base(), l = []; for (var k in x.a) if (!sr.value || x.a[k].r === sr.value) l.push(x.a[k]); l.sort(function (a, b) { return b.c * (b.y[4] / b.y[2]) - a.c * (a.y[4] / a.y[2]); }).forEach(function (z) { var r = renglon(g, z.y, z.c * (factor() || 1), sumar); r.c = z.c; L.push(r); }); sumar(); }
    sb.addEventListener('change', empezar); sr.addEventListener('change', listar); iF.addEventListener('input', function () { var k = factor(); if (!k) return; L.forEach(function (l) { l.ca.value = Math.max(1, Math.ceil(l.c * k - 1e-6)); }); sumar(); });
    f.addEventListener('submit', function (e) { e.preventDefault(); if (!window.DONCOCO_CARRITO) return; alCarrito(van()); c.d.close(); setTimeout(window.DONCOCO_CARRITO.abrir, 60); });
    empezar(); mostrar(c.d); return c.d;
  }

  /* ---------- acopio: vence por factura ----------
     Se muestra una sola fecha, la más corta que puede tener la boleta (3 meses). Jesús, 26/12. */
  function masMeses(f, m) { var p = f.split('-'), d = new Date(Date.UTC(+p[0], +p[1] - 1 + m, 1)), u = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate(); d.setUTCDate(Math.min(+p[2], u)); return d.toISOString().slice(0, 10); }
  function dias(f) { return Math.round((Date.parse(f) - Date.parse(hoy())) / 864e5); }
  function origenes() { var o = []; (D.pend || []).forEach(function (x) { var l = x.ori || [{ d: x.fac || (x.mov && x.mov[0].d), f: x.f || (x.mov && x.mov[0].f), s: x.cant }]; l.forEach(function (y) { o.push({ n: x.n, u: x.u, d: y.d, f: y.f, s: y.s }); }); }); return o; }
  function acopios() {
    var G = {}, o = []; origenes().forEach(function (x) { if (!x.d || !x.f) return; if (!G[x.d]) o.push(G[x.d] = { d: x.d, f: x.f, s: masMeses(x.f, 3), arts: [] }); G[x.d].arts.push((x.s == null ? '' : num(x.s) + ' ') + lindo(x.n)); });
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
    [0, 1].forEach(function (z) { var f = z ? 4 : 0; e('txt' + z, 0, 0, f, 1, W); e('pesos' + z, 164, 0, f, 1, D1); e('num' + z, 165, 0, f, 1, D1); e('fecha' + z, 166, 0, f, 1, C1); e('debe' + z, 164, 5, f, 1, D1); e('favor' + z, 164, 6, f, 1, D1); e('usd' + z, 167, 0, f, 1, D1); });
    e('tottxt', 0, 3, 5, 2, I1); e('totpesos', 164, 3, 5, 2, D1); e('totnum', 165, 3, 5, 2, D1); e('totusd', 167, 3, 5, 2, D1); e('sec', 0, 3, 0, 2, I1); e('nota', 0, 4, 0, 0, ' horizontal="left" indent="1" wrapText="1"'); e('fechaizq', 166, 0, 0, 1, I1); e('dec0', 4, 0, 0, 1, D1);
  })();
  // celda: [valor, estilo]; el valor es texto, número, {f:'AAAA-MM-DD'} o {s: fórmula, v: valor}
  function celda(c, r, i) {
    if (c && typeof c[0] === 'string') c = [corto(c[0])].concat(c.slice(1));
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
    F.push(cols.map(function (c) { return [c[0], 'cab' + ({ debe: 'pesos', favor: 'pesos', usd: 'pesos' }[c[2]] || c[2])]; }));
    datos.forEach(function (f, r) { F.push(f.map(function (v, i) { var k = cols[i][2]; if (k === 'debe' && !v) k = 'pesos'; if (typeof v === 'string') k = 'txt'; return [v, k + r % 2]; })); al[d0 + r] = Math.max.apply(null, f.map(function (v, i) { return typeof v === 'string' && v.length > cols[i][1] - 3 ? Math.ceil(v.length / (cols[i][1] - 3)) : 1; })) * 15 + 6; });
    var unir = ['A1:' + u + '1', 'A2:' + u + '2'];
    if (!datos.length) { F.push([[vacio, 'nota']]); unir.push('A5:' + u + '5'); }
    else if (cols.some(function (c) { return c[3]; })) F.push(cols.map(function (c, i) { return c[3] ? [{ s: 'SUM(' + col(i) + d0 + ':' + col(i) + d1 + ')', v: datos.reduce(function (s, f) { return s + (f[i] || 0); }, 0) }, c[2] === 'usd' ? 'totusd' : 'totpesos'] : [i ? '' : 'Total', 'tottxt']; }));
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
      [[V ? 'Total de la obra' : 'Total', 'tottxt'], [{ s: 'SUM(B' + r0 + ':B' + (r0 + 2) + ')', v: Q.t }, 'totpesos']], [['En dólares, al oficial del día de cada compra', 'txt0'], enUsd(C) ? [{ s: 'SUM(Compras!H5:H' + u1 + ')', v: enUsd(C) }, 'usd0'] : ['', 'txt0']], [['Falta pagar', 'txt0'], [C.length ? { s: 'SUM(Compras!F5:F' + u1 + ')', v: Q.debe } : 0, Q.debe ? 'debe0' : 'pesos0']], [['A favor para usar', 'txt0'], [D.cocos, 'favor0']], [['Artículos por retirar', 'txt0'], [(D.pend || []).length, 'num0']], [], [['Mes', 'cabtxt'], ['Facturado', 'cabpesos']]);
    var m0 = R.length + 1; ks.forEach(function (k) { R.push([[MES[+k.slice(5) - 1].replace(/^./, function (c) { return c.toUpperCase(); }) + ' ' + k.slice(0, 4), 'txt0'], [PM[k], 'pesos0']]); }); var m1 = R.length;
    R.push([['Total', 'tottxt'], [ks.length ? { s: 'SUM(B' + m0 + ':B' + m1 + ')', v: Q.f } : 0, 'totpesos']], [], [['Los montos incluyen IVA. Es un resumen para tu control: no reemplaza a la factura.', 'nota'], ['', 'nota']]);
    var al = { 1: 34, 2: 22, 3: 8 }; al[m0 - 1] = 26; al[R.length] = 34;
    H.push(['Resumen', hoja(R, { anchos: [44, 30], altos: al, unir: ['A1:B1', 'A2:B2', 'A' + R.length + ':B' + R.length], barras: ks.length ? 'B' + m0 + ':B' + m1 : '', color: 'FFE500', primera: 1 })]);
    if (haob) H.push(['Obras', tabla('Total por obra', [['Obra', 36, 'txt'], ['Comprobantes', 15, 'num'], ['Facturas', 17, 'pesos', 1], ['Notas de débito', 17, 'pesos', 1], ['Notas de crédito', 17, 'pesos', 1], ['Total', 18, 'pesos', 1], ['Falta pagar', 17, 'debe', 1]], porObra().map(function (y) { return [y.nom, y.q.nf + y.q.nn, y.q.f, y.q.d, -y.q.c, y.q.t, y.q.debe]; }), '', 'E30613')]);
    H.push(['Compras', tabla(V ? 'Comprobantes de la obra' : 'Tus compras', [['Fecha', 14, 'fecha'], ['Comprobante', 24, 'txt'], ['Tipo', 20, 'txt'], ['Obra', 28, 'txt'], ['Importe', 18, 'pesos', 1], ['Falta pagar', 18, 'debe', 1], ['Dólar del día', 14, 'pesos'], ['Importe en US$', 17, 'usd', 1]], C.map(function (p) { var q = dolarDe(p); return [{ f: p.f }, p.n, p.t, nomObra(p.x) || 'Sin obra', p.m, p.debe, q || '', q ? Math.round(p.m / q * 100) / 100 : '']; }), 'No hay comprobantes.', '141414')]);
    if (T.cc && !V) H.push(['Cuenta corriente', tabla('Cuenta corriente' + (T.cc.lim ? ' · límite ' + pesos(T.cc.lim) : ''), [['Comprobante', 24, 'txt'], ['Tipo', 20, 'txt'], ['Fecha', 14, 'fecha'], ['Vence', 14, 'fecha'], ['Estado', 20, 'txt'], ['Falta pagar', 18, 'debe', 1]], impagas().map(function (p) { return [p.n, p.t, { f: p.f }, { f: p.v }, plazo(p.v)[0], p.debe]; }), 'No tenés facturas sin pagar.', 'E30613')]);
    if (crs().length) H.push(['Contrarreembolsos', tabla('Boletas a contrarreembolso', [['Factura', 24, 'txt'], ['Fecha', 14, 'fecha'], ['N.º de CR', 14, 'txt'], ['Estado', 26, 'txt'], ['Importe', 18, 'pesos', 1]], crs().map(function (x) { return [x.n, { f: x.f }, x.vale || '', x.est === 'debe' ? 'Falta pagar' : 'A confirmar con tu vendedor', x.m]; }), '', '141414')]);
    if (DETA) H.push(['Consumos', tabla('En qué gastaste', [['Rubro', 30, 'txt'], ['Artículo', 48, 'txt'], ['Cantidad', 13, 'num'], ['Unidad', 12, 'txt'], ['Compras', 12, 'num'], ['Importe', 18, 'pesos', 1]], consumoExcel(), 'No hay detalle para mostrar.', 'FFE500')]);
    H.push(['Por retirar', tabla('Lo que te falta retirar', [['Artículo', 48, 'txt'], ['Cantidad', 14, 'num'], ['Unidad', 12, 'txt'], ['Factura', 24, 'txt'], ['Fecha', 14, 'fecha']], origenes().map(function (x) { return [lindo(x.n), x.s == null ? 'Consultá' : x.s, String(x.u || '').toLowerCase(), x.d || '', x.f ? { f: x.f } : '']; }), D.pend === null ? 'Ahora no se pudo consultar.' : 'No tenés nada por retirar.', '141414')]);
    H.push(['Acopio', tabla('Vencimiento de tu acopio', [['Factura', 22, 'txt'], ['Fecha', 13, 'fecha'], ['Material', 44, 'txt'], ['Sin costo, por lo menos hasta', 20, 'fecha']], A.map(function (x) { return [x.d, { f: x.f }, x.arts.join('; '), { f: x.s }]; }), 'No tenés material en acopio.', 'E30613')]);
    var M = []; (D.pend || []).forEach(function (x) { (x.mov || []).forEach(function (m) { M.push([{ f: m.f }, lindo(x.n), m.q, m.d, m.c, m.s]); }); });
    H.push(['Retiros y entregas', tabla('Retiros y entregas', [['Fecha', 14, 'fecha'], ['Artículo', 46, 'txt'], ['Movimiento', 20, 'txt'], ['Comprobante', 24, 'txt'], ['Cantidad', 13, 'num'], ['Queda', 13, 'num']], M, 'No hay movimientos para mostrar.', '141414')]);
    H.push(['Notas de crédito', tabla('Notas de crédito a tu favor', [['Fecha', 14, 'fecha'], ['Nota de crédito', 26, 'txt'], ['Saldo a favor', 20, 'favor', 1]], D.nc.map(function (x) { return [{ f: x.f }, x.n, x.s]; }), 'No tenés notas de crédito con saldo.', '1F7A3A')]);
    var F = renglonesPlanilla(); if (F.length) H.push(['Datos', hojaDatos(F)]);
    return empaquetar(H);
  }
  function empaquetar(H) {
    var X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>', S = 'http://schemas.openxmlformats.org/', O = 'application/vnd.openxmlformats-officedocument.spreadsheetml.';
    function fu(t, c, n) { return '<font>' + (n ? '<b/>' : '') + '<sz val="' + t + '"/><color rgb="FF' + c + '"/><name val="Calibri"/></font>'; } function fo(c) { return '<fill><patternFill patternType="solid"><fgColor rgb="FF' + c + '"/><bgColor indexed="64"/></patternFill></fill>'; }
    var fuentes = [fu(11, '141414'), fu(18, 'FFE500', 1), fu(11, 'FFFFFF', 1), fu(11, '141414', 1), fu(10, '45413C'), fu(11, 'B8000F', 1), fu(11, '1F7A3A', 1), fu(10, 'FFFFFF')], fondos = ['<fill><patternFill patternType="none"/></fill>', '<fill><patternFill patternType="gray125"/></fill>', fo('141414'), fo('45413C'), fo('F6F3EC'), fo('EAE4D8')];
    var bordes = ['<border><left/><right/><top/><bottom/><diagonal/></border>', '<border><left/><right/><top/><bottom style="thin"><color rgb="FFDDD6CA"/></bottom><diagonal/></border>', '<border><left/><right/><top/><bottom style="medium"><color rgb="FF141414"/></bottom><diagonal/></border>'];
    return zip([['[Content_Types].xml', X + '<Types xmlns="' + S + 'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="' + O + 'sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="' + O + 'styles+xml"/>' + H.map(function (h, i) { return '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="' + O + 'worksheet+xml"/>'; }).join('') + '</Types>'],
      ['_rels/.rels', X + '<Relationships xmlns="' + S + 'package/2006/relationships"><Relationship Id="rId1" Type="' + S + 'officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
      ['xl/workbook.xml', X + '<workbook xmlns="' + S + 'spreadsheetml/2006/main" xmlns:r="' + S + 'officeDocument/2006/relationships"><sheets>' + H.map(function (h, i) { return '<sheet name="' + h[0] + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>'; }).join('') + '</sheets></workbook>'],
      ['xl/_rels/workbook.xml.rels', X + '<Relationships xmlns="' + S + 'package/2006/relationships">' + H.map(function (h, i) { return '<Relationship Id="rId' + (i + 1) + '" Type="' + S + 'officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>'; }).join('') + '<Relationship Id="rId99" Type="' + S + 'officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
      ['xl/styles.xml', X + '<styleSheet xmlns="' + S + 'spreadsheetml/2006/main"><numFmts count="4"><numFmt numFmtId="167" formatCode="&quot;US$&quot; #,##0.00;-&quot;US$&quot; #,##0.00"/><numFmt numFmtId="164" formatCode="&quot;$&quot;#,##0;-&quot;$&quot;#,##0"/><numFmt numFmtId="165" formatCode="#,##0.###"/><numFmt numFmtId="166" formatCode="dd/mm/yyyy"/></numFmts><fonts count="' + fuentes.length + '">' + fuentes.join('') + '</fonts><fills count="' + fondos.length + '">' + fondos.join('') + '</fills><borders count="3">' + bordes.join('') + '</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="' + XFS.length + '">' + XFS.join('') + '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>']]
      .concat(H.map(function (h, i) { return ['xl/worksheets/sheet' + (i + 1) + '.xml', h[1]]; })));
  }
  function consumoExcel() { var G = {}, l = []; renglones('').forEach(function (x) { if (!x.articulo) return; var k = x.rubro + '|' + x.articulo + '|' + x.u, g = G[k]; if (!g) l.push(g = G[k] = { x: x, c: 0, p: 0, F: {} }); g.c += x.c; g.p += x.p; g.F[x.f] = 1; }); return l.sort(function (a, b) { return b.p - a.p; }).map(function (g) { return [g.x.rubro, g.x.articulo, Math.round(g.c * 1000) / 1000, g.x.u, Object.keys(g.F).length, g.p]; }); }
  function porObra() { var l = OB.l.map(function (o) { return { id: o.id, nom: o.nom, q: tot(vista(o.id)) }; }), v = { compras: T.compras.filter(function (x) { return !obraDe(x); }), nca: notas().filter(function (x) { return !obraDe(x); }) }; if (v.compras.length + v.nca.length) l.push({ id: '', nom: 'Sin obra', q: tot(v) }); return l; }
  /* ---------- hoja «Datos» de la planilla ----------
     Una tabla plana: los títulos en la fila 1, un renglón por artículo, sin totales ni celdas combinadas. No lleva el nombre ni el N.º del cliente. */
  var COLUMNAS = [['Fecha', 13, 'fecha', 'Fecha del comprobante'], ['Comprobante', 24, 'txt', 'Número de la factura o nota'], ['Tipo', 18, 'txt', 'Factura, Nota de crédito o Nota de débito'], ['Factura original', 24, 'txt', 'En las notas: la factura que corrigen'], ['Obra', 26, 'txt', 'Obra a la que se asignó'], ['Dirección de la obra', 30, 'txt', 'Dirección y barrio de la obra'],
    ['Código', 12, 'txt', 'Código del artículo en Don Coco'], ['Rubro', 24, 'txt', 'Rubro del material'], ['Artículo', 46, 'txt', 'Descripción del artículo'], ['Cantidad', 12, 'num', 'Cantidad comprada'], ['Unidad', 12, 'txt', 'Unidad de la cantidad'], ['Precio unitario', 19, 'dec', 'Precio por unidad en pesos, con IVA y descuentos'], ['Importe', 17, 'dec', 'Importe del renglón en pesos, con IVA. Las notas de crédito van en negativo'], ['Dólar oficial', 14, 'dec', 'Dólar oficial del Banco Central del día de la compra'], ['Importe en US$', 15, 'dec', 'importe_ars dividido dolar_oficial']];
  function renglonesPlanilla() {
    var o = [], por = {}; renglones('').forEach(function (x) { (por[x.f] = por[x.f] || []).push(x); }); function r2(n) { return Math.round(n * 100) / 100; }
    papeles(D).forEach(function (p) {
      var ob = obra(obraDe(p.x)), q = dolarDe(p), base = [{ f: p.f }, p.n, p.t, (p.x && p.x.o) || '', ob ? ob.nom : '', ob ? [ob.dir, ob.bar].filter(Boolean).join(', ') : ''];
      var L = p.t === 'Factura' ? por[p.n] || [] : []; if (!L.length || !L[0].articulo) L = [{ articulo: p.t === 'Factura' ? 'Factura sin detalle de artículos' : p.t, rubro: p.t === 'Factura' ? 'Sin detalle' : p.t, c: '', u: '', p: p.m, cod: '' }];
      L.forEach(function (x) { o.push(base.concat([x.cod, x.rubro, x.articulo, x.c === '' ? '' : Math.round(x.c * 1000) / 1000, x.u, x.c ? r2(x.p / x.c) : '', r2(x.p), q || '', q ? r2(x.p / q) : ''])); });
    }); return o;
  }
  function hojaDatos(F) {
    var A = [COLUMNAS.map(function (c) { return [c[0], 'cabtxt']; })].concat(F.map(function (f) { return f.map(function (v, i) { return [v, v === '' ? 'txt0' : COLUMNAS[i][2] === 'dec' ? 'dec0' : COLUMNAS[i][2] + '0']; }); }));
    return hoja(A, { anchos: COLUMNAS.map(function (c) { return c[1]; }), fija: 1, filtro: 'A1:' + col(COLUMNAS.length - 1) + (F.length + 1), color: '141414', ancha: 1 });
  }
  // Jesús, 27/12: un solo botón, «Descargar planilla». Si el detalle todavía se está leyendo, lo espera.
  function planilla(e) { var b = e && e.currentTarget, x = b && b.textContent; if (b) { b.disabled = true; b.textContent = 'Preparando…'; } function fin() { excel(); if (b) { b.disabled = false; b.textContent = x; } } traerDetalle().then(fin, fin); }
  function excel() { var u = URL.createObjectURL(libro()), a = el('a'); a.href = u; a.download = (V ? obra(V).nom.replace(/[^\wáéíóúüñÁÉÍÓÚÜÑ .-]/g, '').trim() || 'Obra' : 'Mis compras') + ' - Don Coco - ' + hoy() + '.xlsx'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); uso('excel'); }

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
      var t = ['Hola Don Coco, quiero pedir un cambio o una devolución.', '', 'Cliente: ' + D.nom + ' (N.º ' + D.cod + ')', 'Factura: ' + (c ? corto(c.n) + ' del ' + fecha(c.f) + (nomObra(c) ? ' (obra ' + nomObra(c) + ')' : '') : 'de una compra anterior'), 'Artículo: ' + iA.value.trim(), 'Cantidad: ' + iC.value, 'Qué pasó: ' + sM.value, 'Prefiero: ' + sQ.value.charAt(0).toLowerCase() + sQ.value.slice(1)].concat(tD.value.trim() ? ['Detalle: ' + tD.value.trim()] : [], ['', 'Te mando fotos por acá si hacen falta. Pedido hecho desde Mi cuenta.']).join('\n');
      uso('cambio'); window.open('https://wa.me/' + linea() + '?text=' + encodeURIComponent(t), '_blank', 'noopener'); d.close();
    });
    d.appendChild(f); d.addEventListener('close', function () { d.remove(); }); document.body.appendChild(d); if (window.DONCOCO_CAPA) window.DONCOCO_CAPA.abrir(d); else d.showModal(); return d;
  }

  /* ---------- repetir una compra: los mismos artículos, al precio de hoy (26/12) ---------- */
  var XCOD = null, XN = 0;
  function delCatalogo(cod) { var B = window.DONCOCO_BLACKCOCO, M = (B && B.marcas) || [], n = M.reduce(function (a, m) { return a + (m.productos || []).length; }, 0); if (!XCOD || XN !== n) { XCOD = {}; XN = n; M.forEach(function (m) { (m.productos || []).forEach(function (p) { if (p.codigo && !XCOD[p.codigo]) XCOD[p.codigo] = { p: p, m: m }; }); }); } return (cod && XCOD[cod]) || null; }
  function renglon(g, y, cant, sumar) {
    var e = delCatalogo(y[0]), CT = window.DONCOCO_CATALOGO, pr = e && CT ? CT.precioDe(e.p, e.m) : null, n = e && e.p.conf ? 0 : pr ? pr.n : 0, li = el('div', 'rep'), la = el('label', 'rep__a'), ck = el('input'), t = el('span'), ca = el('input', 'rep__c'), nom = e ? e.p.nombre + (e.p.detalle ? ' · ' + e.p.detalle : '') : lindo(y[1]);
    ck.type = 'checkbox'; ck.checked = true; ca.type = 'number'; ca.min = '1'; ca.max = '9999'; ca.inputMode = 'numeric'; ca.value = Math.max(1, Math.ceil(cant - 1e-6)); ca.setAttribute('aria-label', 'Cantidad de ' + nom);
    t.appendChild(document.createTextNode(nom)); t.appendChild(el('small', null, n ? pesos(n) + ' de contado' + (e.p.stock === 0 ? '. Sin stock, consultá' : '') : 'Precio a confirmar'));
    la.appendChild(ck); la.appendChild(t); li.appendChild(la); li.appendChild(ca); g.appendChild(li);
    ck.addEventListener('change', sumar); ca.addEventListener('input', sumar); return { y: y, e: e, pr: n, lista: n ? pr.lista : 0, nom: nom, ck: ck, ca: ca };
  }
  function alCarrito(l) {
    var C = window.DONCOCO_CARRITO, CT = window.DONCOCO_CATALOGO;
    l.forEach(function (l) { var p = l.e && l.e.p; C.agregar(p ? { codigo: p.codigo, nombre: p.nombre, detalle: p.detalle, marca: CT.marcaVisible(l.e.m), precio: l.pr, lista: l.lista, club: l.pr ? p.club : 0, iva: CT.ivaDe(p), foto: p.foto ? 'assets/img/black-coco/' + (p.corte || p.foto) : '' } : { codigo: l.y[0] || nor(l.nom), nombre: l.nom, precio: 0 }, Math.round(+l.ca.value)); });
  }
  function repetir(fac) {
    var d = el('dialog', 'sol'), f = el('form', 'sol__form'), x = el('button', 'sol__x', 'Cerrar'), h = el('h2', null, 'Repetir pedido'), c = D.compras.filter(function (y) { return y.n === fac; })[0], g = el('div'), L = [];
    x.type = 'button'; x.addEventListener('click', function () { d.close(); }); h.id = 'rep-t'; d.setAttribute('aria-labelledby', 'rep-t'); g.setAttribute('aria-live', 'polite');
    f.appendChild(x); f.appendChild(h); f.appendChild(el('p', 'ent__baj', 'Factura ' + fac + (c ? ' del ' + fecha(c.f) : '') + '. Elegí qué volver a pedir y cuánto. Los precios son los de hoy.')); g.appendChild(el('p', null, 'Leyendo la factura…')); f.appendChild(g);
    var su = el('p', 'sol__suma'), b = el('button', 'btn btn--amarillo sol__ir', 'Sumar al carrito'), pie = el('p', 'sol__pie', 'Se suma a tu carrito. Ahí elegís entrega y pago antes de mandarlo.'); b.type = 'submit'; b.disabled = true; su.setAttribute('aria-live', 'polite'); f.appendChild(su); f.appendChild(b); f.appendChild(pie);
    function van() { return L.filter(function (l) { return l.ck.checked && +l.ca.value > 0; }); }
    function sumar() { var v = van(), t = 0, sin = 0; v.forEach(function (l) { if (l.pr) t += l.pr * Math.round(+l.ca.value); else sin++; }); su.textContent = !v.length ? '' : t ? 'Total de contado hoy: ' + pesos(t) + (sin ? ', más lo que te confirma el vendedor' : '') : 'El precio te lo confirma el vendedor'; b.disabled = !v.length; }
    function mostrar() {
      if (!d.isConnected) return; g.textContent = ''; var l = DETA && DETA[fac];
      l = (l || []).filter(function (y) { return !/^SER/.test(y[0] || '') && rubroDe(y[0] || '', y[1]) !== 'Fletes' && y[2] > 0; });
      if (!l.length) { g.appendChild(el('p', null, DETA && DETA[fac] ? 'Esta factura no tiene artículos para repetir.' : 'Ahora no pudimos leer esta factura. Probá en unos minutos o pedísela a tu vendedor.')); return; }
      l.forEach(function (y) { L.push(renglon(g, y, y[2], sumar)); }); sumar();
    }
    f.addEventListener('submit', function (ev) {
      ev.preventDefault(); var C = window.DONCOCO_CARRITO; if (!C) return;
      alCarrito(van());
      uso('repetir'); d.close(); setTimeout(C.abrir, 60);
    });
    d.appendChild(f); d.addEventListener('close', function () { d.remove(); }); document.body.appendChild(d); if (window.DONCOCO_CAPA) window.DONCOCO_CAPA.abrir(d); else d.showModal();
    Promise.all([traerDetalle(), window.DONCOCO_BUSCAR ? window.DONCOCO_BUSCAR.cargar().catch(function () {}) : 0]).then(mostrar, mostrar); return d;
  }

  /* ---------- pedido de envío de lo que falta retirar (Jesús, 25/12) ---------- */
  function envio(fac) {
    var F = window.DONCOCO_FLETES, U = window.DONCOCO_UBICACION, punto = null;
    var d = el('dialog', 'sol'), f = el('form', 'sol__form'), x = el('button', 'sol__x', 'Cerrar'); x.type = 'button'; x.addEventListener('click', function () { d.close(); }); d.setAttribute('aria-labelledby', 'env-t');
    var h = el('h2', null, 'Solicitud de despacho'); h.id = 'env-t'; f.appendChild(x); f.appendChild(h); f.appendChild(el('p', 'ent__baj', 'Elegís qué te llevamos y a dónde. Le llega armada a tu vendedor, que te confirma el día.'));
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
    var par = el('div', 'sol__par'); par.appendChild(caja('Fecha de despacho que preferís', iF)); par.appendChild(caja('Horario', sH)); f.appendChild(par);
    var iQ = campo({ required: true, maxLength: 80, autocomplete: 'name' }), iT = campo({ required: true, type: 'tel', maxLength: 30, inputMode: 'tel', autocomplete: 'tel', placeholder: '387 …' }); par = el('div', 'sol__par'); par.appendChild(caja('Quién recibe', iQ)); par.appendChild(caja('Teléfono', iT)); f.appendChild(par);
    var sV = opciones(el('select'), VEND); sV.value = linea(); f.appendChild(caja('Tu vendedor', sV, 'Queda guardado para la próxima.'));
    var av = el('p', 'sol__aviso'); av.hidden = true; av.setAttribute('role', 'alert'); f.appendChild(av); function aviso(t) { av.hidden = !t; av.textContent = t; }
    var b = el('button', 'btn btn--negro sol__ir', 'Mandar a mi vendedor'); b.type = 'submit'; f.appendChild(b); f.appendChild(el('p', 'sol__pie', 'Se abre WhatsApp con el pedido escrito. Entregamos dentro de las 72 horas hábiles desde que se confirma, de 8 a 18 h. Se descarga al pie del camión y tiene que recibir el titular o alguien autorizado.'));
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var S = L.filter(function (y) { return y[1].checked; }); if (P.length && !S.length) { aviso('Elegí al menos un artículo.'); return; }
      var z = zona(iB.value), pt = punto || (U && U.leer(iL.value)), ub = pt ? U.enlace(pt) : iL.value.trim(), ll = pt ? U.coordenadas(pt) : '';
      var t = ['SOLICITUD DE DESPACHO', 'Mercadería ya comprada', '', 'Cliente: ' + D.nom + ' (N.º ' + D.cod + ')'].concat(oo ? ['Obra: ' + oo.nom] : [], ['Fecha de despacho: ' + (iF.value ? fecha(iF.value) : 'lo antes posible') + (sH.value ? ', ' + sH.value : ''), '', 'Para llevar:'], tx ? [tx.value.trim()] : S.map(function (y) { return '- ' + num(y[2].value) + ' ' + lindo(y[0].n) + ' (factura ' + origenes().filter(function (q) { return q.n === y[0].n; }).map(function (q) { return corto(q.d); }).join(' y ') + ')'; }),
        ['', 'Domicilio: ' + iD.value.trim(), 'Barrio: ' + iB.value.trim()], z ? ['Zona: ' + z.n + ' (flete ' + pesos(z.flete) + ', a confirmar)'] : [], iR.value.trim() ? ['Referencia: ' + iR.value.trim()] : [], ub ? ['Ubicación: ' + ub] : [], ll ? ['Lat y long: ' + ll] : [], ['Recibe: ' + iQ.value.trim(), 'Teléfono: ' + iT.value.trim(), '', 'Hecha desde Mi cuenta.']).join('\n');
      OB.ven = sV.value; recordar(sV.value);
      window.open('https://wa.me/' + linea() + '?text=' + encodeURIComponent(t), '_blank', 'noopener'); if (S.length) anotar(S, iF.value); else guardarObras(copia()); d.close();
    });
    d.appendChild(f); d.addEventListener('close', function () { d.remove(); }); document.body.appendChild(d); if (window.DONCOCO_CAPA) window.DONCOCO_CAPA.abrir(d); else d.showModal(); return d;
  }

  /* ---------- guía: cómo se usa, paso a paso (Jesús, 25/12) ---------- */
  var PASOS = [
    ['.solapas', 'Todo en cinco solapas', 'Resumen, compras y pagos, materiales, retiros y envíos, y tus datos. Tocá una para verla.'],
    ['.obra__n', 'Tus números', 'Cuánto compraste, cuánto falta pagar, qué te queda por retirar y tus notas de crédito.'],
    ['.obra__bot', 'Pedí y descargá', 'Desde acá pedís un envío, descargás la planilla con tus compras o pedís un cambio.'],
    ['.obra__ini, .contenedor > .obra__chips', 'Tus obras', 'Creá una obra, ponele nombre y marcá sus facturas. Tocando cada nombre ves solo esa obra.'],
    ['#etapa', 'Lo que sigue', 'Elegí en qué etapa estás y te mostramos los materiales con su precio.'],
    ['.cred', 'Tu cuenta corriente', 'Lo que tenés disponible, lo que vence y tu calificación: cinco casas es la mejor.'],
    ['#consumos', 'En qué gastaste', 'Mirá tus compras por rubro, artículo, obra o mes. Ordenalas y tocá una barra para ver qué hay adentro.'],
    ['#comparar', 'Compará cantidades', 'Cuánto cemento, hierro o ladrillo llevó cada obra. Con «Usar estas cantidades» armás el pedido para la próxima.'],
    ['#acopio', 'Tu acopio', 'Lo que te queda por retirar de cada factura y hasta cuándo te lo guardamos sin costo.'],
    ['.env__sol', 'Solicitud de despacho', 'Elegí a tu vendedor y completá la solicitud. Le llega armada por WhatsApp.'],
    ['.env__est', 'Estado de mis envíos', 'Tus solicitudes y los últimos retiros, con el número de remito.'],
    ['.flota--asis, button.barra__op--wa', 'El asistente', 'Preguntale lo que quieras: «cuánto debo», «qué me falta retirar» o «total de mi obra».']];
  // Se abre sola las primeras 3 visitas de cada equipo (Jesús, 26/12). Se cuenta por equipo y no por IP: en el celular la comparten miles de personas.
  function bienvenida() {
    var K = 'doncoco-guia-veces', v = 0; try { if (sessionStorage.getItem(K)) return; v = +localStorage.getItem(K) || 0; if (v >= 3) return; localStorage.setItem(K, String(v + 1)); sessionStorage.setItem(K, '1'); } catch (e) { return; }
    setTimeout(function () { if (T && !document.querySelector('dialog[open], .asis')) guia(true); }, 1200);
  }
  function guia(sola) {
    var L = PASOS.filter(function (p) { var x = visible(p[0]); return !!x; }), i = 0, luz = el('div', 'guia__luz'), c = el('div', 'guia'), n = el('p', 'guia__n'), h = el('h2', null, ''), t = el('p', 'guia__t'), b = el('div', 'guia__b'), fin = false; if (!L.length || document.querySelector('.guia')) return; sola = sola === true; if (!sola) uso('guia_inicio'); vista_();
    c.setAttribute('role', 'dialog'); c.setAttribute('aria-label', 'Cómo se usa'); c.tabIndex = -1; t.setAttribute('aria-live', 'polite');
    var sa = boton('guia__x', 'Salir', cerrar), at = boton('btn btn--linea btn--chico btn--sin-flecha', 'Anterior', function () { i--; paso(); }), si = boton('btn btn--amarillo btn--chico btn--sin-flecha', 'Siguiente', function () { if (i === L.length - 1) { fin = true; uso('guia_fin'); return cerrar(); } i++; paso(); });
    c.appendChild(sa); c.appendChild(n); c.appendChild(h); c.appendChild(t); b.appendChild(at); b.appendChild(si); c.appendChild(b); if (sola) c.appendChild(boton('guia__no', 'Ya la conozco, no mostrar más', function () { try { localStorage.setItem('doncoco-guia-veces', '3'); } catch (e) {} cerrar(); })); document.body.appendChild(luz); document.body.appendChild(c);
    function visible(q) { return Array.prototype.filter.call(document.querySelectorAll(q), function (x) { return x.getClientRects().length || x.closest('[data-sec][hidden]'); })[0]; }
    function ubicar() { var x = visible(L[i][0]); if (!x) return; var r = x.getBoundingClientRect(); luz.style.cssText = 'left:' + (r.left - 6) + 'px;top:' + (r.top - 6) + 'px;width:' + (r.width + 12) + 'px;height:' + (r.height + 12) + 'px'; c.classList.toggle('guia--arriba', r.top > innerHeight * .5 && r.height < innerHeight * .5); }
    function paso() { var x = visible(L[i][0]); if (x) abrirDe(x); n.textContent = 'Paso ' + (i + 1) + ' de ' + L.length; h.textContent = L[i][1]; t.textContent = L[i][2]; at.hidden = !i; si.textContent = i === L.length - 1 ? 'Listo' : 'Siguiente'; if (x && getComputedStyle(x.closest('.flotan, .barra') || x).position !== 'fixed') { var y = x.getBoundingClientRect(); scrollTo({ top: scrollY + y.top - Math.max(130, Math.min(190, innerHeight * .2)), behavior: 'instant' }); }
      else if (x) { scrollTo({ top: 0, behavior: 'instant' }); setTimeout(ubicar, 350); } ubicar(); si.focus({ preventScroll: true }); }
    function tecla(e) { if (e.key === 'Escape') cerrar(); }
    function cerrar() { luz.remove(); c.remove(); removeEventListener('scroll', ubicar); removeEventListener('resize', ubicar); document.removeEventListener('keydown', tecla); if (fin) { solapa('res'); scrollTo({ top: 0, behavior: 'instant' }); } }
    addEventListener('scroll', ubicar, { passive: true }); addEventListener('resize', ubicar); document.addEventListener('keydown', tecla); paso();
  }
  function vista_() { try { localStorage.setItem('doncoco-guia', '1'); } catch (e) {} }
  function esNuevo() { try { return !localStorage.getItem('doncoco-guia'); } catch (e) { return false; } }

  /* ---------- lo que se ve en la página ---------- */
  function verAcopios() {
    var A = acopios(); if (!A.length) return null; var s = el('section', 'aco'), g = el('div', 'aco__l'); s.id = 'acopio'; s.appendChild(el('h3', 'obra__h3', 'Te falta retirar'));
    s.appendChild(el('p', 'aco__baj', 'Te guardamos el material de cada factura, sin costo, por lo menos hasta esta fecha. Tu boleta puede darte más plazo.'));
    A.forEach(function (x, i) {
      var c = el('article', 'aco__c'); if (i >= 6) c.hidden = true; c.appendChild(el('h4', null, 'Factura ' + x.d)); c.appendChild(el('p', 'aco__m', 'Del ' + fecha(x.f) + ': ' + x.arts.join('; ')));
      var dl = el('p', 'aco__f'), z = dias(x.s) < 0 ? ['Consultá el plazo', 'ojo'] : plazo(x.s); dl.appendChild(el('span', null, 'Sin costo hasta el ')); dl.appendChild(el('b', null, fecha(x.s))); dl.appendChild(el('i', 'aco__p aco__p--' + z[1], z[0])); c.appendChild(dl);
      var b = el('button', 'res__cam', 'Pedir el envío'); b.type = 'button'; b.setAttribute('aria-label', 'Pedir el envío de la factura ' + corto(x.d)); b.addEventListener('click', function () { envio(x.d); }); c.appendChild(b); g.appendChild(c);
    }); s.appendChild(g); if (A.length > 6) { var mas = boton('btn btn--linea btn--sin-flecha res__env', 'Ver las ' + A.length + ' facturas', function () { Array.prototype.forEach.call(g.children, function (c) { c.hidden = false; }); mas.remove(); }); s.appendChild(mas); } s.appendChild(el('p', 'aco__baj', 'Pasada esa fecha puede haber un recargo al retirar. Consultalo con tu vendedor.')); return s;
  }
  function boton(c, t, fn) { var b = el('button', c, t); b.type = 'button'; b.addEventListener('click', fn); return b; }
  // Quitar una boleta desde la obra, con «Deshacer» (Jesús, 30/12). Queda sin obra y sus notas salen con ella. Las de más de 12 meses piden un segundo toque: fuera de la obra pueden dejar de verse
  var QUITO = null;
  function quitar(p) {
    var id = V, er = el('small', 'res__debe'), seg = false, b = boton('res__cam pap__q', 'Quitar de la obra', function () {
      if (p.x.arch && !seg) { seg = true; b.textContent = 'Tocá de nuevo para quitarla'; er.textContent = 'Tiene más de 12 meses: fuera de la obra puede dejar de verse.'; er.hidden = false; return; }
      uso('obra_asignar'); var an = copia(); b.disabled = true; asignar(p.n, ''); QUITO = { n: p.n, id: id, t: rotulo(p) };
      guardarObras(an, function () { var x = CAJA && CAJA.querySelector('.pap__ya'); if (x) { x.focus({ preventScroll: true }); x.scrollIntoView({ block: 'center' }); } }, function (m) { QUITO = null; redibujar(); var x = document.getElementById('papeles'); if (x) x.insertBefore(el('p', 'sol__aviso', m), x.children[1] || null); });
    }); b.setAttribute('aria-label', 'Quitar de la obra: ' + rotulo(p)); er.hidden = true; var d = el('div'); d.appendChild(b); d.appendChild(er); return d;
  }
  function quitada() {
    if (!QUITO || QUITO.id !== V || obraDe({ n: QUITO.n }) === V) return null; var q = QUITO, a = el('p', 'pap__ya', q.t + ' ya no está en esta obra. '); a.tabIndex = -1; a.setAttribute('role', 'status');
    a.appendChild(boton('res__cam', 'Deshacer', function () { var an = copia(); asignar(q.n, q.id); QUITO = null; guardarObras(an, null, function () { QUITO = q; redibujar(); }); })); return a;
  }
  function verPapeles() {
    var P = papeles(D), s = el('section', 'aco'), w = el('div', 'pap__w'), t = el('table', 'pap'), h = el('tr'), th = el('thead'), tb = el('tbody'), tf = el('tfoot'), Q = tot(D); s.id = 'papeles'; s.appendChild(el('h3', 'obra__h3', 'Comprobantes')); var ya = quitada(); if (ya) s.appendChild(ya);
    if (!P.length) { s.appendChild(el('p', 'aco__baj', 'Esta obra todavía no tiene facturas.')); s.appendChild(boton('btn btn--negro btn--sin-flecha res__env', 'Elegir facturas', function () { editar(V); })); return s; }
    ['Comprobante', 'Importe', 'Falta pagar'].forEach(function (x, i) { var c = el('th', i ? 'mov__n' : '', x); c.scope = 'col'; h.appendChild(c); }); th.appendChild(h); t.appendChild(th);
    P.forEach(function (p) { var r = el('tr', p.hija ? 'pap__h' : ''), c = el('th', null, rotulo(p)); c.scope = 'row'; c.appendChild(el('small', null, fecha(p.f))); var re = p.t === 'Factura' ? remitosDe(p.n) : []; if (re.length) c.appendChild(el('small', null, (re.length > 1 ? 'Remitos ' : 'Remito ') + junto(re.map(corto)))); if (!p.hija && !(p.x.o && OB.a[p.x.o] === V)) c.appendChild(quitar(p)); r.appendChild(c); r.appendChild(el('td', 'mov__n' + (p.m < 0 ? ' pap__nc' : ''), (p.m < 0 ? '−' : '') + pesos(Math.abs(p.m)))); r.appendChild(el('td', 'mov__n' + (p.debe ? ' pap__debe' : ''), p.x.arch ? 'Consultá' : p.debe ? pesos(p.debe) : '—')); tb.appendChild(r); });
    var r = el('tr'), c = el('th', null, 'Total de la obra'); c.scope = 'row'; r.appendChild(c); r.appendChild(el('td', 'mov__n', pesos(Q.t))); r.appendChild(el('td', 'mov__n', pesos(Q.debe))); tf.appendChild(r); t.appendChild(tb); t.appendChild(tf); w.appendChild(t); s.appendChild(w);
    if (T.nca === null) s.appendChild(el('p', 'aco__baj', 'Ahora no pudimos traer las notas de crédito y débito: el total es solo de facturas. Probá en unos minutos.')); return s;
  }
  function montar(d, op) {
    op = op || {}; T = d; OB = { l: (d.obras && d.obras.l) || [], a: (d.obras && d.obras.a) || {}, ven: (d.obras && d.obras.ven) || '', env: (d.obras && d.obras.env) || [] }; ETA = ''; SEC = 'res'; recordar(OB.ven); TRAE = op.detalle || null; DETA = null; DEST = ''; PEDIDO = null; CON = { por: 'rubro', que: 'plata', ord: 'mayor', fil: [], todo: false }; CMP = { ids: null, r: '', q: '', todo: false }; GUARDA = op.guardar || function () { return Promise.resolve(null); }; V = ''; PER = '12'; D = T;
    CAJA = el('section', 'obra'); CAJA.setAttribute('aria-label', 'Tus obras'); dibujar(); return CAJA;
  }
  /* ---------- solapas (Jesús, 26/12: «no está muy clara la información, quizás habría que ordenarla mejor») ----------
     Cada bloque lleva en data-sec dónde se ve. data-todas: no se ve con una obra elegida, porque no se filtra por obra. */
  var SEC = 'res', SOL = [['res', 'Resumen'], ['com', 'Compras y pagos'], ['mat', 'Materiales'], ['env', 'Retiros y envíos'], ['dat', 'Mis datos']];
  function en(sec, x) { if (x) x.dataset.sec = sec; return x; }
  function solapas() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-sec]'), function (x) { x.hidden = x.dataset.sec.split(' ').indexOf(SEC) < 0 || (!!V && x.dataset.todas === '1'); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-junta]'), function (x) { x.hidden = !Array.prototype.some.call(x.querySelectorAll('[data-sec]'), function (y) { return !y.hidden; }); });
    Array.prototype.forEach.call(document.querySelectorAll('.solapa'), function (b) { b.setAttribute('aria-current', String(b.dataset.s === SEC)); });
  }
  function solapa(id) { SEC = id; solapas(); }
  function abrirDe(x) { var c = x.closest('[data-sec][hidden]'); if (c) solapa(c.dataset.sec.split(' ')[0]); }
  function dibujar() {
    if (!CAJA) return; CAJA.textContent = ''; var o = obra(V), k = el('div', 'contenedor'), h = el('div', 'obra__cab'), sel = opciones(el('select', 'obra__per'), [['12', 'Últimos 12 meses'], ['6', 'Últimos 6 meses'], ['3', 'Últimos 3 meses'], ['1', 'Último mes']]); sel.setAttribute('aria-label', 'Período'); sel.value = PER;
    h.appendChild(el('h2', null, 'Tu cuenta')); h.appendChild(boton('btn ' + (esNuevo() ? 'btn--amarillo' : 'btn--linea') + ' btn--sin-flecha', 'Cómo se usa', guia)); k.appendChild(h);
    var nv = el('nav', 'solapas'); nv.setAttribute('aria-label', 'Secciones de tu cuenta'); SOL.forEach(function (y) { var c = boton('solapa', y[1], function () { solapa(y[0]); if (CAJA.getBoundingClientRect().top < 0) CAJA.scrollIntoView({ block: 'start' }); }); c.dataset.s = y[0]; nv.appendChild(c); }); k.appendChild(nv);
    if (OB.l.length) { var ch = el('div', 'obra__chips'); ch.setAttribute('role', 'group'); ch.setAttribute('aria-label', 'Elegí una obra'); [{ id: '', nom: 'Todas' }].concat(OB.l).forEach(function (y) { var c = boton('obra__chip', y.nom, function () { elegir(y.id); }); c.setAttribute('aria-pressed', String(y.id === V)); ch.appendChild(c); }); ch.appendChild(boton('obra__chip obra__chip--mas', '+ Nueva obra', function () { editar(); })); k.appendChild(en('res com mat env', ch)); }
    // El servidor manda `parte` cuando la cuenta muestra solo las compras con factura electrónica; gerencia habilita a quién se le muestra todo (30/12)
    if (T.parte) { var pa = el('p', 'cta__parte', 'Acá ves tus compras con factura electrónica. Por cualquier otra compra, '); pa.appendChild(boton('res__cam', 'consultá a tu vendedor', function () { window.open('https://wa.me/' + linea() + '?text=' + encodeURIComponent('Hola Don Coco, soy ' + T.nom + ' (cliente N.º ' + T.cod + '). Quiero consultar por una compra que no veo en Mi cuenta.'), '_blank', 'noopener'); })); k.appendChild(en('res com mat ret', pa)); }
    var ig = verIguales(); if (ig) k.appendChild(en('res com', ig)); var ini = null; if (!OB.l.length) { ini = el('div', 'obra__ini'); var tx = el('div'); tx.appendChild(el('h3', null, 'Separá tus compras por obra')); tx.appendChild(el('p', null, 'Creá una obra, elegí sus facturas y ves el total de cada una, con sus notas de crédito, lo que falta pagar y lo que falta retirar.')); ini.appendChild(tx); ini.appendChild(boton('btn btn--amarillo btn--sin-flecha', 'Crear una obra', function () { editar(); })); }
    var sub = el('div', 'obra__cab obra__cab--sub'), st = el('div'); st.appendChild(el('h3', 'obra__tit', o ? o.nom : (T.parte ? 'Tus compras con factura electrónica' : 'Todas tus compras'))); if (o && (o.dir || o.bar)) st.appendChild(el('p', 'aco__baj', [o.dir, o.bar].filter(Boolean).join(', '))); sub.appendChild(st); var bs = o && el('div', 'obra__bot'); if (o) { bs.appendChild(boton('btn btn--linea btn--chico btn--sin-flecha', 'Editar obra', function () { editar(V); })); if (papeles(D).length) bs.appendChild(boton('btn btn--linea btn--chico btn--sin-flecha', 'Pasar compras a otra obra', function () { repartir(V); })); } sub.appendChild(o ? bs : sel); k.appendChild(en(o ? 'res com mat env' : 'res mat', sub));
    var g = el('div', 'obra__n tot'), m = el('div'); k.appendChild(en('res', g));
    var SL = !o && OB.l.length ? sueltos() : []; if (SL.length) { var av = el('p', 'obra__falta', (SL.length === 1 ? 'Hay 1 comprobante sin obra. ' : 'Hay ' + SL.length + ' comprobantes sin obra. ')); av.appendChild(boton('res__cam', 'Asignar', function () { repartir(); })); k.appendChild(en('res com mat', av)); }
    var LG = !o && verLugares(); if (LG) k.appendChild(en('res com', LG));
    if (o) k.appendChild(en('com', verPapeles())); k.appendChild(en('mat', m));
    function pintar() {
      var a = o ? '0' : desdeHace(+sel.value), l = entre(a), P = {}, Q = tot(D); PER = sel.value; g.textContent = ''; m.textContent = '';
      var iz = el('div', 'tot__izq'), de = el('div', 'tot__der'), total = o ? Q.t : suma(l, 'm'), base = suma(D.compras, 'm') + Q.d, pg = base ? Math.max(0, Math.min(Q.debe ? 99 : 100, Math.floor((base - Q.debe) / base * 100))) : 0;
      iz.appendChild(el('p', 'tot__rot', o ? 'Total de la obra' : 'Compraste')); iz.appendChild(el('p', 'tot__n' + (pesos(total).length > 9 ? ' tot__n--l' : ''), pesos(total))); iz.appendChild(el('p', 'tot__baj', l.length + (l.length === 1 ? ' factura' : ' facturas') + (o && Q.nn ? ' y ' + Q.nn + (Q.nn === 1 ? ' nota' : ' notas') : '')));
      var us = enUsd(o ? papeles(D) : l.map(function (x) { return { f: x.f, m: x.m, x: x }; })); if (us) { var pu = el('p', 'tot__usd'); pu.appendChild(el('b', null, usd(us))); pu.appendChild(el('span', null, 'al dólar oficial del día de cada compra')); iz.appendChild(pu); }
      if (base) { var bp = el('div', 'tot__barra'), bi = el('i'); bi.style.setProperty('--w', pg + '%'); bp.appendChild(bi); iz.appendChild(bp); iz.appendChild(el('p', 'tot__pg', Q.debe ? 'Pagaste el ' + pg + '% de lo facturado' : 'Todo pagado')); }
      var np = D.pend ? D.pend.length : 0;
      [['Falta pagar', pesos(Q.debe), Q.debe ? 'Ver facturas' : '', T.cc && !o ? 'cuenta' : o ? 'papeles' : 'compras'], ['Te falta retirar', D.pend === null ? '—' : np + (np === 1 ? ' artículo' : ' artículos'), np ? 'Ver cuáles' : '', acopios().length ? 'acopio' : 'retirar'], ['Tenés a favor', pesos(D.cocos), D.cocos ? 'Ver de dónde sale' : '', o ? 'papeles' : 'favor']].forEach(function (x) { var q = x[2] ? boton('tot__f', null, function () { irA(x[3]); }) : el('div', 'tot__f'), t = el('span'); t.appendChild(el('span', 'tot__q', x[0])); if (x[2]) t.appendChild(el('small', null, x[2])); q.appendChild(t); q.appendChild(el('b', null, x[1])); de.appendChild(q); });
      g.appendChild(iz); g.appendChild(de);
      m.textContent = ''; m.appendChild(verConsumos(o ? '' : a));
      if (D.compras.length) m.appendChild(verComparar());
    }
    sel.addEventListener('change', pintar); pintar();
    var b = el('div', 'obra__bot'); b.appendChild(boton('btn btn--amarillo btn--sin-flecha', 'Pedir un envío', function () { envio(); })); b.appendChild(boton('btn btn--negro btn--sin-flecha', 'Descargar planilla', planilla)); b.appendChild(boton('btn btn--linea btn--sin-flecha', 'Pedir un cambio', function () { cambio(); })); k.appendChild(en('res', b)); if (ini) k.appendChild(en('res', ini)); var vc = verCuenta(); if (vc) k.appendChild(en('com', vc)); var va = verAcopios(); if (va) k.appendChild(en('env', va)); k.appendChild(en('env', verEnvios())); k.appendChild(en('res', verEtapa()));
    var sg = sugerencias(); if (sg.length) { var u = el('ul', 'obra__sug'); sg.forEach(function (x) { var li = el('li', null, x[0] + ' '); if (x[1]) { var a = el('a', null, x[1]); a.href = x[2]; li.appendChild(a); } u.appendChild(li); }); var sx = el('section'); sx.appendChild(el('h3', 'obra__h3', 'Te sugerimos')); sx.appendChild(u); k.appendChild(en('res', sx)); }
    CAJA.appendChild(k); solapas();
  }

  /* ---------- lo que contesta el asistente con los datos de la cuenta (acá mismo, sin IA) ---------- */
  var OBR = /\bobras?\b|proyecto/;
  function nombrada(n) { return OB.l.filter(function (o) { return n.indexOf(nor(o.nom)) >= 0; }).sort(function (a, b) { return b.nom.length - a.nom.length; })[0] || OB.l.filter(function (o) { var p = nor(o.nom).split(/\s+/).filter(function (w) { return w.length > 3 && !/^(casa|obra|depto|edificio|lote|local|barrio)$/.test(w); }); return p.length && p.some(function (w) { return new RegExp('\\b' + w.replace(/[^a-z0-9ñ]/g, '') + '\\b').test(n); }) && OB.l.filter(function (q) { return p.some(function (w) { return nor(q.nom).indexOf(w) >= 0; }); }).length === 1; })[0] || null; }
  function irA(id) { var x = document.getElementById(id), d = document.querySelector('.asis[open]'); if (d) d.close(); if (x) abrirDe(x); else solapa('res'); if (x) setTimeout(function () { x.scrollIntoView({ block: 'start' }); }, 60); }
  function conoce(t) { var n = nor(t); return !!T && (OB.l.some(function (o) { return n.indexOf(nor(o.nom)) >= 0; }) || (OBR.test(n) && !!nombrada(n)) || /(mis|cada|por|una|nueva|otra|esta|la|mi) (obras?|proyectos?)\b.{0,40}(total|gast|deb|pag|retir|factur|excel|cre|asign|cuant)|(total|gast|deb|pag|retir|factur|excel|cre[ao]|asign|abr[io]|arm|separ|cuant)\w* .{0,40}\b(obras?|proyectos?)\b|asign\w* .{0,20}factura|(estado|donde (esta|viene|anda)|seguim|segui\w*|rastre\w*|cuando (llega|viene|sale)) .{0,25}(envi|pedido|entrega|camion|despacho)|(siguiente|proxima) etapa|(mi|cambi\w*|prefier\w*|elegi\w*|quier\w*) .{0,20}(vendedor|dante|luisa)|solicitud de despacho|cuenta corriente|cta\.? ?cte|contra ?r+e+mbolso|\bcr\b|(vence|vencid|vencimiento)\w*(?!.*acopi)|avisar .{0,8}pago|(mi|que) (limite|calificacion)|cuanto .{0,15}(limite|credito tengo|disponible)|como pagador|como (se )?(usa|uso|funciona|anda|manej)|tutorial|\bguia\b|ensename|explicame (la|esta) pagina|grafico|\brubros?\b|en que (gaste|gasto|se fue)|que (es lo que )?mas (compre|compro|gaste)|cuant[oa]s? .{2,40} (compre|lleve|llevo comprad[oa]s?|gaste en)|no me (cierra|coincide|cuadra|da el total)|no (aparece|veo|encuentro|esta|figura) .{0,20}(factura|compra|nota|remito|retiro)|falta (una|la) (factura|compra|nota)|(total|numero|importe|monto|saldo) .{0,20}(esta mal|no coincide|no cierra)/.test(n)); }
  function deObra(o) { return con(o.id, function () { var Q = tot(D), l = [o.nom + ': ' + pesos(Q.t) + ' en total.', Q.nf + (Q.nf === 1 ? ' factura' : ' facturas') + ' por ' + pesos(Q.f) + (Q.d ? ', más ' + pesos(Q.d) + ' de notas de débito' : '') + (Q.c ? ', menos ' + pesos(Q.c) + ' de notas de crédito' : '') + '.', Q.debe ? 'Falta pagar ' + pesos(Q.debe) + '.' : 'No tiene facturas sin pagar.']; if (D.pend) l.push(D.pend.length ? 'Por retirar: ' + D.pend.slice(0, 6).map(function (x) { return (x.cant == null ? '' : num(x.cant) + ' ') + lindo(x.n); }).join('; ') + '.' : 'No queda nada por retirar.'); if (D.cocos) l.push('A favor: ' + pesos(D.cocos) + '.'); return l.join('\n'); }); }
  function responder(t) { var r = contesta(t); if (r && r.t) r.t = corto(r.t); return r; }
  function contesta(t) {
    if (!T) return null; var n = nor(t), o = nombrada(n) || (V && /esta obra|la obra|este proyecto/.test(n) ? obra(V) : null);
    if (/no me (cierra|coincide|cuadra|da el total)|no (aparece|veo|encuentro|esta|figura) .{0,20}(factura|compra|nota|remito|retiro)|falta (una|la) (factura|compra|nota)|(total|numero|importe|monto|saldo) .{0,20}(esta mal|no coincide|no cierra)/.test(n)) {
      var S = sueltos(), sn = notas().filter(function (x) { return !x.o && !OB.a[x.n]; }), li = ['Lo reviso con lo que tengo de tu cuenta:']; li.push('Mostramos compras desde el ' + fecha(T.desde) + '. Las anteriores las ve tu vendedor.'); if (OB.l.length) li.push(S.length ? (S.length === 1 ? 'Hay 1 comprobante sin obra' : 'Hay ' + S.length + ' comprobantes sin obra') + ', y no suman en ninguna: ' + S.slice(0, 4).map(function (p) { return p.n + ' (' + pesos(p.m) + ')'; }).join(', ') + '.' : 'Todos los comprobantes tienen obra asignada.'); if (sn.length && OB.l.length) li.push('Hay notas que no traen su factura: asignalas a mano.'); if (T.nca === null) li.push('Ahora no puedo ver las notas de crédito y débito, así que los totales pueden cambiar.'); li.push('Si es otra cosa, escribile a tu vendedor con el número de factura.');
      return { t: li.join('\n'), b: S.length && OB.l.length ? ['Asignar', function () { repartir(); }] : ['Escribir a mi vendedor', function () { window.open('https://wa.me/' + linea() + '?text=' + encodeURIComponent('Hola Don Coco, soy ' + T.nom + ' (cliente N.º ' + T.cod + '). Quiero revisar algo de mi cuenta: ' + t), '_blank', 'noopener'); }] };
    }
    if (/como (se )?(usa|uso|funciona|anda|manej)|tutorial|\bguia\b|ensename|explicame (la|esta) pagina/.test(n)) return { t: 'Te muestro la página paso a paso. Son ' + PASOS.length + ' pasos cortos y podés salir cuando quieras.', b: ['Empezar la guía', function () { irA(''); setTimeout(guia, 80); }] };
    if (/grafico|\brubros?\b|en que (gaste|gasto|se fue)|que (es lo que )?mas (compre|compro|gaste)/.test(n) || (/cuant[oa]s? .{2,40} (compre|lleve|llevo comprad)/.test(n) && !/plata|factura|total|gast/.test(n))) {
      var ver = ['Ver el gráfico', function () { if (o && o.id !== V) elegir(o.id); irA('consumos'); }]; if (!DETA) { traerDetalle(); return { t: 'Estoy leyendo el detalle de tus facturas. Abrí el gráfico y en unos segundos lo ves, por rubro, artículo, obra o mes.', b: ver }; }
      return con(o ? o.id : '', function () {
        var R = renglones(''), m = /cuant[oa]s? (.{2,40}?) (compre|lleve|llevo comprad)/.exec(n), lugar = o ? ' en ' + o.nom : '';
        if (m && !/^(veces|cosas)/.test(m[1])) { var pal = m[1].split(/\s+/).filter(function (w) { return w.length > 2 && !/^(del?|los|las|que)$/.test(w); }).map(function (w) { return w.replace(/(es|s)$/, ''); }), h = agruparPor(R.filter(function (x) { return x.articulo && pal.every(function (w) { return nor(x.articulo).indexOf(w) >= 0; }); }), 'articulo', 'cantidad', 'mayor'); return { t: h.length ? 'Compraste' + lugar + ':\n' + h.slice(0, 5).map(function (x) { return cuantos(x.c, x.un) + ' de ' + x.n + ', ' + pesos(x.p) + '.'; }).join('\n') : 'No encontré ' + m[1] + ' en tus facturas' + lugar + '.', b: ver }; }
        var por = /articulo|producto|mas (compre|compro)/.test(n) ? 'articulo' : 'rubro', G = agruparPor(R, por, 'plata', 'mayor'), q = G.reduce(function (a, x) { return a + x.p; }, 0) || 1; return { t: 'En lo que más gastaste' + lugar + ':\n' + G.slice(0, 5).map(function (x) { return x.n + ': ' + pesos(x.p) + ' (' + Math.round(x.p / q * 100) + '%).'; }).join('\n'), b: ver };
      });
    }
    if (/contra ?r+e+mbolso|\bcr\b/.test(n)) { var RR = con('', crs); return { t: RR.length ? RR.map(function (x) { return 'Factura ' + x.n + ' del ' + fecha(x.f) + ': contrarreembolso de ' + pesos(x.m) + (x.est === 'debe' ? ', falta pagar.' : '.'); }).join('\n') + '\nSe paga dentro de las 48 horas y el material sale cuando está todo pago. Si ya lo pagaste, confirmalo con tu vendedor.' : 'No veo boletas a contrarreembolso de los últimos 90 días.', b: RR.length ? ['Avisar un pago', pagoAviso] : null }; }
    if (!/acopi/.test(n) && !o && /cuenta corriente|cta\.? ?cte|vence|vencid|vencimiento|avisar .{0,8}pago|limite|calificacion|pagador|disponible|credito tengo/.test(n)) {
      if (!T.cc) { if (/cuenta corriente|cta|limite|calificacion|pagador/.test(n)) return { t: T.ccv ? 'El saldo de tu cuenta corriente pedíselo a tu vendedor.' : 'No tenés cuenta corriente habilitada. Para consultarlo, hablá con tu vendedor.', b: ['Escribir a mi vendedor', function () { window.open('https://wa.me/' + linea() + '?text=' + encodeURIComponent('Hola Don Coco, soy ' + T.nom + ' (cliente N.º ' + T.cod + '). Tengo una consulta por mi cuenta.'), '_blank', 'noopener'); }] }; }
      else { var II = impagas(), vv = vencido(); return { t: 'Tu cuenta corriente: usaste ' + pesos(Math.max(0, T.cc.saldo)) + (T.cc.lim ? ' de un límite de ' + pesos(T.cc.lim) : '') + '.\n' + (pagador() ? 'Tu calificación: ' + pagador().t.toLowerCase() + ' (' + pagador().n + ' de 5).\n' : '') + (vv ? 'Vencido: ' + pesos(vv) + '.' : 'No tenés nada vencido.') + (II.length ? '\n' + II.slice(0, 5).map(function (p) { return rotulo(p) + ': ' + pesos(p.debe) + ', vence el ' + fecha(p.v) + '.'; }).join('\n') : '') + '\nCada compra se paga el viernes de la semana siguiente.', b: ['Avisar un pago', pagoAviso], c: ['Ver mi cuenta corriente', function () { irA('cuenta'); }] }; }
    }
    var vd = VEND.filter(function (x) { return new RegExp('\\b' + nor(x[1]) + '\\b').test(n); })[0];
    if (vd) return { t: OB.ven === vd[0] ? 'Ya tenés a ' + vd[1] + ' como tu vendedor.' : 'Dejo a ' + vd[1] + ' como tu vendedor? Todos tus mensajes de la web van a ir a su WhatsApp.', b: OB.ven === vd[0] ? null : ['Sí, elegir a ' + vd[1], function () { elegirVendedor(vd[0]); }] };
    if (/vendedor/.test(n) && /(cambi|prefer|prefier|elegi|quien|cual)/.test(n)) return { t: OB.ven ? 'Tu vendedor es ' + vendedor()[1] + '. Lo cambiás en «Envíos».' : 'Todavía no elegiste vendedor. Podés elegir a Luisa o a Dante, y tus mensajes van siempre ahí.', b: ['Elegir vendedor', function () { irA('envios'); }] };
    if (/(estado|donde (esta|viene|anda)|seguim|segui|rastre|cuando (llega|viene|sale))/.test(n) && /(envi|pedido|entrega|camion|despacho)/.test(n)) { var le = con('', solicitudes), ee = con('', entregas), pr = con('', programados); return { t: (pr.length ? 'Tenés envíos confirmados: ' + pr.slice(0, 3).map(function (g) { return g.l.map(function (y) { return num(y.c) + ' ' + lindo(y.n); }).join('; '); }).join('; ') + '. El día te lo confirma tu vendedor.\n' : '') + (le.length ? le.slice(0, 3).map(function (e) { return 'Solicitud del ' + fecha(e.f) + ': ' + estado(e)[0].toLowerCase() + ' (' + e.arts.map(function (y) { return num(y.c) + ' ' + lindo(y.n); }).join('; ') + ').'; }).join('\n') : 'No tenés solicitudes de envío hechas desde acá.') + (ee.length ? '\nÚltimo retiro o entrega: ' + fecha(ee[0].f) + ', ' + num(ee[0].c) + ' ' + lindo(ee[0].n) + '.' : '') + '\nEl seguimiento en tiempo real todavía no está. El día y la hora te los confirma tu vendedor.', b: ['Ver mis envíos', function () { irA('envios'); }] }; }
    if (/(siguiente|proxima) etapa|que sigue|que viene despues/.test(n)) { var et = o ? con(o.id, etapa) : etapa(), en = ETAPAS.filter(function (x) { return x[0] === et; })[0]; return { t: en ? 'Por lo que tenés comprado, sigue ' + en[1].toLowerCase() + '. Te muestro lo que suele hacer falta, con precio.' : 'Elegí qué etapa sigue y te muestro lo que suele hacer falta, con precio.', b: ['Ver la siguiente etapa', function () { if (o && o.id !== V) elegir(o.id); irA('etapa'); }] }; }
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
    if (/excel|exporta|planilla|descarg|bajar/.test(n)) return { t: 'La planilla tiene tus compras, lo que falta retirar, los retiros y las notas de crédito.', b: ['Descargar planilla', planilla] };
    if (/(ped|solicit|quier|quer|necesit|coordin|program|mand|hac)\w* .{0,30}(envi|entreg|llev|traig|traer|manden)|mandame|(me|nos) (lo |la |los |las )?(llev|mand|traig|trae|envi)|me (traigan|lleven|manden)/.test(n)) return { t: 'Te abro el pedido de envío: marcás qué te llevamos, ponés la dirección y le llega armado a tu vendedor. Él te confirma el día.', b: ['Pedir un envío', function () { envio(); }] };
    if (/venc|plazo|guard|hasta cuando|acopi/.test(n)) { var A = acopios(); return { t: A.length ? 'Te lo guardamos sin costo por lo menos hasta estas fechas. Tu boleta puede darte más plazo:\n' + A.slice(0, 6).map(function (x) { return 'Factura ' + x.d + ' (' + x.arts.join('; ') + '): ' + fecha(x.s) + '.'; }).join('\n') + '\nDespués puede haber un recargo al retirar.' : D.pend === null ? 'Ahora no puedo ver tu acopio. Probá en unos minutos o preguntale a tu vendedor.' : 'No tenés material en acopio.', b: A.length ? ['Pedir un envío', function () { envio(); }] : null }; }
    if (/cambi|devol|devuel|fallad|\brot[oa]|no funciona|reclam/.test(n)) return { t: 'Te abro el pedido de cambio: elegís la factura, ponés el artículo y qué pasó, y le llega armado a tu vendedor. Él te confirma el cambio.', b: ['Pedir un cambio', function () { cambio(); }] };
    if (/sugeren|suger|recomenda.*(obra|compra)|que me falta comprar/.test(n)) { var s = sugerencias(); return { t: s.length ? s.map(function (x) { return x[0]; }).join('\n') : 'Por ahora no tengo nada para sugerirte. Contame en qué etapa está la obra y te digo qué suele hacer falta.' }; }
    var partes = [], todo = /resumen|mi obra|todo|como (voy|estoy)/.test(n);
    if (todo || /gast|compre|comprado|compras|invert|factura/.test(n)) { var l = entre(a, b); partes.push('Compraste ' + pesos(suma(l, 'm')) + ' ' + cuando + ', en ' + l.length + (l.length === 1 ? ' factura.' : ' facturas.')); }
    if (todo || /\bdebo\b|falta pagar|deuda|saldo|adeud|pagar/.test(n)) { var q = suma(D.compras, 'debe'); partes.push((q ? 'Te falta pagar ' + pesos(q) + '.' : 'No tenés facturas sin pagar.') + (T.parte ? ' Es lo de tus facturas electrónicas; por otra compra, consultá a tu vendedor.' : '')); }
    if (todo || /pendient|retirar|acopio|falta (llevar|entregar)/.test(n)) partes.push(D.pend === null ? 'Ahora no puedo ver lo que falta retirar.' : D.pend.length ? 'Por retirar: ' + D.pend.slice(0, 6).map(function (x) { return (x.cant == null ? '' : num(x.cant) + ' ') + lindo(x.n); }).join('; ') + '.' : 'No tenés nada por retirar.');
    if (todo || /nota|credito|coco|a favor/.test(n)) partes.push(D.cocos ? 'Tenés ' + pesos(D.cocos) + ' a favor en notas de crédito.' : 'No tenés notas de crédito con saldo.');
    if (todo || /envio|entrega|remito|llevaron|retire/.test(n)) { var e = entregas(); partes.push(e.length ? 'Último retiro o entrega: ' + fecha(e[0].f) + ', ' + num(e[0].c) + ' ' + lindo(e[0].n) + ' (' + e[0].d + ').' : 'No veo retiros de lo que tenés pendiente. El día de un envío te lo dice tu vendedor.'); }
    return partes.length ? { t: partes.join('\n'), b: todo ? ['Descargar planilla', planilla] : null } : null;
  }
  window.DONCOCO_OBRA = { solapas: solapas, rubros: function () { return RUB; }, montar: montar, responder: responder, excel: excel, libro: libro, renglonesPlanilla: renglonesPlanilla, cambio: cambio, repetir: repetir, envio: envio, acopios: acopios, selector: selector, editar: editar, repartir: repartir, conoce: conoce, guia: guia, bienvenida: bienvenida, hay: function () { return !!T; }, salir: function () { D = T = CAJA = DETA = PEDIDO = null; OB = { l: [], a: {}, ven: '', env: [] }; V = ''; } };
})();
