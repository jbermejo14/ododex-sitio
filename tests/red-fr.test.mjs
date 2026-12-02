import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { extraerRutasSitemap } from "../lib/red.mjs";
import { compararCodigos, convertirDepartements, generarEnlacesFr, paginasPorDepartamento, slugDepartement } from "../lib/red-fr.mjs";

const DIR_BASE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITEMAP_CARBURANTS = path.join(DIR_BASE, "dist-prix-carburants", "fr", "prix-carburants", "sitemap.xml");
const FICHERO_ZFE_CIUDADES = path.resolve(DIR_BASE, "..", "zfe-fr", "data", "zfe-cities.json");
const TOTAL_DEPARTEMENTS = 101;
/** Departamentos de ultramar: /fr/prix-carburants solo publica la metrópoli. */
const CODIGOS_SIN_CARBURANTS = ["971", "972", "973", "974", "976"];

function leerConfig(nombre) {
  return JSON.parse(fs.readFileSync(path.join(DIR_BASE, "config", nombre), "utf8"));
}

const RHONE = { code: "69", nom: "Rhône", slug: "rhone", regionSlug: "auvergne-rhone-alpes", regionNom: "Auvergne-Rhône-Alpes" };
const AIN = { code: "01", nom: "Ain", slug: "ain", regionSlug: "auvergne-rhone-alpes", regionNom: "Auvergne-Rhône-Alpes" };
const LYON = { slug: "lyon", code: "69", nom: "ZFE de la Métropole de Lyon" };
const RUTAS_COMPLETAS = {
  "/fr/prix-carburants": ["/fr/prix-carburants", "/fr/prix-carburants/departement/rhone", "/fr/prix-carburants/departement/ain"],
  "/fr/radars": ["/fr/radars/departement/69", "/fr/radars/departement/01"],
  "/fr/controle-technique": ["/fr/controle-technique/departement/69"],
  "/fr/permis-points": ["/fr/permis-points/stage/69-rhone", "/fr/permis-points/stage/01-ain"],
  "/fr/carte-grise": ["/fr/carte-grise/region/auvergne-rhone-alpes"],
  "/fr/zfe": ["/fr/zfe/lyon"],
};

describe("slugDepartement", () => {
  test("quita acentos y cambia apóstrofos y espacios por guiones", () => {
    assert.equal(slugDepartement("Côte-d'Or"), "cote-d-or");
    assert.equal(slugDepartement("Territoire de Belfort"), "territoire-de-belfort");
    assert.equal(slugDepartement("Finistère"), "finistere");
  });
});

describe("compararCodigos", () => {
  test("2A y 2B van tras 19 y antes de 21", () => {
    const ordenados = ["21", "2B", "19", "971", "2A", "01"].sort(compararCodigos);
    assert.deepEqual(ordenados, ["01", "19", "2A", "2B", "21", "971"]);
  });
});

describe("convertirDepartements", () => {
  test("renombra campos, ordena Córcega y calcula el slug", () => {
    const origen = [
      { code: "21", name: "Côte-d'Or", regionSlug: "b", regionName: "B", radarCount: 1 },
      { code: "2A", name: "Corse-du-Sud", regionSlug: "corse", regionName: "Corse", radarCount: 1 },
      { code: "19", name: "Corrèze", regionSlug: "n", regionName: "N", radarCount: 1 },
    ];
    const resultado = convertirDepartements(origen);
    assert.deepEqual(resultado.map((d) => d.code), ["19", "2A", "21"]);
    assert.deepEqual(resultado[2], { code: "21", nom: "Côte-d'Or", slug: "cote-d-or", regionSlug: "b", regionNom: "B" });
  });

  test("el Rhône usa el slug publicado aunque su nombre sea compuesto", () => {
    const [rhone] = convertirDepartements([{ code: "69", name: "Rhône / Métropole de Lyon", regionSlug: "r", regionName: "R" }]);
    assert.equal(rhone.slug, "rhone");
  });
});

