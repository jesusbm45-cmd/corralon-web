# Don Coco — sitio web (cdoncoco.com)

Web de **Don Coco, corralón y ferretería** (Salta, Argentina): catálogo con precio y stock, carrito que arma el pedido y lo manda por WhatsApp, calculadora de materiales, Club y Mi cuenta. Jesús es el dueño de la decisión. Este archivo es lo vigente; el porqué de cada cosa y los pendientes viejos están en `.herramientas/HISTORIAL.md` (abrirlo solo si hace falta).

## Cómo está hecho y cómo se publica

- HTML, CSS y JavaScript puros, **sin frameworks ni compilación**. Lo que está en la carpeta es lo que se publica. Rutas relativas (`assets/…`); en `404.html`, absolutas.
- **Cada push a `main` sale en vivo** (Hostinger). No hacer push sin que Jesús lo pida o lo apruebe.
- Una tarea nocturna corre `.herramientas/sync_precios.py` y hace push de precios y stock. Antes de publicar: `git fetch`; si `origin/main` avanzó, quedarse con sus tres `*-productos.js`, correr dos veces `.herramientas/arreglos.py` y subir su `?v=`.
- **Caché**: CSS y JS se guardan 1 semana. Al cambiar uno, subir `?v=` en todas las páginas (`paginas_tienda.py`, constante `V`). Los `*-productos.js` tienen su propio `?v=`, también en `data-fuentes` del buscador.
- **Copias** (Jesús, 25/12): `.htaccess` frena copiadores de sitios y el uso de fotos, estilos o listas desde otra web; `vigencia.js` manda al original si la página corre en otro dominio. Todo limitado a cdoncoco.com con `HTTP_HOST`: el tablero y el `server.js` de WhatsApp están en subcarpetas y heredan este archivo. Al sumar un dominio propio, agregarlo en los dos.
- `.htaccess` bloquea `CLAUDE.md`, `README.md`, `carteleria/` y todo lo que empieza con punto. El repositorio de GitHub es público: no escribir acá costos, márgenes, claves ni datos de clientes.

```
index.html · precios.html (catálogo) · navidad.html (14 al 26/12) · jadever.html · calculadora.html · lista.html · club.html · mi-cuenta.html
obra-gruesa · hierros · chapas-y-techos · construccion-en-seco · pinturas · sanitarios-y-griferias (.html)   páginas de rubro
black-coco.html                      campaña terminada: manda a precios.html
assets/css/  tokens · styles (base) · v3 (secciones) · carrito · navidad · tienda (encabezado, tarjeta, rubros) · catalogo (listas, filtros, detalle) · inicio · calculadora · club3 · jadever3 · lista · mi-cuenta · botones (último)
assets/js/   (en este orden, todos con defer)
  vigencia.js            data-desde / data-hasta: muestra y saca cosas por fecha. ?previa=AAAA-MM-DD muestra el sitio como ese día
  capas.js               «Atrás» del celular cierra el detalle, el carrito o el mapa, o vuelve un paso
  navidad.js · promos-bancarias.js     reglas de la campaña y promos con tarjeta (única fuente de cada una)
  black-coco-productos.js · mostrador-productos.js · completo-productos.js     artículos (única fuente; no escribir precios en el HTML)
  fichas.js              características por código, «Para qué sirve», líneas de cada marca y glosario
  catalogo.js            RUBROS, familias (SUBS), sinónimos (IGUALES), colores, agrupar(), precioDe(), ivaDe(). Lo usa todo lo demás
  galeria.js             más fotos y videos por código (va antes de detalle.js)
  fletes-zonas.js        barrio → zona y flete
  pedido-datos.js · ubicacion.js · stock-vivo.js · carrito.js     carrito en tres pasos
  tarjeta.js · resenas.js · detalle.js · precios-rubros.js     tarjeta, detalle y catálogo
  calculadora-chapas.js · calculadora.js · elegidos.js · v3.js (inicio, menú, carrusel, envío) · buscador.js · medicion.js (Analytics y píxel)
assets/lib/leaflet-1.9.4/   mapa para marcar la ubicación (se carga recién al abrirlo)
assets/img/  black-coco (artículos) · galeria (más fotos por artículo) · articulos (fotos sumadas el 26/12, nombre = primer código) · luz · obra · calc · rubros · marcas · pagos · fotos · navidad · club · cuenta · jadever
.herramientas/   generadores y pruebas (no se publican)
```

