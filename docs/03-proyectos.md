# 3. Fichas de proyecto

> Tabla única de repositorios, remotos y ramas: [14-repositorios.md](14-repositorios.md).

Cada web es un repositorio git independiente dentro de `C:\Users\Usuario\Desktop\pruebas`. La rama indicada es la que está **publicada** en producción; ninguna se ha fusionado aún en `main`. Los números de pruebas son los de la última ejecución (18/11/2026).

> Para el detalle técnico de cada una, lee su `ARCHITECTURE.md` y su `README.md`. Esta ficha resume lo que hace falta para operarla.

---

## ododex-sitio — ensamblador

| | |
|---|---|
| Repositorio | `github.com/jbermejo14/ododex-sitio`; rama `master` |
| Pruebas | `npm test` (node --test), 99 pruebas |
| Función | Compilar todas las webs, ensamblar la raíz y desplegar los Workers |

Ver [02-arquitectura.md](02-arquitectura.md).

---

## multas-dgt — /es/multas

| | |
|---|---|
| URL | https://ododex.com/es/multas |
| Repositorio | `github.com/jbermejo14/multas-dgt`; rama publicada `fix/seo-legal-audit` (también existen `main` y `seo-legal-radares`) |
| Worker | `ododex` (principal) |
| Pruebas | 97 (`npm test`, con tsx; `"type": "module"`) |
| Datos | Cuadro de infracciones de velocidad (Ley de Tráfico, BOE), 28 infracciones y radares del NAP de la DGT (DATEX II) |

**Qué ofrece:**
- calculadora de multas por velocidad (importe y puntos según el límite y la velocidad medida, con el margen del cinemómetro);
- fichas de infracciones;
- mapa de radares con datos de la DGT y 737 páginas de radar por provincia y carretera.

**Particularidades:**
- Las fichas de radar tienen `noindex` y no están en el sitemap, porque son contenido fino. Se decidió así en la auditoría SEO.
- Ahí se detectó el fallo de cascada de Leaflet (mapas de 2 px). Ver [05-convenciones.md](05-convenciones.md).
- Basura sin borrar que dejó un subagente: `multas-dgt/.claude/launch.json`, `_t.mjs` y `_t2.mjs`. El titular puede borrarla a mano.

**Actualizar datos:**
- **Radares:**
  1. Descargar `https://nap.dgt.es/datex2/dgt/PredefinedLocationsPublication/radares/content.xml` en `multas-dgt/scripts/sample.xml`.
  2. Ejecutar `node scripts/build-radars-dataset.mjs`, que regenera `src/data/dgt-radars.json`.
  3. Ejecutar `npm test`.
- **Infracciones:** están en `src/data/infractions.ts`, cada una con enlace al BOE y fecha de verificación. **Una prueba falla si alguna lleva más de 365 días sin verificar.** Cuando falle, hay que revisar la norma y actualizar la fecha.

---

## calculadora-impuestos — /es/impuestos

| | |
|---|---|
| URL | https://ododex.com/es/impuestos |
| Repositorio | GitHub; rama `feature/nextjs-migration` |
| Worker | `ododex` (principal) |
| Pruebas | 190 |
| Datos | Tablas del IEDMT (impuesto de matriculación) y del ITP por comunidad autónoma, más los coeficientes de depreciación de Hacienda (BOE) |

**Qué ofrece:**
- calculadora del impuesto de matriculación;
- calculadora del ITP de coches de segunda mano por comunidad.

**Particularidades:**
- Es la web de referencia del **estilo visual**: los tokens CSS de todas las demás salen de aquí.
- Es la candidata natural para la afiliación con carVertical (informe del coche usado junto al ITP).

**Actualizar datos:** cada año cambian las tablas de valores fiscales del BOE (orden HFP de precios medios de venta) y, a veces, los tipos autonómicos. Hay que revisarlos cada enero.

---

## prix-carburants-fr — /fr/prix-carburants

| | |
|---|---|
| URL | https://ododex.com/fr/prix-carburants |
| Repositorio | https://github.com/jbermejo14/fr-gasolineras (rama `main`) |
| Worker | `ododex-prix-carburants` |
| Ficheros | ~18 050 (15 650 páginas + 1 056 particiones de histórico + logos) |
| Datos | Flujo instantáneo de data.economie.gouv.fr (unas 9 800 estaciones) y ficheros anuales de donnees.roulez-eco.fr (histórico desde 2016) |