describe("paginasPorDepartamento", () => {
  test("recoge las páginas existentes de cada departamento", () => {
    const paginas = paginasPorDepartamento({ rutas: RUTAS_COMPLETAS, departements: [RHONE], zfe: [LYON] }).get("69");
    assert.equal(paginas.carburants, "/fr/prix-carburants/departement/rhone");
    assert.equal(paginas.stage, "/fr/permis-points/stage/69-rhone");
    assert.equal(paginas.carteGrise, "/fr/carte-grise/region/auvergne-rhone-alpes");
    assert.deepEqual(paginas.zfe, [{ href: "/fr/zfe/lyon", nom: LYON.nom }]);
  });

  test("stage con cero o dos candidatas queda sin página", () => {
    const sinStage = { ...RUTAS_COMPLETAS, "/fr/permis-points": [] };
    const dosStages = { ...RUTAS_COMPLETAS, "/fr/permis-points": ["/fr/permis-points/stage/69-rhone", "/fr/permis-points/stage/69-lyon"] };
    for (const rutas of [sinStage, dosStages]) {
      assert.equal(paginasPorDepartamento({ rutas, departements: [RHONE], zfe: [] }).get("69").stage, undefined);
    }
  });

  test("los stages de otro código no se confunden con los del departamento", () => {
    const rutas = { "/fr/permis-points": ["/fr/permis-points/stage/10-aube", "/fr/permis-points/stage/01-ain"] };
    assert.equal(paginasPorDepartamento({ rutas, departements: [AIN], zfe: [] }).get("01").stage, "/fr/permis-points/stage/01-ain");
  });

  test("una ZFE con un código desconocido da un error que dice cómo corregirlo", () => {
    assert.throws(
      () => paginasPorDepartamento({ rutas: {}, departements: [AIN], zfe: [LYON] }),
      /"lyon".*"69".*config\/zfe-fr-departements\.json/,
    );
  });
});

describe("ZFE y Córcega", () => {
  const CORSE_SUD = { code: "2A", nom: "Corse-du-Sud", slug: "corse-du-sud", regionSlug: "corse", regionNom: "Corse" };
  const AJACCIO = { slug: "ajaccio", code: "2A", nom: "ZFE d'Ajaccio" };
  const RUTAS_CORSE = {
    "/fr/radars": ["/fr/radars/departement/2A"],
    "/fr/permis-points": ["/fr/permis-points/stage/2A-corse-du-sud"],
    "/fr/zfe": ["/fr/zfe/ajaccio"],
  };

  test("una ZFE cuya página no está en el sitemap no genera enlace ni página", () => {
    const rutas = { ...RUTAS_COMPLETAS, "/fr/zfe": [] };
    const paginas = paginasPorDepartamento({ rutas, departements: [RHONE], zfe: [LYON] }).get("69");
    assert.deepEqual(paginas.zfe, []);
    const enlaces = generarEnlacesFr({ rutas, departements: [RHONE], zfe: [LYON] });
    assert.equal(enlaces["/fr/zfe/lyon"], undefined);
    assert.ok(!enlaces["/fr/radars/departement/69"].some((enlace) => enlace.seccion === "/fr/zfe"));
  });

  test("los códigos 2A y 2B se emparejan como texto en radars y stages", () => {
    const paginas = paginasPorDepartamento({ rutas: RUTAS_CORSE, departements: [CORSE_SUD], zfe: [AJACCIO] }).get("2A");
    assert.equal(paginas.radars, "/fr/radars/departement/2A");
    assert.equal(paginas.stage, "/fr/permis-points/stage/2A-corse-du-sud");
    assert.deepEqual(paginas.zfe, [{ href: "/fr/zfe/ajaccio", nom: AJACCIO.nom }]);
  });

  test("generarEnlacesFr enlaza las páginas corsas", () => {
    const enlaces = generarEnlacesFr({ rutas: RUTAS_CORSE, departements: [CORSE_SUD], zfe: [AJACCIO] });
    assert.deepEqual(
      enlaces["/fr/radars/departement/2A"].map((enlace) => enlace.href),
      ["/fr/permis-points/stage/2A-corse-du-sud", "/fr/zfe/ajaccio"],
    );
  });
});

