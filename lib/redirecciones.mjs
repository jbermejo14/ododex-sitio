import fs from "node:fs";
import path from "node:path";

export const MAX_REGLAS_REDIRECCION = 100;
export const ESTADO_REDIRECCION = 301;

const PATRON_DESDE = /^\/[a-z0-9-]+$/;
const PATRON_HASTA = /^(\/[a-z0-9-]+)+$/;
const SEPARADOR_RUTA = "/";
const SEPARADOR_LINEA = "\n";
const EXTENSION_HTML = ".html";
const NOMBRE_INDICE = "index.html";
const COMODIN_RESTO = "/*";
const MARCADOR_RESTO = "/:splat";

/** @typedef {{ desde: string, hasta: string }} Redireccion */
/** @typedef {{ desde: string, hasta: string, conPagina: boolean }} RedireccionComprobada */
/** @typedef {{ ruta: string, publicada: boolean, dirExportacion: string }} DestinoRedireccion */

function leerJsonRedirecciones(ficheroConfig) {
  try {
    return JSON.parse(fs.readFileSync(ficheroConfig, "utf8"));
  } catch (error) {
    throw new Error(`No se pudo leer ${ficheroConfig} (${error.message}). Comprueba que es un JSON válido.`);
  }
}

function validarCampoRegla(regla, campo, patron, donde, ejemplo) {
  if (typeof regla[campo] !== "string") {
    throw new Error(`${donde}: falta el campo "${campo}" o no es un texto. Ejemplo: ${ejemplo}.`);
  }
  if (!patron.test(regla[campo])) {
    throw new Error(`${donde}: el campo "${campo}" ("${regla[campo]}") debe cumplir ${patron}. Ejemplo: ${ejemplo}.`);
  }
}

function validarRegla(regla, indice, ficheroConfig) {
  const donde = `${ficheroConfig}, regla ${indice}`;
  if (regla === null || typeof regla !== "object" || Array.isArray(regla)) {
    throw new Error(`${donde}: debe ser un objeto con "desde" y "hasta".`);
  }
  validarCampoRegla(regla, "desde", PATRON_DESDE, donde, '"/centros"');
  validarCampoRegla(regla, "hasta", PATRON_HASTA, donde, '"/es/itv/centros"');
}

/**
 * Lee y valida el fichero de redirecciones de la raíz.
 * @param {string} ficheroConfig Ruta del JSON de configuración.
 * @returns {Redireccion[]} Las reglas, o [] si el fichero no existe.
 */
export function leerRedirecciones(ficheroConfig) {
  if (!fs.existsSync(ficheroConfig)) {
    return [];
  }
  const reglas = leerJsonRedirecciones(ficheroConfig)?.reglas;
  if (!Array.isArray(reglas)) {
    throw new Error(
      `${ficheroConfig}: falta "reglas" o no es un array. Usa { "reglas": [ { "desde": "/centros", "hasta": "/es/itv/centros" } ] }.`,
    );
  }
  if (reglas.length > MAX_REGLAS_REDIRECCION) {
    throw new Error(
      `${ficheroConfig}: hay ${reglas.length} reglas y el máximo es ${MAX_REGLAS_REDIRECCION} (límite de Cloudflare). Elimina las que sobren.`,
    );
  }
  const desdeVistos = new Set();
  reglas.forEach((regla, indice) => {
    validarRegla(regla, indice, ficheroConfig);
    if (desdeVistos.has(regla.desde)) {
      throw new Error(`${ficheroConfig}, regla ${indice}: "desde" ("${regla.desde}") está repetido. Deja una sola regla por origen.`);
    }
    desdeVistos.add(regla.desde);
  });
  return reglas;
}

/**
 * Texto de _redirects: primero las reglas exactas "<desde> <hasta> 301" de las que tienen `conPagina` y
 * después las de comodín "<desde>/* <hasta>/:splat 301" de todas, cada grupo en el orden del fichero.
 * Cloudflare resuelve más rápido las exactas si ninguna regla con comodín las precede (lo avisa wrangler).
 * Sin página en el destino, la regla exacta llevaría a un 404.
 * @param {RedireccionComprobada[]} reglas
 * @returns {string} Termina en "\n"; "" si no hay reglas.
 */
