export interface Fila {
  n: string;
  /** pk: clave primaria · fk: referencia · auto: la completa un disparador · calc: columna calculada */
  tipo?: 'pk' | 'fk' | 'auto' | 'calc';
  detalle?: string;
}

export interface Tabla {
  id: string;
  nombre: string;
  x: number;
  y: number;
  ancho?: number;
  filas: Fila[];
  vista?: boolean;
  destacada?: boolean;
  nota?: string;
}

export interface Relacion {
  /** Tabla que tiene la columna FK. */
  de: string;
  columna: string;
  /** Tabla referida. */
  a: string;
  /** Fila de la tabla referida a la que llega la línea (por defecto, la cabecera). */
  filaDestino?: number;
  /** x del tramo vertical (o separación al costado si están en la misma columna). */
  medio?: number;
  /** Si las dos tablas están en la misma columna, por qué lado rodea (por defecto, izquierda). */
  lado?: 'izquierda' | 'derecha';
  vista?: boolean;
}

export interface Paleta {
  fondo: string;
  panel: string;
  linea: string;
  texto: string;
  tenue: string;
  acento: string;
}

export type Acceso = 'escribe' | 'propio' | 'lee' | 'nada';

export interface FilaPermisos {
  recurso: string;
  detalle?: string;
  celdas: { acceso: Acceso; texto?: string[] }[];
}

export const ANCHO_TABLA = 196;
export const CABEZA = 30;
export const FILA = 21;
export const MARGEN = 7;

export const altoTabla = (t: Pick<Tabla, 'filas'>) => CABEZA + MARGEN * 2 + t.filas.length * FILA;

/**
 * Apila tablas en una columna (versión angosta para el celular): calcula la y de cada una.
 * `separaciones` permite dejar más aire antes de una tabla puntual (por ejemplo, para un río o un título de zona).
 */
export function apilar(tablas: Omit<Tabla, 'y'>[], y0: number, gap: number, separaciones: Record<string, number> = {}): Tabla[] {
  let y = y0;
  return tablas.map((t) => {
    y += separaciones[t.id] ?? 0;
    const conY = { ...t, y };
    y += altoTabla(t) + gap;
    return conY;
  });
}

export const finDe = (tablas: Tabla[]) => Math.max(...tablas.map((t) => t.y + altoTabla(t)));
