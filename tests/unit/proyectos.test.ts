import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { proyectoPorSlug, proyectos, siguienteProyecto } from '../../src/data/proyectos';
import { habilidades, sobreMi } from '../../src/data/perfil';
import { contraste } from '../../src/lib/contraste';

const NOCHE = '#18131d';
const existe = (nombre: string) => existsSync(`src/assets/capturas/${nombre}.webp`);

describe('proyectos', () => {
  it('son los cinco de la consigna, sin slugs repetidos', () => {
    expect(proyectos.map((p) => p.slug)).toEqual(['triplice', 'cambio-cde', 'kuarahy', 'nativa-cafe', 'devspace']);
  });

  it.each(proyectos)('$nombre tiene todos los textos en los dos idiomas', (p) => {
    for (const idioma of ['es', 'en'] as const) {
      const tx = p.textos[idioma];
      for (const campo of ['resumen', 'indice', 'rol', 'estado', 'pruebas'] as const) {
        expect(tx[campo].trim(), `${idioma}.${campo}`).not.toBe('');
      }
      expect(tx.problema.length).toBeGreaterThan(0);
      expect(tx.decisiones.length).toBeGreaterThanOrEqual(2);
      expect(tx.dificil.length).toBeGreaterThan(0);
      expect(tx.resultado.length).toBeGreaterThan(0);
    }
    expect(p.textos.en.decisiones.length).toBe(p.textos.es.decisiones.length);
  });

  it.each(proyectos)('$nombre tiene dos cifras clave en los dos idiomas', (p) => {
    expect(p.cifras.es).toHaveLength(2);
    expect(p.cifras.en).toHaveLength(2);
    p.cifras.es.forEach((c, i) => {
      expect(c.valor.length).toBeLessThanOrEqual(8);
      expect(p.cifras.en[i].etiqueta.trim()).not.toBe('');
    });
  });

  it.each(proyectos)('$nombre enlaza al código y, si tiene, a la demo por https', (p) => {
    if (p.demo) expect(p.demo).toMatch(/^https:\/\//);
    expect(p.codigo).toMatch(/^https:\/\/github\.com\/williamzarza2003\//);
  });

  it.each(proyectos)('$nombre tiene puntajes de Lighthouse medidos (entre 1 y 100)', (p) => {
    for (const n of [...p.lighthouse.celular, ...p.lighthouse.escritorio]) {
      expect(n).toBeGreaterThan(0);
      expect(n).toBeLessThanOrEqual(100);
    }
  });

  it.each(proyectos)('$nombre tiene todas sus capturas con texto alternativo', (p) => {
    expect(existe(p.portada.escritorio)).toBe(true);
    expect(existe(p.portada.celular)).toBe(true);
    if (p.principal) {
      expect(existe(p.principal.escritorio)).toBe(true);
      expect(existe(p.principal.celular)).toBe(true);
    }
    for (const c of p.capturas) {
      expect(existe(c.imagen), c.imagen).toBe(true);
      expect(c.alt.es.length).toBeGreaterThan(10);
      expect(c.alt.en.length).toBeGreaterThan(10);
    }
  });

  it.each(proyectos)('el hilo de $nombre se distingue del fondo (al menos 3:1)', (p) => {
    expect(contraste(p.hilo, NOCHE)).toBeGreaterThanOrEqual(3);
  });

  it.each(proyectos)('la cabecera de $nombre se lee con contraste AA (al menos 4,5:1)', (p) => {
    expect(contraste(p.paleta.tinta, p.paleta.fondo)).toBeGreaterThanOrEqual(4.5);
  });

  it('el siguiente del último vuelve al primero', () => {
    expect(siguienteProyecto('devspace').slug).toBe('triplice');
    expect(siguienteProyecto('triplice').slug).toBe('cambio-cde');
    expect(proyectoPorSlug('no-existe')).toBeUndefined();
  });
});

describe('perfil', () => {
  it('agrupa las habilidades sin grupos vacíos y con textos en los dos idiomas', () => {
    for (const g of habilidades) {
      expect(g.items.length).toBeGreaterThan(0);
      expect(g.titulo.es && g.titulo.en && g.donde.es && g.donde.en).toBeTruthy();
    }
  });

  it('tiene la misma cantidad de párrafos en "sobre mí" en los dos idiomas', () => {
    expect(sobreMi.en.length).toBe(sobreMi.es.length);
  });
});

describe('colores del sitio', () => {
  it('el texto, el texto secundario y los enlaces pasan AA sobre el fondo', () => {
    expect(contraste('#efe9e3', NOCHE)).toBeGreaterThanOrEqual(4.5);
    expect(contraste('#aaa1b3', NOCHE)).toBeGreaterThanOrEqual(4.5);
    expect(contraste('#e29bc0', NOCHE)).toBeGreaterThanOrEqual(4.5);
  });
});
