import fs from "node:fs";
import path from "node:path";

const FICHERO_RED_ENLACES = "red-enlaces.json";
const FICHERO_RED_ENLACES_FR = "red-enlaces-fr.json";
const PREFIJO_RUTA_FR = "/fr/";

/**
 * Fichero de enlaces entre secciones que le corresponde a una sección según el idioma de su ruta.
 * @param {string} rutaSeccion Por ejemplo « /fr/radars ».
 * @param {string} dirConfig Directorio config/ del proyecto.
 * @returns {string} Ruta de red-enlaces-fr.json para las rutas « /fr/ » y de red-enlaces.json para las demás.
 */
export function ficheroRedEnlaces(rutaSeccion, dirConfig) {
  return path.join(dirConfig, rutaSeccion.startsWith(PREFIJO_RUTA_FR) ? FICHERO_RED_ENLACES_FR : FICHERO_RED_ENLACES);
}

/**
 * Variable de entorno con la ruta de los enlaces entre secciones.
 * @param {string} rutaSeccion
 * @param {string} dirConfig
 * @returns {{ODODEX_RED_ENLACES?: string}} Vacío si el fichero no existe (desarrollo local).
 */
export function entornoRedEnlaces(rutaSeccion, dirConfig) {
  const fichero = ficheroRedEnlaces(rutaSeccion, dirConfig);
  return fs.existsSync(fichero) ? { ODODEX_RED_ENLACES: fichero } : {};
}
