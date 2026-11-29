// Genera public/og-es.png, public/og-en.png, public/apple-touch-icon.png y public/favicon.svg
// con las fuentes y el ñandutí del sitio. Uso: npm run og
import { chromium } from '@playwright/test';
import { readFile, writeFile } from 'node:fs/promises';
import { caminoPetalos, caminoRayos, capasAnillo, repartirAnillos } from '../src/lib/nanduti.ts';
import { proyectos } from '../src/data/proyectos.ts';

const C = 220;
const anillos = repartirAnillos(proyectos.length, 46, 196).reverse();
const exterior = anillos[0].radio + anillos[0].alto;

function nanduti() {
  const aros = proyectos
    .map((p, i) => {
      const a = anillos[i];
      const capas = capasAnillo(C, C, a);
      return `<g fill="none" stroke="${p.hilo}" stroke-width="1.3" opacity=".85">
        <circle cx="${C}" cy="${C}" r="${a.radio}" stroke-opacity=".45" stroke-width=".9"/>
        <path d="${capas.picos}"/>
        <path d="${capas.lazos}" stroke-opacity=".6"/>
      </g>`;
    })
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 440">
    <path d="${caminoRayos(C, C, 12, exterior, 64)}" fill="none" stroke="#efe9e3" stroke-opacity=".13" stroke-width=".6"/>
    ${aros}
    <circle cx="${C}" cy="${C}" r="22" fill="none" stroke="#e29bc0" stroke-width="1.2"/>
    <path d="${caminoPetalos(C, C, { radio: 13, petalos: 8, alto: 7 })}" fill="none" stroke="#e29bc0"/>
    <circle cx="${C}" cy="${C}" r="5" fill="#e8b84a"/>
  </svg>`;
}

const fuente = async (paquete, archivo) =>
  `data:font/woff2;base64,${(await readFile(`node_modules/@fontsource/${paquete}/files/${archivo}`)).toString('base64')}`;
const lora = await fuente('lora', 'lora-latin-600-normal.woff2');
const fira = await fuente('fira-sans', 'fira-sans-latin-400-normal.woff2');

const textos = {
  es: {
    titulo: 'Sitios y sistemas web, del diseño a la base de datos.',
    pie: 'William Zarza · Desarrollador web en Ciudad del Este, Paraguay',
  },
  en: {
    titulo: 'Websites and web apps, from the interface to the database.',
    pie: 'William Zarza · Web developer in Ciudad del Este, Paraguay',
  },
};

const html = (idioma) => `<!doctype html><html><head><style>
  @font-face { font-family: Lora; font-weight: 600; src: url(${lora}); }
  @font-face { font-family: Fira; font-weight: 400; src: url(${fira}); }
  body { margin: 0; width: 1200px; height: 630px; background: #18131d; color: #efe9e3; overflow: hidden; position: relative; }
  .tejido { position: absolute; right: -250px; top: -95px; width: 820px; }
  .texto { position: absolute; left: 80px; top: 0; bottom: 0; width: 640px; display: flex; flex-direction: column; justify-content: center; gap: 36px; }
  h1 { font: 600 60px/1.12 Lora; margin: 0; }
  p { font: 400 26px/1.4 Fira; color: #aaa1b3; margin: 0; }
  ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 10px 22px; font: 400 22px Fira; white-space: nowrap; }
  li { display: flex; align-items: center; gap: 9px; }
  li::before { content: ''; width: 11px; height: 11px; border-radius: 50%; border: 2.5px solid var(--c); }
</style></head><body>
  <div class="tejido">${nanduti()}</div>
  <div class="texto">
    <h1>${textos[idioma].titulo}</h1>
    <ul>${proyectos.map((p) => `<li style="--c:${p.hilo}">${p.nombre}</li>`).join('')}</ul>
    <p>${textos[idioma].pie}</p>
  </div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const idioma of ['es', 'en']) {
  await page.setContent(html(idioma), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/og-${idioma}.png` });
}
// Ícono para el iPhone: el ñandutí sobre el fondo del sitio.
await page.setViewportSize({ width: 180, height: 180 });
await page.setContent(`<body style="margin:0;background:#18131d;display:grid;place-items:center;height:180px"><div style="width:168px">${nanduti()}</div></body>`);
await page.screenshot({ path: 'public/apple-touch-icon.png' });
await browser.close();

// Favicon: versión simplificada (tres círculos), legible a 16 px.
await writeFile(
  'public/favicon.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#18131d"/><circle cx="16" cy="16" r="11.5" fill="none" stroke="#3cc2a0" stroke-width="1.6"/><circle cx="16" cy="16" r="7" fill="none" stroke="#e29bc0" stroke-width="1.8"/><circle cx="16" cy="16" r="2.8" fill="#e8b84a"/></svg>\n`,
);
console.log('og-es.png, og-en.png, apple-touch-icon.png y favicon.svg listos', (await readFile('public/og-es.png')).length, 'bytes');
