# 19. Auditoría Search Console (01/01/2027) y Plan de Acción para Ododex

Documento preparado a partir de los exports reales de **Google Search Console de `ododex.com`** (`2026-11-17` a `2026-12-30`) y del estado real del repositorio `ododex-sitio` a **`2027-01-01`**.  
Objetivo: servir de **briefing técnico y hoja de ruta directa** para la IA/equipo que mantiene Ododex.

---

## 1. Qué ha pasado en Google Search Console (datos reales)

### 1.1. Rendimiento (últimos 28 días: `2026-12-03` – `2026-12-30`)
* **Métricas globales del periodo:**
  * **Móviles:** `92` clics, `14.207` impresiones, CTR `0,65 %`, posición media **`17,05`**.
  * **Ordenador:** `31` clics, `15.585` impresiones, CTR `0,20 %`, posición media `50,5`.
  * **Tablet:** `4` clics, `229` impresiones, CTR `1,75 %`.
  * **Países principales:** España (`103` clics / `19.171` imp, pos. `28,29`) y Francia (`13` clics / `8.469` imp, pos. `49,18`).
* **Curva diaria exacta (el dato crítico):**
  * `2026-12-01` (en Cobertura): pico de **`7.041` impresiones/día**.
  * `2026-12-03`: **`40` clics / `5.667` imp** (pos. `27,3`).
  * `2026-12-04`: `25` clics / `6.088` imp.
  * `2026-12-08` (**inicio del *Google December 2026 Spam Update***): `7` clics / `1.667` imp.
  * `2026-12-09` → `2026-12-14`: caída en escalera **`1.496 → 1.170 → 939 → 724 → 553 → 102`**.
  * `2026-12-15` → `2026-12-30`: **`0–9` impresiones/día** (`4, 4, 2, 7, 9, 3, 4, 1, 2, 0, 1, 1, 3, 7, 2, 4`).

### 1.2. Cobertura e Indexación (corte `2026-12-28`)
* **Páginas indexadas:** **`18.554`** (no fueron desindexadas; siguen en el índice).
* **Páginas sin indexar:** **`5.241`**, desglosadas en:
  * **`1.888`** — *No se ha encontrado (404)* (**Estado: `Error`**)
  * **`1.386`** — *Excluida por una etiqueta "noindex"*
  * **`1.340`** — *Página con redirección*
  * **`621`** — *Página alternativa con etiqueta canónica adecuada*
  * **`6`** — *Rastreada: actualmente sin indexar*

### 1.3. Tracción por sección (sobre el top 1.000 de `Páginas.csv`: `128` clics / `22.964` imp)
| Sección | URLs en Top 1000 | Clics | Impresiones | CTR | Observación |
|---|---:|---:|---:|---:|---|
| `/es/zbe` | 193 | **44** | 4.071 | 1,08 % | Líder en clics (`portugalete` pos. `3,05`, `cadiz` `9,53`, `ciudad-real` `7,6`) |
| `/es/multas` | 48 | **15** | 689 | **2,18 %** | Carreteras en Top 5–10 (`a-138` pos. `5,16`, `gr-30` pos. `9,55`) |
| `/es/itv` | 212 | 13 | **5.427** | **0,24 %** | La consulta `"itv"` suma `897` imp en pos. `10,27` con `0` clics (CTR mejorable) |
| `/es/gasolineras` | 139 | 13 | 2.838 | 0,46 % | Funcionan bien `historico/marca/*` e `historico/comunidad/*` |
| `/es/puntos-recarga` | 86 | 13 | 1.022 | 1,27 % | — |
| `/fr/peages` | 57 | 6 | 3.578 | 0,17 % | Mucha impresión, CTR muy bajo |
| `/es/autoescuelas` | 78 | 6 | 1.198 | 0,50 % | Buena tracción inicial |
| `/en/recalls` | 19 | 6 | 224 | 2,68 % | Residual fuera del foco ES/FR |
| `/es/llamadas-revision` | 6 | 5 | 24 | 20,83 % | — |
| `/fr/prix-carburants` | 93 | 4 | 1.258 | 0,32 % | — |
| `/fr/radars` | 23 | 3 | 298 | 1,01 % | — |