## Reglas de Jesús que no se negocian

- **No cambiar la identidad**: se mejora la web que hay, tomando lo mejor de Mercado Libre; no se reemplaza por otra estética. Todo intuitivo y poco cargado.
- **Colores**: negro y gris oscuro para la estructura (barras, bandas, botones, placas); rojo en la franja del logo; **los descuentos en verde** («25% menos», «Ahorrás»; Jesús, 29/12); **amarillo solo en el precio, en el botón principal y en «Liquidación», que va en letras amarillas sobre negro** (Jesús, 29/12); las cuotas con tarjeta, destacadas en un recuadro crema; crema y blanco de fondo. «Sin tanto amarillo chillón».
- **Fotos enteras, sin recortar**, en portada y campañas. Fotos reales (marca, catálogo o propias); nada de productos inventados, ni imágenes de otro corralón, ni la marca de otro en un artículo. Sin íconos dibujados en la calculadora. Si el artículo tiene marca, la foto es de esa marca y de la misma pieza y color; si no hay, queda «Foto en camino».
- No inventar artículos, precios, plazos ni características. No nombrar a la competencia ni mostrar sus precios.
- Nunca «envío gratis»: «bonificado desde $X». Nunca «cuotas sin interés» ni «hasta 12 cuotas» sueltas. En diciembre no decir «descuento», «oferta», «feria» ni «no te lo pierdas»: «23% menos», «Precio de Navidad».
- Nunca mostrar el precio Club por artículo ni el porcentaje extra por efectivo. Losa y estructura: siempre «lo define el profesional».
- No volver a ofrecer los combos de obra, Marcos Paz (LDN010–017), Rotoplas ni la Septitank, salvo que lo pida.
- Todo lo de la web va con factura. Español rioplatense con voseo, frases cortas, sin tecnicismos. **Textos de tienda** (Jesús, 27/12: «que no se note que sos una IA, copiá cómo hacen las demás páginas comerciales»): títulos que nombran la sección («Productos destacados», «Categorías», «Cómo comprar»), datos concretos y botones con verbo; sin preguntas retóricas, frases ingeniosas ni explicaciones de más.

## Marca

Variables de `tokens.css`: `--amarillo` #FFE500, `--rojo` #E30613, `--negro` #141414, `--carbon` #232220, `--crema`, `--stock` #1F7A3A («En stock» y los descuentos). Montserrat para texto (800–900 en títulos) y Barlow Condensed (`--display`) en mayúsculas para precios, botones y rótulos. **Botones** (Jesús, 29/12: «no combinan con el resto de la página»; eligió «Suave» entre tres): color liso, sin brillo ni sombra, esquinas de 8 px (`--radio`), «Agregar» con borde en los listados y lleno en el artículo; todos definidos en `botones.css`, que va último en cada página; los que llevan a WhatsApp muestran su logo. Campos y tarjetas, 4 px. Recursos propios: techo a 47°, cinta de obra, etiqueta de precio. Logos en `assets/img/logo/` (sobre rojo o negro: amarillo-blanco); no deformar ni recolorear. Logos de terceros, solo los oficiales.

## Artículos y precios