**Qué ofrece (en francés):** lo mismo que gasolineras para Francia: buscador con mapa, páginas por departamento y municipio, ficha por estación (precios con fecha, horario, servicios, histórico) y páginas de histórico por Francia, región y departamento.

**Cómo se construye:**
- Port de `gasolineras`; contrato en `prix-carburants-fr/ARCHITECTURE.md`.
- `npm run build` ejecuta `preparar-datos` (descarga el flujo a `data/cache/prix-snapshot.json` y genera `public/datos/stations.json`).
- `npm run historique` descarga los zips anuales y genera `data/historique/` y `public/historique-stations/` (nada de eso está en git; se regenera desde la fuente). Tras la primera vez solo reprocesa el año en curso (~10 s).
- Fichas `station/*` y municipios `departement/*/*` solo HTML.
- `enPortada: false`: la portada de ododex.com está en español.

**Actualización diaria:** incluida al final de `npm run actualizar:gasolineras` (`historique:fr`, compilación y despliegue de `/fr/prix-carburants`).

**Marcas (publicadas el 2026-11-19):** nombre y red de cada estación desde el referencial de Chiffrex/OpenStreetMap en data.gouv.fr (ODbL, atribución obligatoria), con 19 redes, logos de 16, filtro en el buscador, páginas `/marque/*` e histórico por marca.

**Particularidades:**
- El histórico por marca usa la marca actual de cada estación para todo el periodo.
- El titular reside en España: las mentions légales aplican derecho español y citan la AEPD y la CNIL.

---

## zfe-fr — /fr/zfe

| | |
|---|---|
| URL | https://ododex.com/fr/zfe (sin publicar) |
| Repositorio | github.com/jbermejo14/fr-zbe (rama `main`) |
| Worker | `ododex-zfe` |
| Ficheros | ~132 |
| Datos | `public/datos/aires.geojson` con el esquema de la Base Nationale des ZFE (transport.data.gouv.fr). **Ahora mismo, datos de ejemplo** |

**Qué ofrece (en francés):** calculadora de la vignette Crit'Air (voiture, utilitaire, deux-roues; año o norma Euro), acceso a las 10 ZFE principales, mapa Leaflet con los perímetros y una página por ciudad (`/fr/zfe/<ville>`) con tabla de vignettes, horarios, próximas etapas y FAQ.

**Cómo se construye:**
- Equivalente francés de `zbe-map`; contrato en `zfe-fr/ARCHITECTURE.md`.
- Sin descarga en la compilación: el GeoJSON está en el repositorio.
- `npm test` usa `node --test` con un cargador propio (`tests/support/ts-loader.mjs`): esbuild, y por tanto tsx, está bloqueado en este equipo.
- `enPortada: false`: la portada de ododex.com está en español.

**Particularidades:**
- Mientras `AIRES_DATA_IS_SAMPLE` sea `true` (`lib/zfe-source.ts`), todas las páginas muestran « Données d'exemple » y llevan `noindex, follow`. Para pasar a datos oficiales, ver "Sustituir los datos de ejemplo" en `zfe-fr/README.md`.
- Mismo `config/titular.json` que el resto de webs (copiado a mano, fuera de git).

---

## radars-fr — /fr/radars

| | |
|---|---|
| URL | https://ododex.com/fr/radars (sin publicar) |
| Repositorio | `github.com/jbermejo14/radars-fr`; rama `main` |
| Worker | `ododex-radars` |
| Ficheros | ~148 con el extracto |
| Datos | `public/datos/radars.json`, generado con `npm run import:radars` desde el CSV de radares automáticos del ministerio del Interior (data.gouv.fr). **Ahora mismo, extracto de 13 departamentos de la versión de 2018** |

**Qué ofrece (en francés):** calculadora de la amende y los puntos por exceso de velocidad con radar fijo (marge technique, amende forfaitaire / minorée / majorée, puntos restantes con permiso normal o probatoire, plazo de recuperación y medidas), mapa Leaflet con agrupación de marcadores, filtros por los 6 tipos de radar y buscador por departamento o código postal, y una página por departamento (`/fr/radars/<code>-<nom>`) con contadores, límite más frecuente, lista y barème.

**Cómo se construye:**
- Equivalente francés de `multas-dgt` con el patrón técnico de `zfe-fr`; contrato y reglas legales en `radars-fr/ARCHITECTURE.md`.
- `leaflet.markercluster` 1.5.3 es la única dependencia nueva.
- `npm test` usa `node --test` con el cargador de `zfe-fr` (sin tsx).
- Al instalar con `--cpu=wasm32`, npm omite `lightningcss-win32-x64-msvc`: hay que copiarlo de otro proyecto (ver su README).

