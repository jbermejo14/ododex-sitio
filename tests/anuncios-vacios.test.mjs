import { test, describe, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  ID_ESTILO_ANUNCIOS_VACIOS,
  CSS_ANUNCIOS_VACIOS,
  insertarEstiloAnunciosVacios,
  aplicarEstiloAnunciosVacios,
} from "../lib/anuncios-vacios.mjs";

const ESTILO = `<style id="${ID_ESTILO_ANUNCIOS_VACIOS}">${CSS_ANUNCIOS_VACIOS}</style>`;
const PAGINA = "<html><head><title>t</title></head><body>cuerpo</body></html>";

describe("insertarEstiloAnunciosVacios", () => {
  test("inserta el style antes de </head> y conserva el resto", () => {
    assert.equal(
      insertarEstiloAnunciosVacios(PAGINA),
      `<html><head><title>t</title>${ESTILO}</head><body>cuerpo</body></html>`,
    );
  });

  test("acepta </HEAD> en mayúsculas", () => {
    assert.equal(insertarEstiloAnunciosVacios("<HEAD></HEAD><body></body>"), `<HEAD>${ESTILO}</HEAD><body></body>`);
  });

  test("es idempotente", () => {
    const una = insertarEstiloAnunciosVacios(PAGINA);
    assert.equal(insertarEstiloAnunciosVacios(una), una);
  });

  test("sin </head> devuelve el html igual", () => {
    assert.equal(insertarEstiloAnunciosVacios("<p>sin cabecera</p>"), "<p>sin cabecera</p>");
  });
});

describe("aplicarEstiloAnunciosVacios", () => {
  let tmp;
  beforeEach(() => {
    tmp = fs.mkdtempSync(path.join(os.tmpdir(), "anuncios-vacios-"));
  });
  afterEach(() => {
    fs.rmSync(tmp, { recursive: true, force: true });
  });

  function escribir(ruta, contenido) {
    fs.mkdirSync(path.dirname(ruta), { recursive: true });
    fs.writeFileSync(ruta, contenido);
  }

  test("modifica solo los .html, incluidos los anidados, y una segunda pasada no cambia nada", () => {
    escribir(path.join(tmp, "a.html"), PAGINA);
    escribir(path.join(tmp, "x", "y", "b.html"), PAGINA);
    escribir(path.join(tmp, "x", "sin-head.html"), "<p>hola</p>");
    escribir(path.join(tmp, "robots.txt"), "</head>");
    escribir(path.join(tmp, "sitemap.xml"), "</head>");
    assert.deepEqual(aplicarEstiloAnunciosVacios(tmp), { revisados: 3, modificados: 2 });
    assert.ok(fs.readFileSync(path.join(tmp, "x", "y", "b.html"), "utf8").includes(ESTILO));
    assert.equal(fs.readFileSync(path.join(tmp, "robots.txt"), "utf8"), "</head>");
    assert.equal(fs.readFileSync(path.join(tmp, "sitemap.xml"), "utf8"), "</head>");
    assert.deepEqual(aplicarEstiloAnunciosVacios(tmp), { revisados: 3, modificados: 0 });
  });

  test("carpeta inexistente: Error con la ruta", () => {
    const falsa = path.join(tmp, "no-existe");
    assert.throws(() => aplicarEstiloAnunciosVacios(falsa), (error) => error.message.includes(falsa));
  });
});