- **Archivos**: `black-coco-productos.js` (con foto y marca), `mostrador-productos.js` (lo más vendido y obra gruesa) y `completo-productos.js` (plomería, electricidad y gas, y desde el 26/12 el resto con stock). Unos 5.200 códigos que `agrupar()` junta con sus medidas y colores.
- **Campos**: `lista`, `contado` y `contado_normal` (lista × 0,8265), `oportunidad` (lista × 0,75), `club`, `stock`, `iva` (solo si no es 21), `conf` (precio viejo: «Precio a confirmar»), `pedido` (a pedido), `detalle` (medida, color), `med` (el detalle original), `grupo` y `sub` (familia), `v` (0–9, qué tan pedido es), `top` (el más pedido de su familia), `corte` (foto recortada), `escena`, `video`.
- **Un solo lugar decide el precio**: `DONCOCO_CATALOGO.precioDe(p, marca)`. Orden: Oportunidad (con stock) → Precio de Navidad (lista × 0,77, del 14 al 26/12, marcas de `navidad.js`) → liquidación → contado. Cuotas Mercado Pago sobre la lista: 3 = × 0,9006, 6 = × 0,948, para arriba. «Lista $X» siempre en el artículo; en los listados, solo en los que dicen «% menos» (el porcentaje es sobre la lista; Jesús, 29/12).
- **Áridos** (Jesús, 26/12: «solo con envío por m³», «tienen que incluir el envío, aunque estén sectorizadas»): por m³ y por viaje de 6 m³, con el envío ya incluido en el precio de su zona (el detalle: «zona sur y alrededores» o «zona norte»). `arido()` en `catalogo.js` los reconoce; el carrito no les suma flete, no deja retirarlos, no los cuenta para bonificar el flete del resto y avisa si el barrio es de otra zona (`ZONAS_AR`). Las bolsas van como cualquier artículo. Probar con `qa_aridos.py`.
- **IVA** (24/12): `sync_precios.py` lee la alícuota de PalJet; recién cuando el archivo lleva `"iva": 21` el carrito discrimina neto e IVA y el detalle muestra «Precio sin impuestos nacionales». Hasta entonces dice «Los precios incluyen IVA».
- **Stock a la vista**: «En stock», «Quedan pocas» (cuando queda 1; Jesús, 29/12), «Sin stock · consultá»; nunca la cantidad. Obra gruesa no lleva `stock`.
- **Stock en vivo** (Jesús, 27/12: «pensé que estaba en tiempo real»): `stock-vivo.js` pregunta por `/c/stock` al abrir un artículo y en el carrito (al abrirlo, al cambiar cantidades y al pasar al pago); los listados siguen con el de la noche. El servidor contesta «hay», «pocas», «no hay» o «no alcanza», nunca la cantidad, con un minuto de memoria, tres consultas a la vez y límite por visitante (PalJet tarda 0,7 s por artículo). Avisa, no frena la compra; si no contesta, queda el de la noche. Probar con `qa_stock.py`.
- **PalJet, solo GET** por el servidor de WhatsApp. `sync_precios.py CONF.json --seco` compara sin escribir. Para probarlo sin servidor: `.herramientas/pruebas/falso_paljet.py`.
- `arreglos.py` (con `correcciones.json`) deja prolijos nombres, medidas, familias y marcas; se corre dos veces y es repetible. Va después de cualquier generador de artículos. `pulir_fichas.py` y después `lineas.py` rehacen `fichas.js` (nunca el link ni el nombre de la fuente en la web).
- **Oportunidades** (parados, hasta agotar stock, lista × 0,75) y **Mejor precio** (`mejor_precio`): las listas las aprueba Jesús. **Liquidación** (Jesús, 29/12: «va con el descuento común», «en otra sección»): sección propia, al precio de contado; la marca `liq` la pone `sync_precios.py` cuando PalJet dice LIQUIDACION. Las dos arrancan por lo que tiene foto y vale más (`peso()` en `precios-rubros.js`) y no llevan «El más pedido». Un rubro lleva rótulo de «% menos» solo si alcanza a 1 de cada 4 artículos.

## La tienda

