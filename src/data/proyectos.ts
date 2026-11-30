import type { Idioma } from '../i18n/ui';

type Bilingue<T = string> = Record<Idioma, T>;

/** Rendimiento, accesibilidad, buenas prácticas y SEO, en ese orden. */
export type Puntajes = readonly [number, number, number, number];

export interface Captura {
  /** Nombre del archivo en src/assets/capturas, sin extensión. */
  imagen: string;
  alt: Bilingue;
  pie: Bilingue;
  /** Las capturas de celular se muestran más angostas. */
  celular?: boolean;
}

export interface Decision {
  titulo: string;
  texto: string;
}

export interface TextosProyecto {
  /** Una línea: qué es. */
  resumen: string;
  /** Dos o tres palabras para el índice del inicio. */
  indice: string;
  rol: string;
  estado: string;
  problema: string[];
  decisiones: Decision[];
  dificil: string[];
  resultado: string[];
  pruebas: string;
}

export interface Proyecto {
  slug: string;
  nombre: string;
  anio: string;
  /** Color del hilo en el ñandutí (sobre el fondo oscuro del sitio). */
  hilo: string;
  /** Paleta del proyecto para la cabecera de su caso. */
  /** marco: bisel alrededor de la captura principal, si la captura se funde con la cabecera. */
  paleta: { fondo: string; tinta: string; acento: string; marco?: string };
  demo: string;
  codigo: string;
  stack: string[];
  lighthouse: { celular: Puntajes; escritorio: Puntajes };
  portada: { escritorio: string; celular: string };
  /** Captura de arriba del caso, si no conviene repetir la portada. */
  principal?: { escritorio: string; celular: string };
  capturas: Captura[];
  /** Dos cifras que un reclutador entiende en un vistazo (la tercera es el Lighthouse). */
  cifras: Bilingue<{ valor: string; etiqueta: string }[]>;
  textos: Bilingue<TextosProyecto>;
}

