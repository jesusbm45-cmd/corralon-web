/* Correo por SMTP de Google (22/12/2026), sin librerías. La clave de aplicación la carga Jesús en el panel y nunca se muestra ni se registra. */
const tls = require('tls'), crypto = require('crypto');
module.exports = function ({ cuenta, op = {} }) {
  const w = s => '=?UTF-8?B?' + Buffer.from(s).toString('base64') + '?=';
  return function (para, asunto, texto) { // sin «para» solo comprueba que la casilla acepte la clave
    return new Promise((ok, mal) => {
      const { usuario, clave, desde } = cuenta(); if (!usuario || !clave) return mal(new Error('Falta cargar el correo'));
      if (para && !/^[^\s<>@,;"]+@[^\s<>@,;"]+$/.test(para)) return mal(new Error('Correo inválido'));
      const de = desde || usuario, k = tls.connect({ host: 'smtp.gmail.com', port: 465, servername: 'smtp.gmail.com', ...op });
      let buf = '', fin = false; const listo = e => { if (fin) return; fin = true; k.destroy(); e ? mal(e) : ok(true); };
      const msj = () => ['From: ' + w('Don Coco') + ' <' + de + '>', 'To: <' + para + '>', 'Subject: ' + w(asunto), 'Date: ' + new Date().toUTCString().replace('GMT', '+0000'), 'Message-ID: <' + crypto.randomUUID() + '@' + de.split('@')[1] + '>', 'MIME-Version: 1.0', 'Content-Type: text/plain; charset=utf-8', 'Content-Transfer-Encoding: base64', '', Buffer.from(texto).toString('base64').replace(/.{76}/g, '$&\r\n'), '.'].join('\r\n');
      const pasos = [[220, () => 'EHLO cdoncoco.com'], [250, () => 'AUTH PLAIN ' + Buffer.from('\0' + usuario + '\0' + clave.replace(/\s/g, '')).toString('base64')]]
        .concat(para ? [[235, () => 'MAIL FROM:<' + de + '>'], [250, () => 'RCPT TO:<' + para + '>'], [250, () => 'DATA'], [354, msj], [250, null]] : [[235, null]]);
      let i = 0; k.setTimeout(20000, () => listo(new Error('Google no respondió'))); k.on('error', listo); k.on('close', () => listo(new Error('Google cortó la conexión')));
      k.on('data', d => { if (fin) return; buf += d; const m = /(?:^|\r\n)(\d{3}) [^\r\n]*\r\n$/.exec(buf); if (!m) return; const c = +m[1]; buf = '';
        if (c !== pasos[i][0]) return listo(new Error(c === 535 || c === 534 ? 'Google no aceptó el usuario o la clave de aplicación' : 'Google respondió ' + c));
        const f = pasos[i++][1]; if (!f) { fin = true; k.end('QUIT\r\n'); return ok(true); } k.write(f() + '\r\n'); });
    });
  };
};
