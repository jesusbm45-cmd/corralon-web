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

  function guardar() { try { localStorage.setItem(CLAVE, JSON.stringify(items)); } catch (e) {} }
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
  function unidades() { return items.reduce(function (s, it) { return s + it.cant; }, 0); }
  function total(campo) { return items.reduce(function (s, it) { return s + it[campo] * it.cant; }, 0); }

  /* ---------- Botón flotante y panel ---------- */
  var flot, panel, lista, pie, aviso;
  function armar() {
    if (flot) return;
    flot = crear('button', 'carrito-flot');
    flot.type = 'button';
    flot.addEventListener('click', abrir);
    document.body.appendChild(flot);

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
    pintar();
    if (panel.showModal) panel.showModal(); else panel.setAttribute('open', '');
  }
  var tAviso;
  function avisar(t) {
    aviso.textContent = t; aviso.hidden = false;
    clearTimeout(tAviso);
    tAviso = setTimeout(function () { aviso.hidden = true; }, 2600);
  }

  function pintar() {
    if (!flot) return;
    var n = unidades();
    flot.hidden = n === 0;
    flot.textContent = '';
    flot.appendChild(document.createTextNode('Tu carrito '));
    flot.appendChild(crear('span', 'carrito-flot__n', String(n)));
    flot.setAttribute('aria-label', 'Ver tu carrito: ' + n + (n === 1 ? ' artículo' : ' artículos'));

    lista.textContent = '';
    pie.textContent = '';
    if (!items.length) {
      lista.appendChild(crear('li', 'carrito__vacio', 'Todavía no agregaste artículos. Tocá «Agregar» en los que quieras pedir.'));
      return;
    }
    items.forEach(function (it) {
      var li = crear('li', 'carrito__item');
      if (it.foto) {
        var img = document.createElement('img');
        img.src = it.foto; img.alt = ''; img.width = 64; img.height = 64; img.loading = 'lazy';
        li.appendChild(img);
      }
      var tx = crear('div', 'carrito__tx');
      tx.appendChild(crear('p', 'carrito__nombre', it.nombre + (it.detalle ? ' · ' + it.detalle : '')));
      tx.appendChild(crear('p', 'carrito__meta', it.marca + ' · Cód. ' + it.codigo + ' · ' + pesos(it.precio) + ' c/u de contado'));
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
      li.appendChild(crear('p', 'carrito__sub', pesos(it.precio * it.cant)));
      lista.appendChild(li);
    });

    // Forma de pago: el cliente ve cómo le queda el total en cuotas (Mercado Pago, sobre el precio de lista)
    var lis = total('lista');
    var opciones = [{ id: 'contado', txt: 'Contado o transferencia', total: total('precio'), cuotas: 1 }];
    if (lis) CUOTAS.forEach(function (c) { opciones.push({ id: 'mp' + c[0], txt: c[0] + ' cuotas con Mercado Pago', total: Math.ceil(lis * c[1] / c[0]) * c[0], cuotas: c[0] }); });
    if (!opciones.some(function (o) { return o.id === pago; })) pago = 'contado';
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
    pie.appendChild(grupo);
    var elegida = opciones.filter(function (o) { return o.id === pago; })[0];
    var tot = crear('div', 'carrito__total');
    tot.appendChild(crear('span', 'carrito__total-lab', elegida.cuotas > 1 ? elegida.cuotas + ' cuotas de' : 'Total de contado o transferencia'));
    tot.appendChild(crear('span', 'carrito__total-n', pesos(elegida.cuotas > 1 ? elegida.total / elegida.cuotas : elegida.total)));
    pie.appendChild(tot);
    if (elegida.cuotas > 1) pie.appendChild(crear('p', 'carrito__cuotas', 'Total con Mercado Pago: ' + pesos(elegida.total) + ', calculado sobre el precio de lista (' + pesos(lis) + '). Las cuotas pueden cambiar según la promo vigente de tu tarjeta.'));
    pie.appendChild(crear('p', 'carrito__nota', 'Tu asesor te confirma stock, precio final y envío por WhatsApp antes de cobrarte. El envío se cobra según la zona.'));
    var env = crear('a', 'btn btn--rojo carrito__enviar', 'Enviar pedido por WhatsApp');
    env.href = 'https://wa.me/' + numeroWA() + '?text=' + encodeURIComponent(mensaje());
    env.target = '_blank'; env.rel = 'noopener';
    pie.appendChild(env);
    var vaciar = crear('button', 'carrito__vaciar', 'Vaciar el carrito'); vaciar.type = 'button';
    vaciar.addEventListener('click', function () { items = []; guardar(); pintar(); panel.close(); });
    pie.appendChild(vaciar);
  }

  function mensaje() {
    var l = ['Hola Don Coco, quiero hacer este pedido desde la web:'];
    items.forEach(function (it) {
      l.push('- ' + it.cant + ' × ' + it.nombre + (it.detalle ? ' (' + it.detalle + ')' : '') + ' ' + it.marca +
        ', cód. ' + it.codigo + (pago === 'contado' ? ': ' + pesos(it.precio * it.cant) : ''));
    });
    var lis = total('lista'), c = null;
    CUOTAS.forEach(function (x) { if ('mp' + x[0] === pago) c = x; });
    if (c && lis) {
      var t = Math.ceil(lis * c[1] / c[0]) * c[0];
      l.push('Forma de pago: ' + c[0] + ' cuotas con Mercado Pago de ' + pesos(t / c[0]) + ' (total ' + pesos(t) + ').');
    } else l.push('Forma de pago: contado o transferencia. Total: ' + pesos(total('precio')) + '.');
    l.push('Me confirman stock y envío, gracias.');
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
    if (it) { it.cant = Math.min(9999, it.cant + cant); it.precio = item.precio; it.lista = item.lista; }
    else items.push({ codigo: item.codigo, nombre: item.nombre, detalle: item.detalle || '', marca: item.marca || '',
      precio: item.precio, lista: item.lista || 0, foto: item.foto || '', cant: cant });
    guardar(); pintar();
    avisar('Agregaste ' + item.nombre + '. Tenés ' + unidades() + (unidades() === 1 ? ' artículo' : ' artículos') + ' en tu carrito.');
  }
  // Botón «Agregar» para poner al lado de «Consultar»; dameItem() se llama al tocar (toma el precio y la presentación del momento)
  function boton(dameItem, clase) {
    var b = crear('button', 'btn btn--chico btn--sin-flecha carrito-agregar' + (clase ? ' ' + clase : ''), 'Agregar');
    b.type = 'button';
    b.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      var it = dameItem();
      if (it && it.precio) agregar(it);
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

  window.DONCOCO_CARRITO = { agregar: agregar, boton: boton, acciones: acciones };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { if (items.length) armar(); });
  else if (items.length) armar();
})();
