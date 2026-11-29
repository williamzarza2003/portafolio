// Pasa las capturas de fuentes-capturas/ (PNG 2x) y de detalle a WebP de origen en src/assets/capturas.
// Astro genera después las versiones AVIF/WebP en cada tamaño al compilar.
import sharp from 'sharp';
import { readdir } from 'node:fs/promises';
import { join, parse } from 'node:path';

const destino = 'src/assets/capturas';
const carpetas = process.argv.slice(2).length ? process.argv.slice(2) : ['fuentes-capturas'];
for (const carpeta of carpetas) {
  for (const f of await readdir(carpeta)) {
    if (!/\.(png|webp|jpe?g)$/i.test(f)) continue;
    const { name } = parse(f);
    const img = sharp(join(carpeta, f));
    const { width = 0 } = await img.metadata();
    await img
      .resize({ width: Math.min(width, name.endsWith('-390') ? 780 : 2000), withoutEnlargement: true })
      .webp({ quality: 88 })
      .toFile(join(destino, `${name}.webp`));
    console.log('listo', name);
  }
}