**Particularidades:**
- El exceso ≥ 50 km/h se trata como **delito** (vigente desde el 29/12/2025), no como contravención de 5ª clase.
- Mientras `RADARS_DATA_IS_SAMPLE` sea `true` (`lib/radar-source.ts`), todas las páginas muestran « Données d'exemple » y llevan `noindex, follow`.

---

## zarabus — /es/zaragoza-bus

| | |
|---|---|
| URL | https://ododex.com/es/zaragoza-bus (retirada el 26/11/2026; responde 410) |
| Repositorio | `github.com/jbermejo14/zaragoza-bus`; rama `master` |
| Worker | `ododex-zaragoza-bus` (con código: `workers/zaragoza-bus.mjs`) |
| Ficheros | ~40 |
| Datos | Instantánea de los postes de Zaragoza del 19/11/2026 (`data/stops-snapshot.json`) y recorridos oficiales de 2013 |

**Qué ofrece:** cuándo llega el próximo autobús urbano de Zaragoza a tu parada, buscando por número de poste o por calle, con mapa. Los favoritos se guardan en `localStorage` del navegador.

**Cómo se construye:**
- El Worker `ododex-zaragoza-bus` sirve los estáticos y hace de proxy en `GET /es/zaragoza-bus/api/poste/{número}`: consulta primero la web pública de Avanza (HTML en ISO-8859-1) y, si falla, la API de DNDzgz. Responde `{ origen, destinos }` con `cache-control: public, max-age=15`; los errores (400, 404, 405, 502) no se cachean.
- Ruta `GET /es/zaragoza-bus/api/gps-linea/{línea}?postes=N1,N2,…` (1–10 postes): consulta en paralelo el GPS de Avanza por poste (caché de 15 s compartida con `/api/gps/`) y devuelve los autobuses de esa línea unidos por coche, con `postesConsultados` y `postesFallidos`; 502 si fallan todos.
- La API municipal de tiempos estaba caída el 19/11/2026, por eso Avanza es el origen principal.
- Contrato completo en `zarabus/ARCHITECTURE.md`.

**Particularidades:**
- Los recorridos de las líneas son los oficiales de 2013 y pueden estar desactualizados.
- Sin anuncios, por decisión del titular.
- Marcada `publicada: false` en `secciones.json`: se ensambla, pero no sale en portadas ni en `robots.txt`.

---

## gasolineras — /es/gasolineras

| | |
|---|---|
| URL | https://ododex.com/es/gasolineras |
| Repositorio | `github.com/jbermejo14/gasolineras`; rama `feature/seo-programatico-nextjs` |
| Worker | `ododex-gasolineras` |
| Ficheros | ~16 296 (~1 GB) |
| Pruebas | 174 |
| Datos | API REST de precios de carburantes del MITECO (Geoportal), unas 12 000 estaciones |

**Qué ofrece:**
- precio de cada carburante hoy en cada gasolinera;
- páginas por provincia y municipio;
- ficha por estación con su histórico.

**Cómo se construye:**
- `scripts/preparar-datos.ts` descarga MITECO **una sola vez** a `data/cache/miteco-snapshot.json` y genera `public/datos/estaciones.json`. Antes, cada worker de compilación de Next lo descargaba por su cuenta.
- `src/lib/mitecoSnapshot.ts` (`getMitecoData`) lee la instantánea durante la compilación.
- Las fichas de gasolinera (`gasolinera/*`) y de municipio (`provincia/*/*`) son solo HTML; los enlaces van con `InternalLink`.
- El histórico de estaciones sale de `public/historico-estaciones` (572 ficheros), generado con `npm run historico`.

**Actualización diaria:** el titular hace doble clic en el acceso directo del escritorio **"Actualizar gasolineras"**, que apunta a `ododex-sitio/Actualizar gasolineras.bat`. Este ejecuta `npm run actualizar:gasolineras`: descarga MITECO, compila gasolineras y después electrico-vs-gasolina (que toma de ella las medias de precio), despliega sus dos Workers y espera una tecla. Tarda unos 10-12 minutos.

**Particularidades:**
- Hay un fichero sin commitear, probablemente `tsconfig.tsbuildinfo`, que es inocuo.
- Cada despliegue sube ~1 GB; wrangler solo sube los ficheros cambiados (por hash), pero cambian casi todas las páginas de precio.

