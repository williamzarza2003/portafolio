import type { ImageMetadata } from 'astro';

const archivos = import.meta.glob<{ default: ImageMetadata }>('../assets/capturas/*.webp', { eager: true });

/** Imagen de src/assets/capturas por su nombre, sin extensión. Falla al compilar si no existe. */
export function captura(nombre: string): ImageMetadata {
  const archivo = archivos[`../assets/capturas/${nombre}.webp`];
  if (!archivo) throw new Error(`Falta la captura "${nombre}" en src/assets/capturas`);
  return archivo.default;
}
