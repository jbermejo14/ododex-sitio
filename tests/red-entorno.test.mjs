import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { entornoRedEnlaces, ficheroRedEnlaces } from "../lib/red-entorno.mjs";

const DIR_CONFIG = path.join(os.tmpdir(), "config-ficticio");

function crearDirConfig() {
  return fs.mkdtempSync(path.join(os.tmpdir(), "red-entorno-"));
}

describe("ficheroRedEnlaces", () => {
  test("las rutas francesas usan la red francesa", () => {
    assert.equal(ficheroRedEnlaces("/fr/radars", DIR_CONFIG), path.join(DIR_CONFIG, "red-enlaces-fr.json"));
  });

  test("las demás rutas usan la red española", () => {
    assert.equal(ficheroRedEnlaces("/es/gasolineras", DIR_CONFIG), path.join(DIR_CONFIG, "red-enlaces.json"));
    assert.equal(ficheroRedEnlaces("/en/recalls", DIR_CONFIG), path.join(DIR_CONFIG, "red-enlaces.json"));
  });

  test("un prefijo parecido a /fr/ no cuenta como francés", () => {
    assert.equal(ficheroRedEnlaces("/fra/otra", DIR_CONFIG), path.join(DIR_CONFIG, "red-enlaces.json"));
  });
});

describe("entornoRedEnlaces", () => {
  test("apunta al fichero elegido si existe", () => {
    const dir = crearDirConfig();
    fs.writeFileSync(path.join(dir, "red-enlaces-fr.json"), "{}");
    assert.deepEqual(entornoRedEnlaces("/fr/zfe", dir), { ODODEX_RED_ENLACES: path.join(dir, "red-enlaces-fr.json") });
  });

  test("es vacío si falta el fichero de su idioma aunque exista el del otro", () => {
    const dir = crearDirConfig();
    fs.writeFileSync(path.join(dir, "red-enlaces.json"), "{}");
    assert.deepEqual(entornoRedEnlaces("/fr/zfe", dir), {});
  });
});
