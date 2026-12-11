import type { Idioma } from '../i18n/ui';
import { contacto } from './perfil';

type Bilingue<T = string> = Record<Idioma, T>;

/**
 * Servicios que ofrezco. Cada uno apunta a un proyecto propio que lo demuestra:
 * no hay clientes ni testimonios todavía, así que la prueba es algo que se puede abrir.
 * Sin precios públicos: el presupuesto se arma por escrito para cada caso.
 */
export interface Servicio {
  id: string;
  /** Slug del proyecto que lo demuestra (debe existir en proyectos.ts). */
  prueba: string;
  textos: Bilingue<{
    nombre: string;
    resuelve: string;
    incluye: string[];
    plazo: string;
    /** Qué parte del servicio se ve en el proyecto, dicho sin exagerar. */
    queSeVe: string;
  }>;
}

export const servicios: Servicio[] = [
  {
    id: 'pagina',
    prueba: 'nativa-cafe',
    textos: {
      es: {
        nombre: 'Página web para tu negocio',
        resuelve: 'Que te encuentren en Google y te escriban desde el celular.',
        incluye: ['Hasta 5 secciones o páginas', 'Botón de WhatsApp o formulario de contacto', 'Mapa, horarios y fotos del local', 'Rápida en el celular'],
        plazo: '2 a 3 semanas',
        queSeVe: 'En Nativa Café: la carta y el formulario de reservas.',
      },
      en: {
        nombre: 'A website for your business',
        resuelve: 'People find you on Google and contact you from their phone.',
        incluye: ['Up to 5 sections or pages', 'WhatsApp button or contact form', 'Map, opening hours and photos', 'Fast on phones'],
        plazo: '2 to 3 weeks',
        queSeVe: 'In Nativa Café: the menu and the booking form.',
      },
    },
  },
  {
    id: 'catalogo',
    prueba: 'triplice',
    textos: {
      es: {
        nombre: 'Catálogo o tienda en línea',
        resuelve: 'Mostrar tus productos con precio y recibir pedidos sin pasar fotos una por una.',
        incluye: ['Productos con fotos, categorías y filtros', 'Pedido por WhatsApp o carrito', 'Panel para cargar y editar productos'],
        plazo: '3 a 4 semanas',
        queSeVe: 'En Tríplice: filtros, comparador, carrito y panel del vendedor.',
      },
      en: {
        nombre: 'Online catalog or store',
        resuelve: 'Show your products with prices and get orders without sending photos one by one.',
        incluye: ['Products with photos, categories and filters', 'Order by WhatsApp or with a cart', 'Panel to add and edit products'],
        plazo: '3 to 4 weeks',
        queSeVe: 'In Tríplice: filters, comparison, cart and seller panel.',
      },
    },
  },
  {
    id: 'reservas',
    prueba: 'nativa-cafe',
    textos: {
      es: {
        nombre: 'Reservas con aviso al instante',
        resuelve: 'Que el cliente reserve desde la web y al encargado le llegue el aviso en el celular.',
        incluye: ['Formulario de reservas con validación', 'Aviso por Telegram al negocio', 'Registro de las reservas en una planilla o base'],
        plazo: '3 a 5 semanas',
        queSeVe: 'En Nativa Café: el formulario y el aviso por Telegram. La lista de turnos se arma a medida.',
      },
      en: {
        nombre: 'Bookings with instant alerts',
        resuelve: 'Customers book on the website and the manager gets an alert on the phone.',
        incluye: ['Booking form with validation', 'Telegram alert to the business', 'Bookings saved in a sheet or database'],
        plazo: '3 to 5 weeks',
        queSeVe: 'In Nativa Café: the form and the Telegram alert. The bookings list is built for each case.',
      },
    },
  },
  {
    id: 'sistema',
    prueba: 'cambio-cde',
    textos: {
      es: {
        nombre: 'Sistema administrativo con usuarios',
        resuelve: 'Dejar el cuaderno o la planilla y que cada empleado vea solo lo que le corresponde.',
        incluye: ['Caja, stock o clientes, por módulos', 'Usuarios con permisos (por ejemplo cajero y administrador)', 'Reportes y comprobantes para imprimir'],
        plazo: 'Desde 6 semanas, por módulos',
        queSeVe: 'En Cambio CDE: caja con arqueo, permisos en la base y pizarra para la TV.',
      },
      en: {
        nombre: 'Admin system with user roles',
        resuelve: 'Stop using a notebook or a spreadsheet, and each employee sees only their part.',
        incluye: ['Cash register, stock or customers, in modules', 'Users with roles (for example cashier and admin)', 'Reports and printable receipts'],
        plazo: 'From 6 weeks, in modules',
        queSeVe: 'In Cambio CDE: cash count, database permissions and a rates board for the TV.',
      },
    },
  },
  {
    id: 'panel',
    prueba: 'devspace',
    textos: {
      es: {
        nombre: 'Panel con los datos de tu negocio',
        resuelve: 'Ver en una pantalla lo que hoy está repartido en varias planillas.',
        incluye: ['Datos desde Excel, Google Sheets o una base', 'Búsqueda, filtros y gráficos', 'Control de datos repetidos o incompletos al importar'],
        plazo: '2 a 4 semanas',
        queSeVe: 'En DEVSPACE: filtros y la importación que avisa si hay datos repetidos.',
      },
      en: {
        nombre: 'Dashboard with your business data',
        resuelve: 'See on one screen what today is spread over several spreadsheets.',
        incluye: ['Data from Excel, Google Sheets or a database', 'Search, filters and charts', 'Checks for duplicated or missing data on import'],
        plazo: '2 to 4 weeks',
        queSeVe: 'In DEVSPACE: filters and an import that warns about duplicates.',
      },
    },
  },
  {
    id: 'automatizacion',
    prueba: 'nativa-cafe',
    textos: {
      es: {
        nombre: 'Automatizaciones con n8n',
        resuelve: 'Que las tareas repetidas se hagan solas: pasar datos, avisar, recordar.',
        incluye: ['Formulario a planilla y aviso', 'Recordatorios por Telegram o correo', 'Un resumen semanal automático'],
        plazo: '3 a 10 días por flujo',
        queSeVe: 'En Nativa Café: cada reserva avisa por Telegram y, si n8n está prendido, también la recibe un flujo de n8n.',
      },
      en: {
        nombre: 'Automations with n8n',
        resuelve: 'Repeated tasks run on their own: moving data, alerts, reminders.',
        incluye: ['Form to spreadsheet plus an alert', 'Reminders by Telegram or email', 'An automatic weekly summary'],
        plazo: '3 to 10 days per flow',
        queSeVe: 'In Nativa Café: each booking sends a Telegram alert and, if n8n is on, an n8n flow gets it too.',
      },
    },
  },
  {
    id: 'producto-3d',
    prueba: 'kuarahy',
    textos: {
      es: {
        nombre: 'Tu producto en 3D',
        resuelve: 'Que el cliente gire el producto, elija colores y lo vea sobre su mesa con la cámara.',
        incluye: ['Modelo 3D en la página, sin frenarla', 'Elección de colores o partes', 'Realidad aumentada en el celular'],
        plazo: 'Según el producto',
        queSeVe: 'En Kuarahy: el configurador del termo y la vista en la mesa.',
      },
      en: {
        nombre: 'Your product in 3D',
        resuelve: 'Customers rotate the product, pick colors and see it on their table with the camera.',
        incluye: ['3D model on the page, without slowing it down', 'Choice of colors or parts', 'Augmented reality on phones'],
        plazo: 'Depends on the product',
        queSeVe: 'In Kuarahy: the bottle configurator and the table view.',
      },
    },
  },
];