- **Encabezado**: logo, buscador, WhatsApp y un menú de 5 (Productos, Navidad hasta el 26/12, Calculadora, Tu pedido, Club, Mi cuenta) más «Tu carrito». No sumarle enlaces. Encabezado y pie son iguales en todas las páginas: se editan en `index.html` y se copian con `paginas_tienda.py` y `pie.py`.
- **Buscador**: artículos con foto y precio, rubros, marcas y la calculadora; corrige errores de tipeo; `IGUALES` traduce cómo lo pide la gente. Un número suelto es una medida exacta.
- **Inicio**: pasarela a todo el ancho que cambia sola cada 6 s, con pestañas que se llenan y «Pausa» (`data-rotulo` en cada `.lam`; la foto siempre entera; `data-src` en todas menos la primera: se bajan cuando les toca), 10 artículos por pestañas, marcas, rubros con foto, Navidad, calculadora, promos, «Comprar es fácil», envío por barrio, trío y contacto. Al tocar una placa del carrusel, correr `pruebas/qa_placas.py`.
- **Catálogo** (`precios-rubros.js`, lo usan precios, navidad y jadever): rubros, familias y filtros al costado (disponibilidad, precio, marca, color, medida), orden por lo más pedido, de a 24. `#rubro`, `?fam=Familia#rubro`, `#marca`, `?q=texto`, `?art=CÓDIGO`. En Oportunidades y Navidad las familias van intercaladas.
- **Tarjeta** (`.tarj`): marca, chip, familia, stock, nombre, medida, precio, ahorro, 3 y 6 cuotas y «Agregar» o «Elegir color y medida». Corta y pareja (Jesús, 29/12: «queda mucho espacio»): sin características ni «Viene en…», nombre en dos renglones; el resto se ve al abrir. Desde 2100 px de pantalla, el contenido usa 1840 px y el catálogo 5 columnas. Las puertas usan `corte` en el inicio y `escena` en el catálogo. **Cantidad** (Jesús, 26/12: «para una persona mayor le va a resultar tedioso»): ya en el carrito, «Agregar» pasa a «− cantidad +» (`pasos()` en `carrito.js`), que también se escribe y sigue al carrito en toda la página; debajo queda «✓ En tu carrito» y cada cambio lo confirma con un aviso («es como que no se sabe»); en el celular WhatsApp se esconde si lo tapa.
- **Logo de la marca** (Jesús, 28/12: «a lo que puedas, subilo con el logo»): `LOGOS` y `LOGOS_28` en `catalogo.js`; archivos en `assets/img/marcas/`: `-blanco` va en la placa negra y `-claro` (a color) en placa blanca. Solo el oficial y de la misma empresa: hay marcas con nombre igual a otra (Bremen, Fisher, Dealer, Kekel, Errede). Sin logo, el nombre en letras.
- **Detalle**: fotos, color y medidas (borde punteado = hoy sin stock), precio, cantidad, «Llevá también», por qué te conviene, características, «Para qué sirve» y enlace para compartir. Una familia nueva necesita su regla en `SUBS` y su línea en `VAN_CON`.
- **Más fotos y videos** (Jesús, 29/12: «como en Mercado Libre»): `DONCOCO_GALERIA` en `galeria.js`; fotos en `assets/img/galeria/`. Solo fotos de la marca, del mismo modelo y color, miradas una por una; nunca de otro vendedor. Los videos son de los canales oficiales de YouTube y se cargan recién al tocar. Áridos, ladrillos, hierros y chapas: con una foto alcanza. Probar con `qa_galeria.py`.
- **Llevá también** (Jesús, 27/12: «al toque sugerirle más artículos que vayan con ese»): `vaCon()` en `catalogo.js` lee `VAN_CON` («familia» o «familia:palabras», por ejemplo soldadora → máscara y electrodos), solo con stock y precio, primero lo más pedido. Sale en el detalle y, al agregar, en el aviso (`sugerir()` en `carrito.js`): una vez por familia en cada página.
- **Por qué te conviene** (Jesús, 28/12: «tratá de venderlo, no me tires abajo el producto, tratá de ser justo»; «no se repite con las características, cambiá por otra palabra lo de reseña»): `DONCOCO_CONVIENE` en `resenas.js`: titular, ventajas, ideal para y «Buen dato» (lo que hay que saber, dicho como ayuda, nunca callado). Dice la ventaja, no el número, que ya está en Características. No usar la palabra «reseña» en la web, ni decir que lo probamos, ni estrellas. Lo que no tiene el suyo muestra «Consejos de uso», por familia. Estructura, gas y electricidad: siempre el profesional.
- **Páginas de rubro**: las arma `rubros_tienda.py`.

## Carrito y pedido (tres pasos, 24/12/2026)

Jesús: «que ya le manden al vendedor todo listo para pasar la nota de pedido, incluyendo la ubicación al grupo de logística»; «la idea es que sea el paso previo a sumar el carrito de pago».