export function textoRedirects(reglas) {
  const exactas = reglas
    .filter(({ conPagina }) => conPagina)
    .map(({ desde, hasta }) => `${desde} ${hasta} ${ESTADO_REDIRECCION}`);
  const conComodin = reglas.map(
    ({ desde, hasta }) => `${desde}${COMODIN_RESTO} ${hasta}${MARCADOR_RESTO} ${ESTADO_REDIRECCION}`,
  );
  return [...exactas, ...conComodin].map((linea) => linea + SEPARADOR_LINEA).join("");
}

function esDirectorio(ruta) {
  return fs.existsSync(ruta) && fs.statSync(ruta).isDirectory();
}

function esFichero(ruta) {
  return fs.existsSync(ruta) && fs.statSync(ruta).isFile();
}

function exigirSinChoqueConRaiz(regla, indice, dirRaizSalida) {
  const segmento = regla.desde.slice(SEPARADOR_RUTA.length);
  const base = path.join(dirRaizSalida, segmento);
  if (fs.existsSync(base) || fs.existsSync(`${base}${EXTENSION_HTML}`)) {
    throw new Error(
      `Redirección ${indice} ("${regla.desde}"): choca con "${segmento}" o "${segmento}${EXTENSION_HTML}" de la raíz y taparía contenido real. Quita o cambia esa regla.`,
    );
  }
}

// Gana la ruta más larga cuando una sección está anidada en otra.
function seccionDeDestino(hasta, destinos) {
  return destinos
    .filter(({ ruta }) => hasta === ruta || hasta.startsWith(ruta + SEPARADOR_RUTA))
    .sort((a, b) => b.ruta.length - a.ruta.length)[0];
}

function rutaEnExportacion(dirExportacion, resto) {
  return path.join(dirExportacion, ...resto.split(SEPARADOR_RUTA).filter(Boolean));
}

function tienePagina(dirExportacion, resto) {
  if (resto === "") {
    return esFichero(path.join(dirExportacion, NOMBRE_INDICE));
  }
  const base = rutaEnExportacion(dirExportacion, resto);
  return esFichero(`${base}${EXTENSION_HTML}`) || esFichero(path.join(base, NOMBRE_INDICE));
}

function exigirDestinoValido(regla, indice, destinos) {
  const donde = `Redirección ${indice} ("${regla.desde}")`;
  const destino = seccionDeDestino(regla.hasta, destinos);
  if (destino === undefined) {
    throw new Error(`${donde}: "${regla.hasta}" no está dentro de ninguna sección de config/secciones.json. Corrige "hasta".`);
  }
  if (!destino.publicada) {
    throw new Error(`${donde}: la sección ${destino.ruta} no está publicada. Publícala o quita la regla.`);
  }
  if (!esDirectorio(destino.dirExportacion)) {
    throw new Error(`${donde}: no existe ${destino.dirExportacion}. Compila la sección ${destino.ruta} antes de ensamblar.`);
  }
  const resto = regla.hasta.slice(destino.ruta.length);
  const conPagina = tienePagina(destino.dirExportacion, resto);
  if (!conPagina && (resto === "" || !esDirectorio(rutaEnExportacion(destino.dirExportacion, resto)))) {
    throw new Error(
      `${donde}: "${regla.hasta}" no existe en ${destino.dirExportacion}. Corrige "hasta" o recompila la sección ${destino.ruta}.`,
    );
  }
  return conPagina;
}

/**
 * Comprueba que cada regla apunta a algo que existe y no tapa nada de la raíz.
 * @param {Redireccion[]} reglas
 * @param {DestinoRedireccion[]} destinos Todas las secciones, con su carpeta de exportación.
 * @param {string} dirRaizSalida Carpeta de salida del Worker principal ya ensamblada.
 * @returns {RedireccionComprobada[]} Cada regla con `conPagina`: true si `hasta` es una página
 *   (`resto.html` o `resto/index.html`; con `resto` vacío, `index.html`), false si solo es una carpeta.
 */
export function comprobarRedirecciones(reglas, destinos, dirRaizSalida) {
  return reglas.map((regla, indice) => {
    exigirSinChoqueConRaiz(regla, indice, dirRaizSalida);
    return { ...regla, conPagina: exigirDestinoValido(regla, indice, destinos) };
  });
}
