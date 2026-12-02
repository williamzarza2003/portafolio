export const idiomas = ['es', 'en'] as const;
export type Idioma = (typeof idiomas)[number];

export const nombreIdioma: Record<Idioma, string> = { es: 'Español', en: 'English' };
export const htmlLang: Record<Idioma, string> = { es: 'es-PY', en: 'en' };

export function esIdioma(valor: unknown): valor is Idioma {
  return typeof valor === 'string' && (idiomas as readonly string[]).includes(valor);
}

export const otroIdioma = (idioma: Idioma): Idioma => (idioma === 'es' ? 'en' : 'es');

/** Ruta de una página en un idioma. `resto` sin barras al principio ni al final. */
export function ruta(idioma: Idioma, resto = ''): string {
  const limpio = resto.replace(/^\/+|\/+$/g, '');
  return limpio ? `/${idioma}/${limpio}/` : `/${idioma}/`;
}

/** La misma página en el otro idioma (para el selector y los hreflang). */
export function traducirRuta(pathname: string, destino: Idioma): string {
  const partes = pathname.split('/').filter(Boolean);
  // Fuera de /es/ y /en/ (por ejemplo, la 404) no hay página equivalente: va al inicio.
  if (!partes.length || !esIdioma(partes[0])) return ruta(destino);
  return ruta(destino, partes.slice(1).join('/'));
}

