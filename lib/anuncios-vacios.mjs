import fs from "node:fs";
import path from "node:path";

const EXTENSION_HTML = ".html";
const PATRON_CIERRE_HEAD = /<\/head>/i;

/** Atributo id del <style> insertado; sirve para no insertarlo dos veces. */
export const ID_ESTILO_ANUNCIOS_VACIOS = "ododex-anuncios-vacios";

/**
 * Regla CSS que oculta el hueco completo cuando AdSense lo marca como no servido.
 */
export const CSS_ANUNCIOS_VACIOS =
  'aside.ad-slot:has(ins.adsbygoogle[data-ad-status="unfilled"]),' +
  'ins.adsbygoogle[data-ad-status="unfilled"]{display:none !important}';

/**
 * Inserta `<style id="ododex-anuncios-vacios">` justo antes del primer `</head>` (sin distinguir
 * mayúsculas). Devuelve el html sin cambios si ya contiene el id o si no tiene `</head>`.
 * @param {string} html
 * @returns {string}
 */
export function insertarEstiloAnunciosVacios(html) {
  if (html.includes(`id="${ID_ESTILO_ANUNCIOS_VACIOS}"`)) {
    return html;
  }
  const cierre = PATRON_CIERRE_HEAD.exec(html);
  if (cierre === null) {
    return html;
  }
  const estilo = `<style id="${ID_ESTILO_ANUNCIOS_VACIOS}">${CSS_ANUNCIOS_VACIOS}</style>`;
  return html.slice(0, cierre.index) + estilo + html.slice(cierre.index);
}

// Aplica el estilo a un fichero .html y devuelve si lo ha reescrito.
function reescribirSiCambia(fichero) {
  const original = fs.readFileSync(fichero, "utf8");
  const nuevo = insertarEstiloAnunciosVacios(original);
  if (nuevo === original) {
    return false;
  }
  fs.writeFileSync(fichero, nuevo);
  return true;
}

/**
 * Recorre `dir` (recursivo, fichero a fichero, sin cargarlo entero en memoria) y aplica
 * insertarEstiloAnunciosVacios a cada fichero `.html`, reescribiéndolo solo si cambia.
 * Lanza Error con la ruta si `dir` no existe.
 * @param {string} dir
 * @returns {{ revisados: number, modificados: number }}
 */
export function aplicarEstiloAnunciosVacios(dir) {
  if (!fs.existsSync(dir)) {
    throw new Error(`No existe la carpeta ${dir}: ensambla la salida antes de aplicar el estilo de anuncios vacíos.`);
  }
  let revisados = 0;
  let modificados = 0;
  const pendientes = [dir];
  while (pendientes.length > 0) {
    const directorio = pendientes.pop();
    for (const entrada of fs.readdirSync(directorio, { withFileTypes: true })) {
      const completa = path.join(directorio, entrada.name);
      if (entrada.isDirectory()) {
        pendientes.push(completa);
      } else if (path.extname(entrada.name) === EXTENSION_HTML) {
        revisados += 1;
        if (reescribirSiCambia(completa)) {
          modificados += 1;
        }
      }
    }
  }
  return { revisados, modificados };
}
