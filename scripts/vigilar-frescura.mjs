import path from "node:path";
import { fileURLToPath } from "node:url";
import { leerProduccion } from "../lib/ensamblado.mjs";
import { SECCIONES_VIGILADAS, comprobarFrescura } from "../lib/frescura.mjs";

const DIR_BASE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CODIGO_ERROR = 1;
const TIEMPO_LIMITE_MS = 30_000;

async function descargarPagina(url) {
  const respuesta = await fetch(url, { signal: AbortSignal.timeout(TIEMPO_LIMITE_MS) });
  if (!respuesta.ok) {
    throw new Error(`respuesta HTTP ${respuesta.status}`);
  }
  return respuesta.text();
}

async function descargarOFallar(url) {
  try {
    return await descargarPagina(url);
  } catch (error) {
    // Un fallo de red cuenta como sección incorrecta: la página publicada no se ha podido verificar.
    console.log(`${url}: INCORRECTA - no se pudo descargar: ${error.message}. Comprueba que el sitio responde.`);
    return null;
  }
}

async function vigilarSeccion(seccion, origen, ahora) {
  const html = await descargarOFallar(`${origen}${seccion.ruta}`);
  if (html === null) {
    return false;
  }
  const resultado = comprobarFrescura(seccion, html, ahora);
  const fecha = resultado.fecha === null ? "sin fecha" : resultado.fecha.toISOString();
  console.log(`${resultado.ruta}: ${fecha} - ${resultado.motivo} - ${resultado.correcta ? "correcta" : "INCORRECTA"}`);
  return resultado.correcta;
}

async function vigilar() {
  const { origen } = leerProduccion(path.join(DIR_BASE, "config", "produccion.json"));
  const ahora = new Date();
  const resultados = [];
  for (const seccion of SECCIONES_VIGILADAS) {
    resultados.push(await vigilarSeccion(seccion, origen, ahora));
  }
  if (resultados.includes(false)) {
    process.exitCode = CODIGO_ERROR;
  }
}

try {
  await vigilar();
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exit(CODIGO_ERROR);
}
