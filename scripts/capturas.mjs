// Saca las capturas de los sitios publicados (escritorio 1440 y celular 390).
// Uso: npm run capturas  → deja PNG en fuentes-capturas/ (no se versionan).
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const sitios = [
  { slug: 'triplice', url: 'https://triplice-beta.vercel.app/es' },
  { slug: 'cambio-cde', url: 'https://cambio-cde-delta.vercel.app/pantalla' },
  { slug: 'cambio-cde-acerca', url: 'https://cambio-cde-delta.vercel.app/acerca' },
  { slug: 'kuarahy', url: 'https://kuarahy.vercel.app/' },
  { slug: 'nativa', url: 'https://nativa-cafe.vercel.app/' },
  { slug: 'devspace', url: 'https://devspace-mu.vercel.app/' },
];
const tamanios = [
  { nombre: '1440', width: 1440, height: 900, mobile: false },
  { nombre: '390', width: 390, height: 844, mobile: true },
];

await mkdir('fuentes-capturas', { recursive: true });
const browser = await chromium.launch();
for (const t of tamanios) {
  const ctx = await browser.newContext({
    viewport: { width: t.width, height: t.height },
    deviceScaleFactor: 2,
    isMobile: t.mobile,
    hasTouch: t.mobile,
    locale: 'es-PY',
  });
  for (const s of sitios) {
    const page = await ctx.newPage();
    try {
      await page.goto(s.url, { waitUntil: 'networkidle', timeout: 45000 });
      await page.waitForTimeout(3500);
      await page.screenshot({ path: `fuentes-capturas/${s.slug}-${t.nombre}.png` });
      console.log('ok', s.slug, t.nombre);
    } catch (e) {
      console.error('falló', s.slug, t.nombre, e.message);
    }
    await page.close();
  }
  await ctx.close();
}
await browser.close();
