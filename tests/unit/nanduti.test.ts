import { describe, expect, it } from 'vitest';
import { caminoPetalos, caminoRayos, repartirAnillos } from '../../src/lib/nanduti';

describe('ñandutí', () => {
  it('un anillo tiene una curva por pétalo y se cierra', () => {
    const d = caminoPetalos(100, 100, { radio: 50, petalos: 12, alto: 10 });
    expect(d.startsWith('M')).toBe(true);
    expect(d.endsWith('Z')).toBe(true);
    expect(d.match(/C/g)).toHaveLength(12);
  });

  it('empieza arriba del centro', () => {
    expect(caminoPetalos(100, 100, { radio: 50, petalos: 6, alto: 5 })).toMatch(/^M100 50C/);
  });

  it('rechaza anillos de menos de 3 pétalos', () => {
    expect(() => caminoPetalos(0, 0, { radio: 10, petalos: 2, alto: 1 })).toThrow();
  });

  it('los rayos son segmentos independientes', () => {
    expect(caminoRayos(0, 0, 10, 20, 8).match(/M/g)).toHaveLength(8);
  });

  it('reparte los anillos de adentro hacia afuera, cada uno con más pétalos', () => {
    const anillos = repartirAnillos(5, 40, 200);
    expect(anillos).toHaveLength(5);
    for (let i = 1; i < anillos.length; i++) {
      expect(anillos[i].radio).toBeGreaterThan(anillos[i - 1].radio);
      expect(anillos[i].petalos).toBeGreaterThan(anillos[i - 1].petalos);
    }
    const ultimo = anillos[anillos.length - 1];
    expect(ultimo.radio + ultimo.alto).toBeLessThanOrEqual(200);
    expect(repartirAnillos(0, 0, 10)).toEqual([]);
  });
});
