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
  /** Sin demo mientras no haya una que cargue. */
  demo?: string;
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
    // Vercel pausó la cuenta hasta el 08/01/2027. Volver a poner: demo: 'https://triplice-beta.vercel.app',
    codigo: 'https://github.com/williamzarza2003/triplice',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'PostgreSQL', 'Supabase (Auth, RLS)', 'PGlite', 'Stripe en modo de prueba', 'Blender', 'Vitest', 'Playwright'],
    lighthouse: { celular: [92, 100, 100, 100], escritorio: [100, 100, 100, 100] },
    portada: { escritorio: 'triplice-1440', celular: 'triplice-390' },
    capturas: [
      {
        imagen: 'triplice-comparar',
        alt: {
          es: 'Comparador de tres celulares: lo que es igual va en una sola celda y lo que cambia se marca con barras',
          en: 'Three phones side by side: equal values share one cell and the differences have bars',
        },
        pie: {
          es: 'El comparador junta lo que es igual y marca lo que cambia.',
          en: 'The comparison groups what is the same and marks what changes.',
        },
      },
      {
        imagen: 'triplice-vender',
        alt: {
          es: 'Panel del vendedor con las ventas de 30 días en un gráfico de barras y el ticket promedio',
          en: 'Seller panel with 30 days of sales in a bar chart and the average sale',
        },
        pie: {
          es: 'Panel del vendedor. Cada número sale de una consulta a la base.',
          en: 'Seller panel. Each number comes from a database query.',
        },
      },
    ],
    cifras: {
      es: [
        { valor: '6 ms', etiqueta: 'por búsqueda en PostgreSQL (antes tardaba unos 350 ms)' },
        { valor: '206', etiqueta: 'pruebas automáticas con Vitest y Playwright' },
      ],
      en: [
        { valor: '6 ms', etiqueta: 'per search in PostgreSQL (it was about 350 ms)' },
        { valor: '206', etiqueta: 'automated tests with Vitest and Playwright' },
      ],
    },
    textos: {
      es: {
        resumen: 'Una tienda de prueba para comparar productos de Paraguay, Brasil y Argentina y ver el precio en tu moneda.',
        indice: 'tienda de tres países',
        rol: 'Todo: marca, diseño, base de datos, interfaz y pruebas',
        estado: 'Publicado, fase 5 de 6',
        problema: [
          'En Ciudad del Este mucha gente cruza a Foz do Iguaçu o a Puerto Iguazú para comprar. Cada país tiene su moneda y sus impuestos, y para comparar un celular terminás haciendo cuentas en la calculadora.',
          'Por eso armé esta tienda. Elegís tu país y ves el precio final, con el impuesto y en tu moneda, desde la tarjeta del producto hasta el pago.',
        ],
        decisiones: [
          {
            titulo: 'La base decide qué ve cada uno',
            texto: 'Los permisos están en PostgreSQL con Row Level Security. Una tienda no puede ver los pedidos de otra, y un comprador no entra al panel aunque toque el código en el navegador. Uso las mismas migraciones en Supabase y en PGlite: la demo anda sin servidor de base y las pruebas corren contra Postgres de verdad.',
          },
          {
            titulo: 'El servidor revisa el total al pagar',
            texto: 'Guardo los montos en centavos de dólar. El impuesto, el cambio, los cupones y el envío son funciones aparte, cada una con sus pruebas, y el servidor vuelve a calcular todo al cobrar. Si el total cambió desde que abriste la página, te avisa en vez de cobrarte otro monto.',
          },
          {
            titulo: 'Una búsqueda que aguanta errores',
            texto: 'Si escribís «pava electirca», igual encuentra la pava eléctrica. Y «chaleira» la busca en portugués. Es PostgreSQL puro (tsvector, un vocabulario propio y trigramas). Con una vista materializada, cada búsqueda bajó de unos 350 ms a 6 ms.',
          },
          {
            titulo: 'Las fotos del catálogo',
            texto: 'Saqué las fotos de los 323 productos en un mismo estudio de Blender. 38 modelos los hice con código y unos 190 son de Poly Haven (CC0). Así el catálogo parece una sola tienda y no un rejunte de fotos.',
          },
        ],
        dificil: [
          'Que el precio sea el mismo en la tarjeta, la ficha, el carrito y el pago, con cuatro monedas que redondean distinto: el guaraní va de a mil y el real de a diez centavos. Redondeo cada renglón según su moneda y el total es la suma de lo que ves. Hay una prueba para cada caso.',
          'Las pruebas de punta a punta fallaban de vez en cuando si corrían en paralelo, porque la base embebida tiene una sola conexión. Lo descubrí corriéndolas de a una y comparando. Lo dejé anotado en la configuración.',
        ],
        resultado: [
          'Tengo cinco fases publicadas. Hay catálogo con búsqueda, carrito con impuestos por país, pago de prueba con Stripe, cuentas con pedidos y devoluciones, opiniones con fotos, panel del vendedor, administración y un comparador que se puede compartir.',
          'Lo que más aprendí fue a diseñar primero la base y los permisos, y después la interfaz.',
        ],
        pruebas: '160 pruebas con Vitest contra PostgreSQL (precios, impuestos, RLS, búsqueda y carrito) y 46 de punta a punta con Playwright, en computadora y en celular.',
      },
      en: {
        resumen: 'A demo store to compare products from Paraguay, Brazil and Argentina and see the price in your currency.',
        indice: 'store for three countries',
        rol: 'Everything: brand, design, database, UI and tests',
        estado: 'Live, phase 5 of 6',
        problema: [
          'In Ciudad del Este, many people cross to Foz do Iguaçu or Puerto Iguazú to buy things. Each country has its own currency and taxes. To compare a phone, you end up using a calculator.',
          'So I made this store. You pick your country and see the final price, with tax, in your currency. From the product card to the payment.',
        ],
        decisiones: [
          {
            titulo: 'The database decides who sees what',
            texto: 'Permissions are in PostgreSQL with Row Level Security. A store cannot see the orders of another store. A buyer cannot open the seller panel, even if they change the code in the browser. I use the same migrations on Supabase and PGlite. The demo works without a database server and the tests use real Postgres.',
          },
          {
            titulo: 'The server checks the total',
            texto: 'I save amounts in US cents. Tax, exchange, coupons and shipping are separate functions with their own tests. The server calculates everything again when you pay. If the total changed since you opened the page, it tells you. It does not charge a different amount.',
          },
          {
            titulo: 'Search that handles typos',
            texto: '“pava electirca” still finds the electric kettle (pava eléctrica). “chaleira” searches in Portuguese. It is only PostgreSQL (tsvector, my own word list and trigrams). A materialized view took each search from about 350 ms to 6 ms.',
          },
          {
            titulo: 'The catalog photos',
            texto: 'I took the photos of the 323 products in the same Blender studio. I made 38 models with code and about 190 are from Poly Haven (CC0). This way the catalog looks like one store.',
          },
        ],
        dificil: [
          'Showing the same price on the card, the product page, the cart and the payment. There are four currencies and they round in different ways: guaraníes to the thousand, reais to ten cents. I round each line for its currency and the total is the sum of what you see. There is a test for each case.',
          'End-to-end tests failed sometimes when they ran in parallel. The embedded database has only one connection. I found it by running them one by one and comparing. I left a note about it in the config.',
        ],
        resultado: [
          'Five phases are live: catalog with search, cart with taxes per country, Stripe payment in test mode, accounts with orders and returns, reviews with photos, a seller panel, an admin area and a comparison you can share.',
          'The main thing I learned: design the database and the permissions first, then the UI.',
        ],
        pruebas: '160 Vitest tests against PostgreSQL (prices, taxes, RLS, search, cart) and 46 Playwright end-to-end tests on desktop and phone.',
      },
    },
  },
  {
    slug: 'cambio-cde',
    nombre: 'Cambio CDE',
    anio: '2026',
    hilo: '#f4c542',
    paleta: { fondo: '#141414', tinta: '#f3efe6', acento: '#f5b83d' },
    demo: 'https://cambio-cde.pages.dev/acerca',
    codigo: 'https://github.com/williamzarza2003/cambio-cde',
    stack: ['React 19', 'TypeScript', 'Vite', 'Supabase (PostgreSQL, Auth, RLS, Realtime)', 'Vitest', 'Cloudflare Pages'],
    lighthouse: { celular: [95, 100, 100, 100], escritorio: [98, 100, 100, 100] },
    portada: { escritorio: 'cambio-cde-1440', celular: 'cambio-cde-390' },
    capturas: [
      {
        imagen: 'cambio-cde-operacion',
        alt: {
          es: 'Panel del cajero: una venta de 500 dólares y el total en guaraníes que calculó el sistema',
          en: 'Cashier panel: a sale of 500 US dollars and the total in guaraníes from the system',
        },
        pie: {
          es: 'El cajero pone el monto y la base calcula el total.',
          en: 'The cashier types the amount. The database calculates the total.',
        },
      },
      {
        imagen: 'cambio-cde-arqueo',
        alt: {
          es: 'Comprobante del arqueo de caja en formato de ticket de 80 mm',
          en: 'Cash count receipt in 80 mm ticket format',
        },
        pie: {
          es: 'El cierre de caja sale en un ticket de 80 mm.',
          en: 'The cash count prints on an 80 mm ticket.',
        },
      },
    ],
    cifras: {
      es: [
        { valor: '0', etiqueta: 'montos calculados en el navegador. Los calcula la base' },
        { valor: '8 de 8', etiqueta: 'tablas protegidas con Row Level Security' },
      ],
      en: [
        { valor: '0', etiqueta: 'amounts calculated in the browser. The database does it' },
        { valor: '8 of 8', etiqueta: 'tables protected with Row Level Security' },
      ],
    },
    textos: {
      es: {
        resumen: 'Un sistema para anotar compras y ventas de moneda, cerrar la caja y mostrar las cotizaciones en una TV.',
        indice: 'casas de cambio',
        rol: 'Todo: base de datos, interfaz y diseño',
        estado: 'Publicado, demo abierta',
        problema: [
          'En una casa de cambios, el cajero tiene que saber a qué cotización hizo cada operación y cuánta plata le tiene que quedar al cerrar.',
          'Hice una caja para cargar esas operaciones y una pantalla que muestra las cotizaciones en la TV.',
        ],
        decisiones: [
          {
            titulo: 'Las cuentas las hace PostgreSQL',
            texto: 'Unos triggers toman la cotización del momento, calculan el monto en guaraníes y anotan el movimiento de caja. Aunque alguien modifique la app en el navegador, no puede inventar un monto: la base no acepta otro número.',
          },
          {
            titulo: 'Roles con Row Level Security',
            texto: 'El cajero carga operaciones. El administrador puede cambiar cotizaciones y anular operaciones. Cada anulación queda anotada como un movimiento al revés, y la operación original no se borra.',
          },
          {
            titulo: 'Una pizarra de fichas para la TV',
            texto: 'La pantalla copia las pizarras de las casas de cambio del centro. Solo gira la ficha del número que cambió, y se lee de lejos. Cuando cambia una cotización, se actualiza con Supabase Realtime.',
          },
        ],
        dificil: [
          'Que la TV no quede congelada si falla el tiempo real. Si la tabla no está publicada en Realtime, el canal se conecta igual y no avisa nada. Por eso la pantalla pregunta cada 60 segundos hasta que llega el primer evento de verdad, y vuelve a eso si el canal falla tres veces.',
          'El peso argentino vale unos 4 guaraníes y las fichas mostraban «4», sin los decimales. Ahora muestro cuánto valen 100 ARS. La base sigue guardando el valor de 1 peso.',
        ],
        resultado: [
          'Se entra con un botón, sin registrarse. Tiene operaciones, apertura y cierre de caja con arqueo, comprobantes de 80 mm y la pizarra para la TV.',
        ],
        pruebas: '4 pruebas con Vitest del formato de montos y cotizaciones. Las reglas de la plata las cuida la base con triggers y RLS.',
      },
      en: {
        resumen: 'A web app to record currency trades, close the cash register and show exchange rates on a TV.',
        indice: 'currency exchange shops',
        rol: 'Everything: database, UI and design',
        estado: 'Live, open demo',
        problema: [
          'At an exchange shop, the cashier needs to know the rate of each trade and how much cash should be there at closing time.',
          'I made a cash register app for those trades and a screen that shows the rates on a TV.',
        ],
        decisiones: [
          {
            titulo: 'PostgreSQL does the math',
            texto: 'Triggers take the current rate, calculate the amount in guaraníes and save the cash movement. Even if someone changes the app in the browser, they cannot invent an amount. The database rejects it.',
          },
          {
            titulo: 'Roles with Row Level Security',
            texto: 'Cashiers add trades. Admins can change rates and cancel trades. Each cancel is saved as a reverse movement, so the original trade stays in the history.',
          },
          {
            titulo: 'A flip board for the TV',
            texto: 'The screen copies the boards of the exchange shops downtown. Only the digit that changed flips, and you can read it from far away. When a rate changes, it updates with Supabase Realtime.',
          },
        ],
        dificil: [
          'Keeping the TV from freezing if real time fails. If the table is not published to Realtime, the channel still connects and says nothing. So the screen checks every 60 seconds until the first real event arrives. It goes back to that if the channel fails three times.',
          'The Argentine peso is worth about 4 guaraníes and the board showed “4”, with no decimals. Now it shows the price of 100 ARS. The database still saves the value of 1 peso.',
        ],
        resultado: [
          'You enter with one button, no sign-up. It has trades, opening and closing the register with a cash count, 80 mm receipts and the TV board.',
        ],
        pruebas: '4 Vitest tests for the format of amounts and rates. The database protects the money rules with triggers and RLS.',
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
    demo: 'https://kuarahy.pages.dev',
    codigo: 'https://github.com/williamzarza2003/kuarahy',
    stack: ['React 19', 'TypeScript', 'Three.js (React Three Fiber)', 'model-viewer', 'Blender (Python)', 'Remotion', 'Vitest'],
    lighthouse: { celular: [97, 100, 100, 100], escritorio: [98, 100, 100, 100] },
    portada: { escritorio: 'kuarahy-1440', celular: 'kuarahy-390' },
    capturas: [
      {
        imagen: 'kuarahy-ambiente',
        alt: {
          es: 'Render del termo verde Kuarahy sobre una mesa de madera, con la tapa al lado y una guampa con bombilla',
          en: 'Render of the green Kuarahy thermos on a wooden table, with the lid next to it and a guampa cup with a bombilla straw',
        },
        pie: {
          es: 'Render de Blender. Es el mismo modelo que girás en la web y que sale en el comercial.',
          en: 'Blender render. It is the same model you rotate on the site and see in the ad.',
        },
      },
      {
        imagen: 'kuarahy-hacelo',
        alt: {
          es: 'Personalizador con color, nombre grabado, tapa y tamaño, y el precio que cambia según lo que elegís',
          en: 'Customizer with color, engraved name, lid and size, and a price that changes with your choice',
        },
        pie: {
          es: '«Hacé el tuyo»: lo que elegís queda guardado en la URL.',
          en: '“Make yours”: what you choose is saved in the URL.',
        },
      },
    ],
    cifras: {
      es: [
        { valor: '78 KB', etiqueta: 'de JavaScript al abrir. El 3D y la AR cargan después' },
        { valor: '1', etiqueta: 'modelo de Blender para las fotos, la web, la AR y el comercial' },
      ],
      en: [
        { valor: '78 KB', etiqueta: 'of JavaScript at first. 3D and AR load later' },
        { valor: '1', etiqueta: 'Blender model for the photos, the site, AR and the ad' },
      ],
    },
    textos: {
      es: {
        resumen: 'La página de un termo de tereré inventado. Lo armás a tu gusto y lo girás en 3D.',
        indice: 'producto en 3D y AR',
        rol: 'Todo: el producto, el modelo 3D, la web y el video',
        estado: 'Publicado',
        problema: [
          'Kuarahy es un termo para tereré que diseñé para el portafolio. Quería que puedas elegir el color, la tapa y el grabado, y ver cómo queda todo junto.',
          'También quería que las fotos, el 3D de la web, la realidad aumentada y el comercial muestren el mismo termo, sin diferencias.',
        ],
        decisiones: [
          {
            titulo: 'Un solo modelo para todo',
            texto: 'Hice el termo una sola vez, con código Python en Blender. De ese archivo salen las fotos, el 3D de la web, la realidad aumentada y el comercial en Remotion. Si cambio la manija, cambia en todos lados.',
          },
          {
            titulo: 'El 3D no frena la página',
            texto: 'Three.js no se carga al principio: la página arranca con 78 KB de JavaScript. El visor se baja cuando estás por llegar a esa parte. En celulares con ahorro de datos o poca memoria se ve una foto del mismo color.',
          },
          {
            titulo: 'Cómo se abre la realidad aumentada',
            texto: 'En Android usa WebXR o Scene Viewer, y en iPhone, Quick Look, con el color y el nombre que elegiste. En la compu te aparece un QR para seguir en el celular. Lo probé en un iPhone 14 de verdad.',
          },
        ],
        dificil: [
          'La primera versión parecía un jarro de cerveza. La rehice cuidando las medidas: 9,4 × 30 cm, la base más ancha para que no se caiga, una manija para toda la mano y tres tapas que enroscan en el mismo cuello.',
          'Mi notebook no tiene placa de video, así que Cycles renderiza con el procesador: unos 4 minutos por foto. Hice un modo borrador de 15 segundos para probar cambios y saqué las fotos buenas recién al terminar.',
        ],
        resultado: [
          'Armás tu termo, lo girás en 3D, lo ponés sobre tu mesa con la cámara y ves el comercial. Todo sale del mismo modelo.',
        ],
        pruebas: '5 pruebas con Vitest de lo que se guarda en la URL: color, nombre con ñ y acentos, tapa y tamaño.',
      },
      en: {
        resumen: 'A page for a made-up tereré thermos. You customize it and rotate it in 3D.',
        indice: 'product in 3D and AR',
        rol: 'Everything: the product, the 3D model, the site and the video',
        estado: 'Live',
        problema: [
          'Kuarahy is a thermos for tereré that I designed for my portfolio. Tereré is cold yerba mate, very common in Paraguay. I wanted you to pick the color, lid and engraving and see it all together.',
          'I also wanted the photos, the 3D view, AR and the ad to show the same thermos.',
        ],
        decisiones: [
          {
            titulo: 'One model for everything',
            texto: 'I made the thermos once, with Python code in Blender. From that file I get the photos, the 3D view, the AR model and the Remotion ad. If I change the handle, it changes everywhere.',
          },
          {
            titulo: '3D that does not slow the page',
            texto: 'Three.js is not in the first load. The page starts with 78 KB of JavaScript. The viewer loads when you get close to that part. Phones with data saver or low memory see a photo in the same color.',
          },
          {
            titulo: 'How AR opens',
            texto: 'Android uses WebXR or Scene Viewer. iPhone uses Quick Look. Both use the color and name you chose. On a computer you see a QR code to open it on your phone. I tested it on a real iPhone 14.',
          },
        ],
        dificil: [
          'The first version looked like a beer mug. I made it again with better sizes: 9.4 × 30 cm, a wider base so it does not fall, a handle for the whole hand and three lids for the same neck.',
          'My laptop has no graphics card, so Cycles renders on the CPU, about 4 minutes per photo. I made a 15-second draft mode to test changes and did the final photos at the end.',
        ],
        resultado: [
          'You build your thermos, rotate it in 3D, put it on your table with the camera and watch the ad. All with the same model.',
        ],
        pruebas: '5 Vitest tests for what is saved in the URL: color, names with ñ and accents, lid and size.',
      },
    },
  },
  {
    slug: 'nativa-cafe',
    nombre: 'Nativa Café',
    anio: '2026',
    hilo: '#e8604a',
    paleta: { fondo: '#8f3a23', tinta: '#f7ecdd', acento: '#e8b84a' },
    demo: 'https://nativa-cafe.pages.dev',
    codigo: 'https://github.com/williamzarza2003/nativa-cafe',
    stack: ['React 19', 'TypeScript', 'Vite', 'Cloudflare Pages Functions', 'Telegram Bot API', 'n8n', 'Vitest'],
    lighthouse: { celular: [99, 100, 100, 100], escritorio: [100, 100, 100, 100] },
    portada: { escritorio: 'nativa-1440', celular: 'nativa-390' },
    // La portada de Nativa tiene su propio ñandutí: en el caso competía con el del sitio.
    principal: { escritorio: 'nativa-carta-1440', celular: 'nativa-carta-390' },
    capturas: [
      {
        imagen: 'nativa-proceso',
        alt: {
          es: 'Sección «Del grano a la taza»: una foto grande de granos tostándose y los tres pasos al costado',
          en: '“From bean to cup” section: a big photo of beans roasting and the three steps next to it',
        },
        pie: {
          es: 'Hay una sola foto, y cambia según el paso que elegís.',
          en: 'One photo that changes with the step you choose.',
        },
      },
      {
        imagen: 'nativa-reserva-celular',
        celular: true,
        alt: {
          es: 'Pantalla de reserva enviada en el celular, con un ñandutí',
          en: 'Booking sent screen on a phone, with a ñandutí',
        },
        pie: {
          es: 'Lo que ves después de mandar una reserva de prueba.',
          en: 'What you see after you send a test booking.',
        },
      },
    ],
    cifras: {
      es: [
        { valor: '0', etiqueta: 'computadoras prendidas para recibir reservas' },
        { valor: '15', etiqueta: 'pruebas, incluida la zona horaria de Paraguay' },
      ],
      en: [
        { valor: '0', etiqueta: 'computers that must be on to get bookings' },
        { valor: '15', etiqueta: 'tests, including the Paraguay time zone' },
      ],
    },
    textos: {
      es: {
        resumen: 'La página de una cafetería inventada, con la carta y un formulario de reservas que manda un aviso por Telegram.',
        indice: 'avisos por Telegram',
        rol: 'Todo: identidad, sitio, función serverless y automatización',
        estado: 'Demo, café inventado',
        problema: [
          'Un local chico no tiene a nadie para pasar las reservas de un formulario a un cuaderno. Mi primera versión mandaba las reservas a un flujo de n8n en mi PC. Si la PC estaba apagada, la reserva se perdía.',
          'Quería que cada reserva llegue enseguida al celular del dueño, sin depender de una compu prendida. Y si algo falla, que el cliente sepa qué pasó.',
        ],
        decisiones: [
          {
            titulo: 'La función vuelve a revisar los datos',
            texto: 'El formulario manda los datos a una función de Cloudflare que los revisa otra vez con las mismas reglas del navegador. Usa la fecha de Paraguay, porque el servidor está en otra zona horaria. Un campo oculto sirve de trampa para los bots.',
          },
          {
            titulo: 'Telegram primero, n8n si está',
            texto: 'El aviso va por la API de Telegram y, al mismo tiempo, a n8n con un límite de 2,5 segundos. Si llega a Telegram, la reserva cuenta como enviada aunque n8n no conteste.',
          },
          {
            titulo: 'Si falla el envío',
            texto: 'El formulario muestra un error y te pide probar de nuevo. Pensando en un café de verdad, la primera versión también ofrecía mandar la reserva por WhatsApp con el mensaje ya escrito.',
          },
        ],
        dificil: [
          'Una reserva para «hoy» hecha a las 21:30 se rechazaba. El servidor usa UTC y para él ya era el día siguiente. Lo encontré con una prueba con la hora fija, y ahora la validación usa la hora de Asunción.',
          'La identidad: un ñandutí en SVG que se teje al cargar la página, sobre el color de la tierra colorada de Alto Paraná. Y una carta que tiene sentido acá: chipa en rosca, mbeju y cocido quemado.',
        ],
        resultado: [
          'Mandé una reserva de prueba desde el sitio publicado y el aviso llegó a Telegram, con los datos para contestar.',
        ],
        pruebas: '15 pruebas con Vitest: 10 de la función de reservas (n8n colgado, Telegram caído, zona horaria y el campo trampa) y 5 de la carta.',
      },
      en: {
        resumen: 'A page for a made-up café, with a menu and a booking form that sends a Telegram alert.',
        indice: 'Telegram alerts',
        rol: 'Everything: identity, site, serverless function and automation',
        estado: 'Demo, made-up café',
        problema: [
          'A small café has no one to copy bookings from a form to a notebook. My first version sent bookings to n8n on my PC. If the PC was off, the booking was lost.',
          'I wanted each booking to reach the owner’s phone right away, without a computer on. And if something fails, the customer should know.',
        ],
        decisiones: [
          {
            titulo: 'The function checks the data again',
            texto: 'The form sends the data to a Cloudflare function. It checks the data again with the same rules as the browser. It uses the date in Paraguay, because the server is in another time zone. A hidden field catches bots.',
          },
          {
            titulo: 'Telegram first, n8n if it is on',
            texto: 'The alert goes to the Telegram API and, at the same time, to n8n with a 2.5-second limit. If Telegram gets it, the booking counts as sent, even if n8n does not answer.',
          },
          {
            titulo: 'If sending fails',
            texto: 'The form shows an error and asks you to try again. For a real café, the first version also offered to send the booking by WhatsApp with the message already written.',
          },
        ],
        dificil: [
          'A booking for “today” made at 9:30 p.m. was rejected. The server uses UTC, and there it was already the next day. I found it with a test that uses a fixed time. Now the check uses the Asunción time zone.',
          'The look: an SVG ñandutí (a Paraguayan lace) that weaves itself when the page loads, on the red soil color of Alto Paraná. And a menu that makes sense here: chipa, mbeju and cocido quemado.',
        ],
        resultado: [
          'I sent a test booking from the live site and the alert arrived on Telegram, with the data to reply.',
        ],
        pruebas: '15 Vitest tests: 10 for the booking function (n8n hanging, Telegram down, time zone, bot trap) and 5 for the menu.',
      },
    },
  },
  {
    slug: 'devspace',
    nombre: 'DEVSPACE',
    anio: '2026',
    hilo: '#9b8cff',
    paleta: { fondo: '#10132a', tinta: '#e9eaf8', acento: '#9b8cff' },
    demo: 'https://devspace-william.pages.dev',
    codigo: 'https://github.com/williamzarza2003/devspace',
    stack: ['React 19', 'TypeScript', 'Vite', 'Vitest', 'ESLint', 'Prettier'],
    lighthouse: { celular: [100, 100, 100, 100], escritorio: [100, 100, 100, 100] },
    portada: { escritorio: 'devspace-1440', celular: 'devspace-390' },
    capturas: [
      {
        imagen: 'devspace-tecnologias',
        alt: {
          es: 'Lista de tecnologías con búsqueda, filtro por categoría y orden',
          en: 'List of technologies with search, a category filter and sorting',
        },
        pie: {
          es: 'Búsqueda, filtros y un orden que se acuerda la próxima vez que entrás.',
          en: 'Search, filters and a sort order it remembers next time.',
        },
      },
      {
        imagen: 'devspace-formulario',
        alt: {
          es: 'Formulario para agregar una tecnología, con los errores de cada campo',
          en: 'Form to add a technology, with the errors of each field',
        },
        pie: {
          es: 'Al agregar una, revisa los campos y que no esté repetida.',
          en: 'When you add one, it checks the fields and duplicates.',
        },
      },
    ],
    cifras: {
      es: [
        { valor: '18', etiqueta: 'pruebas de la lógica, que está aparte de la interfaz' },
        { valor: '4', etiqueta: 'controles antes de aceptar un JSON importado' },
      ],
      en: [
        { valor: '18', etiqueta: 'tests of the logic, apart from the UI' },
        { valor: '4', etiqueta: 'checks before it accepts an imported JSON file' },
      ],
    },
    textos: {
      es: {
        resumen: 'Una app para anotar las herramientas que estoy aprendiendo, buscarlas y guardar una copia de la lista.',
        indice: 'panel de estudio',
        rol: 'Todo: diseño, lógica y pruebas',
        estado: 'Publicado',
        problema: [
          'Fue mi primer proyecto completo con React y TypeScript. Quería ordenar lo que estudio y practicar lo básico de un panel: cargar, editar, filtrar y pasar los datos de un lado a otro sin que se rompan.',
        ],
        decisiones: [
          {
            titulo: 'La lógica aparte de la interfaz',
            texto: 'Filtrar, ordenar y validar son funciones puras en un archivo aparte, y el estado está en un hook mío. Así pruebo las reglas sin montar componentes.',
          },
          {
            titulo: 'Qué revisa la importación',
            texto: 'Antes de cambiar algo, la importación revisa la estructura, las categorías, los campos vacíos y los duplicados, y te pide confirmar. Lo que está guardado en el navegador se revisa igual al abrir la app.',
          },
        ],
        dificil: [
          'Decidir qué es un duplicado. Para una persona, «React» y «react» son lo mismo. Por eso la comparación ignora mayúsculas y espacios, al cargar, al editar y al importar.',
        ],
        resultado: [
          'Funciona sin servidor y sin cuenta. Si no hay datos, te lo dice, y si la búsqueda no encuentra nada, te dice otra cosa. Antes de borrar algo, te pide confirmar.',
        ],
        pruebas: '18 pruebas con Vitest de filtros, orden, validación e importación.',
      },
      en: {
        resumen: 'An app to list the tools I am learning, search them and save a copy.',
        indice: 'study dashboard',
        rol: 'Everything: design, logic and tests',
        estado: 'Live',
        problema: [
          'My first full project with React and TypeScript. I wanted to organize what I study and practice the basics of a dashboard: add, edit, filter, and move data in and out without breaking it.',
        ],
        decisiones: [
          {
            titulo: 'Logic apart from the UI',
            texto: 'Filter, sort and validation are pure functions in their own file. The state is in my own hook. This way I test the rules without rendering components.',
          },
          {
            titulo: 'What the import checks',
            texto: 'Before it changes anything, the import checks the structure, categories, empty fields and duplicates, and asks you to confirm. Data saved in the browser is checked the same way when the app opens.',
          },
        ],
        dificil: [
          'Deciding what a duplicate is. For a person, “React” and “react” are the same. So the check ignores capital letters and spaces when you add, edit or import.',
        ],
        resultado: [
          'It works with no server and no account. It shows one message when there is no data and another when a search finds nothing. It asks before deleting anything.',
        ],
        pruebas: '18 Vitest tests for filters, sorting, validation and import.',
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