---

## 2. Diagnóstico: por qué ocurrió el parón

1. **Coincidencia exacta con el *December 2026 Spam Update* (`2026-12-08` – `2026-12-09`):**
   * Google desplegó ese update enfocándose en *Scaled Content Abuse* (miles de páginas programáticas de plantilla por ubicación/ficha en dominios sin autoridad externa).
   * `ododex.com` (lanzada a finales de noviembre) había indexado **`18.554` páginas** en apenas 2 semanas con cero *backlinks* externos. Además, su web hermana `vivedex.com` sufrió exactamente el mismo corte el `2026-12-09`.
2. **Lastre técnico interno agravado (`1.888` errores 404):**
   * Tener **`1.888` páginas en estado `Error` (404)** junto a `1.340` redirecciones y `621` canónicas alternativas frente a `18.554` páginas indexadas de plantilla empeora mucho las señales de calidad técnica del dominio.

---

## 3. Plan de acción técnico para la IA de Ododex (por orden de prioridad)

### Prioridad 0 (Crítico — Hacer antes de cualquier otra cosa)

#### 1. Auditar y resolver los `1.888` errores 404
* **Qué comprobar:**
  * Revisar qué rutas nuevas o antiguas están provocando esos 1.888 errores 404 (p. ej. enlaces sin `basePath` extraídos por Googlebot de los payloads RSC de Next.js en secciones nuevas que aún no tengan regla en `config/redirecciones.json`, o rutas de secciones retiradas/renombradas).
  * Confirmar que `/centros/*`, `/autoescuela/*`, `/centro-examen/*`, `/voiture/*`, `/ville/*`, etc. redirigen `301` correctamente en `dist/_redirects` y que las rutas retiradas (`/es/zaragoza-bus/*`, `/es/tranvia-zaragoza/*`) devuelven **`410 Gone`** limpio desde `workers/retiradas.mjs`.
  * Si hace falta saber el patrón exacto, pedir al titular que exporte de GSC → *Páginas* → *No se ha encontrado (404)* la muestra de URLs con error.

#### 2. Podar la huella indexable masiva (pasar de `18.554` páginas a ~2.000–3.500 páginas fuertes)
Un dominio de ~1 mes de vida con `18.554` páginas indexadas de ficha repetitiva difícilmente saldrá de un filtro de *Scaled Content* (y también dificulta aprobar AdSense). Conviene aplicar una poda selectiva **manteniendo `noindex, follow` (y sacándolas del `sitemap.xml`)** en las familias masivas de menor valor diferencial:
* **`/en/recalls`:** poner `noindex, follow` y retirar `/en/recalls/sitemap.xml` de `robots.txt` (duplica miles de URLs en inglés fuera de los mercados principales ES y FR).
* **Fichas individuales masivas de gasolineras (`/es/gasolineras/gasolinera/*` y `/fr/prix-carburants/station/*`):** valorar seriamente pasarlas a `noindex, follow` y excluirlas de sus sitemaps, manteniendo indexadas las páginas de **provincia, municipio, marca, históricos diarios/mensuales y portada**.
* **Fichas vacías o repetitivas** de `/es/autoescuelas/autoescuela/*` o `/es/itv/centro/*` que no aporten datos completos: mantener el criterio estricto de `noindex, follow` + fuera del sitemap cuando no tengan contenido diferencial suficiente.
* **Regla de oro:** todo lo que lleve `noindex` debe quedar **fuera de su `sitemap.xml`**; nunca enviar `noindex` dentro de un sitemap.

---

### Prioridad 1 (Esta semana — Higiene SEO y cambio de año `2027`)

#### 3. Quitar o marcar `rel="nofollow"` en los enlaces cruzados recientes hacia `vivedex.com`
* En los commits `4940d86` y `a76ce5b` (`2026-12-31`) se añadieron enlaces hacia `vivedex.com` en `raiz/index.html`, `raiz/sobre-nosotros.html`, `raiz/fr/index.html` y `raiz/fr/a-propos.html` (y Vivedex enlaza de vuelta a Ododex).
* Como **ambos dominios** están ahora mismo bajo el efecto del *Spam Update* de diciembre y pendientes de AdSense, evitaría enlaces recíprocos directos en portadas y *sobre nosotros* entre sitios del mismo titular (quitarlos temporalmente o marcarlos `rel="nofollow"` hasta que ambos tengan tráfico consolidado y AdSense aprobado).

