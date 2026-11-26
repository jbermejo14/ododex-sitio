import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DIR_SALIDA, comandoCompilacion, ensamblar, leerOpcionSolo, leerProduccion, leerSecciones, textoAdsTxt } from "../lib/ensamblado.mjs";
import { leerRedirecciones } from "../lib/redirecciones.mjs";

const DIR_BASE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FLAG_SIN_COMPILAR = "--sin-compilar";
const CODIGO_ERROR = 1;
const FICHERO_RED_ENLACES = path.join(DIR_BASE, "config", "red-enlaces.json");

/** Variable con la ruta de los enlaces entre secciones; solo se pasa si el fichero existe. */
function entornoRedEnlaces() {
  return fs.existsSync(FICHERO_RED_ENLACES) ? { ODODEX_RED_ENLACES: FICHERO_RED_ENLACES } : {};
}

function compilarSeccion(seccion, origen, clienteAdsense, unidadAdsense) {
  const resultado = spawnSync(comandoCompilacion(seccion), {
    cwd: path.resolve(DIR_BASE, seccion.proyecto),
    shell: true,
    stdio: "inherit",
    env: {
      ...process.env,
      NEXT_PUBLIC_SITE_URL: origen,
      // Cuatro proyectos franceses leen esta variable en lugar de NEXT_PUBLIC_SITE_URL; sin ella caen a localhost.
      NEXT_PUBLIC_SITE_ORIGIN: origen,
      NEXT_PUBLIC_ADSENSE_CLIENT: clienteAdsense,
      NEXT_PUBLIC_ADSENSE_SLOT: unidadAdsense,
      ...entornoRedEnlaces(),
      ...seccion.entorno,
    },
  });
  if (resultado.error) {
    throw new Error(`No se pudo lanzar la compilación de ${seccion.ruta} en ${seccion.proyecto}: ${resultado.error.message}`);
  }
  if (resultado.status !== 0) {
    throw new Error(`Falló la compilación de ${seccion.ruta} en ${seccion.proyecto}`);
  }
}

function mostrarResumen(resumen) {
  for (const { dir, ficheros } of resumen.workers) {
    console.log(`${path.basename(dir)}: ${ficheros} ficheros`);
  }
  console.log(`Secciones: ${resumen.secciones}`);
  console.log(`ads.txt: ${resumen.adsTxt ? "generado" : "no generado"}`);
}

function avisarAdsenseVacio(sinCompilar) {
  const consecuencia = sinCompilar
    ? "No se genera ads.txt; las secciones ya compiladas no cambian."
    : "No se genera ads.txt y las secciones se compilan sin AdSense.";
  console.warn(`Aviso: ADSENSE_CLIENT está vacía. ${consecuencia}`);
}

function seleccionarParaCompilar(secciones, solo) {
  if (solo === undefined) {
    return secciones;
  }
  const seleccionadas = secciones.filter((seccion) => seccion.ruta === solo);
  if (seleccionadas.length === 0) {
    throw new Error(`La sección "${solo}" no está en config/secciones.json.`);
  }
  return seleccionadas;
}

function construir() {
  const sinCompilar = process.argv.includes(FLAG_SIN_COMPILAR);
  const solo = leerOpcionSolo(process.argv);
  const { origen, clienteAdsense, unidadAdsense } = leerProduccion(path.join(DIR_BASE, "config", "produccion.json"));
  const secciones = leerSecciones(path.join(DIR_BASE, "config", "secciones.json"));

  // Se valida antes de compilar para no perder minutos de compilación por un valor mal escrito.
  textoAdsTxt(clienteAdsense);
  const redirecciones = leerRedirecciones(path.join(DIR_BASE, "config", "redirecciones.json"));
  if (clienteAdsense === "") {
    avisarAdsenseVacio(sinCompilar);
  }
  if (!sinCompilar) {
    seleccionarParaCompilar(secciones, solo).forEach((seccion) => compilarSeccion(seccion, origen, clienteAdsense, unidadAdsense));
  }
  mostrarResumen(
    ensamblar({
      secciones,
      dirBase: DIR_BASE,
      dirRaiz: path.join(DIR_BASE, "raiz"),
      dist: path.join(DIR_BASE, DIR_SALIDA),
      origen,
      clienteAdsense,
      solo,
      redirecciones,
    }),
  );
}

try {
  construir();
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exit(CODIGO_ERROR);
}