---

## es-itv — /es/itv

| | |
|---|---|
| URL | https://ododex.com/es/itv |
| Repositorio | local `es-itv` (rama `main`); sin remoto en GitHub todavía |
| Worker | `ododex-itv` |
| Ficheros | ~3 050 (~600 páginas; 363 en el sitemap) |
| Pruebas | 394 |
| Datos | Centros de OpenStreetMap (ODbL, 373 válidos); periodicidad del RD 920/2017 (`docs/normativa.md`); tarifas por comunidad en `data/tariffs.json` (`docs/tarifas.md`, con fuente y confianza por comunidad) |

**Qué ofrece:**
- periodicidad de 21 tipos de vehículo (furgoneta mixta, VTC, camper, etc.) con línea de tiempo por edades, matriz vehículo × edad y "primera ITV" por año (la calculadora se quitó el 20/11/2026 a petición del titular);
- mapa OpenStreetMap con todos los centros y botón "ITV más cercana a mí";
- páginas por provincia (52), municipio (38, solo con 2 o más centros) y centro (373), con cercanos, distancias y tarifa de su comunidad;
- periodicidad por vehículo (15) y por año de matriculación (75), tarifas por comunidad (19) y 6 guías de normativa.

**Particularidades:**
- `data/stations.json` se genera a mano con `npm run import-stations` (necesita el `estaciones.json` de gasolineras para ubicar el municipio); la compilación no usa red ni depende de otra web.
- Las tarifas se revisan cada enero; Murcia sin tarifa verificada, Baleares sin tipo de IVA, Madrid precio libre (solo Applus+).
- Instalación en Windows: `npm install --force --cpu=wasm32`.

---

## electrico-vs-gasolina — /es/electrico-vs-gasolina

| | |
|---|---|
| URL | https://ododex.com/es/electrico-vs-gasolina (publicada el 19/11/2026) |
| Repositorio | `github.com/jbermejo14/electrico-vs-gasolina`; rama `main` |
| Worker | `ododex-electrico-vs-gasolina` |
| Ficheros | ~334 |
| Pruebas | 150 |
| Datos | Medias de gasolina 95 y diésel (MITECO, del `estaciones.json` de gasolineras) y tarifas de recarga por operador en `data/charging-prices.json` (recopiladas a mano por el titular, noviembre de 2026, orientativas) |

**Qué ofrece:**
- calculadora de coste por km, por 100 km y por año: combustión frente a eléctrico, con reparto casa/recarga pública, tarifa de casa, operador y potencia de recarga;
- página por provincia (52) con su precio medio, comparación con la media de España y posición en el ranking;
- ranking de provincias, tabla de tarifas por operador y preguntas frecuentes con cifras calculadas.

**Cómo se construye:**
- `npm run build` ejecuta antes `npm run import-fuel`, que lee `../gasolineras/public/datos/estaciones.json` y escribe `data/fuel-prices.json` (fuera de git). Por eso va **después de gasolineras** en `secciones.json`.
- La actualización diaria (`npm run actualizar:gasolineras`) compila y despliega también esta sección, para que las medias sean del mismo día.
- URL de provincia con slug propio (`a-coruna`, `las-palmas`); el enlace a gasolineras usa el slug de MITECO (`coruna-a`).

**Particularidades:**
- RIPREE no publica precios: las tarifas de recarga son datos del titular. Para cambiarlas, editar `data/charging-prices.json` (ver el README del proyecto).
- Instalación en Windows: `npm install --force --cpu=wasm32`.

---

## zbe-map — /es/zbe

| | |
|---|---|
| URL | https://ododex.com/es/zbe |
| Repositorio | GitHub; rama `refactor/zbe-reglas-oficiales-seo` |
| Worker | `ododex-zbe` |
| Ficheros | ~6 621 |
| Pruebas | 146 |
| Datos | `data/zbe-cities.json`, mantenido a mano: 152 ciudades con su ordenanza, fechas y restricciones por etiqueta |

