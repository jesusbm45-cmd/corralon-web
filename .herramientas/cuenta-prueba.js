// prueba con PalJet real (solo lectura) y correo simulado; no imprime datos personales
const fs = require('fs'), http = require('http'), os = require('os'), path = require('path');
const conf = JSON.parse(fs.readFileSync('/home/claude/ws/wa_conf.json', 'utf8')); const { execFile } = require('child_process');
const pjJ = r => new Promise((ok, no) => execFile('python3', ['-c', "import sys,json;sys.path.insert(0,'/home/claude/parado')\nfrom pj import pj\nprint(json.dumps(pj(sys.argv[1])))", r], { maxBuffer: 5e7 }, (e, o) => e ? no(new Error('pj')) : ok(JSON.parse(o))));
let ON = true;
(async () => {
  let ult = null, T = Date.now(); const DATA = fs.mkdtempSync(path.join(os.tmpdir(), 'cta'));
  const h = require('./cuenta.js')({ DATA, pjJ, correo: () => ON, mail: async (m, s) => { ult = s.match(/\d{6}/)[0]; }, ahora: () => T });
  const leer = req => new Promise(r => { const p = []; req.on('data', c => p.push(c)); req.on('end', () => r(Buffer.concat(p))); });
  const srv = http.createServer(async (q, s) => { if (!await h(q, s, new URL(q.url, 'http://x'), leer)) { s.writeHead(404); s.end(); } }).listen(8899);
  let ip = 1; const P = async (r, b, t, o = 'https://cdoncoco.com') => { const x = await fetch('http://localhost:8899' + r, { method: b ? 'POST' : 'GET', headers: { 'content-type': 'application/json', origin: o, 'x-forwarded-for': '1.1.1.' + ip, authorization: 'Bearer ' + (t || '') }, body: b && JSON.stringify(b) }); let j = {}; try { j = await x.json(); } catch {} return { c: x.status, ...j }; };
  const c = await pjJ('/clientes/6641'); const fa = (await pjJ('/cprclientes?cli_id=6641&tipo_cpr=FA&fecha_desde=01/12/2026&fecha_hasta=21/12/2026&page=0&size=5'))._embedded.cprClienteResources[0].nroCpr;
  const R = []; const V = (n, ok) => { R.push(ok); console.log(ok ? 'ok ' : 'MAL', n); };
  const base = { cod: c.codigo, doc: c.doc_nro || c.cuit, fac: '0005-' + String(fa).padStart(8, '0'), mail: 'a@prueba.com', nov: true };
  ON = false; ip = 9; const s0 = await P('/c/entrar', base); V('modo sin correo', s0.c === 200 && (await P('/c/modo')).correo === false); ON = true; ip = 1; V('modo con correo', (await P('/c/modo')).correo === true);
  V('factura ajena se rechaza', (await P('/c/alta', { ...base, fac: '1' })).c === 400);
  V('documento equivocado se rechaza', (await P('/c/alta', { ...base, doc: '11111111' })).c === 400);
  V('origen ajeno se rechaza', (await P('/c/alta', base, '', 'https://otro.com')).c === 403);
  V('alta correcta manda código', (await P('/c/alta', base)).c === 200 && !!ult);
  V('código equivocado', (await P('/c/codigo', { mail: base.mail, codigo: ult === '000000' ? '1' : '000000' })).c === 400);
  const e = await P('/c/codigo', { mail: base.mail, codigo: ult }); V('código correcto abre sesión', e.c === 200 && e.t.length === 64);
  V('el código no sirve dos veces', (await P('/c/codigo', { mail: base.mail, codigo: ult })).c === 400);
  V('sin sesión no hay datos', (await P('/c/yo', null, 'x')).c === 401);
  const y = await P('/c/yo', null, e.t); V('trae compras', y.c === 200 && y.d.compras.length > 0); console.log('   compras', y.d && y.d.compras.length, 'nc', y.d && y.d.nc.length, 'pendientes', y.d && y.d.pend && y.d.pend.length);
  V('no manda CUIT ni documento', !JSON.stringify(y).includes(String(c.cuit)) && !JSON.stringify(y).includes(String(c.doc_nro)));
  V('otro correo no toma la cuenta', (await P('/c/alta', { ...base, mail: 'b@prueba.com' })).c === 409);
  ult = null; V('correo inexistente: misma respuesta y sin mail', (await P('/c/entrar', { mail: 'nadie@prueba.com' })).c === 200 && !ult);
  await P('/c/entrar', { mail: base.mail }); T += 16 * 6e4; V('código vencido', (await P('/c/codigo', { mail: base.mail, codigo: ult })).c === 400);
  ip = 2; let u; for (let i = 0; i < 13; i++) u = await P('/c/entrar', { mail: 'z@prueba.com' }); V('freno por intentos', u.c === 429);
  V('salir cierra la sesión', (await P('/c/salir', {}, e.t)).c === 200 && (await P('/c/yo', null, e.t)).c === 401);
  // cliente con nota de crédito con saldo y cliente con pendientes
  const nc = (await pjJ('/cprclientes?tipo_cpr=NC&tiene_saldo=true&page=0&size=80'))._embedded.cprClienteResources; const id = nc[nc.length - 1].cliente.cliId;
  const f2 = (await pjJ('/cprclientes?tipo_cpr=NC&tiene_saldo=true&cli_id=' + id + '&page=0&size=80'))._embedded.cprClienteResources; V('el filtro de NC por cliente es exacto', f2.every(x => x.cliente.cliId === id));
  console.log('NC con saldo desde 2024:', nc.filter(x => x.fecha_emision >= '2024').length, 'suma $', Math.round(nc.filter(x => x.fecha_emision >= '2024').reduce((a, x) => a + x.saldo, 0)).toLocaleString('es-AR'), 'clientes', new Set(nc.filter(x => x.fecha_emision >= '2024').map(x => x.cliente.cliId)).size);
  console.log(R.every(Boolean) ? 'TODO OK' : 'HAY FALLAS'); srv.close(); process.exit();
})().catch(e => { console.log('ERR', e.message); process.exit(1); });
