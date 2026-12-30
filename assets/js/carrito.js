/* ==========================================================
   Don Coco — carrito (etapa 1, 19/12/2026): arma el pedido y lo manda por WhatsApp al asesor.
   No cobra ni graba nada en PalJet: el asesor confirma precio, stock y envío.
   Desde el 24/12 va en tres pasos (Jesús: «la idea es que sea el paso previo a sumar el carrito de pago»):
     1 Tu carrito · 2 Entrega y datos (dirección, ubicación, CUIT, teléfono, factura) · 3 Pago
   El mensaje sale listo para la nota de pedido y para reenviar al grupo de logística (ubicación y coordenadas).
   Cuando se sume el cobro con Mercado Pago, va en el paso 3, en lugar de «Enviar pedido por WhatsApp».
   Usa capas.js, pedido-datos.js, ubicacion.js y fletes-zonas.js. Lo usan todas las listas y la calculadora.
   Los artículos quedan guardados en este navegador (localStorage); la dirección y los datos, solo si el cliente lo pide.
   ========================================================== */
(function () {
  'use strict';

  var CLAVE = 'doncoco-carrito';
  var WA_LUISA = '5493874742440';
  var WA_DANTE = '5493874452416';
  var DAT = window.DONCOCO_DATOS, UBI = window.DONCOCO_UBICACION;
  var CUOTAS = [[3, 0.9006], [6, 0.948]];   // Mercado Pago sobre el precio de lista (igual que la lista de precios)
  var items = [];
  var pago = 'contado';
  try { pago = localStorage.getItem(CLAVE + '-pago') || 'contado'; } catch (e) {}

  try { items = JSON.parse(localStorage.getItem(CLAVE) || '[]') || []; } catch (e) { items = []; }
  if (!Array.isArray(items)) items = [];

  function guardar() { try { localStorage.setItem(CLAVE, JSON.stringify(items)); } catch (e) {} avisarMenu(); }
  // El menú y la barra del celular muestran cuántos artículos hay (v3.js escucha este aviso)
  function avisarMenu() { try { window.dispatchEvent(new CustomEvent('doncoco-carrito', { detail: items.length })); } catch (e) {} }
  // El carrito queda guardado en el navegador: al abrir la página, cada artículo toma el precio de hoy
  function ponerAlDia() {
    var BC = window.DONCOCO_BLACKCOCO, CAT = window.DONCOCO_CATALOGO, cambio = false;
    if (!BC || !CAT || !CAT.precioDe || !items.length) return;
    var por = {}; items.forEach(function (it) { por[it.codigo] = it; });
    BC.marcas.forEach(function (m) { m.productos.forEach(function (p) {
      var it = por[p.codigo]; if (!it) return;
      var x = CAT.precioDe(p, m), liq = x.tipo === 'liq', club = liq ? 0 : p.club || 0, iva = CAT.ivaDe(p);
      if (it.precio !== x.n || it.lista !== x.lista || (it.club || 0) !== club || !!it.liq !== liq || it.iva !== iva) { it.precio = x.n; it.lista = x.lista; it.club = club; it.liq = liq; it.iva = iva; cambio = true; }
    }); });
    if (cambio) guardar();
  }
  function pesos(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function numeroWA() {
    var n = null;
    try { n = sessionStorage.getItem('doncoco-wa'); } catch (e) {}
    return n === WA_DANTE ? WA_DANTE : WA_LUISA;
  }
  function crear(tag, clase, texto) {
    var el = document.createElement(tag);
    if (clase) el.className = clase;
    if (texto != null) el.textContent = texto;
    return el;
  }
  function boton2(clase, texto, alTocar) { var b = crear('button', clase, texto); b.type = 'button'; b.addEventListener('click', alTocar); return b; }
  function buscar(codigo) { for (var i = 0; i < items.length; i++) if (items[i].codigo === codigo) return items[i]; return null; }
  // artículos distintos, no unidades: con 312 tornillos el botón decía 442 (Jesús, 24/12)
  function unidades() { return items.length; }
  // Envío (19/12): retiro o envío a un barrio; el flete sale de fletes-zonas.js (zonas del tablero)
  var FLT = window.DONCOCO_FLETES || null;
  // Modo y barrio quedan en el navegador; dirección, referencia y punto son datos del cliente (pedido-datos.js › guardar)
  var envio = { modo: 'retiro', lugar: '', dir: '', ref: '', punto: null, id: '', nom: '' };   // id y nom: la dirección guardada en la cuenta
  try { var ev = JSON.parse(localStorage.getItem(CLAVE + '-envio') || 'null'); if (ev && ev.modo) { envio.modo = ev.modo; envio.lugar = ev.lugar || ''; } } catch (e) {}
  if (DAT) { var eo = DAT.traer(CLAVE + '-obra'); if (eo) { envio.dir = eo.dir || ''; envio.ref = eo.ref || ''; envio.punto = eo.punto || null; envio.id = eo.id || ''; envio.nom = eo.nom || ''; } }
  function guardarEnvio() {
    try { localStorage.setItem(CLAVE + '-envio', JSON.stringify({ modo: envio.modo, lugar: envio.lugar })); } catch (e) {}
    if (DAT) DAT.guardar(CLAVE + '-obra', { dir: envio.dir, ref: envio.ref, punto: envio.punto, id: envio.id, nom: envio.nom });
  }
  function normal(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim(); }
  function zonaDe(lugar) {
    if (!FLT || !lugar) return null;
    var q = normal(lugar), z = null;
    FLT.lugares.forEach(function (l) { if (!z && normal(l[0]) === q) z = l[1]; });
    if (!z) {   // «Cerrillos» por «Cerrillos (Cerrillos)»: el nombre sin la localidad, si no hay otro igual en otra zona
      var zn = {}; FLT.lugares.forEach(function (l) { if (normal(l[0]).replace(/\s*\(.*\)$/, '') === q) zn[l[1]] = 1; });
      if (Object.keys(zn).length === 1) z = Object.keys(zn)[0];
    }
    // «Limache» por «Limache Sector 1»...: vale si todos los que empiezan así son de la misma zona
    if (!z && q.length > 3) {
      var zs = {}; FLT.lugares.forEach(function (l) { if (normal(l[0]).indexOf(q) === 0) zs[l[1]] = 1; });
      if (Object.keys(zs).length === 1) z = Object.keys(zs)[0];
    }
    if (!z) return null;
    return FLT.zonas.filter(function (x) { return x.id === z; })[0] || null;
  }
  // Áridos por m³ o por viaje: van siempre con envío y ya lo tienen en el precio (catalogo.js, arido()). No suman para el flete del resto
  var ZONAS_AR = { sur: ['col', 'sur', 'sud'], norte: ['cen'] };
  function esArido(it) { var C = window.DONCOCO_CATALOGO; return C && C.arido ? C.arido(it) : ''; }
  function aridos() { return items.filter(esArido); }
  function soloAridos() { return items.length > 0 && aridos().length === items.length; }
  function vaEnvio() { return envio.modo === 'envio' || aridos().length > 0; }
  // Los que tienen precio de otra zona que la del barrio
  function otraZona() { var z = zonaDe(envio.lugar); return z ? aridos().filter(function (it) { return ZONAS_AR[esArido(it)].indexOf(z.id) < 0; }) : []; }
  function avisoZona() {
    var l = otraZona(); if (!l.length) return '';
    return l.map(function (it) { return it.nombre; }).join(', ') + ': el precio es para ' + (esArido(l[0]) === 'norte' ? 'zona norte' : 'zona sur y alrededores') + '. Para tu barrio te lo confirma tu asesor.';
  }
  // Flete según el total de la compra: desde el monto de la zona, bonificado. delCarrito: descuenta los áridos, que ya lo incluyen
  function flete(base, delCarrito) {
    var z = zonaDe(envio.lugar), ar = delCarrito ? aridos() : [];
    if (ar.length && soloAridos()) return { z: z, monto: 0, inc: true };
    if (envio.modo !== 'envio') return null;
    if (!z) return { z: null, monto: 0 };
    if (ar.length) { var t = sumaContado(items); if (t) base = base * (t - sumaContado(ar)) / t; }
    return { z: z, monto: base >= z.gratis ? 0 : z.flete, falta: Math.max(0, z.gratis - base) };
  }
  // Lista Club (24/12, Jesús): desde este monto de contado, el pedido pasa solo a precio Lista Club (regla del manual)
  var CLUB_DESDE = 600000;
  function sumaClub(l) { return l.reduce(function (s, it) { var p = it.precio || 0; return s + (it.club && it.club < p ? it.club : p) * it.cant; }, 0); }
  function sumaContado(l) { return l.reduce(function (s, it) { return s + (it.precio || 0) * it.cant; }, 0); }
  // { contado, total (con Club si corresponde), club: true/false, ahorro, falta }
  function cuentaDe(l) {
    var c = Math.round(sumaContado(l)), k = Math.round(sumaClub(l)), si = c >= CLUB_DESDE && k < c;
    return { lista: Math.round(l.reduce(function (s, it) { return s + deLista(it) * it.cant; }, 0)), contado: c, total: si ? k : c, club: si, ahorro: si ? c - k : 0, falta: k < c ? Math.max(0, CLUB_DESDE - c) : 0 };
  }
  // Los artículos se muestran a precio de lista y lo que se resta va abajo (Jesús, 24/12)
  function deLista(it) { return it.precio ? Math.max(it.lista || 0, it.precio) : 0; }
  // Renglones del total. cuotas: { n, total } si paga con Mercado Pago; f: lo que devuelve flete()
  function resumen(c, cuotas, f, faltan, l) {
    var dl = crear('dl', 'cuenta');
    function fila(a, b, cl) { var d = crear('div', cl || ''); d.appendChild(crear('dt', null, a)); d.appendChild(crear('dd', b.charAt(0) === '−' ? 'cuenta__menos' : null, b)); dl.appendChild(d); }
    var env = f && f.monto ? f.monto : 0, tot = cuotas ? cuotas.total : c.total;
    fila('Materiales a precio de lista', pesos(c.lista));
    if (cuotas) { if (c.lista > cuotas.total) fila('Pagando en ' + cuotas.n + ' cuotas con Mercado Pago', '−' + pesos(c.lista - cuotas.total)); }
    else {
      if (c.lista > c.contado) fila('Pagando de contado o transferencia', '−' + pesos(c.lista - c.contado));
      if (c.club) fila('Lista Club, por comprar desde ' + pesos(CLUB_DESDE), '−' + pesos(c.ahorro));
    }
    var hayAr = l && l.some(esArido);
    if (hayAr) fila('Envío de los áridos', 'Incluido');
    if (f && f.z && !f.inc) fila((hayAr ? 'Envío del resto · ' : 'Envío · ') + f.z.n, f.monto ? pesos(f.monto) : 'Bonificado');
    fila('Total' + (faltan ? ' de lo que tiene precio' : ''), pesos(tot + env), 'cuenta__total');
    return dl;
  }
  function notaClub(c) {
    if (c.club) return null;   // ya va como renglón en resumen()
    if (c.falta && c.contado) return crear('p', 'carrito__flete', 'Desde ' + pesos(CLUB_DESDE) + ' de contado pagás precio Lista Club. Te faltan ' + pesos(c.falta) + '.');
    return null;
  }
  function total(campo) { return items.reduce(function (s, it) { return s + (it[campo] || 0) * it.cant; }, 0); }
  // Artículos que llegan de la foto del pedido y no tienen precio publicado: el precio lo pasa el asesor
  // Arena, ripio, correas...: vienen de la calculadora con la cantidad en el nombre y sin código de PalJet
  function granel(it) { return it.codigo.indexOf('sc-') === 0; }
  function sinPrecio() { return items.filter(function (it) { return !it.precio; }).length; }

  /* ---------- Entrega: retiro o envío, con el barrio y el flete de la zona ---------- */
  function barrios() {
    if (!FLT || document.getElementById('carrito-barrios')) return;
    var dl = document.createElement('datalist'); dl.id = 'carrito-barrios';
    FLT.lugares.forEach(function (l) { var op = document.createElement('option'); op.value = l[0]; dl.appendChild(op); });
    document.body.appendChild(dl);
  }
  var cBarrio, cDir, cUbi;
  // base: total de la compra (número o función). completa: con dirección y ubicación (carrito); sin eso, solo el flete (calculadora)
  function entrega(base, donde, alCambiar, completa) {
    var fe = crear('fieldset', 'carrito__pago carrito__envio'), labs = [], sub = crear('div', 'entrega');
    fe.appendChild(crear('legend', 'carrito__pago-tit', 'Entrega'));
    var OPS = [['retiro', 'Retiro en el corralón', completa ? 'Sin cargo · Barrio 31 de Octubre, Mza.\u00a01B Lote\u00a01' : 'Sin cargo'], ['envio', 'Envío a tu obra o a tu casa', 'El costo depende del barrio y del total']];
    // con áridos la dirección hace falta siempre; si solo hay áridos, no se puede retirar
    var ar = completa && aridos().length, solo = ar && soloAridos(), modo = function () { return solo ? 'envio' : envio.modo; };
    if (solo) OPS = [['envio', 'Envío a tu obra o a tu casa', 'Los áridos van solo con envío: ya está incluido en el precio']];
    else if (ar) { OPS[0][1] = 'Retiro el resto en el corralón'; OPS[1][1] = 'Envío de todo a tu obra o a tu casa'; fe.appendChild(crear('p', 'carrito__flete', 'Los áridos van a tu obra, con el envío incluido en el precio.')); }
    OPS.forEach(function (o) {
      var lab = crear('label', 'carrito__op'), r = document.createElement('input'), tx = crear('span', 'carrito__op-tx');
      r.type = 'radio'; r.name = donde + '-envio'; r.value = o[0]; r.checked = modo() === o[0];
      r.addEventListener('change', function () { envio.modo = o[0]; guardarEnvio(); marcar(); zona(true); alCambiar(); });
      tx.appendChild(crear('span', 'carrito__op-nom', o[1])); tx.appendChild(crear('span', 'carrito__op-det', o[2]));
      lab.appendChild(r); lab.appendChild(tx); labs.push(lab); fe.appendChild(lab);
    });
    function marcar() { OPS.forEach(function (o, i) { labs[i].classList.toggle('carrito__op--activa', modo() === o[0]); }); sub.hidden = !(completa ? vaEnvio() : envio.modo === 'envio') || !FLT; }
    var nota = crear('div', 'entrega__nota'); nota.setAttribute('aria-live', 'polite');
    // firme: ya salió del campo; mientras escribe solo se muestra el flete si el barrio está en la lista
    function zona(firme) {
      var f = envio.lugar.trim() ? flete(typeof base === 'function' ? base() : base, completa) : null, az = completa && envio.lugar.trim() ? avisoZona() : '';
      nota.textContent = '';
      if (az) nota.appendChild(crear('p', 'carrito__flete carrito__flete--aviso', az));
      if (f && f.inc && f.z) { if (!az) nota.appendChild(crear('p', 'carrito__flete carrito__flete--zona', 'Zona ' + f.z.num + ' · ' + f.z.n + ': envío incluido')); }
      else if (f && f.z) {
        nota.appendChild(crear('p', 'carrito__flete carrito__flete--zona', 'Zona ' + f.z.num + ' · ' + f.z.n + ': ' + (f.monto ? 'flete ' + pesos(f.monto) : 'flete bonificado')));
        nota.appendChild(crear('p', 'carrito__flete', f.monto
          ? 'Te faltan ' + pesos(f.falta) + ' para el flete bonificado (compras desde ' + pesos(f.z.gratis) + ' en esta zona).'
          : 'Tu compra pasa los ' + pesos(f.z.gratis) + ' de esta zona: no pagás flete.'));
      } else if (f && firme) nota.appendChild(crear('p', 'carrito__flete carrito__flete--aviso', completa
        ? 'Tu barrio no está en la lista. Completá la dirección y la ubicación: el flete lo confirma un vendedor.'
        : 'El barrio no está en la lista. Completá la dirección en el carrito: el flete lo confirma un vendedor.'));
    }
    cBarrio = DAT.campo({ id: donde + '-barrio', lab: 'Barrio, loteo o localidad', val: envio.lugar, ph: 'Ej.: Santa Ana, Limache, Cerrillos', al: function (v) { envio.lugar = v; guardarEnvio(); zona(false); alCambiar(); } });
    cBarrio.inp.classList.add('carrito__barrio'); cBarrio.inp.setAttribute('list', 'carrito-barrios'); barrios();
    cBarrio.inp.addEventListener('change', function () { envio.lugar = cBarrio.inp.value.trim(); guardarEnvio(); zona(true); });   // sin alCambiar(): el total ya se puso al día al escribir, y rehacer la barra acá le comía el toque a «Continuar»
    var campos = crear('div', 'entrega__campos'), lista = crear('div', 'entrega__dirs'); sub.appendChild(lista); sub.appendChild(campos);
    campos.appendChild(cBarrio.el); campos.appendChild(nota);
    if (completa) {
      cDir = DAT.campo({ id: 'dir', lab: 'Dirección', val: envio.dir, ph: 'Calle y número, o manzana y lote', auto: 'street-address', al: function (v) { envio.dir = v; guardarEnvio(); } });
      var cRef = DAT.campo({ id: 'ref', lab: 'Referencia y quién recibe', opcional: true, val: envio.ref, ph: 'Ej.: portón verde. Recibe Juan', al: function (v) { envio.ref = v; guardarEnvio(); } });
      cUbi = crear('div', 'ubi'); pintarUbi();
      campos.appendChild(cDir.el); campos.appendChild(cRef.el); campos.appendChild(cUbi);
      // Con la cuenta abierta: elige una de sus direcciones y no carga nada más. La nueva se guarda al seguir (guardarDireccion)
      var cNomD = DAT.campo({ id: 'dirnom', lab: 'Guardala con un nombre', val: envio.nom, ph: 'Ej.: Casa, Obra Limache', max: 40, al: function (v) { envio.nom = v; guardarEnvio(); } });
      cNomD.el.appendChild(crear('p', 'campo__ayuda', 'Se guarda en tu cuenta para próximas compras. Opcional.'));
      var llenar = function () { cBarrio.inp.value = envio.lugar; cDir.inp.value = envio.dir; cRef.inp.value = envio.ref; cNomD.inp.value = envio.nom; cBarrio.error(''); cDir.error(''); pintarUbi(); };
      var usar = function (x) { envio.id = x.id; envio.nom = x.nom; envio.lugar = x.lugar || ''; envio.dir = x.dir || ''; envio.ref = x.ref || ''; envio.punto = x.punto || null; guardarEnvio(); llenar(); };
      var dibujar = function (editar) {
        var D = DAT.dirs(), con = DAT.conCuenta(), sel = D.filter(function (x) { return x.id === envio.id; })[0];
        if (D.length && !sel && envio.id !== 'otra' && !envio.dir.trim() && !envio.punto) { usar(D[0]); sel = D[0]; alCambiar(); }
        if (sel && !(sel.lugar && (sel.dir || sel.punto))) editar = true;
        lista.textContent = ''; lista.hidden = !D.length; cNomD.el.hidden = !con;
        if (D.length) {
          lista.setAttribute('role', 'radiogroup'); lista.setAttribute('aria-label', 'A qué dirección');
          D.concat([{ id: 'otra', nom: 'Otra dirección' }]).forEach(function (x) {
            var act = sel ? x === sel : x.id === 'otra', lab = crear('label', 'carrito__op' + (act ? ' carrito__op--activa' : '')), r = document.createElement('input'), tx = crear('span', 'carrito__op-tx');
            r.type = 'radio'; r.name = donde + '-dir'; r.checked = act;
            r.addEventListener('change', function () { usar(x.id === 'otra' ? { id: 'otra', nom: '' } : x); dibujar(); zona(true); alCambiar(); var f = lista.querySelector('input:checked'); if (f) f.focus({ preventScroll: true }); });
            tx.appendChild(crear('span', 'carrito__op-nom', x.nom)); var de = [x.lugar, x.dir, x.ref].filter(Boolean).join(' · '); if (de) tx.appendChild(crear('span', 'carrito__op-det', de));
            lab.appendChild(r); lab.appendChild(tx); lista.appendChild(lab);
          });
        }
        var corto = !!sel && !editar; [cBarrio.el, cDir.el, cRef.el, cUbi, cNomD.el].forEach(function (e) { e.hidden = corto || (e === cNomD.el && !con); });
        if (corto) { var ed = boton2('enlace entrega__ed', 'Cambiar algo de esta dirección', function () { dibujar(true); cDir.inp.focus(); }); lista.appendChild(ed); }
      };
      campos.appendChild(cNomD.el); dibujar();
      var antes = JSON.stringify(DAT.dirs()); DAT.traerDirs().then(function (l) { if (fe.isConnected && JSON.stringify(l) !== antes) { dibujar(); zona(true); } });
    }
    fe.appendChild(sub); marcar(); zona(true);
    return fe;
  }
  // Ubicación de la obra: GPS, mapa o link. El chofer llega con el pin, aunque el loteo no tenga calles
  function pintarUbi(aviso) {
    var p = envio.punto, b1, b2;
    function poner(q) { envio.punto = q; guardarEnvio(); pintarUbi(q.prec > 100 ? 'El GPS la tomó con ' + q.prec + ' m de margen. Fijate que el pin esté en tu obra o ajustala en el mapa.' : ''); if (cDir) cDir.error(''); }
    function mapa() { UBI.mapa({ punto: envio.punto, barrio: envio.lugar.trim() }, poner); }
    cUbi.textContent = '';
    cUbi.appendChild(crear('p', 'campo__lab', 'Ubicación de la obra'));
    if (p) {
      if (p.lat != null) cUbi.appendChild(UBI.mini(p));
      var f = crear('div', 'ubi__lista'), ver = crear('a', 'enlace', 'Ver en Google Maps');
      f.appendChild(crear('p', 'ubi__ok', p.link ? 'Va el link que pegaste' : 'Ubicación marcada'));
      ver.href = UBI.enlace(p); ver.target = '_blank'; ver.rel = 'noopener'; f.appendChild(ver);
      f.appendChild(boton2('enlace', 'Ajustar', mapa));
      f.appendChild(boton2('enlace', 'Quitar', function () { envio.punto = null; guardarEnvio(); pintarUbi(); }));
      cUbi.appendChild(f);
    } else {
      var ac = crear('div', 'ubi__acc');
      b1 = boton2('btn btn--linea btn--chico btn--sin-flecha', 'Usar mi ubicación', function () {
        b1.disabled = true; b1.textContent = 'Buscando…';
        UBI.gps(function (q) { if (UBI.enSalta(q)) poner(q); else { pintarUbi('Tu ubicación queda lejos de Salta. Marcá en el mapa dónde es la obra.'); } }, function (t) { pintarUbi(t); });
      });
      b2 = boton2('btn btn--linea btn--chico btn--sin-flecha', 'Marcar en el mapa', mapa);
      ac.appendChild(b1); ac.appendChild(b2); cUbi.appendChild(ac);
      cUbi.appendChild(crear('p', 'campo__ayuda', 'Usá tu ubicación actual, marcala en el mapa o pegá un enlace de Google Maps.'));
    }
    if (aviso) { var av = crear('p', 'carrito__flete carrito__flete--aviso', aviso); av.setAttribute('role', 'status'); cUbi.appendChild(av); }
  }
  // Al pasar al pago: la dirección con nombre y el teléfono quedan en la cuenta. Si falla, el pedido sigue igual
  function guardarDireccion() {
    if (!DAT.conCuenta()) return;
    var b = {}, t = DAT.telSolo(DAT.d.tel), v = vaEnvio() && envio.nom.trim() && envio.lugar.trim() && (envio.dir.trim() || envio.punto), n = { id: /^d/.test(envio.id) ? envio.id : '', nom: envio.nom.trim(), lugar: envio.lugar.trim(), dir: envio.dir.trim(), ref: envio.ref.trim(), punto: envio.punto };
    if (t.length === 10) b.tel = t; if (v) b.dir = n; if (!b.tel && !b.dir) return;
    DAT.guardarDir(b).then(function (l) { if (!v) return; var x = l.filter(function (y) { return y.nom.toLowerCase() === n.nom.toLowerCase(); })[0]; if (x) { envio.id = x.id; guardarEnvio(); } }, function () {});
  }
  // Lo que falta de la entrega: [[qué, campo], …]
  function faltaEntrega(mostrar) {
    var l = [];
    if (!vaEnvio()) return l;
    var b = envio.lugar.trim() ? '' : 'Poné el barrio, el loteo o la localidad.', d = envio.dir.trim().length > 2 || envio.punto ? '' : 'Poné la dirección, o marcá la ubicación acá abajo.';
    if (b) l.push(['barrio', cBarrio]); if (d) l.push(['dirección o ubicación', cDir]);
    if (mostrar) { if (cBarrio) cBarrio.error(b); if (cDir) cDir.error(d); }
    return l;
  }

  /* ---------- Panel en tres pasos ---------- */
  var PASOS = ['Carrito', 'Entrega y datos', 'Pago'], TITULOS = ['Tu carrito', 'Entrega y datos', 'Cómo pagás'];
  var panel, titulo, indice, cuerpo, barra, aviso, paso = 0, salteo = false, enviado = false;
  function armar() {
    if (panel) return;
    panel = crear('dialog', 'carrito');
    panel.setAttribute('aria-labelledby', 'carrito-titulo');
    var cab = crear('div', 'carrito__cab');
    titulo = crear('h2', 'carrito__titulo', TITULOS[0]); titulo.id = 'carrito-titulo'; titulo.tabIndex = -1;
    cab.appendChild(titulo); cab.appendChild(boton2('carrito__cerrar', 'Cerrar', function () { panel.close(); }));
    indice = crear('ol', 'carrito__pasos');
    cuerpo = crear('div', 'carrito__cuerpo');
    barra = crear('div', 'carrito__barra');
    panel.appendChild(cab); panel.appendChild(indice); panel.appendChild(cuerpo); panel.appendChild(barra);
    panel.addEventListener('click', function (e) { if (e.target === panel) panel.close(); });
    panel.addEventListener('close', function () { paso = 0; enviado = false; });
    document.body.appendChild(panel);

    aviso = crear('p', 'carrito-aviso');
    aviso.setAttribute('role', 'status');
    aviso.hidden = true;
    document.body.appendChild(aviso);
  }
  function abrir() {
    armar(); paso = 0; enviado = false; salteo = false; pintar(); verStock(true);
    if (window.DONCOCO_CAPA) window.DONCOCO_CAPA.abrir(panel);
    else if (panel.showModal) { if (!panel.open) panel.showModal(); } else panel.setAttribute('open', '');
    cuerpo.scrollTop = 0;
  }
  // El botón «Atrás» del celular vuelve al paso anterior (capas.js)
  function irA(n) {
    var C = window.DONCOCO_CAPA, antes = paso;
    if (n === antes) return;
    if (n < antes) { if (C) C.volver(antes - n); mostrar(n); return; }
    for (var k = antes; k < n; k++) if (C) C.paso(atras);
    mostrar(n);
  }
  function atras() { mostrar(Math.max(0, paso - 1)); }
  function mostrar(n) { if (n === 2 && paso < 2) { guardarDireccion(); if (DAT && DAT.guardarPerfil) DAT.guardarPerfil(); } paso = n; enviado = false; pintar(); if (n === 2) verStock(true); cuerpo.scrollTop = 0; titulo.focus({ preventScroll: true }); }

  var tAviso;
  function avisar(t, no) {
    aviso.textContent = ''; aviso.appendChild(crear('span', no ? null : 'ya', t));
    aviso.appendChild(boton2(null, 'Ver carrito', function () { aviso.hidden = true; abrir(); }));
    // con el detalle abierto (capa superior), el aviso va adentro: si no, queda tapado
    var capa = document.querySelector('dialog[open]'); (capa && capa !== panel ? capa : document.body).appendChild(aviso);
    aviso.hidden = false;
    aviso.classList.remove('carrito-aviso--mas'); clearTimeout(tAviso);
    tAviso = setTimeout(function () { aviso.hidden = true; }, 4000);
  }
  /* «Llevá también» (Jesús, 27/12: «al toque sugerirle más artículos que vayan con ese»): hasta 3 artículos en el mismo aviso, para sumar con un toque.
     Una vez por familia en cada página; si se suman varios juntos (calculadora, repetir pedido), no aparece. */
  var tMas, seguidos = 0, yaVistas = {};
  function sugerir(cod) {
    seguidos++; clearTimeout(tMas);
    tMas = setTimeout(function () {
      var solo = seguidos === 1, CAT = window.DONCOCO_CATALOGO, TAR = window.DONCOCO_TARJETA; seguidos = 0;
      if (!solo || panel.open || aviso.hidden || !CAT || !CAT.vaCon || !TAR) return;
      var a = CAT.porCodigo(cod); if (!a || yaVistas[a.sub.id]) return;
      var no = {}; items.forEach(function (x) { no[x.codigo] = 1; });
      var p = a.vars.filter(function (q) { return q.codigo === cod; })[0], l = CAT.vaCon(p, a.m, 3, no); if (!l.length) return;
      yaVistas[a.sub.id] = 1;
      var c = crear('div', 'mas'), x = boton2('mas__x', 'Cerrar', function () { aviso.hidden = true; }); c.appendChild(crear('p', 'mas__t', 'Llevá también'));
      l.forEach(function (o) {
        var q = o.p, f = crear('div', 'mas__a'), t = crear('div', 'mas__d'), nom = q.nombre + (q.detalle ? ' ' + q.detalle : ''); if (q.corte || q.foto) f.appendChild(TAR.imagen(TAR.IMG + (q.corte || q.foto), '', 56, true)); else f.classList.add('mas__a--sin');
        t.appendChild(crear('span', 'mas__n', nom)); t.appendChild(crear('span', 'mas__p', pesos(CAT.precioDe(q, o.m).n))); f.appendChild(t);
        var b = boton2('mas__b', 'Agregar', function () { if (buscar(q.codigo)) return; sumar(TAR.item(q, o.m), 1); b.textContent = 'Agregado'; b.disabled = true; seguir(); }); b.setAttribute('aria-label', 'Agregar ' + nom); f.appendChild(b); c.appendChild(f);
      });
      aviso.firstChild.textContent = 'Agregado a tu carrito'; aviso.appendChild(x); aviso.appendChild(c); aviso.classList.add('carrito-aviso--mas'); seguir();
      function seguir() { clearTimeout(tAviso); tAviso = setTimeout(function cerrar() { if (aviso.matches(':hover') || aviso.contains(document.activeElement)) { tAviso = setTimeout(cerrar, 3000); return; } aviso.hidden = true; }, 10000); }
    }, 60);
  }

  // Liquidación va al contado y sin ningún otro descuento: ni Lista Club, ni efectivo, ni cupón (29/12)
  function sinLiq() { return items.filter(function (it) { return !it.liq; }); }
  // Formas de pago con su total. «efectivo»: en compras de Lista Club (desde CLUB_DESDE) puede pedirle un precio mejor a su asesor (Jesús, 24/12)
  function formas() {
    var lis = total('lista'), cta = cuentaDe(items);
    var l = [{ id: 'contado', txt: cta.club ? 'Contado o transferencia · Lista Club' : 'Contado o transferencia', total: cta.total, cuotas: 1 }];
    if (lis) CUOTAS.forEach(function (c) { l.push({ id: 'mp' + c[0], txt: c[0] + ' cuotas con Mercado Pago', total: Math.ceil(lis * c[1] / c[0]) * c[0], cuotas: c[0], factor: c[1] }); });
    if (sumaContado(sinLiq()) >= CLUB_DESDE) l.push({ id: 'efectivo', txt: 'Quiero un precio mejor pagando en efectivo', det: 'Se acuerda con tu asesor por WhatsApp' + (items.some(function (it) { return it.liq; }) ? '. No incluye Liquidación' : ''), total: cta.total, cuotas: 1 });
    if (!l.some(function (o) { return o.id === pago; })) pago = 'contado';
    return l;
  }
  function elegida() { var l = formas(); return l.filter(function (o) { return o.id === pago; })[0] || l[0]; }

  // IVA discriminado: sale solo cuando todos los artículos traen su alícuota (campo iva, lo pone sync_precios.py desde PalJet)
  function ivaDe(forma, fl) {
    var con = items.filter(function (it) { return it.precio; }), club = forma.cuotas === 1 && cuentaDe(items).club, por = {}, suma = 0, neto = 0, r = [];
    if (!con.length || con.some(function (it) { return typeof it.iva !== 'number'; })) return null;
    con.forEach(function (it) {
      var u = forma.cuotas > 1 ? (it.lista || it.precio) * forma.factor : club && it.club && it.club < it.precio ? it.club : it.precio;
      por[it.iva] = (por[it.iva] || 0) + u * it.cant; suma += u * it.cant;
    });
    for (var a in por) por[a] *= forma.total / suma;   // las cuotas y los totales van redondeados: las partes tienen que cerrar
    if (fl) por[21] = (por[21] || 0) + fl;              // el flete lleva 21 %
    Object.keys(por).map(Number).sort(function (x, y) { return y - x; }).forEach(function (x) { var n = por[x] / (1 + x / 100); neto += n; if (x) r.push([x, por[x] - n]); });
    return { neto: neto, partes: r };
  }

  function pintar() {
    if (!panel) return;
    if (!items.length) paso = 0;
    titulo.textContent = TITULOS[paso];
    indice.textContent = ''; cuerpo.textContent = ''; barra.textContent = '';
    indice.hidden = barra.hidden = !items.length;
    cuerpo.className = 'carrito__cuerpo carrito__cuerpo--' + (paso + 1);
    if (!items.length) {
      cuerpo.appendChild(crear('p', 'carrito__vacio', 'Tu carrito está vacío.'));
      return;
    }
    PASOS.forEach(function (t, i) {
      var li = crear('li', 'carrito__paso' + (i < paso ? ' carrito__paso--hecho' : '')), b;
      b = boton2(null, null, function () { if (i < paso || i === paso + 1) seguir(i); });
      b.appendChild(crear('span', 'carrito__paso-n', String(i + 1))); b.appendChild(document.createTextNode(t));
      if (i === paso) b.setAttribute('aria-current', 'step');
      b.disabled = i > paso + 1;
      li.appendChild(b); indice.appendChild(li);
    });
    if (paso === 0) pasoLista(); else if (paso === 1) pasoDatos(); else pasoPago();
    pintarBarra(); pintarStock();
  }
  // Pasa de paso; de «Entrega y datos» a «Pago» revisa que esté completo
  function seguir(n) {
    if (n > paso && paso === 1 && !salteo) {
      var f = faltaEntrega(true).concat(DAT.faltan(true));
      if (f.length) {
        cuerpo.querySelector('[data-falta]').hidden = false;
        var c = f[0][1]; if (c) { c.inp.focus({ preventScroll: true }); c.el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
        return;
      }
    }
    irA(n);
  }

  /* 1 · artículos */
  function pasoLista() {
    var lista = crear('ul', 'carrito__lista');
    items.forEach(function (it) {
      var li = crear('li', 'carrito__item' + (it.foto ? '' : ' carrito__item--sinfoto'));
      if (it.foto) {
        var img = document.createElement('img');
        img.src = it.foto; img.alt = ''; img.width = 64; img.height = 64; img.loading = 'lazy';
        li.appendChild(img);
      }
      var tx = crear('div', 'carrito__tx');
      tx.appendChild(crear('p', 'carrito__nombre', it.nombre + (it.detalle ? ' · ' + it.detalle : '')));
      if (it.liq) tx.appendChild(crear('p', 'carrito__liq', 'Liquidación · no suma otros descuentos'));
      tx.appendChild(crear('p', 'carrito__meta', (it.marca ? it.marca + ' · ' : '') + (granel(it) ? '' : 'Cód. ' + it.codigo + ' · ') + (it.precio ? pesos(deLista(it)) + ' c/u de lista' : 'precio a confirmar')));
      var sk = crear('p', 'carrito__stock'); sk.setAttribute('data-stock', it.codigo); sk.setAttribute('role', 'status'); sk.hidden = true; tx.appendChild(sk);
      var cant = crear('div', 'carrito__cant');
      var quitar = boton2('carrito__quitar', 'Quitar', function () { cambiar(it.codigo, -it.cant); }); quitar.setAttribute('aria-label', 'Quitar ' + it.nombre);
      cant.appendChild(pasos({ cod: function () { return it.codigo; }, nombre: function () { return it.nombre; } }, 'pasos--fila')); cant.appendChild(quitar);
      tx.appendChild(cant);
      li.appendChild(tx);
      li.appendChild(crear('p', 'carrito__sub', it.precio ? pesos(deLista(it) * it.cant) : 'A confirmar'));
      lista.appendChild(li);
    });
    cuerpo.appendChild(lista);
    var pie = crear('div', 'carrito__pie'), cta = cuentaDe(items), faltan = sinPrecio();
    if (faltan < items.length) pie.appendChild(resumen(cta, null, null, faltan, items));
    var nc = notaClub(cta); if (nc) pie.appendChild(nc);
    if (faltan) pie.appendChild(crear('p', 'carrito__cuotas', faltan === items.length ? 'Tu asesor te pasa el precio de todo el pedido.' : 'Más ' + faltan + (faltan === 1 ? ' artículo' : ' artículos') + ' con precio a confirmar: te lo pasa tu asesor.'));
    pie.appendChild(boton2('carrito__vaciar', 'Vaciar el carrito', function () { items = []; guardar(); pintar(); panel.close(); }));
    cuerpo.appendChild(pie);
  }
  /* 2 · entrega y datos */
  function pasoDatos() {
    var pie = crear('div', 'carrito__pie');
    pie.appendChild(entrega(function () { return elegida().total; }, 'carrito', pintarBarra, true));
    var f = DAT.form(); f.addEventListener('recordar', guardarEnvio); pie.appendChild(f);
    var fa = crear('div', 'carrito__falta'); fa.setAttribute('data-falta', ''); fa.hidden = true;
    fa.appendChild(crear('p', null, 'Completá los datos marcados en rojo.'));
    fa.appendChild(boton2('enlace', 'Seguir igual y pasar los datos por WhatsApp', function () { salteo = true; irA(2); }));
    // cuando completó todo, el aviso se va solo
    pie.addEventListener('input', function () { if (!fa.hidden) fa.hidden = !faltaEntrega().concat(DAT.faltan()).length; });
    pie.appendChild(fa); cuerpo.appendChild(pie);
  }
  /* 3 · forma de pago y envío del pedido */
  function pasoPago() {
    var pie = crear('div', 'carrito__pie'), forma = elegida(), cta = cuentaDe(items), faltan = sinPrecio(), todoSin = faltan === items.length;
    var rs = crear('div', 'carrito__sinstock'); rs.setAttribute('data-stock-pago', ''); rs.setAttribute('role', 'status'); rs.hidden = true; pie.appendChild(rs);
    if (!todoSin) {
      var grupo = crear('fieldset', 'carrito__pago');
      grupo.appendChild(crear('legend', 'carrito__pago-tit carrito__pago-tit--oculto', 'Cómo pagás'));
      formas().forEach(function (o) {
        var lab = crear('label', 'carrito__op' + (o.id === pago ? ' carrito__op--activa' : '')), r = document.createElement('input'), tx = crear('span', 'carrito__op-tx');
        r.type = 'radio'; r.name = 'carrito-pago'; r.value = o.id; r.checked = o.id === pago;
        r.addEventListener('change', function () { pago = o.id; try { localStorage.setItem(CLAVE + '-pago', pago); } catch (e) {} enviado = false; pintar(); var x = cuerpo.querySelector('input[name="carrito-pago"]:checked'); if (x) x.focus(); });
        tx.appendChild(crear('span', 'carrito__op-nom', o.txt));
        tx.appendChild(crear('span', 'carrito__op-det', o.det || (o.cuotas > 1 ? o.cuotas + ' × ' + pesos(o.total / o.cuotas) + ' · total ' + pesos(o.total) : 'Total ' + pesos(o.total))));
        lab.appendChild(r); lab.appendChild(tx); grupo.appendChild(lab);
      });
      pie.appendChild(grupo);
      var fl = flete(forma.total, true);
      pie.appendChild(resumen(cta, forma.cuotas > 1 ? { n: forma.cuotas, total: forma.total } : null, fl, faltan, items));
      var iv = faltan ? null : ivaDe(forma, fl && fl.monto), A = !DAT.cuenta().cod && DAT.factura().letra === 'A';
      if (iv) {
        var di = crear('dl', 'cuenta cuenta--iva'), fila = function (a, b) { var d = crear('div'); d.appendChild(crear('dt', null, a)); d.appendChild(crear('dd', null, pesos(b))); di.appendChild(d); };
        fila(A ? 'Neto gravado' : 'Precio sin impuestos nacionales', iv.neto); iv.partes.forEach(function (x) { fila('IVA ' + String(x[0]).replace('.', ',') + '%', x[1]); }); pie.appendChild(di);
      } else pie.appendChild(crear('p', 'carrito__cuotas', A ? 'Los precios incluyen IVA. En tu Factura A va discriminado.' : 'Los precios incluyen IVA.'));
      if (forma.cuotas > 1) pie.appendChild(crear('p', 'carrito__cuotas', forma.cuotas + ' cuotas de ' + pesos(forma.total / forma.cuotas) + (fl && fl.monto ? ', más el flete' : '') + '. Las cuotas pueden cambiar según la promo vigente de tu tarjeta.'));
    }
    if (faltan) pie.appendChild(crear('p', 'carrito__cuotas', todoSin ? 'Tu asesor te pasa el precio de todo el pedido.' : 'Más ' + faltan + (faltan === 1 ? ' artículo' : ' artículos') + ' con precio a confirmar: te lo pasa tu asesor.'));
    // lo que va en el pedido, con «Cambiar»
    var rev = crear('div', 'carrito__rev');
    [['Entrega', entregaTexto()], ['Tus datos', DAT.resumen().concat(faltaEntrega().concat(DAT.faltan()).length ? ['Falta: ' + faltaEntrega().concat(DAT.faltan()).map(function (x) { return x[0]; }).join(', ')] : [])]].forEach(function (x) {
      var b = crear('div', 'carrito__rev-b'); b.appendChild(crear('p', 'carrito__pago-tit', x[0]));
      x[1].forEach(function (t) { b.appendChild(crear('p', /^Falta:/.test(t) ? 'carrito__rev-falta' : null, t)); }); rev.appendChild(b);
    });
    rev.appendChild(boton2('enlace', 'Cambiar', function () { irA(1); })); pie.appendChild(rev);
    pie.appendChild(crear('p', 'carrito__nota', 'Tu compra va con factura. Tu asesor te confirma stock, precio final y envío por WhatsApp antes de cobrarte. Entrega a 72 h hábiles, de 8 a 18 h, a pie de camión. Los montos del flete son finales, con IVA.'));
    cuerpo.appendChild(pie);
  }
  function entregaTexto() {
    if (!vaEnvio()) return ['Retiro en el corralón'];
    var l = [(envio.modo !== 'envio' && !soloAridos() ? 'Retiro el resto en el corralón. Áridos a ' : 'Envío a ') + (envio.lugar.trim() || 'mi obra')];
    if (envio.dir.trim()) l.push(envio.dir.trim());
    if (envio.ref.trim()) l.push(envio.ref.trim());
    if (envio.punto) l.push('Con la ubicación en el mapa');
    return l;
  }

  // Abajo, siempre a la vista: el total y el botón del paso
  function pintarBarra() {
    if (!items.length) return;
    barra.textContent = ''; barra.className = 'carrito__barra' + (paso === 2 && !enviado ? ' carrito__barra--fin' : '');
    if (enviado) {
      var ok = crear('div', 'carrito__ok'); ok.setAttribute('role', 'status');
      ok.appendChild(crear('p', 'carrito__ok-tit', 'Abrimos WhatsApp con tu pedido'));
      ok.appendChild(crear('p', null, 'Tocá enviar para que le llegue a tu asesor. ¿No se abrió?'));
      var ac = crear('div', 'carrito__ok-acc'); ac.appendChild(boton2('btn btn--negro btn--chico btn--sin-flecha', 'Abrir de nuevo', enviar));
      ac.appendChild(boton2('enlace', 'Ya lo mandé, vaciar el carrito', function () { items = []; guardar(); pintar(); panel.close(); })); ok.appendChild(ac);
      barra.appendChild(ok); return;
    }
    var forma = elegida(), fl = paso ? flete(forma.total, true) : null, faltan = sinPrecio(), t = crear('div', 'carrito__barra-tot');
    if (faltan < items.length) {
      t.appendChild(crear('span', 'carrito__barra-lab', (forma.cuotas > 1 ? 'Total en ' + forma.cuotas + ' cuotas' : 'Total contado') + (fl && fl.monto ? ' + flete' : '')));
      t.appendChild(crear('strong', 'd', pesos(forma.total + (fl && fl.monto ? fl.monto : 0))));
    } else { t.appendChild(crear('span', 'carrito__barra-lab', items.length + (items.length === 1 ? ' artículo' : ' artículos'))); t.appendChild(crear('strong', 'carrito__barra-conf', 'Precio a confirmar')); }
    barra.appendChild(t);
    barra.appendChild(paso < 2 ? boton2('btn btn--rojo carrito__sigue', 'Continuar', function () { seguir(paso + 1); })
      : boton2('btn btn--rojo carrito__enviar', forma.id === 'efectivo' ? 'Pedir precio a mi asesor' : 'Enviar por WhatsApp', enviar));
  }

  function enviar() {
    var a = document.createElement('a'), t = encodeURIComponent(mensaje());
    if (t.length > 7000) t = encodeURIComponent(mensaje(true));   // los pedidos muy largos van sin marca ni precio por renglón: el link de WhatsApp tiene un tope
    a.href = 'https://wa.me/' + numeroWA() + '?text=' + t;
    a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('data-wa-fijo', ''); a.textContent = 'Enviar pedido'; a.hidden = true;
    panel.appendChild(a); a.click(); a.remove();
    try { if (window.gtag) window.gtag('event', 'pedido_web', { value: elegida().total, currency: 'ARS', articulos: items.length, entrega: vaEnvio() ? 'envio' : 'retiro', pago: pago }); } catch (e) {}
    enviado = true; pintarBarra();
  }

  function mensaje(corto) {
    var cl = DAT.cuenta(), forma = elegida(), c = cuentaDe(items), hay = sinPrecio() < items.length;
    var l = ['Hola Don Coco' + (cl.cod ? ', soy ' + cl.nom + ', cliente N.º ' + cl.cod : '') + '. Quiero hacer este pedido desde la web:'];
    items.forEach(function (it) {
      l.push('- ' + it.cant + ' × ' + it.nombre + (it.detalle ? ' (' + it.detalle + ')' : '') + (it.marca && !corto ? ' ' + it.marca : '') +
        (granel(it) ? '' : ', cód. ' + it.codigo) + (it.liq ? ' [Liquidación, sin otro descuento]' : '') + (!it.precio ? ': precio a confirmar' : corto ? '' : ': ' + pesos(deLista(it) * it.cant) + ' de lista') + (faltaStock(it) === 'n' ? ' (la web lo da sin stock)' : faltaStock(it) === 'f' ? ' (la web avisa que no alcanza el stock)' : ''));
    });
    l.push('', '*Pago*');
    if (!hay) l.push('Me pasan el precio.');
    else if (forma.cuotas > 1) l.push(forma.cuotas + ' cuotas con Mercado Pago de ' + pesos(forma.total / forma.cuotas) + ' (total ' + pesos(forma.total) + ').');
    else {
      l.push((forma.id === 'efectivo' ? 'En efectivo. Total' : 'Contado o transferencia. Total') + (sinPrecio() ? ' de lo que tiene precio' : '') + ': ' + pesos(c.contado) + ' (de lista, ' + pesos(c.lista) + ').');
      if (c.club) l.push('Con precio Lista Club (compra desde ' + pesos(CLUB_DESDE) + '): ' + pesos(c.total) + '.');
      if (forma.id === 'efectivo') l.push('Quiero consultar un precio mejor pagando en efectivo' + (items.some(function (it) { return it.liq; }) ? ' (no incluye Liquidación).' : '.'));
    }
    var f = flete(forma.total, true);
    if (hay && f && f.monto && forma.cuotas === 1) l.push('Total con flete: ' + pesos(forma.total + f.monto) + '.');
    var dl = DAT.lineas(), fd = DAT.faltan().map(function (x) { return x[0]; });
    l.push('', '*Datos del cliente*'); l = l.concat(dl);
    if (fd.length) l.push('Falta que pase: ' + fd.join(', ') + '.');
    l.push('', '*Entrega*');
    if (!vaEnvio()) l.push('Retiro en el corralón.');
    else {
      var ret = envio.modo !== 'envio' && !soloAridos(); if (ret) l.push('El resto lo retiro en el corralón.');
      l.push((ret ? 'Áridos a: ' : 'Envío a: ') + (envio.lugar.trim() || '[barrio a confirmar]'));
      if (envio.dir.trim()) l.push('Dirección: ' + envio.dir.trim());
      if (envio.ref.trim()) l.push('Referencia: ' + envio.ref.trim());
      if (envio.punto) { l.push('Ubicación: ' + UBI.enlace(envio.punto)); if (UBI.coordenadas(envio.punto)) l.push('Lat y long: ' + UBI.coordenadas(envio.punto)); }
      if (aridos().length) l.push('Áridos: envío incluido en el precio.'); if (avisoZona()) l.push('Ojo, ' + avisoZona().replace('Para tu barrio te lo confirma tu asesor', 'Me confirman el precio para mi barrio'));
      if (f && !f.inc) l.push(f.z ? 'Flete: ' + (f.monto ? pesos(f.monto) : 'bonificado') + ' (zona ' + f.z.num + ', ' + f.z.n + ')' : 'Flete: el barrio no está en la lista, me lo confirman.');
    }
    l.push('', sinPrecio() ? 'Me pasan el precio que falta, y me confirman stock y entrega. Gracias.' : 'Me confirman stock y entrega, gracias.');
    return l.join('\n');
  }

  /* Stock en vivo (Jesús, 27/12): al abrir el carrito, al cambiar una cantidad y al pasar al pago. Avisa, no frena: el asesor ofrece otra opción */
  var vivo = {}, tStock, vuelta = 0;
  function faltaStock(it) { var e = vivo[it.codigo]; return e === 'n' ? 'n' : e === 'f' ? 'f' : ''; }
  function verStock(ya) {
    var V = window.DONCOCO_STOCK; clearTimeout(tStock); if (!V || !items.length) return;
    tStock = setTimeout(function () {
      var n = ++vuelta; V.ver(items.map(function (it) { return [it.codigo, it.cant]; })).then(function (s) { if (n !== vuelta) return; vivo = s; pintarStock(); });
    }, ya ? 0 : 500);
  }
  function pintarStock() {
    if (!panel) return;
    panel.querySelectorAll('[data-stock]').forEach(function (x) {
      var it = buscar(x.getAttribute('data-stock')), e = it && faltaStock(it), t = e === 'n' ? 'Sin stock en este momento. Tu asesor te ofrece otra opción.' : e === 'f' ? 'No alcanza el stock para esa cantidad. Tu asesor lo ve con vos.' : '';
      if (x.textContent !== t) x.textContent = t; x.hidden = !t;
    });
    var r = panel.querySelector('[data-stock-pago]'); if (!r) return;
    var l = items.filter(faltaStock); r.hidden = !l.length; r.textContent = '';
    if (l.length) { r.appendChild(crear('strong', null, 'Para revisar con tu asesor')); l.forEach(function (it) { r.appendChild(crear('p', null, it.nombre + (it.detalle ? ' · ' + it.detalle : '') + (faltaStock(it) === 'n' ? ': sin stock en este momento.' : ': no alcanza para ' + it.cant + '.'))); }); }
  }
  function cambiar(codigo, d) {
    var it = buscar(codigo);
    if (!it) return;
    it.cant = Math.max(0, Math.min(9999, it.cant + d));
    if (!it.cant) items = items.filter(function (x) { return x !== it; });
    guardar(); pintar();
  }

  /* ---------- API para las listas ---------- */
  // item: { codigo, nombre, detalle, marca, precio (contado), lista, foto }
  function agregar(item, cant) {
    sumar(item, cant);
    avisar('Agregado a tu carrito: ' + item.nombre + (item.detalle ? ' ' + item.detalle : '')); sugerir(item.codigo);
  }
  function sumar(item, cant) {
    armar();
    cant = Math.max(1, Math.min(9999, Math.round(cant || 1)));
    var it = buscar(item.codigo);
    if (it) { it.cant = Math.min(9999, it.cant + cant); it.precio = item.precio; it.lista = item.lista; it.club = item.club || 0; it.liq = !!item.liq; it.iva = item.iva; }
    else items.push({ codigo: item.codigo, nombre: item.nombre, detalle: item.detalle || '', marca: item.marca || '',
      precio: item.precio || 0, lista: item.lista || 0, club: item.club || 0, liq: !!item.liq, iva: item.iva, foto: item.foto || '', cant: cant });
    guardar(); if (panel.open) pintar();
  }
  // Deja la cantidad exacta de un artículo que ya está en el carrito; con 0 lo quita
  // y lo confirma (Jesús, 26/12: «es como que no se sabe y tuve que chequear en el carrito»)
  function fijar(codigo, n) {
    var it = buscar(codigo); if (!it) return;
    n = Math.max(0, Math.min(9999, Math.round(n) || 0)); if (n === it.cant) return;
    armar(); cambiar(codigo, n - it.cant); if (panel.open) return;
    var q = it.nombre + (it.detalle ? ' ' + it.detalle : '');
    if (n) avisar('En tu carrito: ' + n.toLocaleString('es-AR') + ' × ' + q); else avisar('Sacaste ' + q + ' del carrito.', 1);
  }
  /* «− cantidad +» (Jesús, 26/12/2026: sumar y restar desde el artículo, sin abrir el carrito). La cantidad también se escribe.
     Lo usan la tarjeta, el detalle y el carrito. o: { cod() → código, nombre() } */
  function pasos(o, clase) {
    var c = crear('div', 'pasos' + (clase ? ' ' + clase : '')), n = document.createElement('input'), dame = function () { return (buscar(o.cod()) || {}).cant || 0; };
    c.setAttribute('role', 'group');
    var menos = boton2('pasos__b', '−', function () { fijar(o.cod(), dame() - 1); }), mas = boton2('pasos__b pasos__b--mas', '+', function () { fijar(o.cod(), dame() + 1); });
    n.type = 'number'; n.min = 0; n.max = 9999; n.inputMode = 'numeric'; n.className = 'pasos__n'; n.setAttribute('enterkeyhint', 'done');
    n.addEventListener('focus', function () { n.select(); });
    n.addEventListener('change', function () { if (n.value === '' || isNaN(+n.value)) n.value = dame(); else fijar(o.cod(), +n.value); });
    n.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); n.blur(); } });
    c.appendChild(menos); c.appendChild(n); c.appendChild(mas);
    c.poner = function () { var k = dame(), nom = o.nombre(); n.value = k; c.setAttribute('aria-label', 'Cantidad en el carrito: ' + nom); n.setAttribute('aria-label', 'Cantidad de ' + nom); menos.setAttribute('aria-label', (k > 1 ? 'Uno menos de ' : 'Quitar del carrito: ') + nom); mas.setAttribute('aria-label', 'Uno más de ' + nom); };
    c.mas = mas; c.poner(); return c;
  }
  // Botón «Agregar»: una vez en el carrito se cambia por «− cantidad +». dameItem() se llama al tocar (toma el precio y la presentación del momento)
  function boton(dameItem, clase) {
    var ya = dameItem() || {}, ok = null, caja = crear('div', 'pone' + (clase ? ' pone--' + clase.split(' ').pop() : '')), b = crear('button', 'btn btn--chico btn--sin-flecha carrito-agregar' + (clase ? ' ' + clase : ''), 'Agregar'), p = null;
    b.type = 'button';
    b.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      var it = dameItem(); if (!it) return;
      var teclado = document.activeElement === b; agregar(it); if (teclado && p) p.mas.focus({ preventScroll: true });
    });
    caja.appendChild(b); caja.boton = b;
    caja.ver = function () {
      var it = dameItem() || ya, hay = !!buscar(it.codigo);
      if (hay && !p) { p = pasos({ cod: function () { return (dameItem() || ya).codigo; }, nombre: function () { var x = dameItem() || ya; return x.nombre + (x.detalle ? ' ' + x.detalle : ''); } }); caja.appendChild(p); ok = boton2('pone__ya ya', 'En tu carrito', function (e) { e.preventDefault(); e.stopPropagation(); abrir(); }); caja.appendChild(ok); }
      if (p) { if (!hay && p.contains(document.activeElement)) { b.hidden = false; b.focus({ preventScroll: true }); } p.hidden = ok.hidden = !hay; if (hay) { p.poner(); ok.setAttribute('aria-label', 'En tu carrito: ' + p.querySelector('input').value + '. Ver carrito'); } }
      b.hidden = hay;
    };
    caja.ver(); return caja;
  }
  // Todo lo que está a la vista sigue al carrito, se cambie desde donde se cambie
  window.addEventListener('doncoco-carrito', function () { if (panel && panel.open) verStock(); document.querySelectorAll('.pone').forEach(function (x) { if (x.ver) x.ver(); }); });
  // Junta «Consultar» y «Agregar» en una fila
  function acciones(consultar, dameItem) {
    var f = crear('div', 'carrito-acciones');
    f.appendChild(consultar);
    var b = boton(dameItem);
    b.boton.setAttribute('aria-label', 'Agregar al carrito: ' + (consultar.getAttribute('aria-label') || '').replace(/^Consultar por WhatsApp: /, ''));
    f.appendChild(b);
    return f;
  }

  window.DONCOCO_CARRITO = { cuenta: cuentaDe, resumen: resumen, deLista: deLista, entrega: entrega, flete: flete, notaClub: notaClub, zona: zonaDe, barrios: barrios, cantidad: unidades, abrir: abrir, agregar: agregar, boton: boton, pasos: pasos, tiene: function (c) { return (buscar(c) || {}).cant || 0; }, acciones: acciones };
  function listo() {
    ponerAlDia(); avisarMenu();
    if (/[?&]carrito\b/.test(location.search)) {   // enlace «Tu carrito» desde una página sin carrito
      try { history.replaceState(null, '', location.pathname + location.search.replace(/[?&]carrito\b/, '').replace(/^&/, '?') + location.hash); } catch (e) {}
      abrir();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', listo); else listo();
})();
