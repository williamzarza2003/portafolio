// Geometría del ñandutí del portafolio: rayos que salen del centro y un anillo
// tejido por proyecto. Todo se calcula al compilar; el navegador recibe SVG plano.

export interface Anillo {
  /** Radio de la circunferencia base. */
  radio: number;
  /** Cantidad de pétalos (ondas) del anillo. */
  petalos: number;
  /** Cuánto sale cada pétalo hacia afuera de la circunferencia. */
  alto: number;
}

const redondear = (n: number) => Math.round(n * 100) / 100;
/** Un decimal alcanza para el dibujo y achica el SVG en ~1,5 KB. */
const redondearPunto = (n: number) => Math.round(n * 10) / 10;

function punto(cx: number, cy: number, r: number, angulo: number): [number, number] {
  return [redondearPunto(cx + r * Math.cos(angulo)), redondearPunto(cy + r * Math.sin(angulo))];
}

/**
 * Camino de un anillo de pétalos: curvas que van de un punto de la circunferencia
 * al siguiente pasando por afuera (como los "dientes" del encaje).
 * `desfase` (0..1) gira el anillo media vuelta de pétalo para entrelazar capas.
 */
export function caminoPetalos(cx: number, cy: number, anillo: Anillo, desfase = 0): string {
  const { radio, petalos, alto } = anillo;
  if (petalos < 3) throw new Error('Un anillo necesita al menos 3 pétalos');
  const paso = (Math.PI * 2) / petalos;
  const inicio = -Math.PI / 2 + paso * desfase;
  const [x0, y0] = punto(cx, cy, radio, inicio);
  let d = `M${x0} ${y0}`;
  for (let i = 0; i < petalos; i++) {
    const a1 = inicio + paso * i;
    const a2 = a1 + paso;
    const [c1x, c1y] = punto(cx, cy, radio + alto, a1 + paso * 0.1);
    const [c2x, c2y] = punto(cx, cy, radio + alto, a2 - paso * 0.1);
    const [x, y] = punto(cx, cy, radio, a2);
    d += `C${c1x} ${c1y} ${c2x} ${c2y} ${x} ${y}`;
  }
  return `${d}Z`;
}

/**
 * Dientes en punta (los "picos" del encaje): de la circunferencia sale una punta
 * a mitad de camino entre dos rayos y vuelve. `alto` negativo apunta hacia el centro.
 */
export function caminoPicos(cx: number, cy: number, anillo: Anillo, desfase = 0): string {
  const { radio, petalos, alto } = anillo;
  if (petalos < 3) throw new Error('Un anillo necesita al menos 3 picos');
  const paso = (Math.PI * 2) / petalos;
  const inicio = -Math.PI / 2 + paso * desfase;
  const [x0, y0] = punto(cx, cy, radio, inicio);
  let d = `M${x0} ${y0}`;
  for (let i = 0; i < petalos; i++) {
    const a = inicio + paso * i;
    const [px, py] = punto(cx, cy, radio + alto, a + paso / 2);
    const [x, y] = punto(cx, cy, radio, a + paso);
    d += `L${px} ${py}L${x} ${y}`;
  }
  return `${d}Z`;
}

/** Rayos de la urdimbre: segmentos del radio interior al exterior. */
export function caminoRayos(cx: number, cy: number, desde: number, hasta: number, cantidad: number): string {
  let d = '';
  for (let i = 0; i < cantidad; i++) {
    const a = (Math.PI * 2 * i) / cantidad;
    const [x1, y1] = punto(cx, cy, desde, a);
    const [x2, y2] = punto(cx, cy, hasta, a);
    d += `M${x1} ${y1}L${x2} ${y2}`;
  }
  return d;
}

/**
 * Reparte los anillos entre el radio interior y el exterior.
 * Cada anillo tiene más pétalos que el anterior, para que el tejido se cierre hacia el centro.
 */
export function repartirAnillos(cantidad: number, interior: number, exterior: number): Anillo[] {
  if (cantidad < 1) return [];
  const espacio = (exterior - interior) / cantidad;
  return Array.from({ length: cantidad }, (_, i) => ({
    radio: redondear(interior + espacio * i + espacio * 0.25),
    petalos: 12 + i * 6,
    alto: redondear(espacio * 0.55),
  }));
}

/** Las dos capas de un anillo: picos hacia afuera y lazos hacia adentro, entrelazados. */
export function capasAnillo(cx: number, cy: number, anillo: Anillo): { picos: string; lazos: string } {
  return {
    picos: caminoPicos(cx, cy, { ...anillo, alto: anillo.alto * 0.9 }),
    lazos: caminoPetalos(cx, cy, { ...anillo, alto: -anillo.alto * 0.6 }, 0.5),
  };
}
