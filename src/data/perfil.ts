import type { Idioma } from '../i18n/ui';

export const contacto = {
  correo: 'williamzarza095@gmail.com',
  linkedin: 'https://www.linkedin.com/in/william-zarza-293792451/',
  github: 'https://github.com/williamzarza2003',
  repoSitio: 'https://github.com/williamzarza2003/portafolio',
  cv: '/cv/william-zarza-cv.pdf',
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
      es: 'Todo lo que se ve. Accesible con teclado, con contraste AA y responsive de verdad.',
      en: 'Everything you see. Keyboard accessible, AA contrast and truly responsive.',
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
      es: 'Avisos y flujos que trabajan solos, como las reservas de Nativa.',
      en: 'Alerts and workflows that run on their own, like Nativa’s bookings.',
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
    'Soy William Zarza. Vivo en Ciudad del Este, en la triple frontera entre Paraguay, Brasil y Argentina, y estoy en el tercer año de Ingeniería en Informática en la Universidad Privada del Este.',
    'Me gusta el trabajo completo: pensar la base de datos, escribir las reglas que la protegen y que la interfaz se sienta hecha para quien la usa. Por eso mis proyectos salen de problemas de acá: una casa de cambios, una cafetería, comprar del otro lado del río.',
    'Programo con asistentes de IA (Claude Code) para avanzar más rápido. Las decisiones de diseño, la revisión de cada cambio y las pruebas son mías.',
    'Hablo español nativo y estoy estudiando inglés (nivel básico). Disponible para trabajo remoto en horario de Paraguay (UTC−3) y para proyectos freelance.',
  ],
  en: [
    'I’m William Zarza. I live in Ciudad del Este, on the Triple Frontier between Paraguay, Brazil and Argentina, and I’m in my third year of Computer Engineering at Universidad Privada del Este.',
    'I like owning the whole job: designing the database, writing the rules that protect it and making the interface feel made for the person using it. That is why my projects come from local problems: an exchange shop, a café, shopping across the river.',
    'I code with AI assistants (Claude Code) to move faster. The design decisions, the review of every change and the tests are mine.',
    'Spanish is my native language and I’m studying English (basic level). Available for remote work on Paraguay time (UTC−3) and for freelance projects.',
  ],
};
