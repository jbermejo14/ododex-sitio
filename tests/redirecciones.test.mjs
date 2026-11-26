import { test, describe, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  MAX_REGLAS_REDIRECCION,
  leerRedirecciones,
  textoRedirects,
  comprobarRedirecciones,
} from "../lib/redirecciones.mjs";
import { leerSecciones, dirExportacionDeSeccion } from "../lib/ensamblado.mjs";

const DIR_BASE = path.join(import.meta.dirname, "..");
const REGLAS_REALES = 43;
const REGLA = { desde: "/centros", hasta: "/es/itv/centros" };

let tmp;

beforeEach(() => {
  tmp = fs.mkdtempSync(path.join(os.tmpdir(), "ododex-redir-"));
});

afterEach(() => {
  fs.rmSync(tmp, { recursive: true, force: true });
});

function escribir(ruta, contenido = "x") {
  fs.mkdirSync(path.dirname(ruta), { recursive: true });
  fs.writeFileSync(ruta, contenido);
}

function escribirConfig(contenido) {
  const fichero = path.join(tmp, "redirecciones.json");
  fs.writeFileSync(fichero, typeof contenido === "string" ? contenido : JSON.stringify(contenido));
  return fichero;
}

function reglasNumeradas(cantidad) {
  return Array.from({ length: cantidad }, (_, i) => ({ desde: `/r${i}`, hasta: "/es/itv/centros" }));
}

describe("leerRedirecciones", () => {
  test("lee y devuelve las reglas válidas", () => {
    const fichero = escribirConfig({ reglas: [REGLA, { desde: "/marca", hasta: "/es/llamadas-revision" }] });
    assert.deepEqual(leerRedirecciones(fichero), [REGLA, { desde: "/marca", hasta: "/es/llamadas-revision" }]);
  });

  test("un fichero inexistente devuelve []", () => {
    assert.deepEqual(leerRedirecciones(path.join(tmp, "no-existe.json")), []);
  });

  test("JSON inválido lanza error con la ruta del fichero", () => {
    const fichero = escribirConfig("{ no es json");
    assert.throws(() => leerRedirecciones(fichero), (e) => e.message.includes(fichero) && /JSON/.test(e.message));
  });

  test("falta reglas o no es un array", () => {
    assert.throws(() => leerRedirecciones(escribirConfig({})), /"reglas"/);
    assert.throws(() => leerRedirecciones(escribirConfig({ reglas: "x" })), /"reglas"/);
  });

  test("regla que no es objeto o sin desde/hasta de tipo texto", () => {
    assert.throws(() => leerRedirecciones(escribirConfig({ reglas: ["x"] })), /regla 0.*objeto/);
    assert.throws(() => leerRedirecciones(escribirConfig({ reglas: [{ hasta: "/es/a" }] })), /regla 0.*"desde"/);
    assert.throws(() => leerRedirecciones(escribirConfig({ reglas: [{ desde: "/a", hasta: 3 }] })), /regla 0.*"hasta"/);
  });

  test("desde o hasta con formato no válido", () => {
    for (const desde of ["centros", "/a/b", "/A", "/a/", "/"]) {
      assert.throws(() => leerRedirecciones(escribirConfig({ reglas: [{ desde, hasta: "/es/a" }] })), /"desde"/, desde);
    }
    for (const hasta of ["es/a", "/es/a/", "/Es", "/", "/es//a"]) {
      assert.throws(() => leerRedirecciones(escribirConfig({ reglas: [{ desde: "/a", hasta }] })), /"hasta"/, hasta);
    }
  });

  test("desde repetido indica el índice y el valor", () => {
    const fichero = escribirConfig({ reglas: [REGLA, { desde: "/otra", hasta: "/es/a" }, REGLA] });
    assert.throws(() => leerRedirecciones(fichero), /regla 2.*"\/centros".*repetido/);
  });

  test("el límite es 100 reglas: 100 vale y 101 falla", () => {
    assert.equal(MAX_REGLAS_REDIRECCION, 100);
    assert.equal(leerRedirecciones(escribirConfig({ reglas: reglasNumeradas(100) })).length, 100);
    assert.throws(() => leerRedirecciones(escribirConfig({ reglas: reglasNumeradas(101) })), /101 reglas.*100/);
  });

  test("config/redirecciones.json real es válido y tiene 43 reglas", () => {
    const reglas = leerRedirecciones(path.join(DIR_BASE, "config", "redirecciones.json"));
    assert.equal(reglas.length, REGLAS_REALES);
  });
});

