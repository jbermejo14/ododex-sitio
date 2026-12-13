# 16. Análisis de negocio y cartera de webs Ododex (06/12/2026)

Análisis estratégico de negocio de toda la red **Ododex** (`https://ododex.com`) tras los despliegues de diciembre de 2026 (incluidas las nuevas `/es/renting-vs-compra` y `/es/valor-venal`) y con los datos reales de **Google Search Console** (123 clics y 31.474 impresiones entre el 17/11 y el 05/12/2026).

---

## 1. Diagnóstico del modelo de negocio actual

### 1.1. La tesis que sí funciona
Ododex combina dos motores complementarios:
1. **Captación masiva de tráfico recurrente (volumen y autoridad de dominio):** carburantes (`/es/gasolineras`, `/fr/prix-carburants`), ZBE (`/es/zbe`) e ITV (`/es/itv`). Tienen RPM publicitario moderado (2–6 €), pero generan recurrencia, enlaces naturales y señales de uso diario.
2. **Intención transaccional y trámites de alto valor (monetización):** `/es/multas`, `/es/impuestos`, `/es/renting-vs-compra`, `/es/valor-venal`, `/fr/carte-grise`, `/fr/permis-points`, `/fr/controle-technique`. Aquí pujan aseguradoras, despachos de recursos, bancos/renting, gestorías y plataformas de tasación (RPM potencial de 7–20 € + afiliación de 15–45 € por conversión).

### 1.2. El principal riesgo de negocio hoy
- **Dependencia de una única cuenta de AdSense sin afiliación activa:** mientras AdSense siga pendiente de aprobación, toda la red factura **0 €**. Peor aún: cuando se apruebe, depender al 100% de AdSense significa ganar ~2–6 €/1.000 visitas en carburantes cuando una sola conversión de afiliación (*stage* de puntos en Francia, *carte grise* o informe `carVertical`) equivale a **5.000–10.000 páginas vistas de AdSense**.
- **Desequilibrio entre coste de mantenimiento/indexación y retorno:** algunas secciones consumen miles de URLs de *crawl budget* (y riesgo de *thin content* ante Google/AdSense) con demanda muy baja o sin vía clara de monetización.

---

## 2. Evaluación de la cartera: qué convence, qué NO convence y qué mejorar

### 2.1. Joyas de la corona (invertir fuerte)
| Web | Por qué funciona en negocio | Datos GSC (28d) | Siguiente palanca |
|---|---|---|---|
| **`/es/itv`** | Demanda gigantesca y constante en España todo el año | **8.871 imp / 20 clics** (líder de visibilidad) | **Recuperar repo `es-itv`**, subir CTR (hoy 0,23%) y cruzar con seguros/pre-ITV |
| **`/es/zbe`** | Problema regulatorio urgente para millones de conductores | **23 clics / 2.920 imp** (líder en clics) | Afiliación de tasación/venta (`compramostucoche`) para coches sin etiqueta |
| **`/es/multas`** | Mayor RPM potencial de España (abogados + seguros) | **21 clics / 1.120 imp (CTR 1,88%)** | Enriquecer páginas de carreteras (~150 palabras) y activar afiliación legal/seguros |
| **`/es/gasolineras`** | Tráfico diario recurrente y base de autoridad | 16 clics / 3.144 imp | Automatizar build diario con GitHub Actions |
| **`/es/impuestos`** | Intención directa de compra de coche de segunda mano | 1 clic / 66 imp (arrastraba fallo canonical) | Bloque `carVertical` + gestorías de transferencia junto al resultado de ITP |
| **`/es/renting-vs-compra`** *(nueva)* | CPC altísimo (renting, financiación, concesionarios) con 1 sola URL | Recién publicada | Añadir comparativa de renting/financiación con afiliados cuando haya tráfico |
| **`/es/valor-venal`** *(nueva)* | Alta intención en siniestros, seguros, herencias y compraventa | Recién desplegada | Enlazar desde `/es/impuestos` y añadir bloque de seguros/tasación |

### 2.2. Webs que NO me convencen (y qué haría con ellas)