export const ui = {
  es: {
    'meta.titulo': 'William Zarza · Desarrollador web en Ciudad del Este',
    'meta.descripcion':
      'Portafolio de William Zarza: sitios y sistemas web con React, TypeScript y PostgreSQL, del diseño a la base de datos. Disponible para trabajo remoto y freelance.',
    'nav.saltar': 'Saltar al contenido',
    'nav.inicio': 'William Zarza, inicio',
    'nav.proyectos': 'Proyectos',
    'nav.habilidades': 'Cómo trabajo',
    'nav.sobre': 'Sobre mí',
    'nav.contacto': 'Contacto',
    'nav.idioma': 'Read in English',
    'hero.saludo': 'William Zarza',
    'hero.rol': 'Desarrollador web en Ciudad del Este, Paraguay',
    'hero.titulo': 'Desarrollo sitios y aplicaciones web.',
    'hero.bajada':
      'Trabajo con React, TypeScript y PostgreSQL. Busco trabajo remoto como desarrollador junior o proyectos freelance.',
    'hero.indice': 'Explorá los proyectos',
    'hero.verProyectos': 'Ver los proyectos',
    'hero.cv': 'Descargar CV',
    'hero.foto': 'Foto de William Zarza',
    'hero.tejido': 'Ñandutí dibujado con un anillo por proyecto',
    'proyectos.titulo': 'Proyectos',
    'proyectos.bajada': 'Podés abrir la demo, ver el código o leer cómo está hecho cada proyecto.',
    'proyectos.leer': 'Leer el caso de',
    'proyectos.demo': 'Abrir la demo',
    'proyectos.codigo': 'Ver el código',
    'habilidades.titulo': 'Cómo trabajo',
    'habilidades.bajada': 'Estas son las herramientas que usé en los proyectos.',
    'sobre.titulo': 'Sobre mí',
    'contacto.titulo': 'Hablemos',
    'contacto.bajada':
      'Podés escribirme por correo o contactarme en LinkedIn.',
    'contacto.correo': 'Escribir un correo',
    'contacto.linkedin': 'LinkedIn',
    'contacto.github': 'GitHub',
    'contacto.cv': 'CV en PDF',
    'pie.texto': 'Hecho con Astro por William Zarza. El código de este sitio está en GitHub.',
    'pie.codigo': 'Código del sitio',
    'caso.volver': 'Volver a los proyectos',
    'caso.rol': 'Mi parte',
    'caso.anio': 'Año',
    'caso.estado': 'Estado',
    'caso.stack': 'Tecnologías',
    'caso.problema': 'El problema',
    'caso.decisiones': 'Lo que decidí',
    'caso.cifraLighthouse': 'Lighthouse del sitio publicado, en celular y escritorio',
    'caso.construccion': 'Cómo está hecho',
    'caso.construccionBajada': 'La base de datos y las reglas que la protegen, dibujadas a partir del código.',
    'caso.dificil': 'Lo difícil',
    'caso.resultado': 'El resultado',
    'caso.calidad': 'Cómo lo comprobé',
    'caso.lighthouse': 'Lighthouse del sitio publicado',
    'caso.lighthouseNota': 'Medido el 29/11/2026 con Lighthouse 12, en la dirección pública.',
    'caso.celular': 'Celular',
    'caso.escritorio': 'Escritorio',
    'caso.rendimiento': 'Rendimiento',
    'caso.accesibilidad': 'Accesibilidad',
    'caso.practicas': 'Buenas prácticas',
    'caso.seo': 'SEO',
    'caso.pruebas': 'Pruebas automáticas',
    'caso.siguiente': 'Siguiente proyecto',
    'caso.capturaEscritorio': 'en la computadora',
    'caso.capturaCelular': 'en el celular',
    '404.titulo': 'Esta página no existe',
    '404.texto': 'Puede que el enlace esté mal escrito. Los cinco proyectos están en el inicio.',
    '404.volver': 'Ir al inicio',
  },
  en: {
    'meta.titulo': 'William Zarza · Web developer from Paraguay',
    'meta.descripcion':
      'Portfolio of William Zarza: websites and web apps built with React, TypeScript and PostgreSQL, from the interface to the database. Open to remote and freelance work.',
    'nav.saltar': 'Skip to content',
    'nav.inicio': 'William Zarza, home',
    'nav.proyectos': 'Projects',
    'nav.habilidades': 'How I work',
    'nav.sobre': 'About',
    'nav.contacto': 'Contact',
    'nav.idioma': 'Leer en español',
    'hero.saludo': 'William Zarza',
    'hero.rol': 'Web developer in Ciudad del Este, Paraguay',
    'hero.titulo': 'I build websites and web apps.',
    'hero.bajada':
      'I work with React, TypeScript and PostgreSQL. I’m looking for a junior remote developer role or freelance projects.',
    'hero.indice': 'Explore the projects',
    'hero.verProyectos': 'See the projects',
    'hero.cv': 'Download résumé',
    'hero.foto': 'Photo of William Zarza',
    'hero.tejido': 'Ñandutí lace drawn with one ring per project',
    'proyectos.titulo': 'Projects',
    'proyectos.bajada': 'Try the demos, browse the code or read how each project was built.',
    'proyectos.leer': 'Read the case study:',
    'proyectos.demo': 'Open the live demo',
    'proyectos.codigo': 'View the code',
    'habilidades.titulo': 'How I work',
    'habilidades.bajada': 'These are the tools I used in these projects.',
    'sobre.titulo': 'About me',
    'contacto.titulo': "Let's talk",
    'contacto.bajada':
      "You can email me or reach me on LinkedIn.",
    'contacto.correo': 'Send an email',
    'contacto.linkedin': 'LinkedIn',
    'contacto.github': 'GitHub',
    'contacto.cv': 'Résumé in PDF',
    'pie.texto': 'Built with Astro by William Zarza. The source code of this site is on GitHub.',
    'pie.codigo': 'Site source code',
    'caso.volver': 'Back to projects',
    'caso.rol': 'My role',
    'caso.anio': 'Year',
    'caso.estado': 'Status',
    'caso.stack': 'Stack',
    'caso.problema': 'The problem',
    'caso.decisiones': 'What I decided',
    'caso.cifraLighthouse': 'Lighthouse on the live site, mobile and desktop',
    'caso.construccion': 'How it’s built',
    'caso.construccionBajada': 'The database and the rules that protect it, drawn from the code.',
    'caso.dificil': 'The hard part',
    'caso.resultado': 'The result',
    'caso.calidad': 'How I checked it',
    'caso.lighthouse': 'Lighthouse on the live site',
    'caso.lighthouseNota': 'Measured on 29 Nov 2026 with Lighthouse 12, on the public URL.',
    'caso.celular': 'Mobile',
    'caso.escritorio': 'Desktop',
    'caso.rendimiento': 'Performance',
    'caso.accesibilidad': 'Accessibility',
    'caso.practicas': 'Best practices',
    'caso.seo': 'SEO',
    'caso.pruebas': 'Automated tests',
    'caso.siguiente': 'Next project',
    'caso.capturaEscritorio': 'on desktop',
    'caso.capturaCelular': 'on a phone',
    '404.titulo': 'This page does not exist',
    '404.texto': 'The link may be mistyped. All five projects are on the home page.',
    '404.volver': 'Go to the home page',
  },
} as const satisfies Record<Idioma, Record<string, string>>;

export type ClaveUi = keyof (typeof ui)['es'];

export function t(idioma: Idioma, clave: ClaveUi): string {
  return ui[idioma][clave];
}