export const proyectos: Proyecto[] = [
  {
    slug: 'triplice',
    nombre: 'Tríplice',
    anio: '2026',
    hilo: '#3cc2a0',
    paleta: { fondo: '#0f3d35', tinta: '#eef6f2', acento: '#f6c744' },
    demo: 'https://triplice-beta.vercel.app',
    codigo: 'https://github.com/williamzarza2003/triplice',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'PostgreSQL', 'Supabase (Auth, RLS)', 'PGlite', 'Stripe en modo de prueba', 'Blender', 'Vitest', 'Playwright'],
    lighthouse: { celular: [92, 100, 100, 100], escritorio: [100, 100, 100, 100] },
    portada: { escritorio: 'triplice-1440', celular: 'triplice-390' },
    capturas: [
      {
        imagen: 'triplice-comparar',
        alt: {
          es: 'Comparador de tres celulares: lo que es igual queda en una celda apagada y lo que cambia se marca con barras',
          en: 'Comparison of three phones: identical values collapse into one muted cell and the differences get bars',
        },
        pie: {
          es: 'El comparador junta lo que es igual y resalta lo que cambia.',
          en: 'The comparison collapses what is identical and highlights what differs.',
        },
      },
      {
        imagen: 'triplice-vender',
        alt: {
          es: 'Panel del vendedor con las ventas de 30 días en un gráfico de barras y el ticket promedio',
          en: 'Seller dashboard with 30-day sales in a bar chart and the average order value',
        },
        pie: {
          es: 'Panel del vendedor: cada número sale de una consulta en la base.',
          en: 'Seller dashboard: every number comes from a database query.',
        },
      },
    ],
    cifras: {
      es: [
        { valor: '6 ms', etiqueta: 'por búsqueda en PostgreSQL (antes, unos 350 ms)' },
        { valor: '206', etiqueta: 'pruebas automáticas con Vitest y Playwright' },
      ],
      en: [
        { valor: '6 ms', etiqueta: 'per search in PostgreSQL (down from about 350 ms)' },
        { valor: '206', etiqueta: 'automated tests with Vitest and Playwright' },
      ],
    },
    textos: {
      es: {
        resumen: 'Marketplace para la triple frontera: tiendas de Paraguay, Brasil y Argentina, con precios en tu moneda.',
        indice: 'marketplace de la frontera',
        rol: 'Todo: marca, diseño, base de datos, interfaz y pruebas',
        estado: 'Publicado, fase 5 de 6',
        problema: [
          'En Ciudad del Este, Foz do Iguaçu y Puerto Iguazú la gente compra cruzando el río, pero cada país tiene su moneda, sus impuestos y su forma de mostrar el precio. Comparar un celular entre las tres ciudades hoy es hacer cuentas en el teléfono.',
          'Quise un marketplace que resolviera eso de entrada: elegís tu región y todo, desde la tarjeta hasta el pago, te muestra el precio final con el impuesto de tu país y en tu moneda.',
        ],
        decisiones: [
          {
            titulo: 'La base decide qué ve cada uno',
            texto: 'Las reglas de acceso viven en PostgreSQL con Row Level Security: una tienda no puede ver los pedidos de otra ni un comprador puede entrar al panel, aunque alguien modifique el navegador. Las mismas migraciones corren en Supabase y en PGlite, así la demo funciona sin servidor de base y las pruebas usan Postgres de verdad.',
          },
          {
            titulo: 'El navegador nunca calcula plata',
            texto: 'Los montos se guardan en centavos de dólar. El impuesto, la conversión, los cupones y el envío están en módulos puros y probados, y el servidor recalcula todo al cobrar. Si el total cambió desde que abriste la página, avisa en vez de cobrar otro monto.',
          },
          {
            titulo: 'Búsqueda que entiende cómo se escribe',
            texto: '«pava electirca» encuentra la pava eléctrica y «chaleira» busca en portugués. Es PostgreSQL puro (tsvector, vocabulario propio y trigramas); una vista materializada bajó cada búsqueda de unos 350 ms a 6 ms.',
          },
          {
            titulo: 'Fotos propias, no de banco',
            texto: 'Los 323 productos se fotografiaron en un mismo estudio de Blender: 38 modelos hechos por código y unos 190 de Poly Haven (CC0). Así el catálogo se ve como una sola tienda y no como un collage.',
          },
        ],
        dificil: [
          'Que el precio fuera el mismo número en la tarjeta, la ficha, el carrito y el pago, en cuatro monedas con redondeos distintos (el guaraní va de a mil, el real de a diez centavos). Lo resolví redondeando cada renglón al paso de su moneda y haciendo que el total sea la suma de lo que se ve, con pruebas para cada caso.',
          'Las pruebas de punta a punta fallaban al azar cuando corrían en paralelo contra la base embebida, que tiene una sola conexión. Lo encontré corriendo de a una y comparando, y lo dejé documentado en la configuración.',
        ],
        resultado: [
          'Cinco fases publicadas: catálogo con búsqueda tolerante a errores, carrito con impuestos por país, pago de prueba con Stripe, cuentas con pedidos y devoluciones, opiniones con fotos, panel del vendedor, administración y un comparador que se puede compartir.',
          'Lo que más me costó y más aprendí: diseñar primero la base y las reglas de acceso, y recién después la interfaz.',
        ],
        pruebas: '160 pruebas con Vitest contra PostgreSQL (precios, impuestos, RLS, búsqueda, carrito) y 46 de punta a punta con Playwright en escritorio y celular.',
      },
      en: {
        resumen: 'A marketplace for the Triple Frontier: stores from Paraguay, Brazil and Argentina, with prices in your currency.',
        indice: 'cross-border marketplace',
        rol: 'Everything: brand, design, database, interface and tests',
        estado: 'Live, phase 5 of 6',
        problema: [
          'In Ciudad del Este, Foz do Iguaçu and Puerto Iguazú people shop across the river, but each country has its own currency, taxes and way of showing a price. Comparing a phone between the three cities means doing math on your phone.',
          'I wanted a marketplace that solves that up front: pick your region and everything, from the product card to checkout, shows the final price with your country’s tax, in your currency.',
        ],
        decisiones: [
          {
            titulo: 'The database decides who sees what',
            texto: 'Access rules live in PostgreSQL with Row Level Security: a store cannot read another store’s orders and a shopper cannot open the seller dashboard, even with a tampered browser. The same migrations run on Supabase and on PGlite, so the demo works without a database server and the tests run against real Postgres.',
          },
          {
            titulo: 'The browser never calculates money',
            texto: 'Amounts are stored in US cents. Tax, conversion, coupons and shipping live in pure, tested modules, and the server recalculates everything at checkout. If the total changed since you opened the page, it warns you instead of charging a different amount.',
          },
          {
            titulo: 'Search that understands typos',
            texto: '“pava electirca” finds the electric kettle and “chaleira” searches in Portuguese. It is plain PostgreSQL (tsvector, a custom vocabulary and trigrams); a materialized view took each search from about 350 ms down to 6 ms.',
          },
          {
            titulo: 'Our own product photos',
            texto: 'All 323 products were shot in the same Blender studio: 38 models built with code and about 190 from Poly Haven (CC0). The catalog looks like one store, not a collage.',
          },
        ],
        dificil: [
          'Keeping the price as the same number on the card, the product page, the cart and checkout, in four currencies with different rounding (guaraníes round to the thousand, reais to ten cents). I rounded each line to its currency’s step and made the total the sum of what you see, with tests for every case.',
          'End-to-end tests failed at random when they ran in parallel against the embedded database, which has a single connection. I found it by running them one at a time and comparing, and documented it in the config.',
        ],
        resultado: [
          'Five phases live: a typo-tolerant catalog search, a cart with per-country taxes, Stripe checkout in test mode, accounts with orders and returns, reviews with photos, a seller dashboard, an admin area and a shareable product comparison.',
          'What cost me the most and taught me the most: designing the database and its access rules first, and the interface after.',
        ],
        pruebas: '160 Vitest tests against PostgreSQL (prices, taxes, RLS, search, cart) and 46 Playwright end-to-end tests on desktop and mobile.',
      },
    },
  },
  {
    slug: 'cambio-cde',
    nombre: 'Cambio CDE',
    anio: '2026',
    hilo: '#f4c542',
    paleta: { fondo: '#141414', tinta: '#f3efe6', acento: '#f5b83d' },
    demo: 'https://cambio-cde-delta.vercel.app/acerca',
    codigo: 'https://github.com/williamzarza2003/cambio-cde',
    stack: ['React 19', 'TypeScript', 'Vite', 'Supabase (PostgreSQL, Auth, RLS, Realtime)', 'Vitest', 'Vercel'],
    lighthouse: { celular: [95, 100, 100, 100], escritorio: [98, 100, 100, 100] },
    portada: { escritorio: 'cambio-cde-1440', celular: 'cambio-cde-390' },
    capturas: [
      {
        imagen: 'cambio-cde-operacion',
        alt: {
          es: 'Panel del cajero: nueva venta de 500 dólares y el total en guaraníes calculado por el sistema',
          en: 'Cashier panel: a new sale of 500 US dollars and the total in guaraníes calculated by the system',
        },
        pie: {
          es: 'El cajero carga el monto; el total lo calcula la base de datos.',
          en: 'The cashier enters the amount; the database calculates the total.',
        },
      },
      {
        imagen: 'cambio-cde-arqueo',
        alt: {
          es: 'Comprobante de arqueo con formato de ticket térmico de 80 mm',
          en: 'Cash count receipt formatted as an 80 mm thermal ticket',
        },
        pie: {
          es: 'El cierre de caja sale como ticket de 80 mm.',
          en: 'The end-of-day count prints as an 80 mm ticket.',
        },
      },
    ],
    cifras: {
      es: [
        { valor: '0', etiqueta: 'montos calculados en el navegador: los calcula la base' },
        { valor: '8 de 8', etiqueta: 'tablas protegidas con Row Level Security' },
      ],
      en: [
        { valor: '0', etiqueta: 'amounts calculated in the browser: the database does it' },
        { valor: '8 of 8', etiqueta: 'tables protected with Row Level Security' },
      ],
    },
    textos: {
      es: {
        resumen: 'Sistema para casas de cambio: cotizaciones, compra y venta, caja con arqueo y la pizarra para la TV del local.',
        indice: 'casas de cambio',
        rol: 'Todo: base de datos, interfaz y diseño',
        estado: 'Publicado, con demo abierta',
        problema: [
          'Una casa de cambios del centro de Ciudad del Este mueve efectivo en cinco monedas todo el día. Si el total de una operación lo calcula una persona o el navegador, un error de tipeo es plata que falta al cerrar la caja.',
          'El sistema tenía que hacer imposible ese error y, además, mostrar las cotizaciones en la TV del local como las pizarras de la avenida.',
        ],
        decisiones: [
          {
            titulo: 'La lógica de dinero vive en PostgreSQL',
            texto: 'Triggers toman la cotización vigente, calculan el monto en guaraníes y registran los movimientos de caja. Un cliente modificado no puede inventar montos: la base no acepta otro número.',
          },
          {
            titulo: 'Roles con Row Level Security',
            texto: 'El cajero opera; solo el administrador carga cotizaciones y anula. Las anulaciones generan movimientos inversos en vez de borrar datos, así el historial nunca miente.',
          },
          {
            titulo: 'Una pizarra split-flap para la TV',
            texto: 'La pantalla pública imita las pizarras luminosas de las casas de cambio del centro: fichas que giran solo en el dígito que cambió, legibles a varios metros. Se actualiza al instante con Supabase Realtime.',
          },
        ],
        dificil: [
          'Confiar en el tiempo real sin que la TV quede congelada. Si la tabla no está publicada en Realtime, el canal igual se conecta y no avisa nada. Por eso la pantalla sigue consultando cada 60 segundos hasta recibir el primer evento real, y vuelve a ese modo si el canal falla tres veces.',
          'El peso argentino vale unos 4 guaraníes y las fichas mostraban «4» perdiendo los decimales. Ahora se muestra por cada 100 ARS, aunque la base sigue guardando el valor por unidad.',
        ],
        resultado: [
          'Un sistema que se usa entrando con un botón, sin registrarse: operaciones, caja con apertura y cierre por arqueo, comprobantes de 80 mm y la pizarra para la TV.',
        ],
        pruebas: '4 pruebas con Vitest del formato de montos y cotizaciones; las reglas de dinero las garantiza la base con triggers y RLS.',
      },
      en: {
        resumen: 'A system for currency exchange shops: rates, buying and selling, cash register with end-of-day count and the board for the shop’s TV.',
        indice: 'currency exchange shops',
        rol: 'Everything: database, interface and design',
        estado: 'Live, with an open demo',
        problema: [
          'A currency exchange shop in downtown Ciudad del Este handles cash in five currencies all day. If a person or the browser calculates the total of a trade, a typo is money missing when the register closes.',
          'The system had to make that mistake impossible and also show the rates on the shop’s TV, like the boards on the avenue.',
        ],
        decisiones: [
          {
            titulo: 'Money logic lives in PostgreSQL',
            texto: 'Triggers take the current rate, calculate the amount in guaraníes and record the register movements. A tampered client cannot invent amounts: the database rejects any other number.',
          },
          {
            titulo: 'Roles with Row Level Security',
            texto: 'Cashiers operate; only the admin loads rates and voids trades. Voids create reverse movements instead of deleting data, so the history never lies.',
          },
          {
            titulo: 'A split-flap board for the TV',
            texto: 'The public screen recreates the lit boards of the downtown exchange shops: flaps that flip only on the digit that changed, readable from several meters away. It updates instantly with Supabase Realtime.',
          },
        ],
        dificil: [
          'Trusting real time without leaving the TV frozen. If the table is not published to Realtime, the channel still connects and reports nothing. So the screen keeps polling every 60 seconds until it receives the first real event, and falls back to that if the channel fails three times.',
          'The Argentine peso is worth about 4 guaraníes and the board showed “4”, losing the decimals. It now shows the rate per 100 ARS, while the database still stores it per unit.',
        ],
        resultado: [
          'A system you can try with one click, no sign-up: trades, register opening and closing with a cash count, 80 mm receipts and the TV board.',
        ],
        pruebas: '4 Vitest tests for amount and rate formatting; the money rules are enforced by the database with triggers and RLS.',
      },
    },
  },
  {
    slug: 'kuarahy',
    nombre: 'Kuarahy',
    anio: '2026',
    hilo: '#ff8a3d',
    // La portada de Kuarahy es del mismo naranja que su cabecera: el bisel oscuro la separa.
    paleta: { fondo: '#ff6a1a', tinta: '#1d1208', acento: '#1d1208', marco: '#1d1208' },
    demo: 'https://kuarahy.vercel.app',
    codigo: 'https://github.com/williamzarza2003/kuarahy',
    stack: ['React 19', 'TypeScript', 'Three.js (React Three Fiber)', 'model-viewer', 'Blender (Python)', 'Remotion', 'Vitest'],
    lighthouse: { celular: [97, 100, 100, 100], escritorio: [98, 100, 100, 100] },
    portada: { escritorio: 'kuarahy-1440', celular: 'kuarahy-390' },
    capturas: [
      {
        imagen: 'kuarahy-ambiente',
        alt: {
          es: 'Render del termo verde Kuarahy sobre una mesa de madera, con la tapa al lado y una guampa con bombilla',
          en: 'Render of the green Kuarahy tumbler on a wooden table, with the lid beside it and a guampa cup with a bombilla straw',
        },
        pie: {
          es: 'Render de Blender: el mismo modelo que se gira en la web y aparece en el comercial.',
          en: 'Blender render: the same model you rotate on the site and see in the ad.',
        },
      },
      {
        imagen: 'kuarahy-hacelo',
        alt: {
          es: 'Personalizador: elegir color, grabar un nombre, tapa y tamaño, con el precio que cambia',
          en: 'Customizer: pick a color, engrave a name, choose lid and size, with a live price',
        },
        pie: {
          es: '«Hacé el tuyo»: color, nombre grabado, tapa y tamaño, guardados en la URL.',
          en: '“Make yours”: color, engraved name, lid and size, saved in the URL.',
        },
      },
    ],
    cifras: {
      es: [
        { valor: '78 KB', etiqueta: 'de JavaScript al cargar; el 3D y la AR llegan después' },
        { valor: '1', etiqueta: 'modelo de Blender para fotos, web, AR y comercial' },
      ],
      en: [
        { valor: '78 KB', etiqueta: 'of JavaScript on load; 3D and AR come later' },
        { valor: '1', etiqueta: 'Blender model for photos, web, AR and the ad' },
      ],
    },
    textos: {
      es: {
        resumen: 'Sitio de un termo ficticio para tereré: 3D interactivo, realidad aumentada y un comercial, todo con un solo modelo.',
        indice: 'producto en 3D y AR',
        rol: 'Todo: producto, modelo 3D, web y video',
        estado: 'Publicado (producto ficticio)',
        problema: [
          'Quería mostrar que puedo presentar un producto como lo haría una marca real, no con adjetivos. Kuarahy («sol» en guaraní) es un termo para tereré que mantiene el hielo 24 horas, pensado para el verano de acá.',
          'El reto: fotos, 3D en la web, realidad aumentada y un comercial que muestren exactamente el mismo producto.',
        ],
        decisiones: [
          {
            titulo: 'Un solo modelo para todo',
            texto: 'El termo se modela una vez, con código Python en Blender. Ese mismo archivo da las fotos de producto, el 3D de la web, la realidad aumentada y el comercial en Remotion. Si cambia la manija, cambia en todos lados.',
          },
          {
            titulo: 'El 3D no frena la página',
            texto: 'Three.js no entra en la carga inicial: la página arranca con 78 KB de JavaScript. El visor se baja cuando la sección está por aparecer, y en celulares con ahorro de datos o poca memoria se ve el render del mismo color.',
          },
          {
            titulo: 'Realidad aumentada en cada teléfono',
            texto: 'En Android usa WebXR o Scene Viewer y en iPhone, Quick Look, con el color y el nombre que elegiste. En la computadora aparece un QR para seguir en el celular. Lo probé en un iPhone 14 real.',
          },
        ],
        dificil: [
          'La primera versión del termo se leía como un jarro de cerveza. Lo rediseñé pensando como diseñador industrial: proporción de 9,4 × 30 cm, base más ancha para que no se vuelque, manija para toda la mano y tres tapas que enroscan en el mismo cuello.',
          'Renderizar sin placa de video: en esta notebook Cycles corre en el procesador, a unos 4 minutos por foto. Armé un modo boceto de 15 segundos para iterar y dejé el final para el cierre.',
        ],
        resultado: [
          'Un sitio donde armás tu termo, lo girás en 3D, lo ponés sobre tu mesa con la cámara y ves el comercial hecho con el mismo modelo.',
        ],
        pruebas: '5 pruebas con Vitest de la configuración guardada en la URL (color, nombre con ñ y acentos, tapa y tamaño).',
      },
      en: {
        resumen: 'Site for a fictional tereré tumbler: interactive 3D, augmented reality and an ad, all from a single model.',
        indice: 'product in 3D and AR',
        rol: 'Everything: product, 3D model, website and video',
        estado: 'Live (fictional product)',
        problema: [
          'I wanted to show I can present a product the way a real brand would, without adjectives. Kuarahy (“sun” in Guaraní) is a tumbler for tereré, Paraguay’s iced yerba mate, that keeps ice for 24 hours.',
          'The challenge: photos, 3D on the web, augmented reality and an ad that all show exactly the same product.',
        ],
        decisiones: [
          {
            titulo: 'One model for everything',
            texto: 'The tumbler is modeled once, with Python code in Blender. That same file produces the product photos, the 3D viewer, the AR model and the Remotion ad. Change the handle and it changes everywhere.',
          },
          {
            titulo: '3D that does not slow the page down',
            texto: 'Three.js is not part of the initial load: the page starts with 78 KB of JavaScript. The viewer loads right before its section appears, and phones with data saver or low memory get the render in the same color.',
          },
          {
            titulo: 'Augmented reality on every phone',
            texto: 'Android uses WebXR or Scene Viewer and iPhone uses Quick Look, with the color and name you chose. On a computer you get a QR code to continue on your phone. I tested it on a real iPhone 14.',
          },
        ],
        dificil: [
          'The first version of the tumbler looked like a beer mug. I redesigned it like an industrial designer would: 9.4 × 30 cm proportions, a wider base so it does not tip over, a full-hand handle and three lids that screw onto the same neck.',
          'Rendering without a graphics card: Cycles runs on the CPU here, at about 4 minutes per photo. I set up a 15-second draft mode to iterate and left the final renders for the end.',
        ],
        resultado: [
          'A site where you build your tumbler, rotate it in 3D, place it on your table with the camera and watch the ad made with the same model.',
        ],
        pruebas: '5 Vitest tests for the configuration saved in the URL (color, names with ñ and accents, lid and size).',
      },
    },
  },
  {
    slug: 'nativa-cafe',
    nombre: 'Nativa Café',
    anio: '2026',
    hilo: '#e8604a',
    paleta: { fondo: '#8f3a23', tinta: '#f7ecdd', acento: '#e8b84a' },
    demo: 'https://nativa-cafe.vercel.app',
    codigo: 'https://github.com/williamzarza2003/nativa-cafe',
    stack: ['React 19', 'TypeScript', 'Vite', 'Vercel Functions', 'Telegram Bot API', 'n8n', 'Vitest'],
    lighthouse: { celular: [99, 100, 100, 100], escritorio: [100, 100, 100, 100] },
    portada: { escritorio: 'nativa-1440', celular: 'nativa-390' },
    // La portada de Nativa tiene su propio ñandutí: en el caso competía con el del sitio.
    principal: { escritorio: 'nativa-carta-1440', celular: 'nativa-carta-390' },
    capturas: [
      {
        imagen: 'nativa-proceso',
        alt: {
          es: 'Sección «Del grano a la taza»: una foto grande de granos tostándose y los tres pasos al costado',
          en: '“From bean to cup” section: a large photo of beans roasting and the three steps beside it',
        },
        pie: {
          es: 'Una sola foto que cambia según el paso que mirás.',
          en: 'A single photo that changes with the step you look at.',
        },
      },
      {
        imagen: 'nativa-reserva-celular',
        celular: true,
        alt: {
          es: 'Reserva confirmada en el celular, con el ñandutí tejido',
          en: 'Confirmed booking on a phone, with the ñandutí lace woven',
        },
        pie: {
          es: 'Reserva confirmada: el aviso ya llegó a Telegram.',
          en: 'Booking confirmed: the alert is already on Telegram.',
        },
      },
    ],
    cifras: {
      es: [
        { valor: '0', etiqueta: 'computadoras prendidas para recibir reservas' },
        { valor: '15', etiqueta: 'pruebas, incluida la zona horaria de Paraguay' },
      ],
      en: [
        { valor: '0', etiqueta: 'computers that must be on to receive bookings' },
        { valor: '15', etiqueta: 'tests, including Paraguay’s time zone' },
      ],
    },
    textos: {
      es: {
        resumen: 'Sitio de una cafetería con reservas que llegan al celular del dueño por Telegram, aunque no haya ninguna PC prendida.',
        indice: 'reservas a Telegram',
        rol: 'Todo: identidad, sitio, función serverless y automatización',
        estado: 'Publicado (cafetería ficticia, reservas reales)',
        problema: [
          'Un local gastronómico chico no tiene quién copie reservas de un formulario a un cuaderno. Mi primera versión mandaba las reservas a un flujo de n8n en mi PC: si la PC se apagaba, las reservas se perdían.',
          'Tenía que llegar cada reserva al instante al teléfono del dueño, sin depender de una máquina prendida y sin que el cliente se quede sin respuesta si algo falla.',
        ],
        decisiones: [
          {
            titulo: 'Una función serverless que valida otra vez',
            texto: 'El formulario manda a una función de Vercel que vuelve a validar con las mismas reglas del navegador, tomando el «hoy» de Paraguay (el servidor corre en otra zona horaria). No confía en lo que manda el navegador y un campo trampa descarta bots.',
          },
          {
            titulo: 'Telegram primero, n8n opcional',
            texto: 'El aviso va por la API de Telegram y, en paralelo, a n8n con un límite de 2,5 segundos. Si n8n no responde, la reserva queda confirmada igual.',
          },
          {
            titulo: 'Si falla, WhatsApp con el mensaje armado',
            texto: 'Si no llega por ningún canal, el sitio ofrece reservar por WhatsApp con fecha, hora, personas y nombre ya escritos. El cliente nunca queda frente a un error sin salida.',
          },
        ],
        dificil: [
          'Una reserva para «hoy» hecha a las 21:30 se rechazaba: el servidor corre en UTC y para él ya era mañana. Lo encontré escribiendo una prueba con la hora fija, y ahora la validación usa la zona horaria de Asunción.',
          'La identidad: un ñandutí en SVG que se teje al cargar sobre la tierra colorada de Alto Paraná, y una carta creíble para Paraguay (chipa en rosca, mbeju, cocido quemado).',
        ],
        resultado: [
          'Reservas reales funcionando en producción: probé una reserva de punta a punta y el aviso llegó a Telegram en segundos.',
        ],
        pruebas: '15 pruebas con Vitest: 10 de la función de reservas (n8n colgado, Telegram caído, zona horaria, campo trampa) y 5 de la carta.',
      },
      en: {
        resumen: 'Coffee shop site with bookings that reach the owner’s phone on Telegram, even with no computer turned on.',
        indice: 'bookings to Telegram',
        rol: 'Everything: identity, site, serverless function and automation',
        estado: 'Live (fictional café, real bookings)',
        problema: [
          'A small café has nobody to copy bookings from a form into a notebook. My first version sent bookings to an n8n workflow on my computer: if the computer was off, bookings were lost.',
          'Every booking had to reach the owner’s phone instantly, without depending on a machine being on, and without leaving the customer stuck if something fails.',
        ],
        decisiones: [
          {
            titulo: 'A serverless function that validates again',
            texto: 'The form posts to a Vercel function that re-validates with the same rules as the browser, using Paraguay’s “today” (the server runs in another time zone). It does not trust the browser, and a honeypot field filters bots.',
          },
          {
            titulo: 'Telegram first, n8n optional',
            texto: 'The alert goes through the Telegram API and, in parallel, to n8n with a 2.5-second timeout. If n8n does not answer, the booking is still confirmed.',
          },
          {
            titulo: 'If it fails, WhatsApp with the message ready',
            texto: 'If the booking reaches no channel, the site offers WhatsApp with the date, time, party size and name already written. The customer never hits a dead end.',
          },
        ],
        dificil: [
          'A booking for “today” made at 9:30 p.m. was rejected: the server runs on UTC, where it was already tomorrow. I caught it with a fixed-clock test, and validation now uses the Asunción time zone.',
          'The identity: an SVG ñandutí lace that weaves itself on load over the red earth of Alto Paraná, and a menu that rings true for Paraguay (chipa, mbeju, cocido quemado).',
        ],
        resultado: [
          'Real bookings working in production: I made one end to end and the alert reached Telegram within seconds.',
        ],
        pruebas: '15 Vitest tests: 10 for the booking function (n8n hanging, Telegram down, time zone, honeypot) and 5 for the menu.',
      },
    },
  },
  {
    slug: 'devspace',
    nombre: 'DEVSPACE',
    anio: '2026',
    hilo: '#9b8cff',
    paleta: { fondo: '#10132a', tinta: '#e9eaf8', acento: '#9b8cff' },
    demo: 'https://devspace-mu.vercel.app',
    codigo: 'https://github.com/williamzarza2003/devspace',
    stack: ['React 19', 'TypeScript', 'Vite', 'Vitest', 'ESLint', 'Prettier'],
    lighthouse: { celular: [100, 100, 100, 100], escritorio: [100, 100, 100, 100] },
    portada: { escritorio: 'devspace-1440', celular: 'devspace-390' },
    capturas: [
      {
        imagen: 'devspace-tecnologias',
        alt: {
          es: 'Lista de tecnologías con búsqueda, filtro por categoría y orden',
          en: 'Technology list with search, category filter and sorting',
        },
        pie: {
          es: 'Búsqueda, filtros y orden que se recuerda entre sesiones.',
          en: 'Search, filters and a sort order remembered between sessions.',
        },
      },
      {
        imagen: 'devspace-formulario',
        alt: {
          es: 'Formulario para agregar una tecnología con validación de campos',
          en: 'Form to add a technology with field validation',
        },
        pie: {
          es: 'Alta con validación de campos y de duplicados.',
          en: 'Adding an item, with field and duplicate validation.',
        },
      },
    ],
    cifras: {
      es: [
        { valor: '18', etiqueta: 'pruebas de la lógica, separada de la interfaz' },
        { valor: '4', etiqueta: 'controles antes de aceptar un JSON importado' },
      ],
      en: [
        { valor: '18', etiqueta: 'tests of the logic, kept apart from the UI' },
        { valor: '4', etiqueta: 'checks before accepting an imported JSON file' },
      ],
    },
    textos: {
      es: {
        resumen: 'Panel para organizar las tecnologías que uso y estudio, con importación y exportación validadas.',
        indice: 'panel de estudio',
        rol: 'Todo: diseño, lógica y pruebas',
        estado: 'Publicado',
        problema: [
          'Fue mi primer proyecto completo en React y TypeScript. Quería una herramienta propia para ordenar lo que estudio, y practicar lo que piden en cualquier panel interno: alta, edición, filtros, estadísticas y datos que entran y salen sin romperse.',
        ],
        decisiones: [
          {
            titulo: 'Lógica pura, separada de la interfaz',
            texto: 'Filtrar, ordenar y validar son funciones puras en un módulo aparte, y el estado vive en un hook propio. Así las reglas se prueban sin montar componentes.',
          },
          {
            titulo: 'Un archivo JSON no se acepta a ciegas',
            texto: 'La importación revisa estructura, categorías permitidas, campos vacíos y duplicados antes de tocar nada, y pide confirmación. Lo guardado en el navegador se valida igual al cargar.',
          },
        ],
        dificil: [
          'Decidir qué es un duplicado: «React» y «react» son lo mismo para una persona. La comparación ignora mayúsculas y espacios, en el alta, en la edición y en la importación.',
        ],
        resultado: [
          'Una aplicación que funciona sin servidor ni cuenta, con estados vacíos distintos para «sin datos» y «sin resultados», y confirmación antes de cada acción que borra.',
        ],
        pruebas: '18 pruebas con Vitest de filtrado, orden, validación e importación.',
      },
      en: {
        resumen: 'A dashboard to organize the technologies I use and study, with validated import and export.',
        indice: 'study dashboard',
        rol: 'Everything: design, logic and tests',
        estado: 'Live',
        problema: [
          'My first complete React and TypeScript project. I wanted my own tool to organize what I study, and to practice what every internal dashboard needs: create, edit, filter, stats, and data that goes in and out without breaking.',
        ],
        decisiones: [
          {
            titulo: 'Pure logic, separate from the UI',
            texto: 'Filtering, sorting and validation are pure functions in their own module, and state lives in a custom hook. The rules are tested without mounting components.',
          },
          {
            titulo: 'A JSON file is never accepted blindly',
            texto: 'Import checks structure, allowed categories, empty fields and duplicates before touching anything, and asks for confirmation. Data saved in the browser is validated the same way on load.',
          },
        ],
        dificil: [
          'Deciding what a duplicate is: “React” and “react” are the same thing to a person. The comparison ignores case and spaces on create, edit and import.',
        ],
        resultado: [
          'An app that works without a server or an account, with distinct empty states for “no data” and “no results”, and a confirmation before every destructive action.',
        ],
        pruebas: '18 Vitest tests for filtering, sorting, validation and import.',
      },
    },
  },
];

export function proyectoPorSlug(slug: string): Proyecto | undefined {
  return proyectos.find((p) => p.slug === slug);
}

export function siguienteProyecto(slug: string): Proyecto {
  const i = proyectos.findIndex((p) => p.slug === slug);
  return proyectos[(i + 1) % proyectos.length];
}