1. **`/en/recalls` (`recalls-web` en inglés) — No convence como prioridad**
   - **Por qué:** duplica exactamente las 11.400 URLs de `/es/llamadas-revision` en un dominio (`.com`) cuya marca, portada y autoridad están orientadas a España y Francia. Aunque ha captado 11 clics en GSC (`ducati recalls`), compite en inglés contra medios globales gigantes (NHTSA, VOSA/DVSA, prensa británica/estadounidense) y añade ~11.400 URLs a la huella del dominio.
   - **Qué haría:** mantenerla sin promocionar en portada (como ya está) y, si en 90 días no genera tráfico rentable, retirarla o moverla solo si se abre `/uk/`.

2. **`/es/puntos-recarga` (`charger-map`) — Negocio flojo frente a su peso**
   - **Por qué:** 14.447 URLs para un parque eléctrico aún minoritario en España, donde la mayoría de usuarios busca cargadores directamente en Google Maps, Electromaps o la app de su operador. Además, el HTML de portada pesa ~411 KB.
   - **Qué haría:** mantener el `noindex, follow` que acabamos de desplegar en las 12.114 fichas `/punto/*` y centrar el SEO solo en páginas de provincia, municipio, operador y calculadora de coste/tiempo.

3. **`/es/electrico-vs-gasolina` — Demasiado nicho y sin tracción aún**
   - **Por qué:** en GSC suma **0 clics y 15 impresiones**. Es una buena herramienta de apoyo, pero como web independiente tiene poca búsqueda directa frente a «gasolineras cerca» o «precio luz hoy».
   - **Qué haría:** no invertir más tiempo en desarrollarla por separado; usarla como calculadora enlazada desde `/es/gasolineras`, `/es/puntos-recarga` y `/es/renting-vs-compra`.

4. **`/fr/zfe` (11 páginas) y `/fr/peages` (51 páginas, 3.879 imp / 4 clics)**
   - **`/fr/peages`** tiene impresiones fuertes (3.879 imp), pero un CTR bajísimo (0,10%) porque sus fichas de autopista (~210 palabras) y solo 26 trayectos son demasiado breves frente a `autoroutes.fr`, `Mappy` o `ViaMichelin`.
   - **`/fr/zfe`** solo tiene 11 páginas y 29 impresiones: en Francia el tema ZFE es mucho más volátil políticamente (debates de supresión/flexibilización) que en España.
   - **Qué haría:** no ampliar `/fr/zfe` hasta estabilizar normativa; en `/fr/peages`, mejorar *titles/meta* centrados en *tarif péage* y *flux libre A13/A14* (que ya aparece en consultas de GSC: `péage flux libre payer en ligne`).

5. **`/es/zaragoza-bus` y `/es/tranvia-zaragoza` (retiradas)**
   - Decisión correcta al retirarlas: transporte urbano local tiene RPM muy bajo (1–3 €) y cero escalabilidad nacional.

---

### 2.3. Cuáles mejoraría primero (mayor retorno por hora)

1. **`/es/itv` (España):**
   - Tiene **8.871 impresiones/mes** con un **CTR del 0,23%**. Subir ese CTR al 2% mediante mejores títulos («Precio ITV en [Comunidad] 2026 y cita previa») y datos completos de centros (horarios, teléfono, precios) multiplicaría por 8–10x su tráfico sin necesitar más URLs.
2. **`/fr/controle-technique` y `/fr/carte-grise` (Francia):**
   - En GSC ya tienen **2.146 imp** (`controle technique prix`) y **248 imp** (`prix cheval fiscal 86`), pero con 0–1 clic porque rankean en posición 35–90. Mejorar enlazado interno desde `/fr/prix-carburants` y optimizar páginas por departamento/ciudad las empujará a página 1–2.
3. **`/fr/permis-points` y `/fr/carte-grise` (Afiliación directa):**
   - Activar afiliación de *stages* (+4 puntos, 20–45 €/reserva) y tramitación de *carte grise* (15–30 €/trámite) es la vía más rápida para generar los primeros ingresos reales incluso con poco tráfico.
