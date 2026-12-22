/* correo() dice si ya está cargada la clave de la casilla: si no, se entra con N.º de cliente + documento + factura (22/12).
   Mi cuenta Don Coco (21/12/2026): módulo del servidor de WhatsApp. SOLO LEE PalJet (GET).
   Alta: N.º de cliente + DNI/CUIT + número de una factura suya de los últimos 12 meses + código al correo.
   (El CUIT y el DNI son públicos: solos no alcanzan para mostrar compras de nadie.)
   Después se entra con el correo y un código. Nada de contraseñas.
   Se muestran solo los últimos 12 meses y las NC desde 2024: los acopios viejos los maneja gerencia. */
const crypto = require('crypto'), fs = require('fs'), path = require('path');
module.exports = function ({ DATA, pjJ, mail, correo = () => false, foto = null, origen = ['https://cdoncoco.com'], ahora = () => Date.now() }) {
  const ARCH = path.join(DATA, 'cuentas.json');
  let S = { cuentas: {}, novedades: {}, ses: {} };
  try { S = Object.assign(S, JSON.parse(fs.readFileSync(ARCH, 'utf8'))); } catch {}
  const guardar = () => { fs.writeFileSync(ARCH + '.tmp', JSON.stringify(S), { mode: 0o600 }); fs.renameSync(ARCH + '.tmp', ARCH); };
  const H = s => crypto.createHash('sha256').update(String(s)).digest('hex');
  const dig = s => String(s == null ? '' : s).replace(/\D/g, '');
  const esMail = s => /^[^\s@<>"',;]{1,64}@[^\s@<>"',;]+\.[a-z]{2,}$/i.test(s) && s.length < 120;
  const ddmm = d => String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' + d.getFullYear();
  const iso = d => d.toISOString().slice(0, 10);
  const L = (d, k) => ((d && d._embedded) || {})[k] || [];
  const error = (c, m) => Object.assign(new Error(m), { c });
  // frenos: por dirección, por cliente y por correo
  const F = new Map();
  const freno = (k, max, ms) => { const t = ahora(); if (F.size > 20000) F.clear(); const l = (F.get(k) || []).filter(x => t - x < ms); if (l.length >= max) throw error(429, 'Hiciste muchos intentos. Probá de nuevo más tarde.'); l.push(t); F.set(k, l); };
  const NO = 'Esos datos no coinciden. Revisá el N.º de cliente y el documento. La factura tiene que estar a tu nombre y ser de los últimos 24 meses. Si no la encontrás, pedile el número a tu vendedor.';
  const rango = (anios = 1) => { const h = new Date(ahora()), d = new Date(h); d.setFullYear(d.getFullYear() - anios); return { d, h, q: 'fecha_desde=' + ddmm(d) + '&fecha_hasta=' + ddmm(h) }; };
  async function paginas(ruta, k, tope = 6) { let o = []; for (let p = 0; p < tope; p++) { const d = await pjJ(ruta + '&page=' + p + '&size=80'); o = o.concat(L(d, k)); if (p + 1 >= ((d.page || {}).totalPages || 1)) break; } return o; }

  async function validar(cod, doc, fac) {
    cod = dig(cod); doc = dig(doc); fac = dig(String(fac || '').split('-').pop()).replace(/^0+/, '');
    if (!cod || cod.length > 8 || doc.length < 7 || doc.length > 11 || !fac) throw error(400, NO);
    const c = L(await pjJ('/clientes?codigo=' + cod.padStart(5, '0')), 'clienteResources').find(x => dig(x.codigo) === cod.padStart(5, '0') || dig(x.codigo) === cod);
    if (!c || c.es_generico || !c.es_activo) throw error(400, NO);
    const cu = dig(c.cuit), dn = dig(c.doc_nro);
    if (!((cu.length === 11 && (doc === cu || doc === cu.slice(2, 10).replace(/^0/, ''))) || (dn.length >= 7 && doc === dn))) throw error(400, NO);
    const fa = await paginas('/cprclientes?tipo_cpr=FA&cli_id=' + c.cliId + '&' + rango(2).q, 'cprClienteResources', 12); // para entrar sirve una factura de hasta 24 meses (Jesús, 22/12); se muestran 12
    if (!fa.some(x => String(x.nroCpr) === fac)) throw error(400, NO);
    return { cliId: c.cliId, cod: c.codigo, nom: String(c.nombreFantasia || c.razonSocial || '').trim() };
  }

  const PEN = new Map(); // código de 6 números: 15 minutos, 5 intentos
  async function mandarCodigo(m, tipo, datos) {
    freno('m:' + m, 5, 36e5);
    const cod = String(crypto.randomInt(0, 1e6)).padStart(6, '0');
    PEN.set(m, { h: H(m + cod), v: ahora() + 9e5, n: 0, tipo, datos });
    try { await mail(m, 'Tu código de Don Coco: ' + cod, 'Hola. Tu código para entrar a Mi cuenta Don Coco es ' + cod + '.\nVence en 15 minutos. Si no lo pediste vos, no hagas nada: nadie puede entrar sin este código.\n\nDon Coco, corralón y ferretería. cdoncoco.com'); } catch (e) { PEN.delete(m); console.error('correo:', String(e.message).slice(0, 120)); throw error(502, 'No pudimos mandar el correo. Probá de nuevo en unos minutos.'); }
  }
  const CACHE = new Map();
  async function datos(cta) {
    const g = CACHE.get(cta.cliId); if (g && ahora() - g.t < 6e5) return g.d;
    const r = rango(), des = iso(r.d);
    const [fa, nc, co] = await Promise.all([
      paginas('/cprclientes?tipo_cpr=FA&cli_id=' + cta.cliId + '&' + r.q, 'cprClienteResources'),
      paginas('/cprclientes?tipo_cpr=NC&tiene_saldo=true&cli_id=' + cta.cliId, 'cprClienteResources', 2),
      pjJ('/clientes/' + cta.cliId + '/comprometido?detalle=true').catch(() => null)]);
    const num = x => (x.letra || '') + ' ' + String(x.nro || 0).padStart(4, '0') + '-' + String(x.nroCpr).padStart(8, '0');
    const suya = x => !x.cliente || x.cliente.cliId == null || x.cliente.cliId === cta.cliId; // si PalJet ignorara el filtro, no se filtra nada de otro
    const viva = x => !/ANULAD/i.test(x.estado || '');
    // Movimientos de cada artículo pendiente (22/12): la factura suma y cada remito resta. Cada factura se sigue con lo que cuelga de ella (id_parent);
    // solo entran las de los últimos 12 meses que todavía tienen saldo. Lo anterior lo ve el vendedor (acopios viejos).
    const QUE = (t, c) => /factura/i.test(t) ? 'Compra' : /remito/i.test(t) ? (c < 0 ? 'Retiro o entrega' : 'Devolución') : /canje/i.test(t) ? 'Cambio' : t;
    const pend = co === null ? null : (co || []).filter(x => (x.articulo || {}).grupo_id !== 'SE' && !/^SER/.test((x.articulo || {}).codigo || '')).map(x => {
      const D = (x.detalle || []).filter(y => y.cpr && y.cantidad), por = new Map(D.map(y => [y.id, y]));
      const raizDe = y => { for (let i = 0; i < 50 && por.has(y.id_parent) && y.id_parent !== y.id; i++) y = por.get(y.id_parent); return y; }, G = new Map();
      for (const y of D) { const r = raizDe(y); if (!G.has(r)) G.set(r, []); G.get(r).push(y); }
      const dia = y => String(y.cpr.fecha_emision || '').slice(0, 10), red = n => Math.round(n * 1000) / 1000;
      const L = [...G].filter(([r, l]) => dia(r) >= des && red(l.reduce((s, y) => s + y.cantidad, 0)) > 0).flatMap(([, l]) => l).sort((p, q) => dia(p) < dia(q) ? -1 : dia(p) > dia(q) ? 1 : p.id - q.id); if (!L.length) return null;
      let s = 0; const mov = L.map(y => { s = red(s + y.cantidad); return { q: QUE(y.cpr.tipo || '', y.cantidad), d: num(y.cpr), f: dia(y), c: red(y.cantidad), s }; });
      return { n: String((x.articulo || {}).descripcion || '').trim(), cant: s, u: x.escala || '', fac: mov[0].d, f: mov[0].f, mov }; }).filter(Boolean);
    const ncs = nc.filter(x => suya(x) && viva(x) && x.saldo >= 1 && x.fecha_emision >= '2024-01-01').map(x => ({ n: num(x), f: x.fecha_emision, s: Math.floor(x.saldo) }));
    const d = { nom: cta.nom, cod: cta.cod, desde: des, al: new Date(ahora()).toISOString(), cocos: ncs.reduce((a, x) => a + x.s, 0), nc: ncs,
      compras: fa.filter(x => suya(x) && viva(x)).sort((a, b) => a.fecha_emision < b.fecha_emision ? 1 : -1).slice(0, 60).map(x => ({ n: num(x), f: x.fecha_emision, m: Math.round(x.monto), debe: x.saldo >= 1 ? Math.round(x.saldo) : 0 })), pend };
    CACHE.set(cta.cliId, { t: ahora(), d }); return d;
  }

  return async function (req, res, u, leer) {
    if (!u.pathname.startsWith('/c/')) return false;
    const o = req.headers.origin, ok = origen.includes(o);
    const sale = (c, b) => { res.writeHead(c, Object.assign({ 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', vary: 'Origin' }, ok ? { 'access-control-allow-origin': o, 'access-control-allow-headers': 'content-type,authorization', 'access-control-allow-methods': 'POST,GET,OPTIONS' } : {})); res.end(b === undefined ? '' : JSON.stringify(b)); return true; };
    if (req.method === 'OPTIONS') return sale(ok ? 204 : 403);
    if (o && !ok) return sale(403, { ok: false });
    // el proxy agrega la dirección real al final de la lista: lo de adelante lo puede escribir cualquiera
    const ip = String(req.headers['x-forwarded-for'] || '').split(',').pop().trim() || req.socket.remoteAddress;
    try {
      if (u.pathname === '/c/foto' && foto) {
        if (req.method === 'GET') return sale(200, foto.ver(u.searchParams.get('id') || ''));
        if (req.method === 'POST') return sale(200, await foto.pedir(JSON.parse((await leer(req)).toString('utf8') || '{}'), () => freno('foto:' + ip, 8, 36e5)));
      }
      if (u.pathname === '/c/modo') return sale(200, { ok: true, correo: correo() });
      const b = req.method === 'POST' ? JSON.parse((await leer(req)).toString('utf8') || '{}') : {};
      const m = String(b.mail || '').trim().toLowerCase();
      if (correo() && req.method === 'POST' && ['/c/alta', '/c/entrar', '/c/novedades'].includes(u.pathname)) { freno('ip:' + ip, 12, 36e5); if (!esMail(m)) throw error(400, 'Revisá el correo.'); }
      if (!correo() && u.pathname === '/c/entrar' && req.method === 'POST') {
        freno('ip:' + ip, 12, 36e5); freno('cod:' + dig(b.cod).replace(/^0+/, ''), 10, 864e5);
        const c = await validar(b.cod, b.doc, b.fac), k = 'c' + c.cliId, f = new Date(ahora()).toISOString();
        S.cuentas[k] = { ...c, mail: '', f: (S.cuentas[k] || {}).f || f, u: f };
        const t = crypto.randomBytes(32).toString('hex'); S.ses[H(t)] = { mail: k, v: ahora() + 30 * 864e5 };
        for (const x in S.ses) if (S.ses[x].v < ahora()) delete S.ses[x];
        guardar(); return sale(200, { ok: true, t });
      }
      if (!correo() && !['/c/yo', '/c/salir'].includes(u.pathname)) return sale(404, { ok: false });
      if (u.pathname === '/c/alta' && req.method === 'POST') {
        freno('cod:' + dig(b.cod).replace(/^0+/, ''), 6, 864e5);
        const c = await validar(b.cod, b.doc, b.fac);
        const ya = Object.values(S.cuentas).find(x => x.cliId === c.cliId);
        if (ya && ya.mail && ya.mail !== m) throw error(409, 'Ese cliente ya tiene una cuenta con otro correo. Para cambiarlo, hablá con tu vendedor.');
        await mandarCodigo(m, 'alta', { ...c, nov: b.nov === true }); return sale(200, { ok: true });
      }
      if (u.pathname === '/c/entrar' && req.method === 'POST') { if (S.cuentas[m]) await mandarCodigo(m, 'entrar'); return sale(200, { ok: true }); } // igual respuesta exista o no
      if (u.pathname === '/c/novedades' && req.method === 'POST') { if (b.nov !== true) throw error(400, 'Marcá que querés recibir novedades.'); await mandarCodigo(m, 'nov', { nom: String(b.nom || '').slice(0, 60) }); return sale(200, { ok: true }); }
      if (u.pathname === '/c/codigo' && req.method === 'POST') {
        freno('cip:' + ip, 40, 36e5);
        const p = PEN.get(m), malo = error(400, 'El código no es correcto o venció. Pedí uno nuevo.');
        if (!p || p.v < ahora() || ++p.n > 5) { PEN.delete(m); throw malo; }
        if (p.h !== H(m + dig(b.codigo))) throw malo;
        PEN.delete(m);
        const f = new Date(ahora()).toISOString();
        if (p.tipo === 'nov') { S.novedades[m] = { nom: p.datos.nom, f, baja: H(m + f + Math.random()).slice(0, 24) }; guardar(); return sale(200, { ok: true, nov: true }); }
        if (p.tipo === 'alta') { const { nov, ...c } = p.datos; if (Object.values(S.cuentas).some(x => x.cliId === c.cliId && x.mail && x.mail !== m)) throw error(409, 'Ese cliente ya tiene una cuenta.'); delete S.cuentas['c' + c.cliId]; S.cuentas[m] = { ...c, mail: m, f }; if (nov) S.novedades[m] = { nom: c.nom, f, baja: H(m + f + Math.random()).slice(0, 24) }; }
        const t = crypto.randomBytes(32).toString('hex'); S.ses[H(t)] = { mail: m, v: ahora() + 30 * 864e5 };
        for (const k in S.ses) if (S.ses[k].v < ahora()) delete S.ses[k];
        guardar(); return sale(200, { ok: true, t });
      }
      if (u.pathname === '/c/baja') { const k = u.searchParams.get('b') || String(b.b || ''); const e = k.length === 24 && Object.keys(S.novedades).find(x => S.novedades[x].baja === k); if (e && req.method === 'POST') { delete S.novedades[e]; guardar(); } return sale(200, { ok: true }); }
      const tk = H(String(req.headers.authorization || '').replace(/^Bearer /, '')), s = S.ses[tk], cta = s && s.v > ahora() && S.cuentas[s.mail];
      if (!cta) return sale(401, { ok: false, err: 'Entrá de nuevo.' });
      if (u.pathname === '/c/salir' && req.method === 'POST') { delete S.ses[tk]; guardar(); return sale(200, { ok: true }); }
      if (u.pathname === '/c/nov' && req.method === 'POST') { if (!cta.mail) throw error(400, 'Registrate con tu correo para recibir novedades.'); const f = new Date(ahora()).toISOString(); if (b.nov === true) S.novedades[cta.mail] = { nom: cta.nom, f, baja: H(cta.mail + f + Math.random()).slice(0, 24) }; else delete S.novedades[cta.mail]; guardar(); return sale(200, { ok: true, nov: b.nov === true }); }
      if (u.pathname === '/c/yo' && s.v < ahora() + 29 * 864e5) { s.v = ahora() + 30 * 864e5; guardar(); } // cada visita renueva los 30 días
      if (u.pathname === '/c/yo') return sale(200, { ok: true, ...(correo() && cta.mail ? { nov: !!S.novedades[cta.mail] } : {}), d: await datos(cta) });
      return sale(404, { ok: false });
    } catch (e) { return sale(e.c || 502, { ok: false, err: e.c ? e.message : 'No pudimos consultar el sistema en este momento. Probá en unos minutos.' }); }
  };
};