**Qué ofrece:**
- Selector de vehículo: marca, combustible y año. Además, mes para los diésel de 2015 y autonomía eléctrica para los híbridos enchufables, porque la norma de etiquetas lo exige. **No hay vehículo por defecto:** el resultado solo aparece cuando el usuario elige.
- Campo de **matrícula como atajo para el año.** `resolveBadgeFromPlate` en `lib/plate-badge.ts` estima el año por la serie de la matrícula y solo pregunta el combustible si gasolina y diésel darían etiquetas distintas. No se usa ninguna API: no hay ninguna gratuita, y el titular no quiere enlazar a la DGT.
- `/ciudades`: índice de las 152 ciudades agrupadas en 19 comunidades (`canonicalRegion` unifica nombres duplicados).
- Selector de varias ciudades (hasta 4, combobox accesible con ARIA) que muestra información y mapa de cada ZBE.
- Botón "Mi ubicación": `lib/geo.ts` (`nearestZbe`) busca la ZBE más cercana. La posición no sale del navegador.
- `/etiqueta-dgt`: página índice con la calculadora `EtiquetaCalculator` (combustible, año, mes y autonomía, y la etiqueta resultante). Antes el enlace del menú llevaba a un caso fijo (gasolina de 2018).
- Páginas `/[ciudad]` y `/[ciudad]/[etiqueta]`.

**Particularidades:**
- Sin API: toda la lógica corre en el navegador.
- Mapas con teselas OSM y Esri. Se quitaron los botones de GeoJSON y las ubicaciones fijas de Zaragoza y Huesca.
- Los bloques de afiliado (tasación, seguros...) están **ocultos** mientras no haya un `NEXT_PUBLIC_AFFILIATE_*_TAG`.
- Prisma sigue en el proyecto solo para scripts antiguos; la web no lo usa.
- **Una prueba falla si una ciudad lleva más de 120 días sin verificarse** (`lastVerified` en `zbe-cities.json`). Es intencionado: obliga a revisar las ordenanzas. Si falla, hay que verificar esas ciudades y actualizar la fecha, no desactivar la prueba.

---

## charger-map — /es/puntos-recarga

| | |
|---|---|
| URL | https://ododex.com/es/puntos-recarga |
| Repositorio | GitHub; rama `feature/nextjs-migration` |
| Worker | `ododex-puntos-recarga` |
| Ficheros | ~15 643 |
| Pruebas | 90 |
| Datos | Censo RIPREE del MITECO: 12 114 puntos, 2 120 municipios, 51 provincias y 160 operadores |

**Qué ofrece:**
- mapa nacional con clustering;
- explorador por provincia en la portada;
- páginas por provincia, municipio, operador y punto;
- calculadora de recarga (`/calculadora`).

**Cómo se construye:**
- `scripts/preparar-datos.ts` genera `public/datos/mapa.json` (1,31 MB, formato compacto con tablas `operadores` y `provincias` y puntos `{i,s,la,ln,p,o,v}`) y `public/datos/provincias/<slug>.json`.
- Las fichas de punto y de municipio son solo HTML.

**Particularidades:**
- `globals.css` lleva `@import "tailwindcss" source("../"); @source not "../data";`. **Sin esa exclusión Tailwind se queda sin memoria**, porque escanea los JSON de datos.
- Unos 4 000 puntos daban 404 porque su id tenía mayúsculas; se resolvió con un índice por slug.
- El contenedor del mapa de `HomeExplorer` no debe llevar `flex-1` junto a una altura explícita (salía con 0 px).

**Actualizar datos:** `npm run import-chargers` en `charger-map` y después `npm run build -- --solo /es/puntos-recarga` y `npm run deploy -- --solo /es/puntos-recarga` en `ododex-sitio`.

---

## recalls-web — /es/llamadas-revision y /en/recalls

| | |
|---|---|
| URLs | https://ododex.com/es/llamadas-revision y https://ododex.com/en/recalls |
| Repositorio | GitHub; rama `feature/nextjs-migration` |
| Workers | `ododex-llamadas-revision` (es) y `ododex-recalls` (en) |
| Ficheros | ~14 733 por idioma |
| Pruebas | 69 |
| Datos | Safety Gate de la UE (alertas de vehículos), XML descargado a mano |

**Qué ofrece:** las campañas de llamada a revisión de coches y motos, por marca, por modelo y por campaña.

**Cómo se construye:**
- Se compila dos veces con `RECALLS_LANG`: `build:es` genera `out-es` y `build:en` genera `out-en`. En `secciones.json` son dos secciones con `entorno`, `exportacion` y `scriptBuild`.
- La versión inglesa no sale en la portada (`enPortada: false`).
- Las fichas de campaña y de modelo son solo HTML.

