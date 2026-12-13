# 15. Auditoría de España y datos de Google Search Console (05/12/2026)

Auditoría integral de las webs de **España** de Ododex (`https://ododex.com`) cruzando la inspección directa del código fuente y datasets locales con los datos reales exportados de **Google Search Console** el **5 de diciembre de 2026**.

---

## 1. Análisis de Google Search Console (17/11/2026 – 05/12/2026)

### 1.1. Curva de crecimiento y métricas globales (28 días / desde lanzamiento)
- **Totales acumulados:** **123 clics** y **31.474 impresiones** (CTR medio ~0,39%).
- **Despegue diario:**
  - 17/11 – 23/11: 0 impresiones.
  - 24/11: 2 impresiones.
  - 28/11: 7 clics / 1.778 impresiones.
  - 30/11: 22 clics / 6.144 impresiones.
  - 01/12: 20 clics / 7.041 impresiones.
  - 03/12: **40 clics** / 5.667 impresiones (CTR **0,71%**, mejor día).
- **Últimas 24 horas (04/12 16:00 – 05/12 15:00):** **21 clics** y **5.311 impresiones**.

> **Lectura:** El dominio está en pleno despegue orgánico tras apenas 11 días con impresiones reales (desde el 24/11). La tendencia es claramente ascendente.

### 1.2. Dispositivos y países
| Dimensión | Segmento | Clics | Impresiones | CTR | Posición media |
|---|---|---:|---:|---:|---:|
| **Dispositivo** | Móvil | 70 | 17.378 | 0,40% | **18,80** |
| **Dispositivo** | Ordenador | 51 | 13.846 | 0,37% | 41,06 |
| **Dispositivo** | Tablet | 2 | 250 | 0,80% | 22,97 |
| **País** | España | 93 | 18.565 | 0,50% | **23,37** |
| **País** | Francia | 14 | 8.762 | 0,16% | 37,02 |

- **Móvil rinde mucho mejor** que escritorio tanto en posición (18,8 vs 41,1) como en volumen: cualquier mejora de velocidad móvil (LCP) y UX táctil tiene impacto directo.
- **España genera el 75,6% de los clics** del sitio con mejor CTR y mejor posición que Francia.

### 1.3. Rendimiento por sección (top 1.000 URLs de Search Console, 28 días)
| Sección | URLs en top 1.000 | Clics | Impresiones | CTR | Lectura rápida |
|---|---:|---:|---:|---:|---|
| `/es/zbe` | 144 | **23** | 2.920 | 0,79% | **Líder en clics** (y 8 clics / 730 imp en las últimas 24h) |
| `/es/multas` | 70 | **21** | 1.120 | **1,88%** | **Mejor CTR** entre las secciones principales de España |
| `/es/itv` | 266 | **20** | **8.871** | 0,23% | **Líder absoluto en impresiones** (CTR bajo: gran margen de mejora) |
| `/es/gasolineras` | 138 | 16 | 3.144 | 0,51% | Tracción equilibrada entre estaciones e histórico |
| `/en/recalls` | 59 | 11 | 599 | 1,84% | Capta búsquedas de marca/modelo en inglés (`ducati recalls`) |
| `/es/puntos-recarga` | 61 | 9 | 812 | 1,11% | Buen CTR; algunas fichas `/punto/` puntúan en pos. 1-2 |
| `/es/llamadas-revision` | 8 | 3 | 56 | 5,36% | Pocas URLs aún, pero CTR muy alto |
| `/es/zaragoza-bus` | 1 | 2 | 369 | 0,54% | Retirada el 26/11; sigue recibiendo impresiones residuales |
| `/es/impuestos` | 3 | 1 | 66 | 1,52% | Muy pocas impresiones aún (arrastraba canonical a `localhost` hasta el 23/11) |
| `/es/autoescuelas` | 16 (24h) | 1 (24h) | 31 (24h) | 3,23% | Recién empezando a indexarse |
| `/es/electrico-vs-gasolina` | 1 | 0 | 15 | 0,00% | Sin tracción aún |

