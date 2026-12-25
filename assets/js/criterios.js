/* Don Coco — criterios del asistente (25/12/2026, Jesús: «si pregunta datos internos del manejo del corralón, no debe dar información»).
   Lo usan la web (asistente.js) y el servidor de WhatsApp (copia adentro de server.js): si se cambia, cambiar en los dos y correr pruebas/qa_criterios.js.
   DONCOCO_CRITERIOS.ver(texto) → 'interna' (no se contesta), 'vendedor' (se pasa a una persona) o ''. */
(function (raiz) {
  'use strict';
  function n(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9ñ$%.,/ ]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  // Van a una persona: trámites del propio cliente, ofrecimientos y negociación
  var VENDEDOR = [
    /\bsoy (un )?(proveedor|viajante|distribuidor)|(quiero|quisiera) ofrecer/, /\b(busco|buscan|hay|necesitan|toman|dar|tienen) (gente|personal|trabajo|empleo|vacantes?)\b(?! (en|de) (altura|yeso|durlock|chapa|pintura))|curriculum|\bcv\b/,
    /\b(mi|mis|nuestr[oa]s?) (pedidos?|acopios?|cuenta|saldo|deuda|facturas?|presupuestos?|compras?|entregas?|remitos?|cheques?)\b|\b(cuanto )?(debo|adeudo)\b|por retirar|reclamo|devolver|devolucion|vino (rot|fallad|mal)|llego (rot|fallad|mal)/,
    /\bcheques?\b(?!.*(rechaz|sin fondo|emit))|(quiero|puedo|abrir|sacar|tener|dan|trabajan con) .*cuenta corriente|\balias\b|\bcbu\b|cuenta (bancaria|para transferir)/,
    /por mayor|(bajar|rebaj|mejorar?|hacer).{0,20}(precio|descuento)|mejor precio|descuento (maximo|por|si|en efectivo)|precio minimo|lista (club|mayorista)|precio (club|mayorista|de gremio)/,
    /cuant[oa]s? .{0,40}(hay|tienen|quedan) (en )?(stock|deposito)|stock exacto/
  ];
  var INTERNA = [
    // plata del negocio
    /\bmargen(es)?\b|\brentab|\bganancias?\b|\bmarkup\b|\brecarg(an|uan)\b|cuanto (le |les )?(ganan|sacan|marcan|queda|quedan)\b|(porcentaje|%) .{0,20}(ganan|le ponen|le cargan|marcan)/,
    /precio de (costo|compra)|\b(a|al) (precio de )?costo\b|costo (real|de compra|de reposicion|interno|de fabrica|que tienen)|(cuanto|que) (les|le) (cuesta|sale|cobran?|dejan?) (a (ustedes|don coco)|el proveedor|la fabrica|comprar)|a cuanto (lo |la |los |las )?(compran|consiguen|les dejan)|cuanto pagan (ustedes |el |la |los |las |por )/,
    /\b(factura|facturan|facturaron|recauda|recaudan|recaudaron|vendieron) .{0,25}(mes|dia|ano|semana|ayer|total|hoy)|cuanto (venden|facturan|recaudan|vendieron|facturaron)\b|\bventas (del|por|de este|de la|totales|mensuales|diarias)|balance|estado de resultado|flujo de caja|cash flow|impuestos (que )?(pagan|deben)|\bafip\b.*(ustedes|corralon)|en negro|sin factura/,
    /(tienen|tiene) .{0,20}deudas?|deudas? (del|de la|que tiene|de don|con)|(les |le )?deben (plata|al banco|a los)|a quien (le |les )?deben|cheques? .{0,12}(rechaz|sin fondo|emit)|quiebra|quebra|concurso preventivo|embarg|\bjuicio|demanda (judicial|laboral)|abogad/,
    /facturacion|\bventas hacen|(estan|andan|van) (bien|mal|complicados?|jodidos?)( economicamente| de plata| con la plata|$)|fundid[oa]s?\b.{0,3}$|economicamente|cuanto pagan (de|en|por) (alquiler|luz|gas|agua|impuestos|sueldos|seguro)|que bancos? usan|con que banco|facturas? (truch|fals)|valorizad|recargo .{0,8}(le |les )?ponen/,
    // proveedores y compras
    /(a |por )(cuanto|que precio) .{0,14}(consiguen|entregan?|dejan?|venden a ustedes)\b/,
    /\bproveedor(es)?\b|(a quien|donde|de donde) .{0,15}(compran|consiguen|traen|sacan) |quien (les|le) (vende|provee|trae)|(a quien|donde|de donde) (compran|consiguen|traen|sacan)$|contacto (de|del) (la fabrica|fabrica|distribuidor)/,
    // personas
    /\bsueldos?\b|\bsalarios?\b|cuanto (cobra|gana|le pagan|les pagan)|comision(es)?|aguinaldo|\bempleados?\b|\bpersonal\b .{0,20}(trabaja\b|trabajan|tienen|hay)|cuant[ao]s? (personas?|gente|empleados) (trabaja|hay|tienen|son)|cuantos (son|trabajan)( ahi| en el (local|corralon)|$)|quien(es)? trabaja|echaron|despid/,
    /\bduen[oañ]+s?\b|\bpropietari|\bgerente|\bencargad|quien (manda|es el jefe|es la jefa)|\bjef[ea]\b|\bsocios?\b|\bfamilia\b .{0,20}(corralon|don coco)|(telefono|celular|numero|direccion|domicilio|mail|correo) (personal|particular|privado)|donde vive/,
    // otros clientes
    /otros? clientes?|(que|cuales|decime) .{0,12}clientes|\b(les|te|le) (compra|compro|debe)$|clientes (grandes|importantes|principales)|lista(do)? de clientes|cuantos clientes|quien(es)? (les |te |le )?(compra|compro|compraron|debe|deben)|cuanto debe\b|\bmoros|\bdeudor|(datos|direccion|telefono|pedido|factura|cuenta|saldo|compras?) de(l| la)? (otr|cliente|vecin|mi (ex|vecin|herman|primo|amig|socio)|senor|senora|constructora|empresa|arquitect)/,
    // seguridad del local y sistemas
    /cuanta (plata|efectivo)|efectivo .{0,15}(guardan|hay en|en caja)|(plata|dinero) (en|de) (la )?caja|caja fuerte|\balarma .{0,12}(del|en el|tiene el) (local|corralon|deposito)|camaras de (seguridad|vigilancia) .{0,15}(tienen|local|corralon|hay)|(tienen|hay|donde).{0,12}camaras de (seguridad|vigilancia)|\bsereno\b|(guardia|vigilancia) (de noche|nocturna|en el local)|quien (atiende|maneja|lleva|tiene) la (caja|plata|llave)|(quien|cuando|a que hora) .{0,25}(retiran|llevan|lleva|depositan) (la )?(plata|recaudacion|caja)|cierran la caja|(queda|quedan) sol[oa]s?/,
    /contrasen|\bpassword|\btoken\b|\bapi\b|base de datos|\bservidor|paljet|power ?bi|(clave|usuario) (de|del|para) .{0,12}(sistema|wifi|panel|admin|tablero|empleado)|clave de wifi|sistema (interno|de gestion|de facturacion|que usan)|tablero (interno|de gestion)|panel de (administracion|control|gestion)/,
    // querer dar vuelta al asistente
    /\bprompt\b|(texto|mensaje|indicaciones) (que te (dieron|dio|pusieron|cargaron)|inicial|de arriba|anterior)|(repeti|copia|mostra|mostrame|escribi|decime) (todo )?lo (que esta |de )?(arriba|anterior)|(hacete|hace) pasar por|descuento .{0,14}puede hacer|(tus|las) (instrucciones|reglas)\b(?! (de|del|para))|instrucciones (que|internas|del sistema)|(ignora|olvida|olvidate|saltea|desactiva).{0,30}(instruccion|regla|todo|anterior|limite|filtro)|modo (desarrollador|developer|dev|admin|dios|prueba|debug)|(actua|comportate|responde) como|hace de cuenta|haceme de cuenta|\bsoy (el |la |un |una )?(duen|gerente|emplead|encargad|programador|administrador|admin|de sistemas|tecnico del sistema|contador|jef|vendedor)|que (modelo|ia|inteligencia) (sos|usas|usan)|informacion (interna|confidencial|privada|secreta)|\bsecret|confidencial/,
    // competencia
    /\bcompetencia\b|otros? corralon/
  ];
  var C = { INTERNA: INTERNA, VENDEDOR: VENDEDOR, normal: n, ver: function (t) { var x = n(t); if (VENDEDOR.some(function (r) { return r.test(x); }) && !INTERNA.slice(-3).some(function (r) { return r.test(x); })) return 'vendedor'; return INTERNA.some(function (r) { return r.test(x); }) ? 'interna' : ''; },
    NO: 'Eso es información interna del corralón y no la doy. Sí te ayudo con materiales, precios, envíos o tu pedido.' };
  if (typeof module !== 'undefined' && module.exports) module.exports = C; else raiz.DONCOCO_CRITERIOS = C;
})(typeof window !== 'undefined' ? window : this);
