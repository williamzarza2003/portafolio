import { describe, expect, it } from 'vitest';
import { proyectoPorSlug } from '../../src/data/proyectos';
import { correoProyecto, pasos, servicios } from '../../src/data/servicios';

describe('servicios', () => {
  it('no repiten id', () => {
    const ids = servicios.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(servicios)('$id apunta a un proyecto que existe', (s) => {
    expect(proyectoPorSlug(s.prueba)).toBeDefined();
  });

  it.each(servicios)('$id tiene todos los textos en los dos idiomas', (s) => {
    for (const idioma of ['es', 'en'] as const) {
      const tx = s.textos[idioma];
      for (const campo of ['nombre', 'resuelve', 'plazo', 'queSeVe'] as const) {
        expect(tx[campo].trim(), `${idioma}.${campo}`).not.toBe('');
      }
      expect(tx.incluye.length).toBeGreaterThan(0);
    }
  });

  it('cada proyecto demuestra al menos un servicio', () => {
    for (const slug of ['triplice', 'cambio-cde', 'kuarahy', 'nativa-cafe', 'devspace']) {
      expect(servicios.some((s) => s.prueba === slug), slug).toBe(true);
    }
  });

  it('los pasos son los mismos en español y en inglés', () => {
    expect(pasos.es.length).toBe(pasos.en.length);
  });

  it('el correo trae asunto y la guía de qué contar, codificados', () => {
    const enlace = correoProyecto('es', 'Catálogo o tienda en línea');
    expect(enlace.startsWith('mailto:williamzarza095@gmail.com?subject=')).toBe(true);
    const url = new URL(enlace);
    expect(url.searchParams.get('subject')).toBe('Proyecto para mi negocio: Catálogo o tienda en línea');
    expect(url.searchParams.get('body')).toContain('Mi negocio:');
    expect(enlace).toContain('%0D%0A');
  });
});
