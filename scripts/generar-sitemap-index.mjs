// Escribe dist/sitemap.xml (índice de sitemaps de las secciones publicadas) sin ensamblar todo el sitio.
// El ensamblado (`npm run build`) ya lo genera; este script sirve para regenerarlo a mano.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { leerProduccion, leerSecciones, normalizarOrigen, textoSitemapIndex, DIR_SALIDA } from '../lib/ensamblado.mjs';

const DIR_BASE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const { origen } = leerProduccion(path.join(DIR_BASE, 'config', 'produccion.json'));
const secciones = leerSecciones(path.join(DIR_BASE, 'config', 'secciones.json'));
const dist = path.join(DIR_BASE, DIR_SALIDA);
fs.mkdirSync(dist, { recursive: true });

const fichero = path.join(dist, 'sitemap.xml');
fs.writeFileSync(fichero, textoSitemapIndex(normalizarOrigen(origen), secciones), 'utf8');
console.log(`Índice de sitemaps escrito en: ${fichero}`);
