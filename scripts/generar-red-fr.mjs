import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { dirSalidaDeWorker, leerSecciones, seccionEnPortada } from "../lib/ensamblado.mjs";
import { SECCION_FR_CARBURANTS, SECCIONES_FR_CON_PAGINAS, generarEnlacesFr } from "../lib/red-fr.mjs";
import { VERSION_RED, extraerRutasSitemap } from "../lib/red.mjs";

const DIR_BASE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FICHERO_DEPARTEMENTS = path.join(DIR_BASE, "config", "departements-fr.json");
const FICHERO_ZFE = path.join(DIR_BASE, "config", "zfe-fr-departements.json");
const FICHERO_SALIDA = path.join(DIR_BASE, "config", "red-enlaces-fr.json");
const IDIOMA_RED = "fr";
const INDENTACION_JSON = 2;
const CODIGO_ERROR = 1;

function leerJson(fichero) {
  if (!fs.existsSync(fichero)) {
    throw new Error(`Falta ${fichero}. Genera las tablas con "node scripts/generar-departements-fr.mjs" o restáuralas del repositorio.`);
  }
  try {
    return JSON.parse(fs.readFileSync(fichero, "utf8"));
  } catch (error) {
    throw new Error(`${fichero} no es un JSON válido: ${error.message}`);
  }
}

/**
 * Rutas del sitemap compilado de una sección francesa.
 * @returns {string[]} Vacío, con aviso, si falta el sitemap de una sección no obligatoria.
 */
function leerRutasDeSeccion(seccion) {
  const fichero = path.join(DIR_BASE, dirSalidaDeWorker(seccion.worker), seccion.ruta, "sitemap.xml");
  if (fs.existsSync(fichero)) {
    return extraerRutasSitemap(fs.readFileSync(fichero, "utf8"));
  }
  if (seccion.ruta === SECCION_FR_CARBURANTS) {
    throw new Error(`Falta ${fichero}: compila ${seccion.ruta} antes de generar la red francesa.`);
  }
  console.warn(`Aviso: falta ${fichero}; ${seccion.ruta} no recibirá ni dará enlaces. Compila la sección y repite.`);
  return [];
}

function leerRutas(secciones) {
  const rutas = {};
  for (const ruta of SECCIONES_FR_CON_PAGINAS) {
    const seccion = secciones.find((candidata) => candidata.ruta === ruta);
    if (seccion === undefined) {
      throw new Error(`La sección ${ruta} no está en config/secciones.json.`);
    }
    rutas[ruta] = leerRutasDeSeccion(seccion);
  }
  return rutas;
}

function contarPorSeccion(enlaces) {
  const cuentas = Object.fromEntries(SECCIONES_FR_CON_PAGINAS.map((ruta) => [ruta, 0]));
  for (const clave of Object.keys(enlaces)) {
    const seccion = SECCIONES_FR_CON_PAGINAS.find((ruta) => clave.startsWith(`${ruta}/`));
    cuentas[seccion] += 1;
  }
  return cuentas;
}

/** Genera config/red-enlaces-fr.json y devuelve cuántas páginas reciben enlaces por sección. */
function generarRedFr() {
  const secciones = leerSecciones(path.join(DIR_BASE, "config", "secciones.json"));
  const enlaces = generarEnlacesFr({
    rutas: leerRutas(secciones),
    departements: leerJson(FICHERO_DEPARTEMENTS),
    zfe: leerJson(FICHERO_ZFE),
  });
  const seccionesRed = secciones
    .filter((seccion) => seccionEnPortada(seccion, IDIOMA_RED))
    .map(({ ruta, nombre, descripcion }) => ({ ruta, nombre, descripcion }));
  const red = { version: VERSION_RED, generado: new Date().toISOString(), secciones: seccionesRed, enlaces };
  fs.writeFileSync(FICHERO_SALIDA, `${JSON.stringify(red, null, INDENTACION_JSON)}\n`);
  return contarPorSeccion(enlaces);
}

function principal() {
  const cuentas = generarRedFr();
  for (const [seccion, total] of Object.entries(cuentas)) {
    console.log(`${seccion}: ${total} páginas con enlaces`);
  }
  console.log(`Total: ${Object.values(cuentas).reduce((suma, total) => suma + total, 0)} páginas; ${FICHERO_SALIDA}`);
}

try {
  principal();
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exit(CODIGO_ERROR);
}
