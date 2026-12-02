import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { convertirDepartements } from "../lib/red-fr.mjs";

const DIR_BASE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FICHERO_ORIGEN = path.resolve(DIR_BASE, "..", "radars-fr", "data", "departements.json");
const FICHERO_SALIDA = path.join(DIR_BASE, "config", "departements-fr.json");
const INDENTACION_JSON = 2;
const CODIGO_ERROR = 1;

function principal() {
  if (!fs.existsSync(FICHERO_ORIGEN)) {
    throw new Error(`Falta ${FICHERO_ORIGEN}: clona el repositorio radars-fr junto a ododex-sitio.`);
  }
  const departements = convertirDepartements(JSON.parse(fs.readFileSync(FICHERO_ORIGEN, "utf8")));
  fs.writeFileSync(FICHERO_SALIDA, `${JSON.stringify(departements, null, INDENTACION_JSON)}\n`);
  console.log(`${departements.length} departamentos escritos en ${FICHERO_SALIDA}`);
}

try {
  principal();
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exit(CODIGO_ERROR);
}