describe("textoRedirects", () => {
  test("dos reglas generan cuatro líneas, exactas antes que comodines, y terminan en salto de línea", () => {
    const texto = textoRedirects([
      { ...REGLA, conPagina: true },
      { desde: "/marca", hasta: "/es/llamadas-revision", conPagina: true },
    ]);
    assert.equal(
      texto,
      "/centros /es/itv/centros 301\n" +
        "/marca /es/llamadas-revision 301\n" +
        "/centros/* /es/itv/centros/:splat 301\n" +
        "/marca/* /es/llamadas-revision/:splat 301\n",
    );
  });

  test("una regla de carpeta (sin página) solo escribe el comodín, tras las exactas", () => {
    const texto = textoRedirects([
      { desde: "/marca", hasta: "/es/llamadas-revision/marca", conPagina: false },
      { ...REGLA, conPagina: true },
    ]);
    assert.equal(
      texto,
      "/centros /es/itv/centros 301\n" +
        "/marca/* /es/llamadas-revision/marca/:splat 301\n" +
        "/centros/* /es/itv/centros/:splat 301\n",
    );
  });

  test("sin reglas devuelve cadena vacía", () => {
    assert.equal(textoRedirects([]), "");
  });
});

describe("comprobarRedirecciones", () => {
  let dirItv;
  let dirRaiz;

  function destinoItv(extra = {}) {
    return { ruta: "/es/itv", publicada: true, dirExportacion: dirItv, ...extra };
  }

  beforeEach(() => {
    dirItv = path.join(tmp, "itv", "out");
    dirRaiz = path.join(tmp, "dist");
    escribir(path.join(dirRaiz, "es", "itv", "index.html"));
    escribir(path.join(dirRaiz, "contacto.html"));
    escribir(path.join(dirItv, "index.html"));
  });

  test("acepta un destino .html y lo marca con página", () => {
    escribir(path.join(dirItv, "centros.html"));
    assert.deepEqual(comprobarRedirecciones([REGLA], [destinoItv()], dirRaiz), [{ ...REGLA, conPagina: true }]);
  });

  test("acepta una carpeta con index.html y la marca con página", () => {
    escribir(path.join(dirItv, "centros", "index.html"));
    assert.deepEqual(comprobarRedirecciones([REGLA], [destinoItv()], dirRaiz), [{ ...REGLA, conPagina: true }]);
  });

  test("acepta una carpeta sin índice y la marca sin página", () => {
    escribir(path.join(dirItv, "centros", "madrid.html"));
    assert.deepEqual(comprobarRedirecciones([REGLA], [destinoItv()], dirRaiz), [{ ...REGLA, conPagina: false }]);
  });

  test("acepta la propia ruta de la sección usando su index.html, con página", () => {
    const regla = { desde: "/itv", hasta: "/es/itv" };
    assert.deepEqual(comprobarRedirecciones([regla], [destinoItv()], dirRaiz), [{ ...regla, conPagina: true }]);
  });

  test("sin reglas no comprueba nada", () => {
    assert.doesNotThrow(() => comprobarRedirecciones([], [], dirRaiz));
  });

  test("falla si desde choca con una carpeta de la raíz", () => {
    assert.throws(
      () => comprobarRedirecciones([{ desde: "/es", hasta: "/es/itv" }], [destinoItv()], dirRaiz),
      /Redirección 0 \("\/es"\).*raíz/,
    );
  });

  test("falla si desde choca con un .html de la raíz", () => {
    assert.throws(
      () => comprobarRedirecciones([{ desde: "/contacto", hasta: "/es/itv" }], [destinoItv()], dirRaiz),
      /"\/contacto".*raíz/,
    );
  });

  test("falla si desde choca con un fichero de la raíz sin extensión", () => {
    escribir(path.join(dirRaiz, "brand"));
    assert.throws(() => comprobarRedirecciones([{ desde: "/brand", hasta: "/es/itv" }], [destinoItv()], dirRaiz), /"\/brand".*raíz/);
  });

  test("falla si hasta no está en ninguna sección y no confunde prefijos parciales", () => {
    assert.throws(
      () => comprobarRedirecciones([{ desde: "/x", hasta: "/es/otra/pagina" }], [destinoItv()], dirRaiz),
      /Redirección 0 \("\/x"\).*ninguna sección/,
    );
    assert.throws(
      () => comprobarRedirecciones([{ desde: "/x", hasta: "/es/itvx/a" }], [destinoItv()], dirRaiz),
      /ninguna sección/,
    );
  });

  test("falla si la sección de destino no está publicada", () => {
    escribir(path.join(dirItv, "centros.html"));
    assert.throws(() => comprobarRedirecciones([REGLA], [destinoItv({ publicada: false })], dirRaiz), /\/es\/itv.*no está publicada/);
  });

  test("falla si el destino no existe en la exportación", () => {
    assert.throws(() => comprobarRedirecciones([REGLA], [destinoItv()], dirRaiz), /"\/es\/itv\/centros" no existe/);
  });

  test("un fichero de tipo distinto no cuenta como carpeta de destino", () => {
    escribir(path.join(dirItv, "centros"));
    assert.throws(() => comprobarRedirecciones([REGLA], [destinoItv()], dirRaiz), /no existe/);
  });

  test("falla si no existe la exportación y dice que hay que compilar", () => {
    const destino = destinoItv({ dirExportacion: path.join(tmp, "sin-compilar", "out") });
    assert.throws(() => comprobarRedirecciones([REGLA], [destino], dirRaiz), /Compila la sección \/es\/itv/);
  });

  test("con dos rutas que encajan gana la más larga", () => {
    const dirAnidada = path.join(tmp, "itv-centros", "out");
    escribir(path.join(dirAnidada, "madrid.html"));
    const destinos = [destinoItv(), { ruta: "/es/itv/centros", publicada: true, dirExportacion: dirAnidada }];
    const regla = { desde: "/madrid", hasta: "/es/itv/centros/madrid" };
    assert.doesNotThrow(() => comprobarRedirecciones([regla], destinos, dirRaiz));
    destinos[1].publicada = false;
    assert.throws(() => comprobarRedirecciones([regla], destinos, dirRaiz), /\/es\/itv\/centros.*no está publicada/);
  });

  test("el mensaje indica el índice de la regla fallida", () => {
    escribir(path.join(dirItv, "centros.html"));
    const reglas = [REGLA, { desde: "/otra", hasta: "/es/itv/no-existe" }];
    assert.throws(() => comprobarRedirecciones(reglas, [destinoItv()], dirRaiz), /Redirección 1 \("\/otra"\)/);
  });
});

