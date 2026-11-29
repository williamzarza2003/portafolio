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
    'hero.titulo': 'Sitios y sistemas web, del diseño a la base de datos.',
    'hero.bajada':
      'Estudio Ingeniería en Informática y construyo con React, TypeScript y PostgreSQL. Busco trabajo remoto y proyectos freelance; cada proyecto de abajo está publicado y se puede usar.',
    'hero.indice': 'Cinco proyectos, un hilo cada uno',
    'hero.verProyectos': 'Ver los proyectos',
    'hero.cv': 'Descargar CV (PDF)',
    'hero.foto': 'Foto de William Zarza',
    'hero.tejido': 'Ñandutí dibujado con un anillo por proyecto',
    'proyectos.titulo': 'Proyectos',
    'proyectos.bajada': 'Cada uno resuelve un problema distinto. En el caso de estudio cuento qué decidí, qué fue difícil y cómo lo comprobé.',
    'proyectos.leer': 'Leer el caso de',
    'proyectos.demo': 'Abrir la demo',
    'proyectos.codigo': 'Ver el código',
    'habilidades.titulo': 'Cómo trabajo',
    'habilidades.bajada': 'Lo que uso en los proyectos de esta página, agrupado por la parte del trabajo en la que entra.',
    'sobre.titulo': 'Sobre mí',
    'contacto.titulo': 'Hablemos',
    'contacto.bajada':
      'Busco trabajo remoto y proyectos freelance. Escribime por correo con lo que necesitás y te respondo en el día.',
    'contacto.correo': 'Escribir un correo',
    'contacto.linkedin': 'LinkedIn',
    'contacto.github': 'GitHub',
    'contacto.cv': 'CV en PDF (español)',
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
    'caso.desliza': 'En el celular, deslizá cada diagrama hacia los costados.',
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
    'hero.titulo': 'Websites and web apps, from the interface to the database.',
    'hero.bajada':
      'I study Computer Engineering and build with React, TypeScript and PostgreSQL. I’m looking for remote work and freelance projects; every project below is live and you can use it.',
    'hero.indice': 'Five projects, one thread each',
    'hero.verProyectos': 'See the projects',
    'hero.cv': 'Download résumé (PDF)',
    'hero.foto': 'Photo of William Zarza',
    'hero.tejido': 'Ñandutí lace drawn with one ring per project',
    'proyectos.titulo': 'Projects',
    'proyectos.bajada': 'Each one solves a different problem. The case studies cover what I decided, what was hard and how I checked it.',
    'proyectos.leer': 'Read the case study:',
    'proyectos.demo': 'Open the live demo',
    'proyectos.codigo': 'View the code',
    'habilidades.titulo': 'How I work',
    'habilidades.bajada': 'What I used in the projects on this page, grouped by the part of the job it covers.',
    'sobre.titulo': 'About me',
    'contacto.titulo': "Let's talk",
    'contacto.bajada':
      "I'm looking for remote work and freelance projects. Email me what you need and I'll get back to you within a day.",
    'contacto.correo': 'Send an email',
    'contacto.linkedin': 'LinkedIn',
    'contacto.github': 'GitHub',
    'contacto.cv': 'Résumé PDF (Spanish)',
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
    'caso.desliza': 'On a phone, swipe each diagram sideways.',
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
