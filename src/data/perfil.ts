import type { Idioma } from '../i18n/ui';

export const contacto = {
  correo: 'williamzarza095@gmail.com',
  linkedin: 'https://www.linkedin.com/in/william-zarza-293792451/',
  github: 'https://github.com/williamzarza2003',
  repoSitio: 'https://github.com/williamzarza2003/portafolio',
  cv: { es: '/cv/william-zarza-cv.pdf', en: '/cv/william-zarza-resume.pdf' },
} as const;

export interface GrupoHabilidades {
  id: string;
  titulo: Record<Idioma, string>;
  donde: Record<Idioma, string>;
  items: string[];
}

export const habilidades: GrupoHabilidades[] = [
  {
    id: 'interfaz',
    titulo: { es: 'Interfaz', en: 'Interface' },
    donde: {
      es: 'Trabajo con interfaces para celular y escritorio, con navegación por teclado.',
      en: 'I build interfaces for mobile and desktop and check that they work with a keyboard.',
    },
    items: ['React', 'TypeScript', 'Next.js', 'Astro', 'HTML y CSS moderno', 'SVG', 'Accesibilidad (WCAG)'],
  },
  {
    id: 'datos',
    titulo: { es: 'Datos y servidor', en: 'Data and server' },
    donde: {
      es: 'Reglas de negocio y permisos en la base, como en Tríplice y Cambio CDE.',
      en: 'Business rules and permissions in the database, as in Tríplice and Cambio CDE.',
    },
    items: ['PostgreSQL', 'Supabase (Auth, RLS, Realtime)', 'SQL y modelado relacional', 'Funciones serverless', 'Stripe', 'MySQL'],
  },
  {
    id: 'tres-d',
    titulo: { es: '3D y video', en: '3D and video' },
    donde: {
      es: 'Producto, fotos y comercial a partir de un mismo modelo, como en Kuarahy.',
      en: 'Product, photos and ad from a single model, as in Kuarahy.',
    },
    items: ['Blender con Python', 'Three.js', 'Realidad aumentada (model-viewer)', 'Remotion'],
  },
  {
    id: 'calidad',
    titulo: { es: 'Calidad', en: 'Quality' },
    donde: {
      es: 'Pruebas antes de publicar y Lighthouse medido en cada entrega.',
      en: 'Tests before shipping and Lighthouse measured on every release.',
    },
    items: ['Vitest', 'Playwright', 'Lighthouse', 'ESLint'],
  },
  {
    id: 'automatizacion',
    titulo: { es: 'Automatización y herramientas', en: 'Automation and tools' },
    donde: {
      es: 'Por ejemplo, el formulario de Nativa avisa por Telegram cuando llega una solicitud.',
      en: 'For example, Nativa’s booking form sends an alert to Telegram when a request comes in.',
    },
    items: ['n8n', 'Telegram Bot API', 'Git y GitHub', 'Vercel', 'Claude Code'],
  },
  {
    id: 'facultad',
    titulo: { es: 'De la facultad', en: 'From university' },
    donde: {
      es: 'Lenguajes que uso en las materias de Ingeniería en Informática.',
      en: 'Languages I use in my Computer Engineering courses.',
    },
    items: ['Python', 'Java', 'C++'],
  },
];

export const sobreMi: Record<Idioma, string[]> = {
  es: [
    'Soy de Ciudad del Este y estoy en cuarto año de Ingeniería en Informática en la Universidad Privada del Este.',
    'Hago sitios y aplicaciones web. Acá podés probar un sistema de caja para casas de cambio y una web para una cafetería con avisos por Telegram.',
    'Hablo español y estoy estudiando inglés.',
  ],
  en: [
    'I’m from Ciudad del Este, Paraguay, and I’m in my fourth year of Computer Engineering at Universidad Privada del Este.',
    'I build websites and web apps. You can try a cash register app for currency exchange shops and a café website with Telegram notifications here.',
    'I speak Spanish and I’m learning English.',
  ],
};