### 1.4. Hallazgos accionables de Search Console
1. **Oportunidad nº 1 en `/es/itv`:** la consulta `itv` acumula **1.563 impresiones** (posición media 10,26) con **0 clics**, y centros concretos (`itv cim valles`, `itv ferrol`, `itv sopelana`, `itv utrera`) ya generan clics. Mejorar *title/meta* y contenido en fichas de centro multiplicaría el tráfico.
2. **Rutas antiguas sin prefijo aún en índice:** siguen apareciendo `/centro/itv-sopela-w1153710465`, `/centros/madrid`, `/centro/itv-irun-n650036883` y `/autoroute/a62` con impresiones residuales; conviene validar las redirecciones 301 en Search Console.
3. **Fichas de carretera de `/es/multas` funcionan:** `huesca/a-138` (pos. 5), `sevilla/a-8058` (pos. 4,12) y `almeria/a-358` (pos. 3,75) ya están en Top 5 y generan clics reales.
4. **Matiz importante sobre `/es/puntos-recarga`:** aunque pusimos `noindex, follow` en `/punto/*` para proteger la aprobación de AdSense frente a 12.114 fichas programáticas, dos fichas concretas recibieron clics en posición 1–2 (`2024005652-21xp22t3kk4al00131` y `2024001896-e-ba-donbenito-004`). Tras aprobar AdSense, conviene revisar si reindexar selectivamente solo fichas con identificador/operador fuerte.

---

## 2. Evaluación transversal de Diseño y UX (España)

### Lo que está muy bien
- **Sistema visual unificado:** las 8 webs españolas inspeccionadas usan `Next.js 16.4.6` con `globals.css`, soporte automático y manual de **modo claro/oscuro** (`data-theme` + `prefers-color-scheme`), tipografía legible y jerarquía clara sin ruido visual.
- **Mobile-first real:** la ausencia de popups, muros de registro y scripts pesados favorece la experiencia móvil (donde se concentra el mayor volumen de clics y mejores posiciones en GSC).