1. **Carrito**: artículos a precio de lista; lo que se resta va abajo, por renglones. Desde $600.000 de contado pasa solo a Lista Club.
2. **Entrega y datos**: retiro o envío; barrio (si está en `fletes-zonas.js` muestra el flete; si no, se escribe igual), dirección, referencia y **ubicación** por GPS, marcada en el mapa o con el link de Google Maps pegado. Factura (consumidor final o exento → B; responsable inscripto o monotributo → A; la C no la emite un responsable inscripto), nombre o razón social, DNI o CUIT (con dígito verificador) y teléfono. Si falta algo se marca, con «Seguir igual» para no perder la venta. A quien entró por Mi cuenta no se le piden los datos fiscales.
3. **Pago**: contado o transferencia, 3 o 6 cuotas y, desde $600.000, «Quiero un precio mejor pagando en efectivo», que va al asesor. **Acá se suma el cobro con Mercado Pago** cuando esté.

- El WhatsApp sale con pago, datos del cliente y entrega; la ubicación va como `maps.google.com/?q=lat,lng` (el formato de WhatsApp) y como latitud y longitud, para cargarlas en el domicilio de PalJet.
- Sin cuenta, lo personal queda en la sesión y, si tilda «Recordar mis datos», en el equipo; nada va a un servidor nuestro. **Con la cuenta abierta** (Jesús, 26/12: «que tenga memoria y registre sus direcciones»), el teléfono y las direcciones con nombre se guardan en el servidor (`/c/dir`, hasta 12, más las de «Tus obras») y se eligen con un toque; se borran en Mi cuenta. Probar con `qa_direcciones.py`.
- Mapa y búsqueda de calles: OpenStreetMap (con su atribución; Nominatim solo al tocar «Buscar» o al abrir el mapa con el barrio escrito, nunca mientras se escribe).

## Calculadora

12 cálculos en `TIPOS`; las fuentes de cada rendimiento están al principio de `calculadora.js`. +5 % de desperdicio. Arena (Jesús, 26/12): mediana para asentar, grueso, contrapiso y carpeta; la fina se vende en bolsa de 10 kg y es solo para revoque fino. La foto grande sigue a la opción elegida (`FOTO_OP` o la foto del artículo): una opción nueva necesita su foto. Lo que no tiene precio publicado va «a confirmar». En el inicio se calcula ahí mismo y pasa las medidas (`calculadora.html?largo=4#bloques`).

## Club, Mi cuenta y lista

