
/* correo() dice si ya está cargada la clave de la casilla: si no, se entra con N.º de cliente + documento + factura (22/12).
   Mi cuenta Don Coco (21/12/2026): módulo del servidor de WhatsApp. SOLO LEE PalJet (GET).
   Alta: N.º de cliente + DNI/CUIT + número de una factura suya de los últimos 12 meses + código al correo.
   (El CUIT y el DNI son públicos: solos no alcanzan para mostrar compras de nadie.)
   Después se entra con el correo y un código. Nada de contraseñas.
   Se muestran solo los últimos 12 meses y las NC desde 2024: los acopios viejos los maneja gerencia. */
const crypto = require('crypto'), fs = require('fs'), path = require('path');
module.exports = function ({ DATA, pjJ, mail, correo = () => false, foto = null, asistente = null, calif = async () => null, origen = ['https://cdoncoco.com'], ahora = () => Date.now() }) {
  const ARCH = path.join(DATA, 'cuentas.json');
  let S = { cuentas: {}, claves: {}, dirs: {}, novedades: {}, ses: {}, obras: {}, contactos: {}, act: {}, uso: {} };
  try { S = Object.assign(S, JSON.parse(fs.readFileSync(ARCH, 'utf8'))); } catch {}
  const guardar = () => { fs.writeFileSync(ARCH + '.tmp', JSON.stringify(S), { mode: 0o600 }); fs.renameSync(ARCH + '.tmp', ARCH); };
  /* Uso de Mi cuenta (25/12, Jesús: «métricas de uso de esta sección»): cuántas veces por día se usa cada función, sin decir quién.
     Por cliente solo queda primera visita, última y cantidad. Se junta y se guarda cada 20 segundos. */
  const EVS = ['obra_crear', 'obra_ver', 'obra_borrar', 'obra_asignar', 'excel', 'envio', 'cambio', 'vendedor', 'etapa', 'etapa_articulo', 'pago_aviso', 'guia_inicio', 'guia_fin', 'asistente', 'consumo', 'correo_si', 'correo_no', 'visita', 'entro', 'no_entro', 'cuenta_crear', 'repetir'];
  let sucio = false; const luego = () => { if (sucio) return; sucio = true; const z = setTimeout(() => { sucio = false; try { guardar(); } catch (e) { console.error('uso:', e.message); } }, 2e4); if (z.unref) z.unref(); };
  const diaAR = () => new Date(ahora() - 108e5).toISOString().slice(0, 10);
  const contar = e => { if (!EVS.includes(e)) return false; const d = diaAR(); if (!S.uso[d]) { S.uso[d] = {}; for (const k of Object.keys(S.uso).sort().slice(0, -400)) delete S.uso[k]; } S.uso[d][e] = (S.uso[d][e] || 0) + 1; luego(); return true; };
  const visito = id => { const t = ahora(), a = S.act[id] || (S.act[id] = { p: t, u: 0, n: 0, m: {} }); if (t - a.u > 18e5) { a.n++; contar('visita'); const m = diaAR().slice(0, 7); a.m = a.m || {}; a.m[m] = (a.m[m] || 0) + 1; } a.u = t; luego(); };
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
  const NOF = 'Esos datos no coinciden. Revisá el N.º de cliente y el documento. La factura tiene que estar a tu nombre y ser de los últimos 24 meses. Si no la encontrás, pedile el número a tu vendedor.';
  const rango = (anios = 1) => { const h = new Date(ahora()), d = new Date(h); d.setFullYear(d.getFullYear() - anios); return { d, h, q: 'fecha_desde=' + ddmm(d) + '&fecha_hasta=' + ddmm(h) }; };
  async function paginas(ruta, k, tope = 6) { let o = []; for (let p = 0; p < tope; p++) { const d = await pjJ(ruta + '&page=' + p + '&size=80'); o = o.concat(L(d, k)); if (p + 1 >= ((d.page || {}).totalPages || 1)) break; } return o; }

  /* 26/12/2026 (Jesús): registro con N.º de cliente, DNI o CUIT, correo y contraseña; después, correo y contraseña (la sugiere y completa el navegador).
     La contraseña se guarda con scrypt y sal propia: nadie la puede leer, tampoco nosotros. Una sola por cliente; para cambiarla, gerencia la borra desde el panel. */
  const NOC = 'Esos datos no coinciden. Revisá el N.º de cliente y el documento, o pedíselos a tu vendedor.';
  const scr = (clave, sal) => new Promise((ok, no) => crypto.scrypt(String(clave).normalize('NFKC'), sal, 32, (e, k) => e ? no(e) : ok(k)));
  const igual = async (clave, c) => { const k = await scr(clave, (c && c.s) || 'nadie'); return !!c && crypto.timingSafeEqual(k, Buffer.from(c.h, 'hex')); };   // tarda lo mismo exista o no
  const cod0 = x => dig(x).replace(/^0+/, '');
  const abrir = (c, mail) => { const k = 'c' + c.cliId, f = new Date(ahora()).toISOString(), t = crypto.randomBytes(32).toString('hex');
    S.cuentas[k] = { cliId: c.cliId, cod: c.cod, nom: c.nom, mail: '', f: (S.cuentas[k] || {}).f || f, u: f }; S.ses[H(t)] = { mail: k, v: ahora() + 30 * 864e5 };
    for (const x in S.ses) if (S.ses[x].v < ahora()) delete S.ses[x]; contar('entro'); guardar(); return t; };
  async function crearCuenta(b, ip) {
    freno('ip:' + ip, 12, 36e5);
    const m = String(b.mail || '').trim().toLowerCase(), cl = String(b.clave || ''), doc = dig(b.doc);
    if (!esMail(m)) throw error(400, 'Revisá el correo.');
    if (cl.length < 8 || cl.length > 200) throw error(400, 'La contraseña tiene que tener 8 caracteres o más.');
    if ([dig(b.cod), cod0(b.cod), doc, m].includes(cl.toLowerCase()) || /^(\d)\1+$|^12345678/.test(cl)) throw error(400, 'Esa contraseña es muy fácil de adivinar. Elegí otra.');
    freno('cod:' + cod0(b.cod), 6, 864e5); freno('doc:' + doc, 6, 864e5);   // sin esto se podría probar número por número con el CUIT de otro
    let c; try { c = await validar(b.cod, doc, null); } catch (e) { if (e.c === 400) contar('no_entro'); throw e; }
    if (S.claves[c.cliId]) throw error(409, 'Ese cliente ya tiene una cuenta. Entrá con tu correo. Si no fuiste vos o no te acordás la contraseña, avisale a tu vendedor.');
    if (Object.values(S.claves).some(x => x.mail === m)) throw error(409, 'Ese correo ya está en otra cuenta. Usá otro o hablá con tu vendedor.');
    const sal = crypto.randomBytes(16).toString('hex'), h = (await scr(cl, sal)).toString('hex');
    if (S.claves[c.cliId]) throw error(409, 'Ese cliente ya tiene una cuenta. Entrá con tu correo.');
    const f = new Date(ahora()).toISOString(); S.claves[c.cliId] = { ...c, mail: m, s: sal, h, f };
    if (b.nov === true) { S.contactos[c.cliId] = { mail: m, f, baja: H(m + f + Math.random()).slice(0, 24) }; contar('correo_si'); }
    for (const x in S.ses) if (S.ses[x].mail === 'c' + c.cliId) delete S.ses[x];   // las entradas viejas, con factura, se cierran
    contar('cuenta_crear'); return abrir(c, m);
  }
  async function entrarClave(b, ip) {
    const m = String(b.mail || '').trim().toLowerCase(); freno('ipc:' + ip, 20, 36e5); freno('mc:' + m + ip, 8, 9e5); freno('mct:' + m, 60, 864e5);
    const c = Object.values(S.claves).find(x => x.mail === m); if (!await igual(String(b.clave || '').slice(0, 200), c)) { contar('no_entro'); throw error(400, 'El correo o la contraseña no coinciden.'); }
    return abrir(c, m);
  }
  // Panel (gerencia): borra la contraseña de un cliente y cierra sus sesiones. Sus obras y datos quedan; se vuelve a registrar.
  const blanquear = cod => { const id = Object.keys(S.claves).find(k => cod0(S.claves[k].cod) === cod0(cod)); if (!cod0(cod) || !id) return null;
    const nom = S.claves[id].nom; delete S.claves[id]; for (const x in S.ses) if (S.ses[x].mail === 'c' + id) delete S.ses[x]; guardar(); return nom; };

  async function validar(cod, doc, fac) {   // fac === null: no se pide factura
    const sinF = fac === null, NO = sinF ? NOC : NOF;
    cod = dig(cod); doc = dig(doc); fac = dig(String(fac || '').split('-').pop()).replace(/^0+/, '');
    if (!cod || cod.length > 8 || doc.length < 7 || doc.length > 11 || (!fac && !sinF)) throw error(400, NO);
    const c = L(await pjJ('/clientes?codigo=' + cod.padStart(5, '0')), 'clienteResources').find(x => dig(x.codigo) === cod.padStart(5, '0') || dig(x.codigo) === cod);
    if (!c || c.es_generico || !c.es_activo) throw error(400, NO);
    const cu = dig(c.cuit), dn = dig(c.doc_nro);
    if (!((cu.length === 11 && (doc === cu || doc === cu.slice(2, 10).replace(/^0/, ''))) || (dn.length >= 7 && doc === dn))) throw error(400, NO);
    if (sinF) return { cliId: c.cliId, cod: c.codigo, nom: String(c.nombreFantasia || c.razonSocial || '').trim() };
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
  const numDe = x => (x.letra || '') + ' ' + String(x.nro || 0).padStart(4, '0') + '-' + String(x.nroCpr).padStart(8, '0');
  // Contrarreembolso de una factura (val_tipo_id 9). Si PalJet informa saldo o estado del valor, se usa; si no, est queda vacío y la web no dice que se debe.
  const SINCR = new Set();
  async function crDe(id) {
    if (id == null || SINCR.has(id)) return null; if (SINCR.size > 20000) SINCR.clear();
    try {
      const d = await pjJ('/cprclientes/' + encodeURIComponent(id) + '?expand=valores'), V = (Array.isArray(d.valores) ? d.valores : L(d, 'valores')).filter(v => +v.val_tipo_id === 9 || /contrar/i.test(v.descripcion || ''));
      if (!V.length) { SINCR.add(id); return null; }
      const e = V.map(v => String(v.estado || '')).join(' '), sal = V.every(v => typeof v.saldo === 'number') ? V.reduce((a, v) => a + v.saldo, 0) : null, m = Math.round(V.reduce((a, v) => a + (+v.monto || 0), 0));
      const est = sal !== null ? (sal < 1 ? 'pago' : 'debe') : /cancel|cobrad|pagad/i.test(e) ? 'pago' : /pend|parc/i.test(e) ? 'debe' : '';
      return { m: sal !== null && sal >= 1 ? Math.round(sal) : m, est, vale: ((V.map(v => v.descripcion || '').join(' ').match(/VALE\s*N\S*\s*(\d+)/i) || [])[1] || '') };
    } catch { return null; }
  }
  /* Qué trae cada factura, para los gráficos de consumo (25/12). Se lee de a tandas y queda solo en memoria: no se guarda en disco.
     Los renglones se ajustan para que sumen el total de la factura (los descuentos van en el pie). */
  const DET = new Map(), FALLA = new Map(), IDS = new Map();
  async function detDe(x) {
    if (DET.has(x.id) || (FALLA.get(x.id) || 0) > ahora()) return; if (DET.size > 20000) DET.clear();
    try {
      const d = await pjJ('/cprclientes/' + encodeURIComponent(x.id) + '?expand=detalle'), l = Array.isArray(d.detalle) ? d.detalle : L(d, 'detalle'), n = v => (Number.isFinite(+v) ? +v : 0);
      const R = l.map(y => { const a = y.articulo || {}, c = n(y.cantidad != null ? y.cantidad : y.cant), p = n(y.pr_final != null ? y.pr_final : y.precio_final != null ? y.precio_final : y.pr_vta); return [String(a.codigo || y.cod_articulo || y.codigo || '').trim(), txt(a.descripcion || y.descripcion, 90), c, txt(typeof y.escala === 'string' ? y.escala : (y.escala || {}).descripcion || (typeof a.escala === 'string' ? a.escala : ''), 14), c * p]; }).filter(y => y[1] && y[2] > 0);
      const t = R.reduce((s, y) => s + y[4], 0); if (!R.length) { FALLA.set(x.id, ahora() + 36e5); return; }
      R.forEach(y => { y[4] = t > 0 ? Math.round(y[4] * x.m / t) : 0; }); DET.set(x.id, R);
    } catch { FALLA.set(x.id, ahora() + 6e5); }
  }
  async function detalles(cta) {
    await datos(cta); const F = IDS.get(cta.cliId) || [], fin = Date.now() + 8000;
    for (let i = 0; i < F.length && Date.now() < fin;) { const t = []; while (i < F.length && t.length < 5) { const x = F[i++]; if (!DET.has(x.id) && !((FALLA.get(x.id) || 0) > ahora())) t.push(x); } if (t.length) await Promise.race([Promise.all(t.map(detDe)), new Promise(z => setTimeout(z, Math.max(500, fin - Date.now())))]); }
    const det = {}; let faltan = 0, mal = 0; for (const x of F) { if (DET.has(x.id)) det[x.n] = DET.get(x.id); else if ((FALLA.get(x.id) || 0) > ahora()) mal++; else faltan++; } return { ok: true, det, faltan, mal };
  }
  const ORIG = new Map();
  async function origenDe(id) {
    if (id == null || ORIG.has(id)) return; if (ORIG.size > 20000) ORIG.clear();
    try {
      const d = await pjJ('/cprclientes/' + encodeURIComponent(id) + '/a_partir'), l = Array.isArray(d) ? d : Object.values((d && d._embedded) || {}).find(Array.isArray) || (d && d.content) || [];
      const f = l.map(x => x && (x.cpr || x)).find(x => x && x.nroCpr != null && x.id !== id && /^(fa|factura)/i.test(x.tipo || x.tipo_cpr || '')); ORIG.set(id, f ? numDe(f) : null);
    } catch {}
  }
  /* Obras del cliente: nombre, dirección y qué comprobantes van en cada una. Se guardan acá, no en PalJet (solo lectura).
     doc es una copia chica de lo asignado, para que el total de una obra larga no se achique cuando la factura pasa los 12 meses. */
  const NUMC = /^[A-Z]? \d{4,5}-\d{8}$/, txt = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
  function conObras(cta, d) {
    const O = S.obras[cta.cliId]; if (!O) return { ...d, obras: { l: [], a: {} } };
    const vivos = new Set([...d.compras, ...(d.nca || [])].map(x => x.n)), viejos = Object.entries(O.doc || {}).filter(([n, x]) => !vivos.has(n) && O.a[n] && x.f < d.desde).map(([n, x]) => ({ n, f: x.f, m: x.m, t: x.t, o: x.o || null, debe: 0, arch: true }));
    return { ...d, compras: d.compras.concat(viejos.filter(x => x.t === 'FA')), nca: d.nca && d.nca.concat(viejos.filter(x => x.t !== 'FA')), obras: { l: O.l, a: O.a, ven: O.ven || '', env: O.env || [] } };
  }
  function grabarObras(cta, b, d) {
    const l = [], a = Object.create(null), ids = new Set(), ant = S.obras[cta.cliId] || {};
    for (const x of Array.isArray(b.l) ? b.l.slice(0, 40) : []) { const id = String((x && x.id) || ''), nom = txt(x && x.nom, 60); if (!/^[a-z0-9]{4,16}$/.test(id) || ids.has(id) || !nom) continue; ids.add(id); l.push({ id, nom, dir: txt(x.dir, 120), bar: txt(x.bar, 80), eta: /^[a-z]{3}$/.test(x.eta || '') ? x.eta : '' }); }
    const C = new Map([...d.compras.map(x => [x.n, { t: 'FA', f: x.f, m: x.m }]), ...(d.nca || []).map(x => [x.n, { t: x.t, f: x.f, m: x.m, o: x.o }])]), doc = {};
    for (const [n, id] of Object.entries(b.a && typeof b.a === 'object' ? b.a : {}).slice(0, 1000)) if (NUMC.test(n) && ids.has(id)) { const c = C.get(n) || (ant.doc || {})[n]; if (!c) continue; a[n] = id; doc[n] = c; }   // solo comprobantes que son suyos
    for (const x of d.nca || []) if (x.o && a[x.o] && !a[x.n]) { a[x.n] = a[x.o]; doc[x.n] = C.get(x.n); }
    const DIA = /^\d{4}-\d\d-\d\d$/, ven = ['5493874742440', '5493874452416'].includes(b.ven) ? b.ven : '';
    // solicitudes de envío hechas desde Mi cuenta: artículos, cantidades y fecha. La dirección y el teléfono van solo por WhatsApp.
    const env = (Array.isArray(b.env) ? b.env.slice(0, 30) : []).filter(x => x && /^[a-z0-9]{4,16}$/.test(x.id || '') && DIA.test(x.f || '')).map(x => ({ id: x.id, f: x.f, dia: DIA.test(x.dia || '') ? x.dia : '', o: ids.has(x.o) ? x.o : '', r: (Array.isArray(x.r) ? x.r.slice(0, 20) : []).filter(y => NUMC.test(y)), arts: (Array.isArray(x.arts) ? x.arts.slice(0, 40) : []).map(y => ({ n: txt(y && y.n, 120), c: Math.max(0, Math.min(1e6, +(y && y.c) || 0)) })).filter(y => y.n && y.c) }));
    S.obras[cta.cliId] = { l, a: { ...a }, doc, ven, env }; guardar(); return { l, a: { ...a }, ven, env };
  }
  /* Direcciones y teléfono del cliente (26/12/2026, Jesús: «que tenga memoria y registre sus direcciones»). Las guarda él, acá y no en PalJet; hasta 12.
     También ofrece las de sus obras. No consulta PalJet: anda aunque el corralón esté sin conexión. */
  const punto = p => { if (!p || typeof p !== 'object') return null; const la = +p.lat, lo = +p.lng; if (p.lat != null && Number.isFinite(la) && Number.isFinite(lo) && Math.abs(la) <= 90 && Math.abs(lo) <= 180) return { lat: Math.round(la * 1e6) / 1e6, lng: Math.round(lo * 1e6) / 1e6 };
    return /^https:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps|(www\.)?google\.[a-z.]{2,8}\/maps|maps\.google\.[a-z.]{2,8})[\/?][^\s<>"']{0,300}$/.test(String(p.link || '')) ? { link: String(p.link) } : null; };
  const misDirs = cta => { const D = S.dirs[cta.cliId] || { l: [], tel: '' }, ya = new Set(D.l.map(x => x.nom.toLowerCase()));
    return { l: D.l.concat((((S.obras[cta.cliId] || {}).l) || []).filter(o => (o.dir || o.bar) && !ya.has(o.nom.toLowerCase())).map(o => ({ id: 'obra' + o.id, nom: o.nom, lugar: o.bar || '', dir: o.dir || '', ref: '', punto: null, obra: true }))), tel: D.tel || '' }; };
  function grabarDir(cta, b) {
    const D = S.dirs[cta.cliId] || (S.dirs[cta.cliId] = { l: [], tel: '' });
    if (b.tel !== undefined) { const t = dig(b.tel); D.tel = t.length === 10 ? t : ''; }
    if (b.quitar) D.l = D.l.filter(x => x.id !== String(b.quitar));
    if (b.dir && typeof b.dir === 'object') {
      const x = b.dir, nom = txt(x.nom, 40), lugar = txt(x.lugar, 80), dir = txt(x.dir, 120), pt = punto(x.punto); if (!nom || !lugar || (!dir && !pt)) throw error(400, 'Faltan datos de la dirección.');
      const id = /^d[a-z0-9]{5,14}$/.test(x.id || '') ? x.id : 'd' + crypto.randomBytes(5).toString('hex'), y = { id, nom, lugar, dir, ref: txt(x.ref, 120), punto: pt };
      D.l = [y, ...D.l.filter(z => z.id !== id && z.nom.toLowerCase() !== nom.toLowerCase())].slice(0, 12);   // la última usada, primera
    }
    guardar(); return misDirs(cta);
  }
  async function datos(cta) {
    const g = CACHE.get(cta.cliId); if (g && ahora() - g.t < 6e5) return g.d;
    const r = rango(), des = iso(r.d);
    const [fa, nc, co, tnc, tnd, ccr] = await Promise.all([
      paginas('/cprclientes?tipo_cpr=FA&cli_id=' + cta.cliId + '&' + r.q, 'cprClienteResources'),
      paginas('/cprclientes?tipo_cpr=NC&tiene_saldo=true&cli_id=' + cta.cliId, 'cprClienteResources', 2),
      pjJ('/clientes/' + cta.cliId + '/comprometido?detalle=true').catch(() => null),
      paginas('/cprclientes?tipo_cpr=NC&cli_id=' + cta.cliId + '&' + r.q, 'cprClienteResources').catch(() => null),
      paginas('/cprclientes?tipo_cpr=ND&cli_id=' + cta.cliId + '&' + r.q, 'cprClienteResources', 2).catch(() => null),
      pjJ('/clictacte?codigo=' + dig(cta.cod)).catch(() => null)]);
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
      const ori = [...G].filter(([r, l]) => dia(r) >= des && red(l.reduce((s, y) => s + y.cantidad, 0)) > 0).map(([r, l]) => ({ d: num(r.cpr), f: dia(r), s: red(l.reduce((s, y) => s + y.cantidad, 0)) }));
      let s = 0; const mov = L.map(y => { s = red(s + y.cantidad); return { q: QUE(y.cpr.tipo || '', y.cantidad), d: num(y.cpr), f: dia(y), c: red(y.cantidad), s, o: num(raizDe(y).cpr) }; });
      return { n: String((x.articulo || {}).descripcion || '').trim(), cant: s, u: x.escala || '', fac: mov[0].d, f: mov[0].f, ori, mov }; }).filter(Boolean);
    const ncs = nc.filter(x => suya(x) && viva(x) && x.saldo >= 1 && x.fecha_emision >= '2024-01-01').map(x => ({ n: num(x), f: x.fecha_emision, s: Math.floor(x.saldo) }));
    // Notas de crédito y de débito del año, con la factura de la que salen (25/12, «Tus obras»). Si PalJet no la informa, queda null y el cliente la asigna a mano.
    const notas = tnc === null || tnd === null ? null : [...tnc.map(x => ['NC', x]), ...tnd.map(x => ['ND', x])].filter(([, x]) => suya(x) && viva(x)).sort((a, b) => a[1].fecha_emision < b[1].fecha_emision ? 1 : -1).slice(0, 100);
    // Datos que piden una consulta por comprobante: hasta 10 segundos; lo que no llega queda para la próxima visita.
    const fcr = fa.filter(x => suya(x) && viva(x) && Date.parse(x.fecha_emision) > ahora() - 90 * 864e5).slice(0, 30), CR = new Map();
    const extra = (async () => {
      for (let i = 0; i < fcr.length; i += 5) await Promise.all(fcr.slice(i, i + 5).map(async x => { const v = await crDe(x.id); if (v) CR.set(x.id, v); }));
      if (notas) for (let i = 0; i < Math.min(notas.length, 40); i += 5) await Promise.all(notas.slice(i, i + 5).map(([, x]) => origenDe(x.id)));
    })().catch(() => {});
    await Promise.race([extra, new Promise(z => setTimeout(z, 1e4))]);
    const cr = fcr.filter(x => CR.has(x.id)).map(x => ({ n: num(x), f: x.fecha_emision, ...CR.get(x.id) }));
    // Cuenta corriente: solo si PalJet la tiene habilitada. El límite lo ve solo el titular, ya con su cuenta abierta (Jesús, 25/12).
    const K = await calif().catch(() => null), kc = K && K['c' + dig(cta.cod).replace(/^0+/, '')];   // límite y calificación: los del tablero, que son los que valen (Jesús, 26/12)
    const cr0 = (((ccr && ccr._embedded) || {}).cliCtaCteResources || []).find(x => x.cliId === cta.cliId || dig(x.codCli) === dig(cta.cod)), cc = cr0 && (kc ? kc[1] > 0 || cr0.saldo >= 1 : cr0.limiteCredito > 0 || Object.entries(cr0).some(([k, v]) => /ctacorrent/i.test(k) && v === true)) ? { saldo: Math.round(cr0.saldo || 0), lim: 0, ch: 0, cal: 0 } : null;
    const nca = notas && notas.map(([t, x]) => ({ n: num(x), f: x.fecha_emision, m: Math.round(x.monto), t, o: ORIG.get(x.id) || null, debe: t === 'ND' && x.saldo >= 1 ? Math.round(x.saldo) : 0 }));
    if (cc && kc) { cc.cal = kc[0]; cc.lim = kc[1]; cc.ch = kc[2]; }
    const d = { nom: cta.nom, cod: cta.cod, nca, cc, cr, desde: des, al: new Date(ahora()).toISOString(), cocos: ncs.reduce((a, x) => a + x.s, 0), nc: ncs,
      compras: fa.filter(x => suya(x) && viva(x)).sort((a, b) => a.fecha_emision < b.fecha_emision ? 1 : -1).slice(0, 200).map(x => ({ n: num(x), f: x.fecha_emision, m: Math.round(x.monto), debe: x.saldo >= 1 ? Math.round(x.saldo) : 0 })), pend };
    IDS.set(cta.cliId, fa.filter(x => suya(x) && viva(x)).sort((a, b) => a.fecha_emision < b.fecha_emision ? 1 : -1).slice(0, 200).map(x => ({ id: x.id, n: num(x), m: Math.round(x.monto) })));
    CACHE.set(cta.cliId, { t: ahora(), d }); return d;
  }

  // Para la página «Clientes de la web» del tablero (gerencia). Sin documentos, saldos ni compras.
  const resumen = () => { const v = new Map();
    for (const c of Object.values(S.cuentas)) { const a = S.act[c.cliId] || {}, k = S.contactos[c.cliId], nv = c.mail && S.novedades[c.mail], o = S.obras[c.cliId] || {};
      v.set(c.cliId, { cod: c.cod, nom: c.nom, alta: c.f || '', ult: a.u ? new Date(a.u).toISOString() : (c.u || ''), vis: a.n || 0, mes: a.m || {}, mail: (k && k.mail) || (nv && c.mail) || '', permiso: (k && k.f) || (nv && nv.f) || '', baja: (k && k.baja) || (nv && nv.baja) || '', obras: (o.l || []).length, envios: (o.env || []).length, ven: o.ven || '' }); }
    return { ok: true, al: new Date(ahora()).toISOString(), clientes: [...v.values()], uso: S.uso }; };
  const atender = async function (req, res, u, leer) {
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
      if (u.pathname === '/c/modo') return sale(200, { ok: true, clave: true, correo: correo(), foto: !!foto, asistente: !!asistente });
      if (u.pathname === '/c/asistente' && asistente && req.method === 'POST') { freno('asis:' + ip, 45, 36e5); return sale(200, await asistente.contestar(JSON.parse((await leer(req)).toString('utf8') || '{}'))); }
      const b = req.method === 'POST' ? JSON.parse((await leer(req)).toString('utf8') || '{}') : {};
      if (u.pathname === '/c/crear' && req.method === 'POST') return sale(200, { ok: true, t: await crearCuenta(b, ip) });
      if (u.pathname === '/c/clave' && req.method === 'POST') return sale(200, { ok: true, t: await entrarClave(b, ip) });
      if (['/c/entrar', '/c/alta'].includes(u.pathname) && req.method === 'POST' && Object.values(S.claves).some(x => cod0(x.cod) === cod0(b.cod) && cod0(b.cod))) throw error(409, 'Ya tenés cuenta. Actualizá la página y entrá con tu correo y contraseña.');
      const m = String(b.mail || '').trim().toLowerCase();
      if (correo() && req.method === 'POST' && ['/c/alta', '/c/entrar', '/c/novedades'].includes(u.pathname)) { freno('ip:' + ip, 12, 36e5); if (!esMail(m)) throw error(400, 'Revisá el correo.'); }
      if (!correo() && u.pathname === '/c/entrar' && req.method === 'POST') {
        freno('ip:' + ip, 12, 36e5); freno('cod:' + dig(b.cod).replace(/^0+/, ''), 10, 864e5);
        let c; try { c = await validar(b.cod, b.doc, b.fac); } catch (e) { if (e.c === 400) contar('no_entro'); throw e; } contar('entro'); const k = 'c' + c.cliId, f = new Date(ahora()).toISOString();
        S.cuentas[k] = { ...c, mail: '', f: (S.cuentas[k] || {}).f || f, u: f };
        const t = crypto.randomBytes(32).toString('hex'); S.ses[H(t)] = { mail: k, v: ahora() + 30 * 864e5 };
        for (const x in S.ses) if (S.ses[x].v < ahora()) delete S.ses[x];
        guardar(); return sale(200, { ok: true, t });
      }
      if (!correo() && !['/c/yo', '/c/salir', '/c/obras', '/c/correo', '/c/uso', '/c/detalle', '/c/dir'].includes(u.pathname)) return sale(404, { ok: false });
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
      if (u.pathname === '/c/baja') { const k = u.searchParams.get('b') || String(b.b || ''); const e = k.length === 24 && Object.keys(S.novedades).find(x => S.novedades[x].baja === k); if (e && req.method === 'POST') { delete S.novedades[e]; guardar(); } const ct = k.length === 24 && Object.keys(S.contactos).find(x => S.contactos[x].baja === k); if (ct && req.method === 'POST') { delete S.contactos[ct]; contar('correo_no'); guardar(); } return sale(200, { ok: true }); }
      const tk = H(String(req.headers.authorization || '').replace(/^Bearer /, '')), s = S.ses[tk], cta = s && s.v > ahora() && S.cuentas[s.mail];
      if (!cta) return sale(401, { ok: false, err: 'Entrá de nuevo.' });
      if (u.pathname === '/c/salir' && req.method === 'POST') { delete S.ses[tk]; guardar(); return sale(200, { ok: true }); }
      if (u.pathname === '/c/nov' && req.method === 'POST') { if (!cta.mail) throw error(400, 'Registrate con tu correo para recibir novedades.'); const f = new Date(ahora()).toISOString(); if (b.nov === true) S.novedades[cta.mail] = { nom: cta.nom, f, baja: H(cta.mail + f + Math.random()).slice(0, 24) }; else delete S.novedades[cta.mail]; guardar(); return sale(200, { ok: true, nov: b.nov === true }); }
      if (u.pathname === '/c/yo' && s.v < ahora() + 29 * 864e5) { s.v = ahora() + 30 * 864e5; guardar(); } // cada visita renueva los 30 días
      if (u.pathname === '/c/detalle') { freno('det:' + cta.cliId, 60, 36e5); return sale(200, await detalles(cta)); }
      if (u.pathname === '/c/uso' && req.method === 'POST') { freno('uso:' + cta.cliId, 300, 36e5); return sale(200, { ok: contar(String(b.e || '')) }); }
      // Correo para novedades: lo deja el cliente ya con su cuenta abierta. Sin tildar el permiso no se guarda, y vacío se borra.
      if (u.pathname === '/c/correo' && req.method === 'POST') {
        freno('correo:' + cta.cliId, 10, 864e5); const x = String(b.mail || '').trim().toLowerCase();
        if (!x) { delete S.contactos[cta.cliId]; contar('correo_no'); guardar(); return sale(200, { ok: true, contacto: null }); }
        if (!esMail(x)) throw error(400, 'Revisá el correo.'); if (b.nov !== true) throw error(400, 'Marcá que querés recibir novedades.');
        const f = new Date(ahora()).toISOString(); S.contactos[cta.cliId] = { mail: x, f, baja: H(x + f + Math.random()).slice(0, 24) }; contar('correo_si'); guardar(); return sale(200, { ok: true, contacto: { mail: x } });
      }
      if (u.pathname === '/c/dir') { if (req.method === 'POST') { freno('dir:' + cta.cliId, 100, 36e5); return sale(200, { ok: true, ...grabarDir(cta, b) }); } return sale(200, { ok: true, cod: cta.cod, nom: cta.nom, ...misDirs(cta) }); }
      if (u.pathname === '/c/yo') visito(cta.cliId);
      if (u.pathname === '/c/yo') return sale(200, { ok: true, contacto: S.contactos[cta.cliId] ? { mail: S.contactos[cta.cliId].mail } : null, ...(correo() && cta.mail ? { nov: !!S.novedades[cta.mail] } : {}), d: conObras(cta, await datos(cta)) });
      if (u.pathname === '/c/obras' && req.method === 'POST') { freno('obras:' + cta.cliId, 200, 36e5); return sale(200, { ok: true, obras: grabarObras(cta, b, await datos(cta)) }); }
      return sale(404, { ok: false });
    } catch (e) { return sale(e.c || 502, { ok: false, err: e.c ? e.message : 'No pudimos consultar el sistema en este momento. Probá en unos minutos.' }); }
  };
  atender.resumen = resumen; atender.blanquear = blanquear; return atender;
};