### Qué mejorar en diseño y experiencia
1. **Navegación de red desde las cabeceras:** al entrar desde Google a una subsección (por ejemplo `/es/zbe/cadiz`), el usuario debe poder volver fácilmente a la portada general de `ododex.com` o saltar a herramientas relacionadas sin bajar hasta el pie de página.
2. **Portada raíz (`/`) y páginas 404:**
   - [raiz/404.html](file:///C:/Users/jpber/Desktop/ododex-sitio/raiz/404.html) está desactualizada (faltan `/es/itv`, `/es/electrico-vs-gasolina` y `/es/autoescuelas`).
   - En [raiz/index.html](file:///C:/Users/jpber/Desktop/ododex-sitio/raiz/index.html) vendría bien agrupar o filtrar las tarjetas por intención (*Comprar coche*, *Repostar/Cargar*, *Multas e ITV*) en lugar de una lista plana única.
3. **Peso HTML en portadas con mapas/catálogos:** algunas portadas embeben datasets en el SSR inicial (411–475 KB), lo que penaliza el parseo en móviles de gama media.
4. **Duplicación de componentes:** `Header`, `Footer`, `AdSlot` y `legal.ts` están copiados en cada repositorio; a medio plazo conviene extraer un paquete compartido o plantilla base.

---

## 3. Auditoría web a web — España

### 3.1. `/es/zbe` — Zonas de Bajas Emisiones (`zbe-map`) · **Nota: 9,0 / 10**
- **Estado:** **No tocar la arquitectura (solo mantener ordenanzas al día).**
- **Qué está bien:**
  - Datos sólidos (`data/atlaszbe/meta.json` con 156 municipios y 123 zonas, actualizado `2026-11-15`) más perímetros oficiales (`malaga.geojson`, `valencia.geojson`, `zaragoza.geojson` y trazado oficial AMB de Barcelona).
  - Ya implementa `isBadgePageNoIndex(city, badge)` en `app/sitemap.ts` para evitar indexar combinaciones vacías en ciudades en tramitación.
  - **Nº 1 en clics en España** en GSC (23 clics en 28d, 8 clics en las últimas 24h; pos. 1 en `ododex.com/es/zbe/portugalete`, pos. 6,38 en Cádiz, pos. 7 en Ciudad Real).
- **Qué mejorar:**
  - Revisar periódicamente las 51 ciudades «en tramitación» a medida que aprueben ordenanzas definitivas.

### 3.2. `/es/impuestos` — Impuestos de Vehículos (`calculadora-impuestos`) · **Nota: 9,0 / 10**
- **Estado:** **No tocar el contenido ni el diseño (solo esperar reindexación y activar afiliación).**
- **Qué está bien:**
  - Datos 2026 verificados con trazabilidad de norma y fecha (`tasas-dgt.json` verificado el `2026-11-17`: 55,70 € transferencia ordinaria, 99,77 € matriculación, más `itp.json`, `iedmt.json`, `depreciacion.json`).
  - Guías por comunidad autónoma extensas (>1.100 palabras) y diseño limpio por pestañas (`HomeTabs`).
  - Ya incluye fecha visible de revisión normativa (`diciembre de 2026`).
- **Qué mejorar:**
  - En GSC solo suma 1 clic / 66 impresiones porque arrastraba el fallo de canonical a `http://localhost:3000` hasta el 23/11. Hay que monitorizar su recuperación en Search Console y añadir bloques de afiliación (informe de historial `carVertical`).

### 3.3. `/es/multas` — Multas y Radares DGT (`multas-dgt`) · **Nota: 8,5 / 10**
- **Qué está bien:**
  - Tabla oficial `SPEED_FINE_TABLE` fiel al Anexo IV del RDL 6/2015 y márgenes metrológicos de la Orden ICT/155/2020; dataset `dgt-radars.json` (365 KB) y mapa Leaflet.
  - **Mejor CTR de las grandes secciones españolas (1,88%)** y fichas de carretera ya en Top 5 (`a-138`, `a-8058`, `a-358`).
  - Fecha visible de revisión normativa ya añadida.
- **Qué mejorar:**
  - Enriquecer las fichas de carretera (~150 palabras según auditorías previas) con resumen de límites del tramo y enlace precargado a la calculadora (`?limite=...`).
  - Limpiar la ruta redundante `/es/multas/multas/<infraccion>` si se planifica redirección 301 limpia.

### 3.4. `/es/autoescuelas` — Aprobados por Autoescuela (`es-autoescuelas`) · **Nota: 8,5 / 10**
- **Estado:** **No tocar de momento (observar evolución en GSC).**
- **Qué está bien:**
  - Datos oficiales DGT de 12 meses (`exams-12m.json`, 10,4 MB) servidos mediante un índice ligero en cliente (`public/search-index.json`, 393 KB) para no inflar el HTML.
  - `sitemap.ts` usa la fecha real del dataset (`loadDataset().generatedAt`), buena práctica SEO.
  - Ya ha empezado a captar sus primeras impresiones y clics en las últimas 24h (31 imp, 1 clic).
- **Qué mejorar:**
  - Vigilar en Search Console qué ratio de fichas individuales `/autoescuela/[slug]` se indexan frente a `/provincia/[slug]` y `/centro-examen/[slug]`.

### 3.5. `/es/gasolineras` — Gasolineras España (`gasolineras`) · **Nota: 8,0 / 10**
- **Qué está bien:**
  - Datos diarios del MITECO + histórico agregado por comunidad y marca (`data/historico/areas/...`); las páginas históricas ya captan clics (`historico/marca/repsol`, `historico/comunidad/cataluna`).
  - Buen diseño de fichas con comparativa de precios y proximidad.
- **Qué mejorar:**
  - Corregir `lastModified: new Date()` en el sitemap para usar la fecha real de actualización de cada estación/histórico.
  - Automatizar la actualización diaria con GitHub Actions para no depender de ejecución manual en Windows.
  - Explotar `config/red-enlaces.json` para cruzar municipios con `/es/puntos-recarga` y `/es/itv`.

### 3.6. `/es/itv` — ITV España (`es-itv`) · **Nota: 7,5 / 10**
- **Qué está bien:**
  - **Es la sección con más impresiones de toda la red (8.871 imp en 28 días)** y 20 clics reales en centros y periodicidad.
- **Qué mejorar (prioridad alta):**
  - **Bloqueo crítico de repositorio:** `es-itv` **no tiene remoto en GitHub** y no está en este equipo; hay que subirlo desde el PC original cuanto antes.
  - **CTR muy bajo (0,23%):** la consulta `itv` tiene 1.563 impresiones en pos. 10,26 con 0 clics. Conviene mejorar *titles/descriptions* orientados a precio, cita y horario, y enriquecer las fichas OSM (~115 palabras, muchas sin operador ni horario según [06-pendientes-y-mejoras.md](file:///C:/Users/jpber/Desktop/ododex-sitio/docs/06-pendientes-y-mejoras.md#L108)).

### 3.7. `/es/puntos-recarga` — Puntos de Recarga (`charger-map`) · **Nota: 7,0 / 10**
- **Qué está bien:**
  - Censo nacional RIPREE (MITECO), páginas útiles por provincia, municipio y operador, y calculadora de tiempo/coste de carga.
  - Ya se ha aplicado `noindex, follow` en las 12.114 fichas `/punto/[slug]` y se han sacado del sitemap para reducir el *thin content*.
- **Qué mejorar:**
  - Aligerar la portada (~411 KB de HTML) cargando los puntos del mapa de forma diferida desde JSON estático.
  - Enriquecer las páginas de municipio con enlace cruzado a gasolineras y ZBE locales.

### 3.8. `/es/llamadas-revision` y `/en/recalls` (`recalls-web`) · **Nota: 7,0 / 10**
- **Qué está bien:**
  - Fuente oficial europea (Safety Gate), `hreflang` bien implementado y buena tracción inicial en marcas/modelos (`ducati recalls`, `kia rio recall`, `mercedes-benz/eqc`).
  - Ya se ha aplicado `noindex, follow` en `/campana/[slug]` y se han sacado del sitemap.
- **Qué mejorar:**
  - Reducir el tamaño del HTML de portada (~475 KB en ES / ~470 KB en EN) paginando o cargando bajo demanda marcas secundarias.
  - Evaluar en 60–90 días si `/en/recalls` compensa mantenerse indexada frente a enfocar todo en español.

### 3.9. `/es/electrico-vs-gasolina` (`electrico-vs-gasolina`) · **Nota: 7,0 / 10**
- **Qué está bien:**
  - Precios de recarga actualizados (`data/charging-prices.json`, `2026-11`) para 13 operadores + tarifas domésticas, combinados con carburantes del MITECO.
- **Qué mejorar:**
  - Sin tracción aún en GSC (0 clics / 15 imp). Las 52 páginas provinciales comparten ~63% de plantilla; necesitan datos diferenciales reales por provincia (posición en el ranking nacional, ahorro anual estimado en esa provincia frente a la media) y mejor enlazado desde `/es/gasolineras` y `/es/puntos-recarga`.

### 3.10. Secciones retiradas (`/es/zaragoza-bus` y `/es/tranvia-zaragoza`)
- Retiradas el 26/11/2026; siguen sumando impresiones residuales en GSC (369 imp y 2 clics en `zaragoza-bus`, 185 imp en `tranvia-zaragoza`). Asegurar que responden `410 Gone` limpio como está previsto en `workers/retiradas.mjs`.

---

## 4. Resumen de prioridades para España

| Prioridad | Acción | Impacto esperado |
|---|---|---|
| **1 (Urgente)** | Publicar los cambios ya hechos (`noindex` en `charger-map` y `recalls-web`, portada `/` sin bloque de anuncio, páginas FR de entidad, fechas YMYL) | Desbloquear aprobación de AdSense y concentrar *crawl budget* |
| **2 (Urgente)** | Subir `es-itv` a GitHub y mejorar *titles/descriptions* + datos de centros | Convertir 8.871 impresiones/mes en cientos de clics |
| **3 (Media)** | Aligerar HTML de portadas (`charger-map`, `recalls-web`) y corregir `lastmod` real en `gasolineras` | Mejorar Core Web Vitals móvil y rastreo diario |
| **4 (Media)** | Actualizar [raiz/404.html](file:///C:/Users/jpber/Desktop/ododex-sitio/raiz/404.html) y añadir navegación rápida en portada `/` | Mejorar UX y retención |
| **5 (No tocar)** | Mantener `zbe-map`, `calculadora-impuestos` y `es-autoescuelas` sin cambios estructurales; solo observar GSC | Evitar romper lo que ya está bien planteado |