- **Club** (no agregar beneficios): 1 pase por compra de $100.000 o más, uno por día; 5 pases = cupón de 10 % (tope $15.000, hasta 2 por mes, vence a fin del mes siguiente) en pinturas, herramientas y terminaciones. Cliente Club: tarjeta completa y una compra de $600.000 o más; se mantiene con una por trimestre. Envío prioritario de 24 a 48 h, solo Club y Profesionales. Profesionales: $50.000 en nota de crédito por recomendado que compra $600.000 o más (hasta 2 por mes). Bono inversor: más de $5.000.000 = 1 %. Se dice «cliente Club», nunca «socio» ni «carnet». El detalle, en el historial.
- **Sorteo**: el anteúltimo día hábil del mes a las 11 h, en vivo por Instagram; siempre «Sin obligación de compra. Bases en el local». Cada mes se cambian en `club.html` el premio, la fecha (con `data-hasta`) y la foto (en diciembre, la del artículo NTJ001).
- **Entrada** (Jesús, 28/12: «no podés hacer más sencillo el registro»): correo y contraseña (la sugiere el navegador) o un toque con Google; el mismo registro para quien es cliente y para quien no (`/c/nueva`, si `/c/modo` avisa `nueva`). Nombre, documento y teléfono se guardan con el primer pedido (`/c/perfil`). El que ya compró suma adentro su N.º de cliente y documento (`/c/vincular`): si tiene fichas repetidas en PalJet, entra a la de la última factura. La cuenta sin número tiene id «n…» y nunca consulta PalJet. Para cobrar o mandar una factura el correo tiene que estar confirmado (`ver`). La contraseña la borra gerencia en el panel de WhatsApp, paso 6 (con el N.º o el correo). Si el servidor no avisa, siguen las entradas anteriores (`/c/crear`, `/c/google`, factura).
- **Varias fichas en una cuenta** (Jesús, 28/12: «tengo dos usuarios, Eko B2 y Eko B3, me organiza más»): en Mis datos se suman o se quitan N.º de cliente (`/c/sumar`, `/c/quitar`), cada uno con su documento o el número de una factura suya (él tiene fichas con DNI inventado; el N.º solo no alcanza: son correlativos), y arriba se elige cuál mirar (`/c/ficha`). Compras, obras, direcciones y pedido son de la elegida; no se mezclan. Una con otro documento no muestra la cuenta corriente. Si la ficha tiene cuenta propia no se suma, y si el titular se registra después, se suelta de las demás. «Cambiar» pasa la principal a otro número sin registrarse de nuevo. Probar con `qa_cuenta_nueva.py`.
- **Tus obras** (`obra.js`, Jesús, 25/12: «que se puedan asignar facturas a un proyecto, como en PalJet»): el cliente crea obras y les asigna facturas; las notas de crédito y débito siguen a su factura (`o`) y, si PalJet no la informa, se asignan a mano. Se guardan en el servidor (`/c/obras`), nunca en PalJet, con una copia chica de cada comprobante para que el total no baje a los 12 meses. Por obra o en total: números, comprobantes, Excel (.xlsx armado en el navegador, sin librerías), pedido de envío y de cambio por WhatsApp al vendedor. El asistente contesta con esos datos **en el equipo del cliente**: nunca van a la IA. Probar con `mi-cuenta.html?ejemplo` y `qa_obra.py`.
- **Pasar varias facturas a una obra** (Jesús, 26/12: «seleccionar rápidamente y ver el detalle e ir tildando»): `repartir()`: se tildan, se elige la obra y pasan juntas; la lista queda abierta con las que faltan. «Ver qué tiene» (`verDetalle()`) abre los artículos ahí mismo, también al crear o editar la obra. «Con ella van» (`van()`) muestra sus notas y remitos, que pasan solos; los remitos vienen de lo pendiente y de `ent`. Una nota sin factura informada por PalJet se tilda a mano.
- **Ordenar por lugar de entrega** (Jesús, 27/12: «si el remito trae el domicilio podemos tomarlo de ahí y clasificar»): el servidor manda `ent` (remito, factura y domicilio); `lugares()` en `obra.js` junta los iguales aunque estén escritos distinto (`mismo()`: con otro lote, casa o número es otro lugar) y propone; nada pasa a una obra sin que el cliente confirme. La factura de cada remito sale de lo pendiente, del importe exacto o de PalJet (7 s, de a uno, queda en disco). El domicilio de la ficha en algo que «retira» no cuenta. Sirve si el vendedor pone el lugar en el remito.
- **Envíos, vendedor y etapa** (Jesús, 25/12): «Solicitud de despacho» sale por WhatsApp al vendedor elegido (`doncoco-vendedor`, lo respeta `v3.js` en toda la web). Estado (28/12): «Solicitado»; «Confirmado» cuando el vendedor cargó el despacho en PalJet (`d.desp`, del informe 696: factura, artículo y cantidad; lo lee `programados()` del servidor cada 10 minutos); «Despachado» con el remito de hoy o ayer; después «Entregado». «Envíos programados» los muestra aunque no los haya pedido desde la web. No hay día de reparto ni camión: el mapa sigue como «Próximamente». «Para tu siguiente etapa»: `ETAPAS` en `obra.js`, con artículos y precios del catálogo.
- **Cuenta corriente y CR**: solo si PalJet la tiene habilitada; vence el viernes de la semana siguiente; el titular ve su límite, lo disponible y su calificación en casas (5, 3 o 1): límite y clase son los del tablero (`calif_wa.php`, Jesús, 26/12: «la misma calificación del tablero»). Nunca se muestra el BCRA, la letra ni el motivo. La sección usa la estética del Club (Jesús, 25/12). El CR sin estado informado se muestra «a confirmar», nunca como deuda.
- **Guía, correo y uso** (Jesús, 25/12): se abre sola las primeras 3 visitas de cada equipo (`bienvenida()`, 26/12; se prueba con `?ejemplo&guia`). «Cómo se usa» (`guia()` y `PASOS` en `obra.js`; una sección nueva necesita su paso). Correo para novedades solo con permiso (`/c/correo`). `DONCOCO_USO('evento')` cuenta cada función sin datos del cliente (Analytics `cuenta_*` y `/c/uso`; la lista de eventos está en el servidor, `EVS`). Lo ve gerencia en `clientes_web.php` del tablero.
- **En qué gastaste** (Jesús, 25/12: gráficos interactivos): barras de un solo color por rubro, artículo, obra o mes; plata, cantidad (solo por artículo: no se suman unidades distintas) o compras; tocar una barra entra. `/c/detalle` lee cada factura de a tandas y queda en memoria del servidor. El rubro sale del catálogo por código y, si no está, de `ADIVINA`.
- **Compará cantidades** (Jesús, 26/12: «para usar las mismas cantidades en otro proyecto de dúplex»): `verComparar()` en `obra.js`; hasta tres obras lado a lado, comprado menos devuelto, con cemento y cal en kilos (`material()`), por m² si se carga la superficie (`m2` de la obra). «Usar estas cantidades» las lleva al carrito para otra superficie o para varias casas iguales, y se bajan en Excel. Las facturas de una obra se marcan por fecha al crearla.
- **Detalle de las facturas** (26/12): en los listados de PalJet el número interno viene como `cprId`, no `id`. De qué factura sale una nota tarda unos 7 s por nota: va de a una y queda guardado en el servidor.
- **Descargar planilla** (Jesús, 27/12: «simplemente poné descargar planilla y nada más»; sin mencionar la IA ni al arquitecto): un solo botón baja el Excel con todas las hojas y, al final, «Datos» (`hojaDatos()`): una fila por artículo, títulos en la fila 1, sin celdas combinadas; la suma tiene que dar el total. Los importes van también al dólar oficial del BCRA del día de cada compra (`dolar.js`, lo rehace `.herramientas/dolar.py` con la tarea nocturna; la nota usa el dólar de su factura).
- **Repetir pedido** (26/12): `repetir()` en `obra.js`; toma los artículos de la factura (`/c/detalle`), sin fletes, con el precio de hoy del catálogo por código, y los suma al carrito; lo que no está publicado va «a confirmar».
- **Cambios** (manual del equipo): dentro de las 72 h de recibido; hierro, cemento y ladrillón, nunca; por encargo, no; liquidación, solo por falla. Por ahora no hay venta a distancia (Jesús, 25/12).
- **Cinco solapas** (Jesús, 26/12: «no está muy clara la información, quizás habría que ordenarla mejor»): Resumen, Compras y pagos, Materiales, Retiros y envíos, Mis datos. Cada bloque dice dónde va con `data-sec` (`solapas()` en `obra.js`); un bloque nuevo necesita el suyo, y `irA('id')` abre la solapa que corresponde. No repetir el mismo dato en dos solapas.
- **Nada interno a la vista** (Jesús, 26/12): los comprobantes se muestran solo con sus últimos 4 números (Jesús, 27/12: para cruzarlos en el sistema; `corto()`, en `el()`, el Excel, los WhatsApp y el asistente), sin letra ni punto de venta; y no se nombra el esquema de la boleta ni sus recargos.
- **Acopio**: una sola fecha, «sin costo por lo menos hasta», la más corta (3 meses). El N.º de cliente es el «Nº CTA» del presupuesto.
- **Saldo a favor** (Jesús, 26/12: sacar la moneda «coco», «es ridícula la idea»): las notas de crédito se muestran en pesos como «Saldo a favor». No volver a hablar de cocos como moneda; el campo del servidor se sigue llamando `cocos`. Diseño sobrio; no volver a las cajas de colores.
- **Lista de materiales** (`lista.html` y el asistente, los dos con `lista.js`): escrita o en foto (la pidió de nuevo el 24/12). El servidor la lee, el cliente revisa y pasa al carrito. La opción de la foto aparece sola cuando el servidor avisa que la lee (`/c/modo`).