/** Pasos de trabajo con un cliente: es una secuencia real, por eso va numerada. */
export const pasos: Bilingue<{ titulo: string; texto: string }[]> = {
  es: [
    { titulo: 'Me contás qué necesitás', texto: 'Por correo o en una llamada corta. Te respondo con preguntas concretas sobre tu negocio.' },
    { titulo: 'Te paso el alcance por escrito', texto: 'Qué incluye, qué no, el plazo, el presupuesto y la forma de pago. Nada empieza sin que lo apruebes.' },
    { titulo: 'Ves los avances en un enlace', texto: 'Cada semana podés abrir la versión de prueba y pedir cambios.' },
    { titulo: 'Te entrego todo a tu nombre', texto: 'Dominio, hosting y código quedan en tus cuentas, con una guía de uso.' },
    { titulo: 'Corrijo lo que falle', texto: 'Si aparece un error en lo que entregué, lo corrijo según lo que acordamos en el alcance.' },
  ],
  en: [
    { titulo: 'You tell me what you need', texto: 'By email or in a short call. I reply with specific questions about your business.' },
    { titulo: 'I send you the scope in writing', texto: 'What is included, what is not, the timeline, the quote and how payment works. Nothing starts until you approve it.' },
    { titulo: 'You follow the progress', texto: 'Every week you can open the test version and ask for changes.' },
    { titulo: 'Everything is delivered in your name', texto: 'Domain, hosting and code stay in your accounts, with a user guide.' },
    { titulo: 'I fix what breaks', texto: 'If there is a bug in what I delivered, I fix it as agreed in the scope.' },
  ],
};

const asunto: Bilingue = { es: 'Proyecto para mi negocio', en: 'Project for my business' };
const cuerpo: Bilingue = {
  es: 'Hola William,\n\nMi negocio: \nLo que necesito: \nPara cuándo lo necesito: \n',
  en: 'Hi William,\n\nMy business: \nWhat I need: \nWhen I need it: \n',
};

/** Enlace de correo con asunto y una guía corta de qué contar. */
export function correoProyecto(idioma: Idioma, servicio?: string): string {
  const titulo = servicio ? `${asunto[idioma]}: ${servicio}` : asunto[idioma];
  return `mailto:${contacto.correo}?subject=${encodeURIComponent(titulo)}&body=${encodeURIComponent(cuerpo[idioma].replace(/\n/g, '\r\n'))}`;
}

export function servicioPorId(id: string): Servicio | undefined {
  return servicios.find((s) => s.id === id);
}
