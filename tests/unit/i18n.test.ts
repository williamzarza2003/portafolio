import { describe, expect, it } from 'vitest';
import { esIdioma, otroIdioma, ruta, traducirRuta, ui } from '../../src/i18n/ui';

describe('textos de la interfaz', () => {
  it('tienen las mismas claves en español y en inglés', () => {
    expect(Object.keys(ui.en).sort()).toEqual(Object.keys(ui.es).sort());
  });

  it('no tienen textos vacíos', () => {
    for (const idioma of ['es', 'en'] as const) {
      for (const [clave, valor] of Object.entries(ui[idioma])) {
        expect(valor.trim(), `${idioma}:${clave}`).not.toBe('');
      }
    }
  });
});

describe('rutas', () => {
  it('arma rutas con barra final', () => {
    expect(ruta('es')).toBe('/es/');
    expect(ruta('en', 'proyectos/triplice')).toBe('/en/proyectos/triplice/');
    expect(ruta('es', '/proyectos/kuarahy/')).toBe('/es/proyectos/kuarahy/');
  });

  it('traduce la misma página al otro idioma', () => {
    expect(traducirRuta('/es/', 'en')).toBe('/en/');
    expect(traducirRuta('/es/proyectos/cambio-cde/', 'en')).toBe('/en/proyectos/cambio-cde/');
    expect(traducirRuta('/en/proyectos/devspace', 'es')).toBe('/es/proyectos/devspace/');
  });

  it('manda al inicio cuando la página no tiene idioma (por ejemplo, la 404)', () => {
    expect(traducirRuta('/404/', 'en')).toBe('/en/');
    expect(traducirRuta('/', 'es')).toBe('/es/');
  });

  it('reconoce solo los idiomas del sitio', () => {
    expect(esIdioma('es')).toBe(true);
    expect(esIdioma('pt')).toBe(false);
    expect(esIdioma(undefined)).toBe(false);
    expect(otroIdioma('es')).toBe('en');
  });
});