4. **Worker principal (`ododex`) + Analítica:**
   - Desplegar el Worker principal (en cuanto esté `es-itv`) para publicar la portada `/` sin anuncio, `/fr/a-propos`, `/fr/contact` y el `robots.txt` actualizado.
   - Activar **Cloudflare Web Analytics** en toda la red para medir conversiones reales por página.

---

## 3. Qué más webs añadiría de este nicho

Criterio estricto: **alto RPM o altísimo volumen de búsqueda, datos estables/oficiales (bajo mantenimiento) y pocas URLs de alta calidad** (no repetir catálogos masivos hasta consolidar autoridad).

### España (`/es/...`)
1. **`/es/matricula` — Año, edad y etiqueta ambiental por matrícula**
   - **Negocio:** volumen masivo («de qué año es la matrícula…», «etiqueta coche por matrícula»). Cero coste de mantenimiento (las series DGT ya existen en `zbe-map`).
   - **Monetización:** puente perfecto hacia afiliación de `carVertical` (informe por matrícula), seguros y tasación (`compramostucoche`).
2. **`/es/coste-coche` — Calculadora de gasto anual real de tener coche (TCO)**
   - **Negocio:** 1–3 URLs de altísimo valor editorial que suman gasolina/luz + seguro + IVTM + ITV + mantenimiento + depreciación. Atrae enlaces naturales y encaja con afiliados de seguros y renting.
3. **`/es/ivtm` — Impuesto de circulación (numerito) por ayuntamiento**
   - **Negocio:** picos muy fuertes de búsqueda cada primavera. **Importante:** lanzar primero solo las **50 capitales de provincia y grandes ciudades** (no 8.000 municipios de golpe).
4. **`/es/peajes` — Calculadora de peajes y rutas sin peaje en España**
   - **Negocio:** replica lo que ya genera casi 4.000 impresiones en `/fr/peages`, enfocado en autopistas clave españolas (AP-6, AP-9, AP-68, AP-7 liberada vs tramos de pago, túneles).

### Francia (`/fr/...`)
5. **`/fr/malus-ecologique` — Simulateur Malus écologique & Malus au poids 2026**
   - **Negocio:** complemento directo de `/fr/carte-grise`. En Francia cambia cada 1 de enero (baremo WLTP + peso) y genera búsquedas masivas con CPC muy alto (concesionarios, leasing, importación).
6. **`/fr/bonus-ecologique` — Simulateur Bonus écologique & Prime à la conversion**
   - **Negocio:** calculadora por ingresos fiscales (*RFR*) y vehículo eléctrico/ocasión. Muy buscada y fácil de mantener.

### Reino Unido (`/uk/...`) — Solo tras aprobar AdSense y consolidar ES + FR
7. **`/uk/road-tax` (VED Calculator) y `/uk/number-plate-age`:**
   - Calculadoras de 1–5 URLs basadas en reglas públicas de DVLA/GOV.UK, con RPM en inglés muy superior al mercado español/francés, antes de intentar mapas pesados como gasolineras o ULEZ.

---

## 4. Hoja de ruta recomendada (próximos 60 días)

1. **Semana 1:** Recuperar `es-itv` del otro PC, subirlo a GitHub y desplegar el Worker principal `ododex` (`/` sin anuncio, `/fr/a-propos`, `/fr/contact`, `robots.txt`). Activar Cloudflare Web Analytics.
2. **Semanas 2–3:** Dejar que Search Console re-rastree los sitemaps podados y las nuevas calculadoras (`/es/renting-vs-compra`, `/es/valor-venal`). Reenviar solicitud a **AdSense**.
3. **Semanas 4–6:** Activar **afiliación** en las 4 secciones más rentables (`impuestos` → `carVertical`, `zbe` → `compramostucoche`, `permis-points` → *stages*, `carte-grise` → gestoría).
4. **Semanas 7–8:** Mejorar títulos/fichas de `/es/itv` (8.871 imp/mes) y lanzar **`/es/matricula`** y **`/fr/malus-ecologique`** como siguientes calculadoras ligeras de alto retorno.