## Asistente y WhatsApp flotante (24/12/2026)

Jesús: «para atención primaria», «que no tenga información sensible». `asistente.js` contesta primero con respuestas fijas (`RESP`), después con el buscador de la web (mismos precios) y recién al final con `/c/asistente`, que solo conoce una hoja de información pública: nunca darle acceso a PalJet, clientes, chats, correos ni costos. **Criterios** (Jesús, 25/12: «si pregunta datos internos… no debe dar información»): `criterios.js` decide antes que todo qué es interno (no se contesta) y qué va a un vendedor; el servidor lleva una copia y además revisa la respuesta de la IA. Al tocarlo: `node .herramientas/pruebas/qa_criterios.js` y copiarlo al servidor. **Cuál conviene**: la IA elige solo entre los artículos publicados que le manda la página. **Cuánto material**: usa `calculadora.js` (`DONCOCO_CALC`), sin otra copia de los rendimientos. Si no sabe, pasa al vendedor con la pregunta escrita. Los horarios de las fiestas están en `RESP` y en la hoja del servidor. **Botones** (Jesús, 25/12: «más estilo»): siluetas propias en `iconos/ui-*.svg` pintadas por CSS y el logo oficial de WhatsApp, con su verde solo ahí. Los dos se corren al bajar y vuelven al subir, para no tapar «Agregar». En el celular el asistente va en la barra de abajo (semitransparente, Jesús, 29/12) y WhatsApp flota, redondo; no están en `lista`; en `mi-cuenta` va solo el asistente.

