# William Zarza · Portafolio

[English below](#english)

Mi portafolio personal: quién soy, cinco proyectos publicados con su caso de estudio y cómo contactarme. En español y en inglés.

**En vivo:** [williamzarza.vercel.app](https://williamzarza.vercel.app)

| Inicio | Celular | Caso de estudio |
| --- | --- | --- |
| ![Inicio: el titular a la izquierda y el ñandutí con un anillo de color por proyecto a la derecha](docs/capturas/inicio-1440.webp) | ![Inicio en el celular](docs/capturas/inicio-390.webp) | ![Caso de estudio de Kuarahy con la cabecera en el naranja de su marca](docs/capturas/caso-1440.webp) |

## Qué hay

- **Inicio:** presentación con foto, los cinco proyectos, cómo trabajo (habilidades agrupadas por la parte del trabajo en la que entran, sin barras de porcentaje), sobre mí y contacto con el CV en PDF.
- **Cinco casos de estudio:** [Tríplice](https://triplice-beta.vercel.app), [Cambio CDE](https://cambio-cde-delta.vercel.app/acerca), [Kuarahy](https://kuarahy.vercel.app), [Nativa Café](https://nativa-cafe.vercel.app) y [DEVSPACE](https://devspace-mu.vercel.app). Cada uno cuenta el problema, lo que decidí, lo difícil y el resultado, con capturas, tecnologías, los puntajes de Lighthouse de su sitio publicado y sus pruebas automáticas.
- **Servicios** (`/es/servicios/`, `/en/servicios/`): siete servicios para negocios. Cada uno enlaza al proyecto propio que lo demuestra (no hay testimonios ni clientes inventados), trae su plazo orientativo y un correo ya armado con asunto y preguntas. También explica los cinco pasos de trabajo con un cliente y el mantenimiento mensual. Sin precios públicos: el presupuesto va por escrito. Cada caso de estudio termina con "¿Tenés un negocio parecido?" y el servicio que le corresponde.
- **Dos idiomas** con rutas propias (`/es/…` y `/en/…`), `hreflang`, sitemap con las dos versiones y un selector que lleva a la misma página en el otro idioma. `/` redirige según el idioma del navegador.

## Diseño

- **Una idea visual:** un ñandutí, el encaje de Itauguá, dibujado por código. Cada proyecto es un anillo con el color de su propia marca. Al pasar el mouse o el foco del teclado por un proyecto del índice, su anillo se enciende y los demás se apagan. Los hilos se tejen una sola vez al cargar; con «reducir movimiento» aparece ya tejido.
- **Tonos oscuros, Lora y Fira Sans:** la misma familia visual que mi portada de LinkedIn, sin copiarla.
- **Cada caso con su personalidad dentro de un marco común:** la cabecera toma la paleta del proyecto (el negro y ámbar de la pizarra de Cambio CDE, el naranja de Kuarahy, la tierra colorada de Nativa…) y el ñandutí chico muestra encendido solo su anillo. Debajo de la captura, dos cifras propias del proyecto y el rango de Lighthouse de su sitio publicado.
- **En el celular** la lista de proyectos va antes que el ñandutí, y los anillos se tejen a medida que entran en pantalla (`animation-timeline`, solo CSS). Cada fila de proyecto teje su propio anillo al llegar a ella.
- **Diagramas propios** en Tríplice y Cambio CDE: las tablas principales y las reglas que las protegen (la matriz de permisos según las políticas RLS de Tríplice, y el recorrido de la plata en Cambio CDE), en SVG hecho a mano con la paleta de cada proyecto.

| Permisos de Tríplice | Reglas de dinero de Cambio CDE |
| --- | --- |
| ![Matriz de quién puede hacer qué en Tríplice, por rol](docs/capturas/diagrama-permisos-triplice.webp) | ![Recorrido de una operación en Cambio CDE: admin, cajero con los disparadores y la pantalla con Realtime](docs/capturas/diagrama-reglas-cambio.webp) |

## Decisiones técnicas

- **Astro estático, sin JavaScript en el navegador.** Todo, incluido el ñandutí, se arma al compilar. La única interacción (encender un anillo) es CSS con `:has()`.
- **Textos tipados.** Los textos de la interfaz y de los casos están en TypeScript, con una prueba que falla si a un idioma le falta un texto.
- **Imágenes con `<Picture>`:** AVIF y WebP en varios anchos, con dimensiones fijas para que nada salte al cargar. Las capturas se sacan de los sitios publicados con `npm run capturas`.
- **Fuentes servidas desde el sitio** (solo los pesos y el subconjunto latino que se usan), con `preload`.
- **Contraste comprobado en las pruebas:** el texto de cada cabecera pasa AA (4,5:1) y cada hilo se distingue del fondo (3:1).
- **Cabeceras de seguridad** en `vercel.json`: CSP sin scripts de terceros, `nosniff`, HSTS, `Referrer-Policy` y `Permissions-Policy`.

## Calidad

- **Vitest (69 pruebas):** servicios (cada uno apunta a un proyecto real y tiene sus textos en los dos idiomas, correo bien codificado), textos completos en los dos idiomas, rutas, datos y cifras de cada proyecto, contraste y geometría del ñandutí.
- **Playwright (82 pruebas, escritorio y celular; 2 se saltean en el celular porque son de hover y teclado):** las 14 páginas cargan, tienen un solo `h1`, no desbordan a lo ancho y pasan **axe** con WCAG 2.1 AA (diagramas incluidos); selector de idioma, índice, anillo encendido, tejido con scroll, foco, CV, 404 y sitemap; servicios enlazados a sus casos, caso que lleva a su servicio y menú con la página actual.
- **Lighthouse:** ver la tabla de abajo.

**Lighthouse 12, build de producción en local** (29/11/2026). Orden: Rendimiento / Accesibilidad / Buenas prácticas / SEO.

| Página | Celular | Escritorio |
| --- | --- | --- |
| Inicio (`/es/`) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Inicio (`/en/`) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Caso: Tríplice | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Caso: Cambio CDE (`/en/`) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Caso: Nativa Café | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Caso: Kuarahy | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |

En el celular: LCP de 1,5 a 1,7 s, CLS 0 y TBT de 0 a 50 ms.

## Cómo correrlo

Necesita Node 22 o más nuevo.

```bash
npm install
npm run dev            # http://localhost:4321
npm test               # Vitest
npm run build
npm run test:e2e       # Playwright (usa el build; instalá Chromium con npx playwright install chromium)
npm run lint           # ESLint + astro check
```

Para regenerar el material:

```bash
npm run capturas       # capturas de los sitios publicados (1440 y 390 px) en fuentes-capturas/
npm run imagenes       # las pasa a WebP de origen en src/assets/capturas
npm run og             # imágenes para compartir, favicon e ícono
```

## Créditos

- **Tipografías:** [Lora](https://fonts.google.com/specimen/Lora) (Cyreal) y [Fira Sans](https://fonts.google.com/specimen/Fira+Sans) (Carrois Apostrophe), licencia SIL Open Font License, vía Fontsource.
- **Imágenes:** capturas de mis propios proyectos y un render de Blender de Kuarahy hecho por mí. No hay fotos de bancos de imágenes.
- **Foto de perfil:** propia.

---

## English

My personal portfolio: who I am, five live projects with their case studies and how to reach me. In Spanish and English.

**Live:** [williamzarza.vercel.app](https://williamzarza.vercel.app/en/)

### What’s inside

- **Home:** intro with photo, the five projects, how I work (skills grouped by the part of the job they cover, no percentage bars), about me and contact with a downloadable résumé.
- **Five case studies:** Tríplice, Cambio CDE, Kuarahy, Nativa Café and DEVSPACE. Each covers the problem, what I decided, the hard part and the result, with screenshots, stack, Lighthouse scores of the live site and its automated tests.
- **Services** (`/es/servicios/`, `/en/servicios/`): seven services for businesses. Each one links to the project that proves it (no made-up clients or reviews), with an estimated timeline and a ready email with subject and questions. It also explains the five steps of working with a client and monthly maintenance. No public prices: quotes are written for each case. Every case study ends with "Do you have a similar business?" and the matching service.
- **Two languages** with their own routes (`/es/…`, `/en/…`), `hreflang`, a sitemap with both versions and a switcher that keeps you on the same page. `/` redirects based on the browser language.

### Design

- **One visual idea:** a ñandutí, the lace from Itauguá, Paraguay, drawn with code. Each project is a ring in its own brand color. Hovering or focusing a project in the index lights up its ring and dims the rest. The threads weave once on load; with reduced motion it appears already woven.
- **Dark tones, Lora and Fira Sans:** the same visual family as my LinkedIn cover, without copying it.
- **Each case study has its own personality inside a shared frame:** the header takes the project’s palette and the small ñandutí lights up only its ring. Below the screenshot: two key figures and the Lighthouse range of the live site.
- **On phones** the project list comes before the ñandutí, and the rings weave as they scroll into view (`animation-timeline`, CSS only).
- **Hand-drawn diagrams** for Tríplice and Cambio CDE: the main tables and the rules that protect them (a permission matrix from Tríplice’s RLS policies, and the money flow in Cambio CDE).

### Technical decisions

- **Static Astro, zero client JavaScript.** Everything, including the ñandutí, is built at compile time. The only interaction (lighting a ring) is CSS `:has()`.
- **Typed content** in TypeScript, with a test that fails if a language is missing a string.
- **`<Picture>` images** in AVIF and WebP at several widths, with fixed dimensions so nothing shifts on load.
- **Self-hosted fonts** (only the weights and Latin subset in use), preloaded.
- **Contrast checked in tests:** every header passes AA (4.5:1) and every thread stands out from the background (3:1).
- **Security headers** in `vercel.json`: a CSP with no third-party scripts, `nosniff`, HSTS, `Referrer-Policy` and `Permissions-Policy`.

### Quality

- **Vitest (69 tests)** and **Playwright (82 tests on desktop and mobile)**, including **axe** WCAG 2.1 AA checks on all 14 pages. Lighthouse (local production build): 100 in all four categories on mobile and desktop, CLS 0.

### Run it

```bash
npm install
npm run dev
npm test
npm run build && npm run test:e2e
```

### Credits

Fonts: Lora and Fira Sans (SIL Open Font License, via Fontsource). Images: screenshots of my own projects and my own Blender render. Profile photo: my own.