#### 4. Actualizar normativa y textos a **`2027`**
Hoy es **`2027-01-01`** y varias piezas siguen mostrando **2026**:
* **`/fr/malus-ecologique`:** revisar y actualizar el baremo CO₂ y *malus au poids* vigente en Francia desde el **1 de enero de 2027** (actualmente `config/secciones.json` dice `2026`).
* **`/es/valor-venal`:** revisar órdenes de precios medios de Hacienda para **2027** y actualizar textos/títulos (`2026` → `2027` cuando proceda).
* **`/es/itv`, `/es/impuestos`, `/fr/carte-grise`, `/fr/permis-points`, `/fr/bareme-kilometrique`:** revisar si hay nuevas tarifas o tablas oficiales para 2027 y actualizar fechas visibles YMYL.

#### 5. Congelar la creación de nuevas secciones durante 60 días y optimizar las ganadoras
* Ya hay **24 secciones publicadas**. No añadir más webs ni repositorios hasta recuperar impresiones y aprobar AdSense.
* Priorizar mejoras de CTR y contenido en las que ya demostraron demanda en GSC:
  1. **`/es/itv`:** mejorar *title/meta* orientados a **precio, cita previa y horario** (tenía `897` imp en `"itv"` en pos. `10,27` con `0` clics).
  2. **`/fr/peages`:** enriquecer trayectos y optimizar *flux libre* (`3.578` imp, `0,17 %` CTR).
  3. **`/fr/controle-technique`:** optimizar páginas por ciudad/departamento y enlazado interno (`507` imp en top URLs).

---

### Prioridad 2 (Operación, AdSense y Monetización)

* **Frescura de `/es/gasolineras`:** tras desactivar el cron en GitHub (`fcd6e5f`) por bloqueo de MITECO a IPs de Azure US, vigilar que la ejecución local diaria (`Actualizar gasolineras.bat`) no deje fallar `vigilar:frescura` (>36 h).
* **Pendientes de infraestructura del titular (`docs/06`):**
  * Confirmar en Cloudflare **Always Use HTTPS** + redirección `www` → `ododex.com`.
  * Activar **Cloudflare Web Analytics** (gratis, sin cookies).
  * Configurar el **mensaje de consentimiento TCF en AdSense** para Europa antes de reenviar revisión.
* **Afiliación prioritaria tras recuperar tracción:** `carVertical` (`/es/matricula`, `/es/impuestos`, `/es/valor-venal`), *stages* (`/fr/permis-points`), tramitación (`/fr/carte-grise`), tasación (`/es/zbe`).
* **Tráfico externo (redes sociales):** usar [docs/18-guia-estilo-redes-sociales.md](18-guia-estilo-redes-sociales.md) para lanzar contenido práctico (*ZBE, multas/radares, año por matrícula, gasolina más barata*) que aporte tráfico directo, búsquedas de marca `"ododex"` y menciones reales fuera de Google.

---

### Checklist de verificación antes de dar por cerrada la intervención
- [ ] Exportadas y analizadas las `1.888` URLs 404 en Search Console; añadidas redirecciones `301` o `410` faltantes y validada corrección.
- [ ] `noindex, follow` + exclusión de sitemap aplicados en `/en/recalls` y en fichas individuales repetitivas de gasolineras/estaciones sin valor diferencial.
- [ ] Retirados o marcados `rel="nofollow"` los enlaces recíprocos recientes hacia `vivedex.com` hasta consolidar ambos dominios.
- [ ] Revisadas y actualizadas a **2027** las calculadoras fiscales clave (`/fr/malus-ecologique`, `/es/valor-venal`, `/es/itv`, etc.).
- [ ] Reenviados los sitemaps actualizados en Search Console e inspeccionadas 4–5 URLs principales (`/`, `/es/zbe`, `/es/itv`, `/es/multas`, `/fr/carte-grise`).