## Videos

`assets/video/`: `como-comprar` (inicio, «Comprar es fácil»), `mi-cuenta` y `varias-obras` (para arquitectos; los dos en la pantalla de entrada), del 28/12 con voz, música suave y subtítulos, sin efectos de sonido y sin que la voz diga el nombre del corralón (Jesús, 26/12: no le gustaron), sin arrancar solos: `data-video="archivo"` en un botón `.mira` los abre en una capa (`v3.js`; al cambiar un video, subir su `?v=` ahí, en `index.html` y en `mi-cuenta.js`). Los guiones los aprueba Jesús. El de compras muestra precios de diciembre: rehacerlo si cambian mucho.

## Campañas y promos

- Todo lo que vence lleva `data-hasta`; lo que empieza, `data-desde`. Probar la fecha siguiente con `?previa=`.
- **Navidad**: del 14 al 26/12, `navidad.js` (`PRECIOS`). Desde el 27/12 `navidad.html` manda a `precios.html` y vuelve el contado de siempre.
- **Promos con tarjeta**: `promos-bancarias.js`, del anexo de tarjetas del manual; `extra` redondeado para abajo y la leyenda legal siempre debajo. 9 y 12 cuotas dicen «Cuotas fijas».

## Medición y Google

Analytics G-90PMZXSB0F y píxel de Meta 1644897283133710 en `medicion.js` (no miden en local ni con `?previa`). Eventos: `whatsapp` en cada toque a wa.me y `pedido_web` al mandar el carrito (total, cantidad de artículos y entrega; nunca datos personales). No borrar la verificación de Meta del `<head>` ni el TXT de Search Console. Opiniones de Google: actualizar el número a mano una vez por mes. `precios`, `black-coco` y `jadever` llevan la lista de artículos como HTML fijo para Google, entre `<!--SEO-LISTA-->`.

## Código

`color-scheme: only light` y `darkreader-lock` en cada página: el modo oscuro automático dejaba letra blanca sobre botón blanco (26/12).

Clases en español `bloque__elemento--variante`, sin estilos inline. Un `h1`, botones reales, `alt`, contraste 4.5:1, toques de 44 px, campos de 16 px. Fotos en WebP (hasta 1600 px y ~250 KB) con `width`, `height` y `loading="lazy"`. Enlaces de pedido: `https://wa.me/<número>?text=…`; `v3.js` reparte entre Luisa (5493874742440) y Dante (5493874452416), salvo `data-wa-fijo`.

## Cartelería (`carteleria/`)

Piezas para imprimir, cada una cerrada y con su tamaño exacto; ahí sí van estilos inline. Se imprimen con márgenes en ninguno y gráficos de fondo. No cambiar medidas sin que lo pida.

## Antes de dar algo por terminado

1. Servidor local en el puerto 8811 y correr `.herramientas/pruebas/`: `qa_paginas.py` (15 páginas × 4 anchos: errores, imágenes, textos cortados), `qa_placas.py` (pasarela), `qa_asistente.py`, `qa_uso.py` y `qa_uso2.py` (buscador, todos los filtros, detalle, carrito, calculadora, fechas que vienen).
2. Mirar con los ojos a 390, 980, 1440 y 2545 px (la pantalla de Jesús): las pruebas no ven lo feo.
3. Después de publicar, repetir contra https://cdoncoco.com/.
