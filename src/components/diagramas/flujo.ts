export interface Carril {
  y: number;
  nombre: string;
  detalle?: string;
}

export interface Nodo {
  id: string;
  x: number;
  y: number;
  w: number;
  titulo: string;
  lineas: string[];
  /** persona: algo que hace alguien · base: algo que hace PostgreSQL solo */
  tipo: 'persona' | 'base';
}

export interface Flecha {
  d: string;
  punteada?: boolean;
  acento?: boolean;
}

export const altoNodo = (n: Pick<Nodo, 'lineas'>) => 34 + n.lineas.length * 17;

/** Puntos de anclaje de un nodo, para escribir las flechas a mano sin hacer cuentas. */
export function anclas(n: Nodo) {
  const h = altoNodo(n);
  return {
    izq: [n.x, n.y + h / 2] as const,
    der: [n.x + n.w, n.y + h / 2] as const,
    arriba: (f = 0.5) => [n.x + n.w * f, n.y] as const,
    abajo: (f = 0.5) => [n.x + n.w * f, n.y + h] as const,
  };
}