describe("generarEnlacesFr", () => {
  const enlaces = generarEnlacesFr({ rutas: RUTAS_COMPLETAS, departements: [RHONE, AIN], zfe: [LYON] });

  test("una página de departamento enlaza a las otras, la región y las ZFE en orden fijo", () => {
    const hrefs = enlaces["/fr/radars/departement/69"].map((enlace) => enlace.href);
    assert.deepEqual(hrefs, [
      "/fr/prix-carburants/departement/rhone",
      "/fr/controle-technique/departement/69",
      "/fr/permis-points/stage/69-rhone",
      "/fr/carte-grise/region/auvergne-rhone-alpes",
      "/fr/zfe/lyon",
    ]);
  });

  test("los textos siguen el contrato", () => {
    const textos = enlaces["/fr/radars/departement/69"].map((enlace) => enlace.texto);
    assert.deepEqual(textos, [
      "Prix des carburants : Rhône (69)",
      "Contrôle technique : Rhône (69)",
      "Stages de récupération de points : Rhône (69)",
      "Carte grise : Auvergne-Rhône-Alpes",
      "Zone à faibles émissions : ZFE de la Métropole de Lyon",
    ]);
  });

  test("la ZFE enlaza a las cuatro páginas del departamento y a la región, sin ZFE", () => {
    const hrefs = enlaces["/fr/zfe/lyon"].map((enlace) => enlace.href);
    assert.deepEqual(hrefs, [
      "/fr/prix-carburants/departement/rhone",
      "/fr/radars/departement/69",
      "/fr/controle-technique/departement/69",
      "/fr/permis-points/stage/69-rhone",
      "/fr/carte-grise/region/auvergne-rhone-alpes",
    ]);
  });

  test("ninguna página se enlaza a sí misma y la ZFE solo aparece en su departamento", () => {
    for (const [clave, lista] of Object.entries(enlaces)) {
      assert.ok(!lista.some((enlace) => enlace.href === clave), clave);
    }
    assert.ok(!enlaces["/fr/radars/departement/01"].some((enlace) => enlace.href === "/fr/zfe/lyon"));
  });

  test("solo se enlaza a destinos que existen", () => {
    const rutas = { ...RUTAS_COMPLETAS, "/fr/controle-technique": [], "/fr/carte-grise": [] };
    const resultado = generarEnlacesFr({ rutas, departements: [RHONE], zfe: [] });
    assert.equal(resultado["/fr/controle-technique/departement/69"], undefined);
    assert.deepEqual(
      resultado["/fr/radars/departement/69"].map((enlace) => enlace.seccion),
      ["/fr/prix-carburants", "/fr/permis-points"],
    );
  });

  test("no hay páginas con enlaces si faltan todos los sitemaps", () => {
    assert.deepEqual(generarEnlacesFr({ rutas: {}, departements: [RHONE], zfe: [] }), {});
  });
});

describe("config/departements-fr.json", () => {
  const departements = leerConfig("departements-fr.json");

  test("tiene 101 entradas con códigos y slugs únicos y todos los campos", () => {
    assert.equal(departements.length, TOTAL_DEPARTEMENTS);
    assert.equal(new Set(departements.map((d) => d.code)).size, TOTAL_DEPARTEMENTS);
    assert.equal(new Set(departements.map((d) => d.slug)).size, TOTAL_DEPARTEMENTS);
    for (const d of departements) {
      assert.deepEqual(Object.keys(d), ["code", "nom", "slug", "regionSlug", "regionNom"]);
    }
  });

  test("los códigos están ordenados con Córcega tras el 19", () => {
    const codigos = departements.map((d) => d.code);
    assert.deepEqual(codigos, [...codigos].sort(compararCodigos));
    assert.equal(codigos[codigos.indexOf("19") + 1], "2A");
  });

  test("los slugs existen en el sitemap compilado de carburants (salvo ultramar)", (t) => {
    if (!fs.existsSync(SITEMAP_CARBURANTS)) {
      t.skip("prix-carburants no está compilado");
      return;
    }
    const rutas = new Set(extraerRutasSitemap(fs.readFileSync(SITEMAP_CARBURANTS, "utf8")));
    const ausentes = departements
      .filter((d) => !CODIGOS_SIN_CARBURANTS.includes(d.code))
      .filter((d) => !rutas.has(`/fr/prix-carburants/departement/${d.slug}`));
    assert.deepEqual(ausentes.map((d) => d.slug), []);
  });
});

describe("config/zfe-fr-departements.json", () => {
  const zfe = leerConfig("zfe-fr-departements.json");

  test("cada código existe en la tabla de departamentos", () => {
    const codigos = new Set(leerConfig("departements-fr.json").map((d) => d.code));
    assert.deepEqual(zfe.filter((ciudad) => !codigos.has(ciudad.code)), []);
  });

  test("cada slug y nombre coincide con zfe-cities.json", (t) => {
    if (!fs.existsSync(FICHERO_ZFE_CIUDADES)) {
      t.skip("zfe-fr no está disponible junto a ododex-sitio");
      return;
    }
    const ciudades = JSON.parse(fs.readFileSync(FICHERO_ZFE_CIUDADES, "utf8"));
    for (const { slug, nom } of zfe) {
      assert.equal(ciudades.find((ciudad) => ciudad.slug === slug)?.zoneName, nom, slug);
    }
  });
});
