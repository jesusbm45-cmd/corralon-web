/* ==========================================================
   Don Coco — carrito (etapa 1, 19/12/2026): arma el pedido y lo manda por WhatsApp al asesor.
   No cobra ni graba nada en PalJet: el asesor confirma precio, stock y envío.
   Lo usan precios-rubros.js y black-coco.js (botón «Agregar» al lado de «Consultar»). Va ANTES que ellos.
   El pedido queda guardado en este navegador (localStorage); si no se puede guardar, vive mientras la página está abierta.
   ========================================================== */
(function () {
  'use strict';

  var CLAVE = 'doncoco-carrito';
  var WA_LUISA = '5493874742440';
  var WA_DANTE = '5493874452416';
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
      var x = CAT.precioDe(p, m), club = p.club || 0;
      if (it.precio !== x.n || it.lista !== x.lista || (it.club || 0) !== club) { it.precio = x.n; it.lista = x.lista; it.club = club; cambio = true; }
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
  function buscar(codigo) { for (var i = 0; i < items.length; i++) if (items[i].codigo === codigo) return items[i]; return null; }
  // artículos distintos, no unidades: con 312 tornillos el botón decía 442 (Jesús, 24/12)
  function unidades() { return items.length; }
  // Envío (19/12): retiro o envío a un barrio; el flete sale de fletes-zonas.js (zonas del tablero)
  var FLT = window.DONCOCO_FLETES || null;
  var envio = { modo: 'retiro', lugar: '' };
  try { var ev = JSON.parse(localStorage.getItem(CLAVE + '-envio') || 'null'); if (ev && ev.modo) envio = ev; } catch (e) {}
  function guardarEnvio() { try { localStorage.setItem(CLAVE + '-envio', JSON.stringify(envio)); } catch (e) {} }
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
  // Flete según el total de la compra: desde el monto de la zona, bonificado
  function flete(base) {
    if (envio.modo !== 'envio') return null;
    var z = zonaDe(envio.lugar);
    if (!z) return { z: null, monto: 0 };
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
  function resumen(c, cuotas, f, faltan) {
    var dl = crear('dl', 'cuenta');
    function fila(a, b, cl) { var d = crear('div', cl || ''); d.appendChild(crear('dt', null, a)); d.appendChild(crear('dd', null, b)); dl.appendChild(d); }
    var env = f && f.monto ? f.monto : 0, tot = cuotas ? cuotas.total : c.total;
    fila('Materiales a precio de lista', pesos(c.lista));
    if (cuotas) { if (c.lista > cuotas.total) fila('Pagando en ' + cuotas.n + ' cuotas con Mercado Pago', '−' + pesos(c.lista - cuotas.total)); }
    else {
      if (c.lista > c.contado) fila('Pagando de contado o transferencia', '−' + pesos(c.lista - c.contado));
      if (c.club) fila('Lista Club, por comprar desde ' + pesos(CLUB_DESDE), '−' + pesos(c.ahorro));
    }
    if (f && f.z) fila('Envío · ' + f.z.n, f.monto ? pesos(f.monto) : 'Bonificado');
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

  /* ---------- Botón flotante y panel ---------- */
  var panel, lista, pie, aviso;
  function armar() {
    if (panel) return;
    panel = crear('dialog', 'carrito');
    panel.setAttribute('aria-labelledby', 'carrito-titulo');
    var cab = crear('div', 'carrito__cab');
    var h = crear('h2', 'carrito__titulo', 'Tu carrito');
    h.id = 'carrito-titulo';
    var cerrar = crear('button', 'carrito__cerrar', 'Cerrar');
    cerrar.type = 'button';
    cerrar.addEventListener('click', function () { panel.close(); });
    cab.appendChild(h); cab.appendChild(cerrar);
    lista = crear('ul', 'carrito__lista');
    pie = crear('div', 'carrito__pie');
    panel.appendChild(cab); panel.appendChild(lista); panel.appendChild(pie);
    panel.addEventListener('click', function (e) { if (e.target === panel) panel.close(); });
    document.body.appendChild(panel);

    aviso = crear('p', 'carrito-aviso');
    aviso.setAttribute('role', 'status');
    aviso.hidden = true;
    document.body.appendChild(aviso);
    pintar();
  }
  function abrir() {
    armar(); pintar();
    if (window.DONCOCO_CAPA) window.DONCOCO_CAPA.abrir(panel);
    else if (panel.showModal) { if (!panel.open) panel.showModal(); } else panel.setAttribute('open', '');
    panel.scrollTop = 0;
  }
  var tAviso;
  function avisar(t) {
    aviso.textContent = ''; aviso.appendChild(crear('span', null, t));
    var v = crear('button', null, 'Ver carrito'); v.type = 'button'; v.addEventListener('click', function () { aviso.hidden = true; abrir(); }); aviso.appendChild(v);
    // con el detalle abierto (capa superior), el aviso va adentro: si no, queda tapado
    var capa = document.querySelector('dialog[open]'); (capa && capa !== panel ? capa : document.body).appendChild(aviso);
    aviso.hidden = false;
    clearTimeout(tAviso);
    tAviso = setTimeout(function () { aviso.hidden = true; }, 4000);
  }

  function barrios() {
    if (!FLT || document.getElementById('carrito-barrios')) return;
    var dl = document.createElement('datalist'); dl.id = 'carrito-barrios';
    FLT.lugares.forEach(function (l) { var op = document.createElement('option'); op.value = l[0]; dl.appendChild(op); });
    document.body.appendChild(dl);
  }
  // Retiro o envío, con el barrio y el flete de la zona. Lo usan el carrito y la calculadora.
  function entrega(baseEnvio, donde, alCambiar) {
    var fe = crear('fieldset', 'carrito__pago carrito__envio');
    fe.appendChild(crear('legend', 'carrito__pago-tit', 'Entrega'));
    [['retiro', 'Retiro en el corralón', 'Sin cargo'], ['envio', 'Envío a domicilio', 'Elegí tu barrio y te mostramos el flete']].forEach(function (o) {
      var lab = crear('label', 'carrito__op' + (envio.modo === o[0] ? ' carrito__op--activa' : ''));
      var r = document.createElement('input');
      r.type = 'radio'; r.name = donde + '-envio'; r.value = o[0]; r.checked = envio.modo === o[0];
      r.addEventListener('change', function () { envio.modo = o[0]; guardarEnvio(); alCambiar(); });
      lab.appendChild(r);
      var tx = crear('span', 'carrito__op-tx');
      tx.appendChild(crear('span', 'carrito__op-nom', o[1]));
      tx.appendChild(crear('span', 'carrito__op-det', o[2]));
      lab.appendChild(tx);
      fe.appendChild(lab);
    });
    if (envio.modo === 'envio' && FLT) {
      var campo = crear('label', 'carrito__campo');
      campo.appendChild(crear('span', 'carrito__campo-lab', 'Barrio, loteo o localidad'));
      var inp = document.createElement('input');
      inp.className = 'carrito__barrio'; inp.type = 'text'; inp.autocomplete = 'off'; inp.value = envio.lugar;
      inp.placeholder = 'Ej.: Santa Ana, Limache, Cerrillos';
      inp.setAttribute('list', 'carrito-barrios');
      barrios();
      inp.addEventListener('change', function () { envio.lugar = inp.value; guardarEnvio(); alCambiar(); });
      campo.appendChild(inp);
      fe.appendChild(campo);
      var f0 = flete(baseEnvio);
      if (envio.lugar && f0 && !f0.z) fe.appendChild(crear('p', 'carrito__flete', 'No encontramos ese barrio en la lista. Elegilo de las opciones o mandá el pedido igual: tu asesor te pasa el flete.'));
      else if (f0 && f0.z) {
        fe.appendChild(crear('p', 'carrito__flete carrito__flete--zona', 'Zona ' + f0.z.num + ' · ' + f0.z.n + ': ' + (f0.monto ? 'flete ' + pesos(f0.monto) : 'flete bonificado')));
        fe.appendChild(crear('p', 'carrito__flete', f0.monto
          ? 'Te faltan ' + pesos(f0.falta) + ' para el flete bonificado (compras desde ' + pesos(f0.z.gratis) + ' en esta zona).'
          : 'Tu compra pasa los ' + pesos(f0.z.gratis) + ' de esta zona: no pagás flete.'));
      }
    }
    return fe;
  }

  function pintar() {
    if (!panel) return;
    lista.textContent = '';
    pie.textContent = '';
    if (!items.length) {
      lista.appendChild(crear('li', 'carrito__vacio', 'Todavía no agregaste artículos. Tocá «Agregar» en los que quieras pedir.'));
      return;
    }
    items.forEach(function (it) {
      var li = crear('li', 'carrito__item' + (it.foto ? '' : ' carrito__item--sinfoto'));
      if (it.foto) {
        var img = document.createElement('img');
        img.src = it.foto; img.alt = ''; img.width = 64; img.height = 64; img.loading = 'lazy';
        li.appendChild(img);
      }
      var tx = crear('div', 'carrito__tx');
      tx.appendChild(crear('p', 'carrito__nombre', it.nombre + (it.detalle ? ' · ' + it.detalle : '')));
      tx.appendChild(crear('p', 'carrito__meta', (it.marca ? it.marca + ' · ' : '') + (granel(it) ? '' : 'Cód. ' + it.codigo + ' · ') + (it.precio ? pesos(deLista(it)) + ' c/u de lista' : 'precio a confirmar')));
      var cant = crear('div', 'carrito__cant');
      var menos = crear('button', 'carrito__mas-menos', '−'); menos.type = 'button';
      menos.setAttribute('aria-label', 'Uno menos de ' + it.nombre);
      var num = crear('span', 'carrito__num', String(it.cant));
      var mas = crear('button', 'carrito__mas-menos', '+'); mas.type = 'button';
      mas.setAttribute('aria-label', 'Uno más de ' + it.nombre);
      var quitar = crear('button', 'carrito__quitar', 'Quitar'); quitar.type = 'button';
      quitar.setAttribute('aria-label', 'Quitar ' + it.nombre);
      menos.addEventListener('click', function () { cambiar(it.codigo, -1); });
      mas.addEventListener('click', function () { cambiar(it.codigo, 1); });
      quitar.addEventListener('click', function () { cambiar(it.codigo, -it.cant); });
      cant.appendChild(menos); cant.appendChild(num); cant.appendChild(mas); cant.appendChild(quitar);
      tx.appendChild(cant);
      li.appendChild(tx);
      li.appendChild(crear('p', 'carrito__sub', it.precio ? pesos(deLista(it) * it.cant) : 'A confirmar'));
      lista.appendChild(li);
    });

    // Forma de pago: el cliente ve cómo le queda el total en cuotas (Mercado Pago, sobre el precio de lista)
    var lis = total('lista');
    var cta = cuentaDe(items);
    var opciones = [{ id: 'contado', txt: cta.club ? 'Contado o transferencia · Lista Club' : 'Contado o transferencia', total: cta.total, cuotas: 1 }];
    if (lis) CUOTAS.forEach(function (c) { opciones.push({ id: 'mp' + c[0], txt: c[0] + ' cuotas con Mercado Pago', total: Math.ceil(lis * c[1] / c[0]) * c[0], cuotas: c[0] }); });
    if (!opciones.some(function (o) { return o.id === pago; })) pago = 'contado';
    var baseEnvio = (opciones.filter(function (o) { return o.id === pago; })[0] || opciones[0]).total;
    var fe = entrega(baseEnvio, 'carrito', function () { pintar(); var bb = panel.querySelector('.carrito__barrio'); if (bb && envio.modo === 'envio') bb.focus(); });
    pie.appendChild(fe);
    var grupo = crear('fieldset', 'carrito__pago');
    grupo.appendChild(crear('legend', 'carrito__pago-tit', 'Cómo pagás'));
    opciones.forEach(function (o) {
      var lab = crear('label', 'carrito__op' + (o.id === pago ? ' carrito__op--activa' : ''));
      var r = document.createElement('input');
      r.type = 'radio'; r.name = 'carrito-pago'; r.value = o.id; r.checked = o.id === pago;
      r.addEventListener('change', function () { pago = o.id; try { localStorage.setItem(CLAVE + '-pago', pago); } catch (e) {} pintar(); });
      lab.appendChild(r);
      var tx = crear('span', 'carrito__op-tx');
      tx.appendChild(crear('span', 'carrito__op-nom', o.txt));
      tx.appendChild(crear('span', 'carrito__op-det', o.cuotas > 1 ? o.cuotas + ' × ' + pesos(o.total / o.cuotas) + ' · total ' + pesos(o.total) : 'Total ' + pesos(o.total)));
      lab.appendChild(tx);
      grupo.appendChild(lab);
    });
    var faltan = sinPrecio(), todoSin = faltan === items.length;
    if (!todoSin) pie.appendChild(grupo);
    var elegida = opciones.filter(function (o) { return o.id === pago; })[0];
    var fl = flete(elegida.total);
    var conFlete = fl && fl.monto ? fl.monto : 0;
    var tot = resumen(cta, elegida.cuotas > 1 ? { n: elegida.cuotas, total: elegida.total } : null, fl, faltan);
    if (!todoSin) pie.appendChild(tot);
    var nc = elegida.cuotas > 1 ? null : notaClub(cta); if (nc) pie.appendChild(nc);
    if (faltan) pie.appendChild(crear('p', 'carrito__cuotas', (todoSin ? 'Tu asesor te pasa el precio de todo el pedido.' : 'Más ' + faltan + (faltan === 1 ? ' artículo' : ' artículos') + ' con precio a confirmar: te lo pasa tu asesor.')));
    if (elegida.cuotas > 1) pie.appendChild(crear('p', 'carrito__cuotas', elegida.cuotas + ' cuotas de ' + pesos(elegida.total / elegida.cuotas) + (conFlete ? ', más el flete' : '') + '. Las cuotas pueden cambiar según la promo vigente de tu tarjeta.'));
    pie.appendChild(crear('p', 'carrito__nota', 'Tu asesor te confirma stock, precio final y envío por WhatsApp antes de cobrarte. Entrega a 72 h hábiles, de 8 a 18 h, a pie de camión. Los montos del flete son finales, con IVA.'));
    var env = crear('a', 'btn btn--rojo carrito__enviar', 'Enviar pedido por WhatsApp');
    env.href = 'https://wa.me/' + numeroWA() + '?text=' + encodeURIComponent(mensaje());
    env.target = '_blank'; env.rel = 'noopener';
    pie.appendChild(env);
    var vaciar = crear('button', 'carrito__vaciar', 'Vaciar el carrito'); vaciar.type = 'button';
    vaciar.addEventListener('click', function () { items = []; guardar(); pintar(); panel.close(); });
    pie.appendChild(vaciar);
  }

  function mensaje() {
    var cl = {}; try { cl = JSON.parse(localStorage.getItem('doncoco-cliente') || 'null') || {}; } catch (e) {}   // lo guarda Mi cuenta
    var l = ['Hola Don Coco' + (cl.cod ? ', soy ' + cl.nom + ', cliente N.º ' + cl.cod : '') + '. Quiero hacer este pedido desde la web:'];
    items.forEach(function (it) {
      l.push('- ' + it.cant + ' × ' + it.nombre + (it.detalle ? ' (' + it.detalle + ')' : '') + (it.marca ? ' ' + it.marca : '') +
        (granel(it) ? '' : ', cód. ' + it.codigo) + (!it.precio ? ': precio a confirmar' : ': ' + pesos(deLista(it) * it.cant) + ' de lista'));
    });
    var lis = total('lista'), c = null, ct = cuentaDe(items);
    CUOTAS.forEach(function (x) { if ('mp' + x[0] === pago) c = x; });
    if (c && lis) {
      var t = Math.ceil(lis * c[1] / c[0]) * c[0];
      l.push('Forma de pago: ' + c[0] + ' cuotas con Mercado Pago de ' + pesos(t / c[0]) + ' (total ' + pesos(t) + ').');
    } else if (ct.contado) {
      l.push('Forma de pago: contado o transferencia. Total' + (sinPrecio() ? ' de lo que tiene precio' : '') + ': ' + pesos(ct.contado) + ' (de lista, ' + pesos(ct.lista) + ').');
      if (ct.club) l.push('Con precio Lista Club (compra desde ' + pesos(CLUB_DESDE) + '): ' + pesos(ct.total) + '.');
    }
    var base = c && lis ? Math.ceil(lis * c[1] / c[0]) * c[0] : ct.total;
    if (envio.modo === 'envio') {
      var f = flete(base);
      if (f && f.z) l.push('Envío a ' + envio.lugar + ' (zona ' + f.z.num + ', ' + f.z.n + '): ' + (f.monto ? 'flete ' + pesos(f.monto) : 'flete bonificado') + '.');
      else l.push('Envío a ' + (envio.lugar || '[mi barrio]') + ': me pasan el flete.');
      if (f && f.monto && !c) l.push('Total con flete: ' + pesos(ct.total + f.monto) + '.');
    } else l.push('Retiro en el corralón.');
    l.push(sinPrecio() ? 'Me pasan el precio que falta, y me confirman stock y envío. Gracias.' : 'Me confirman stock y envío, gracias.');
    return l.join('\n');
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
    armar();
    cant = Math.max(1, Math.min(9999, Math.round(cant || 1)));
    var it = buscar(item.codigo);
    if (it) { it.cant = Math.min(9999, it.cant + cant); it.precio = item.precio; it.lista = item.lista; it.club = item.club || 0; }
    else items.push({ codigo: item.codigo, nombre: item.nombre, detalle: item.detalle || '', marca: item.marca || '',
      precio: item.precio || 0, lista: item.lista || 0, club: item.club || 0, foto: item.foto || '', cant: cant });
    guardar(); pintar();
    avisar('Agregaste ' + item.nombre + '.');
  }
  // Botón «Agregar» para poner al lado de «Consultar»; dameItem() se llama al tocar (toma el precio y la presentación del momento)
  function boton(dameItem, clase) {
    var b = crear('button', 'btn btn--chico btn--sin-flecha carrito-agregar' + (clase ? ' ' + clase : ''), 'Agregar');
    b.type = 'button';
    b.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      var it = dameItem();
      if (!it) return;
      agregar(it);
      b.textContent = 'Agregado'; clearTimeout(b._t); b._t = setTimeout(function () { b.textContent = 'Agregar'; }, 1600);
    });
    return b;
  }
  // Junta «Consultar» y «Agregar» en una fila
  function acciones(consultar, dameItem) {
    var f = crear('div', 'carrito-acciones');
    f.appendChild(consultar);
    var b = boton(dameItem);
    b.setAttribute('aria-label', 'Agregar al carrito: ' + (consultar.getAttribute('aria-label') || '').replace(/^Consultar por WhatsApp: /, ''));
    f.appendChild(b);
    return f;
  }

  window.DONCOCO_CARRITO = { cuenta: cuentaDe, resumen: resumen, deLista: deLista, entrega: entrega, flete: flete, notaClub: notaClub, zona: zonaDe, barrios: barrios, cantidad: unidades, abrir: abrir, agregar: agregar, boton: boton, acciones: acciones };
  function listo() {
    ponerAlDia(); avisarMenu();
    if (/[?&]carrito\b/.test(location.search)) {   // enlace «Tu carrito» desde una página sin carrito
      try { history.replaceState(null, '', location.pathname + location.search.replace(/[?&]carrito\b/, '').replace(/^&/, '?') + location.hash); } catch (e) {}
      abrir();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', listo); else listo();
})();