describe("redirecciones reales contra las exportaciones en disco", () => {
  const SEGMENTOS_RAIZ_SIMULADA = ["es", "fr", "en"];
  const FICHEROS_RAIZ_SIMULADA = ["index.html", "contacto.html", "sobre-nosotros.html"];

  test("las 43 reglas apuntan a páginas existentes", (t) => {
    const secciones = leerSecciones(path.join(DIR_BASE, "config", "secciones.json"));
    const destinos = secciones.map((seccion) => ({
      ruta: seccion.ruta,
      publicada: seccion.publicada !== false,
      dirExportacion: path.join(DIR_BASE, seccion.proyecto, dirExportacionDeSeccion(seccion)),
    }));
    const sinCompilar = destinos.find(({ dirExportacion }) => !fs.existsSync(dirExportacion));
    if (sinCompilar) {
      t.skip(`falta la exportación de ${sinCompilar.ruta}: ${sinCompilar.dirExportacion}`);
      return;
    }
    const dirRaiz = path.join(tmp, "dist");
    SEGMENTOS_RAIZ_SIMULADA.forEach((segmento) => fs.mkdirSync(path.join(dirRaiz, segmento), { recursive: true }));
    FICHEROS_RAIZ_SIMULADA.forEach((fichero) => escribir(path.join(dirRaiz, fichero)));
    const reglas = leerRedirecciones(path.join(DIR_BASE, "config", "redirecciones.json"));
    const comprobadas = comprobarRedirecciones(reglas, destinos, dirRaiz);
    const porDesde = new Map(comprobadas.map((regla) => [regla.desde, regla]));
    assert.ok(comprobadas.some(({ conPagina }) => conPagina === false));
    assert.ok(comprobadas.some(({ conPagina }) => conPagina === true));
    assert.equal(porDesde.get("/marca").conPagina, false);
    assert.equal(porDesde.get("/centros").conPagina, true);
  });
});
