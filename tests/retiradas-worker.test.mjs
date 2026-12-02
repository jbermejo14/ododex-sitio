import assert from "node:assert/strict";
import fs from "node:fs";
import { describe, it } from "node:test";
import worker, { ESTADO_RETIRADA } from "../workers/retiradas.mjs";

const CUERPO_404 = "<h1>Página no encontrada</h1>";
const RUTAS_RETIRADAS = ["/es/zaragoza-bus", "/es/zaragoza-bus/*", "/es/tranvia-zaragoza", "/es/tranvia-zaragoza/*"];

/** Simula el binding ASSETS: guarda la petición recibida y responde con la 404 del sitio. */
function assetsSimulados() {
  const recibidas = [];
  return {
    recibidas,
    fetch: async (peticion) => {
      recibidas.push(peticion);
      return new Response(CUERPO_404, { status: 404, headers: { "content-type": "text/html" } });
    },
  };
}

describe("Worker de secciones retiradas", () => {
  it("responde 410 con el cuerpo y el tipo de la 404 y con noindex", async () => {
    const assets = assetsSimulados();
    const peticion = new Request("https://ododex.com/es/zaragoza-bus/poste/104");
    const respuesta = await worker.fetch(peticion, { ASSETS: assets });
    assert.equal(respuesta.status, ESTADO_RETIRADA);
    assert.equal(await respuesta.text(), CUERPO_404);
    assert.equal(respuesta.headers.get("content-type"), "text/html");
    assert.equal(respuesta.headers.get("X-Robots-Tag"), "noindex");
    assert.equal(assets.recibidas[0], peticion);
  });

  it("wrangler.jsonc solo ejecuta el Worker en las rutas retiradas", () => {
    const texto = fs.readFileSync(new URL("../wrangler.jsonc", import.meta.url), "utf8");
    const config = JSON.parse(texto.replace(/^\s*\/\/.*$/gm, ""));
    assert.equal(config.main, "workers/retiradas.mjs");
    assert.equal(config.assets.binding, "ASSETS");
    assert.deepEqual(config.assets.run_worker_first, RUTAS_RETIRADAS);
  });
});
