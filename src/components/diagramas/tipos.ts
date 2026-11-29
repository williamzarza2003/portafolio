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
