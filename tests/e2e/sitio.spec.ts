import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { proyectos } from '../../src/data/proyectos';

const paginas = ['/es/', '/en/', '/es/servicios/', '/en/servicios/', ...proyectos.flatMap((p) => [`/es/proyectos/${p.slug}/`, `/en/proyectos/${p.slug}/`])];

test.describe('cada página', () => {
  for (const ruta of paginas) {
    test(`${ruta} carga, tiene un solo h1 y no desborda a lo ancho`, async ({ page }) => {
      const respuesta = await page.goto(ruta);
      expect(respuesta?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      const desborde = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(desborde).toBeLessThanOrEqual(0);
    });

    test(`${ruta} no tiene errores de accesibilidad (axe, WCAG AA)`, async ({ page }) => {
      await page.goto(ruta);
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
    });
  }
});

test('el inicio en español tiene lang, hreflang y la imagen para compartir', async ({ page }) => {
  await page.goto('/es/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es-PY');
  await expect(page.locator('link[hreflang="en"]')).toHaveAttribute('href', 'https://williamzarza.vercel.app/en/');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://williamzarza.vercel.app/og-es.png');
});

test('el selector de idioma lleva a la misma página en inglés', async ({ page }) => {
  await page.goto('/es/proyectos/cambio-cde/');
  await page.locator('.cabecera__idioma').click();
  await expect(page).toHaveURL(/\/en\/proyectos\/cambio-cde\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('h2').first()).toHaveText('The problem');
});

test('el índice lleva a cada caso de estudio', async ({ page }) => {
  await page.goto('/es/');
  const enlaces = page.locator('.indice a');
  await expect(enlaces).toHaveCount(proyectos.length);
  await enlaces.nth(2).click();
  await expect(page).toHaveURL(/\/es\/proyectos\/kuarahy\/$/);
  await expect(page.locator('h1')).toHaveText('Kuarahy');
});

test('al pasar por un proyecto del índice se enciende su anillo', async ({ page, isMobile }) => {
  test.skip(isMobile, 'En el celular no hay hover');
  await page.goto('/es/');
  await page.locator('.indice a[data-hilo="nativa-cafe"]').hover();
  const opacidad = (slug: string) =>
    page.locator(`.hero .anillo[data-hilo="${slug}"]`).evaluate((el) => Number(getComputedStyle(el).opacity));
  await expect.poll(() => opacidad('nativa-cafe')).toBe(1);
  await expect.poll(() => opacidad('triplice')).toBeLessThan(0.2);
});

test('el foco del teclado empieza en "Saltar al contenido" y se ve', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Prueba de teclado');
  await page.goto('/es/');
  await page.keyboard.press('Tab');
  const saltar = page.locator('.saltar');
  await expect(saltar).toBeFocused();
  const outline = await saltar.evaluate((el) => getComputedStyle(el).outlineStyle);
  expect(outline).not.toBe('none');
});

test('el CV se descarga como PDF', async ({ request }) => {
  const r = await request.get('/cv/william-zarza-cv.pdf');
  expect(r.status()).toBe(200);
  expect((await r.body()).subarray(0, 4).toString()).toBe('%PDF');
});

test('una dirección que no existe muestra la 404 en los dos idiomas', async ({ page }) => {
  const r = await page.goto('/es/no-existe/');
  expect(r?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('Esta página no existe');
  await expect(page.getByRole('link', { name: 'Go to the home page' })).toBeVisible();
});

test('el sitemap incluye los dos idiomas', async ({ request }) => {
  const r = await request.get('/sitemap-0.xml');
  const xml = await r.text();
  expect(xml).toContain('https://williamzarza.vercel.app/es/proyectos/triplice/');
  expect(xml).toContain('hreflang="en"');
});

test('los anillos se tejen al hacer scroll (y quedan tejidos al llegar)', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'scroll-timeline');
  await page.goto('/es/');
  const offset = (sel: string) => page.locator(sel).first().evaluate((el) => parseFloat(getComputedStyle(el).strokeDashoffset));
  const mini = '#proyecto-kuarahy .mini path';
  expect(await offset(mini)).toBeGreaterThan(0.9);
  await page.locator('#proyecto-kuarahy h3').evaluate((el) => el.scrollIntoView({ block: 'center' }));
  await expect.poll(() => offset(mini)).toBeLessThan(0.05);
  // El ñandutí grande nunca queda a medio tejer cuando está a la vista.
  await page.locator('.hero__tejido').evaluate((el) => el.scrollIntoView({ block: 'center' }));
  await expect.poll(() => offset('.hero .anillo[data-hilo="triplice"] path')).toBeLessThan(0.05);
});

test('los diagramas se leen sin deslizar: en el celular, su versión vertical', async ({ page, isMobile }) => {
  for (const ruta of ['/es/proyectos/triplice/', '/en/proyectos/cambio-cde/']) {
    await page.goto(ruta);
    const angostos = page.locator('.diagrama--angosto');
    const anchos = page.locator('.diagrama--ancho');
    await expect(angostos).toHaveCount(2);
    for (let i = 0; i < 2; i++) {
      await expect(isMobile ? angostos.nth(i) : anchos.nth(i)).toBeVisible();
      await expect(isMobile ? anchos.nth(i) : angostos.nth(i)).toBeHidden();
    }
    if (isMobile) {
      // Nada se desliza dentro del marco: el SVG entra entero en el ancho de la pantalla.
      const sobra = await page.locator('.diagrama-marco').first().evaluate((el) => el.scrollWidth - el.clientWidth);
      expect(sobra).toBeLessThanOrEqual(0);
    }
  }
});

test('servicios: cada uno enlaza al caso que lo demuestra y trae un correo armado', async ({ page }) => {
  await page.goto('/es/servicios/');
  const filas = page.locator('.servicio');
  await expect(filas).toHaveCount(7);
  await expect(page.locator('#sistema a[href="/es/proyectos/cambio-cde/"]')).toBeVisible();
  const correo = await page.locator('#catalogo .servicio__preguntar').getAttribute('href');
  expect(correo).toMatch(/^mailto:williamzarza095@gmail\.com\?subject=/);
});

test('desde un caso de estudio se llega al servicio correspondiente', async ({ page }) => {
  await page.goto('/es/proyectos/nativa-cafe/');
  await page.locator('.negocio__lista a').first().click();
  await expect(page).toHaveURL(/\/es\/servicios\/#pagina$/);
});

test('el menú marca Servicios como página actual', async ({ page }) => {
  await page.goto('/en/servicios/');
  await expect(page.locator('.cabecera a[aria-current="page"]')).toHaveText('Services');
});
