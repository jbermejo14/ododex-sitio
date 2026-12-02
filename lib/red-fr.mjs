/**
 * Enlaces entre secciones francesas por departamento (ARCHITECTURE.md, sección 13).
 * Son funciones puras: la lectura de ficheros está en scripts/generar-red-fr.mjs.
 * La unión es por código de departamento, sin emparejamiento aproximado.
 */

export const SECCION_FR_CARBURANTS = "/fr/prix-carburants";
export const SECCION_FR_RADARS = "/fr/radars";
export const SECCION_FR_CONTROLE = "/fr/controle-technique";
export const SECCION_FR_STAGES = "/fr/permis-points";
export const SECCION_FR_CARTE_GRISE = "/fr/carte-grise";
export const SECCION_FR_ZFE = "/fr/zfe";

/** Secciones que aportan páginas por departamento, y cuyo sitemap hay que leer. */
export const SECCIONES_FR_CON_PAGINAS = [
  SECCION_FR_CARBURANTS,
  SECCION_FR_RADARS,
  SECCION_FR_CONTROLE,
  SECCION_FR_STAGES,
  SECCION_FR_CARTE_GRISE,
  SECCION_FR_ZFE,
];

/** Páginas por departamento, en el orden fijo de los enlaces: clave en el mapa, sección y texto. */
const PAGINAS_DEPARTAMENTO = [
  ["carburants", SECCION_FR_CARBURANTS, "Prix des carburants"],
  ["radars", SECCION_FR_RADARS, "Radars"],
  ["controle", SECCION_FR_CONTROLE, "Contrôle technique"],
  ["stage", SECCION_FR_STAGES, "Stages de récupération de points"],
];
const PREFIJO_DEPARTEMENT = "/departement/";
const PREFIJO_REGION = "/region/";
const PREFIJO_STAGE = "/stage/";
const SEPARADOR_CODIGO_STAGE = "-";
const PATRON_ACENTOS = /[\u0300-\u036f]/g;
const PATRON_NO_ALFANUMERICO = /[^a-z0-9]+/g;
const PATRON_GUIONES_EXTREMOS = /^-+|-+$/g;
const SEPARADOR_SLUG = "-";
const LOCALE_COMPARACION = "en";
/** Códigos corsos: se ordenan entre 19 y 21 sustituyéndolos por una clave de texto intermedia. */
const CLAVES_CORSE = { "2A": "20A", "2B": "20B" };

/**
 * Slug de un nombre de departamento: sin acentos, en minúsculas, con guiones.
 * @param {string} nom Por ejemplo « Côte-d'Or ».
 * @returns {string} Por ejemplo « cote-d-or ».
 */
export function slugDepartement(nom) {
  return nom
    .toLowerCase()
    .normalize("NFD")
    .replace(PATRON_ACENTOS, "")
    .replace(PATRON_NO_ALFANUMERICO, SEPARADOR_SLUG)
    .replace(PATRON_GUIONES_EXTREMOS, "");
}

/**
 * Comparador de códigos de departamento como texto, con 2A y 2B entre 19 y 21.
 * @param {string} a
 * @param {string} b
 * @returns {number}
 */
export function compararCodigos(a, b) {
  const claveA = CLAVES_CORSE[a] ?? a;
  const claveB = CLAVES_CORSE[b] ?? b;
  return claveA.localeCompare(claveB, LOCALE_COMPARACION);
}

/**
 * Slugs que no salen del nombre: radars-fr llama « Rhône / Métropole de Lyon » al 69, pero la página
 * de carburants se publica como /departement/rhone.
 */
const SLUGS_FORZADOS = { 69: "rhone" };

/**
 * Convierte la lista de departamentos de radars-fr al formato de la red francesa.
 * @param {{code: string, name: string, regionSlug: string, regionName: string}[]} origen
 * @returns {{code: string, nom: string, slug: string, regionSlug: string, regionNom: string}[]} Ordenados por código (2A y 2B tras 19).
 */
export function convertirDepartements(origen) {
  return origen
    .map(({ code, name, regionSlug, regionName }) => ({
      code,
      nom: name,
      slug: SLUGS_FORZADOS[code] ?? slugDepartement(name),
      regionSlug,
      regionNom: regionName,
    }))
    .sort((a, b) => compararCodigos(a.code, b.code));
}

function rutasDe(rutas, seccion) {
  return new Set(rutas[seccion] ?? []);
}

function rutaSiExiste(existentes, ruta) {
  return existentes.has(ruta) ? ruta : undefined;
}

/** Ruta de stages del departamento, solo si hay exactamente una candidata. */
function rutaStage(rutasStages, code) {
  const prefijo = `${SECCION_FR_STAGES}${PREFIJO_STAGE}${code}${SEPARADOR_CODIGO_STAGE}`;
  const candidatas = [...rutasStages].filter((ruta) => ruta.startsWith(prefijo));
  return candidatas.length === 1 ? candidatas[0] : undefined;
}