**Particularidades:**
- `cleanSourceText` quita el prefijo "null " que traen 1 734 descripciones de la fuente.
- Los textos de riesgo se muestran en su idioma original a propósito: no se traducen, para no inventar.

**Actualizar datos:**
1. Descargar el XML de Safety Gate a mano desde su web.
2. Ejecutar `npm run import` en `recalls-web` (ver su README para la ruta del fichero).
3. Recompilar y desplegar las dos secciones.

---

## zaratram-live — /es/tranvia-zaragoza

| | |
|---|---|
| URL | https://ododex.com/es/tranvia-zaragoza (retirada el 26/11/2026; responde 410) |
| Repositorio | local `zaratram-live` (rama `master`); sin remoto en GitHub todavía |
| Worker | `ododex-tranvia-zaragoza` (con código: proxy `/api/tram/{andén}` → DNDzgz) |
| Ficheros | ~40 |
| Pruebas | ~190 (más las del Worker en ododex-sitio) |
| Datos | Paradas, trazados y horario del GTFS oficial del tranvía (Avanza / Tranvías de Zaragoza, vía NAP y Mobility Database `mdb-2801`) en `public/datos/linea1.json`; tiempo real de DNDzgz (no oficial) por el Worker |

**Qué ofrece:**
- mapa a pantalla completa con las 32 paradas (14 de un solo sentido) y los dos trazados;
- próximos tranvías por sentido, con el origen del dato (tiempo real u horario programado);
- parada más cercana con geolocalización y semáforo de salida sobre la parada favorita;
- auto-refresco cada 30 s.

**Particularidades:**
- La API municipal `parada-tranvia.json` responde vacía desde noviembre de 2026; no se usa.
- El GTFS cargado vale **hasta el 31/12/2026**: reimportar antes con `npm run import:gtfs` (descarga de Mobility Database) y recompilar. Sin horario vigente la web avisa y solo muestra tiempo real.
- Estética oscura propia (pizarra y rojo tranvía), sin tema claro: excepción aprobada por el titular.
- Instalación en Windows: `npm install --force --cpu=wasm32 --os=win32` y copiar `lightningcss-win32-x64-msvc` de otra web.

---

## vehicle-stats — sin publicar

- **Repositorio:** GitHub, rama `feature/ssg-microdatos-dgt`, Next 16. Todo subido.
- **Qué es:** estadísticas del parque y de las matriculaciones a partir de los microdatos MATRABA de la DGT, con generación estática.
- **Para publicarla:**
  - hay que quitar 2 rutas API;
  - hay que aplicar el patrón común (basePath, marca, legales, AdSlot).
- **Interés:** monetización baja (tráfico informativo), pero aporta autoridad y enlaces internos.

## uk-petrostation — sin publicar

- **Repositorio:** GitHub, rama `main`, Next 14. Todo subido.
- **Qué es:** gasolineras de Reino Unido.
- **Bloqueo:** no tiene datos reales. Solo hay una instantánea de 854 estaciones sin licencia clara, y el importador de "Fuel Finder" (el esquema oficial de precios del Gobierno británico) nunca se ha ejecutado.
- **Para publicarla:** hay que migrar a Next 16 y aplicar el patrón común.

## uk-ulez-map — sin publicar

- **Repositorio:** GitHub, rama `main`, Next 14. Todo subido.
- **Qué es:** comprobador de la ULEZ de Londres por matrícula.
- **Bloqueo:** necesita una clave de la API DVLA VES y un **servidor** para no exponerla. Eso choca con el modelo estático y gratuito.
- **Alternativa:** sin matrícula, un selector de combustible y año como en ZBE.
- **Idioma:** la interfaz está en inglés.


## es-autoescuelas — `/es/autoescuelas`

- Repositorio: `github.com/jbermejo14/jbermejo14-es-autoescuelas`; rama `main`.
- Publicada el 2/12/2026. Porcentaje de aprobados por autoescuela, provincia y centro de examen con los microdatos mensuales de la DGT (últimos 12 meses publicados).
- Worker `ododex-autoescuelas`; páginas `autoescuela/*` solo HTML (`paginasSoloHtml`) para no superar 20 000 ficheros.
- Actualización mensual: en el proyecto, `npm run build-data` y `npm run build-index`; después `node scripts/construir.mjs --solo /es/autoescuelas` y `node scripts/desplegar.mjs --solo /es/autoescuelas`.
- El pie de las demás webs españolas la incluye desde `config/red-enlaces.json` (2/12/2026); aparecerá en cada web al recompilarla.