function zfeDeDepartamento(code, zfe, rutasZfe) {
  return zfe
    .filter((ciudad) => ciudad.code === code)
    .map((ciudad) => ({ href: `${SECCION_FR_ZFE}/${ciudad.slug}`, nom: ciudad.nom }))
    .filter((ciudad) => rutasZfe.has(ciudad.href));
}

function validarZfe(zfe, departements) {
  const codigos = new Set(departements.map((departement) => departement.code));
  for (const ciudad of zfe) {
    if (!codigos.has(ciudad.code)) {
      throw new Error(
        `La ZFE "${ciudad.slug}" tiene el código de departamento "${ciudad.code}", que no está en config/departements-fr.json. Corrige config/zfe-fr-departements.json.`,
      );
    }
  }
}

/**
 * Rutas de las páginas por departamento que existen en los sitemaps.
 * @param {{ rutas: Record<string, string[]>, departements: object[], zfe: {slug: string, code: string, nom: string}[] }} datos
 *   `rutas`: sección (« /fr/radars ») → rutas de su sitemap, sin dominio ni barra final.
 * @returns {Map<string, { carburants?: string, radars?: string, controle?: string, stage?: string, carteGrise?: string, zfe: {href: string, nom: string}[] }>}
 */
export function paginasPorDepartamento({ rutas, departements, zfe }) {
  validarZfe(zfe, departements);
  const carburants = rutasDe(rutas, SECCION_FR_CARBURANTS);
  const radars = rutasDe(rutas, SECCION_FR_RADARS);
  const controle = rutasDe(rutas, SECCION_FR_CONTROLE);
  const stages = rutasDe(rutas, SECCION_FR_STAGES);
  const carteGrise = rutasDe(rutas, SECCION_FR_CARTE_GRISE);
  const rutasZfe = rutasDe(rutas, SECCION_FR_ZFE);
  const paginas = new Map();
  for (const { code, slug, regionSlug } of departements) {
    paginas.set(code, {
      carburants: rutaSiExiste(carburants, `${SECCION_FR_CARBURANTS}${PREFIJO_DEPARTEMENT}${slug}`),
      radars: rutaSiExiste(radars, `${SECCION_FR_RADARS}${PREFIJO_DEPARTEMENT}${code}`),
      controle: rutaSiExiste(controle, `${SECCION_FR_CONTROLE}${PREFIJO_DEPARTEMENT}${code}`),
      stage: rutaStage(stages, code),
      carteGrise: rutaSiExiste(carteGrise, `${SECCION_FR_CARTE_GRISE}${PREFIJO_REGION}${regionSlug}`),
      zfe: zfeDeDepartamento(code, zfe, rutasZfe),
    });
  }
  return paginas;
}

function enlaceDepartamento(seccion, textoBase, href, departement) {
  return { seccion, texto: `${textoBase} : ${departement.nom} (${departement.code})`, href };
}

/** Enlaces a las cuatro páginas de departamento que existen, en orden fijo, salvo la indicada. */
function enlacesDeDepartamento(paginas, departement, excluida) {
  return PAGINAS_DEPARTAMENTO
    .filter(([clave]) => clave !== excluida && paginas[clave] !== undefined)
    .map(([clave, seccion, texto]) => enlaceDepartamento(seccion, texto, paginas[clave], departement));
}

function enlaceCarteGrise(paginas, departement) {
  if (paginas.carteGrise === undefined) {
    return [];
  }
  return [{ seccion: SECCION_FR_CARTE_GRISE, texto: `Carte grise : ${departement.regionNom}`, href: paginas.carteGrise }];
}

function enlacesZfe(paginas) {
  return paginas.zfe.map(({ href, nom }) => ({ seccion: SECCION_FR_ZFE, texto: `Zone à faibles émissions : ${nom}`, href }));
}

/**
 * Objeto `enlaces` de config/red-enlaces-fr.json.
 * @param {{ rutas: Record<string, string[]>, departements: object[], zfe: {slug: string, code: string, nom: string}[] }} datos
 * @returns {Record<string, {seccion: string, texto: string, href: string}[]>} Clave = ruta de la página, sin dominio ni barra final.
 */
export function generarEnlacesFr({ rutas, departements, zfe }) {
  const paginasPorCodigo = paginasPorDepartamento({ rutas, departements, zfe });
  const enlaces = {};
  for (const departement of departements) {
    const paginas = paginasPorCodigo.get(departement.code);
    for (const [clave] of PAGINAS_DEPARTAMENTO) {
      if (paginas[clave] !== undefined) {
        enlaces[paginas[clave]] = [
          ...enlacesDeDepartamento(paginas, departement, clave),
          ...enlaceCarteGrise(paginas, departement),
          ...enlacesZfe(paginas),
        ];
      }
    }
    for (const ciudad of paginas.zfe) {
      enlaces[ciudad.href] = [...enlacesDeDepartamento(paginas, departement, undefined), ...enlaceCarteGrise(paginas, departement)];
    }
  }
  return Object.fromEntries(Object.entries(enlaces).filter(([, lista]) => lista.length > 0));
}
