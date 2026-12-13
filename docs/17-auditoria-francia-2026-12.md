# 17. Auditoría de Francia — Datos, Diseño, SEO y Potencial (06/12/2026)

Auditoría completa de las **10 webs de Francia (`/fr/...`)** de Ododex tras las mejoras y nuevos lanzamientos de diciembre de 2026.

---

## 1. Estado global de Francia (GSC + Arquitectura)
- **Google Search Console (17/11 – 05/12/2026):** **14 clics** y **8.762 impresiones** (CTR 0,16%, posición media 37,02).
- **Diseño y marca:** las 10 webs comparten diseño unificado en `globals.css` (modo claro/oscuro automático, tipografía limpia, bloques `AdSlot` con reserva anti-CLS, pie `FooterReseau` con enlaces internos entre secciones francesas, `og:image` propio y `config/titular.json` configurado).

---

## 2. Evaluación web a web (Francia)

| Web | Nota | Datos y veracidad | SEO y estado actual | Potencial de negocio |
|---|---:|---|---|---|
| **`/fr/carte-grise`** | **9,0/10** | Tarifas regionales 2026 + regla −50% >10 años + exención eléctricos | `HOME_DESCRIPTION` ajustada (≤160), `WebApplication` + `FAQPage` + `BreadcrumbList` JSON-LD y fecha YMYL visible. Desplegada | **Muy alto** (afiliación tramitación 15–30 € + 248 imp iniciales) |
| **`/fr/permis-points`** | **9,0/10** | Baremo Code de la route 2026 (délit ≥50 km/h, 0 pt <5 km/h, 48N) | Fecha YMYL visible, 100+ fichas departamentales de *stages*. Desplegada | **Muy alto** (afiliación *stages* 20–45 €/reserva) |
| **`/fr/bareme-kilometrique`** | **9,0/10** | Baremo oficial BOFIP + +20% eléctrico | `WebApplication` + `FAQPage` JSON-LD, 65 páginas por potencia y fecha YMYL visible | **Alto** (pico masivo en primavera durante la declaración de la renta) |
| **`/fr/radars`** | **8,5/10** | Baremo vitesse 2026 (délit ≥50 km/h corregido) y radares por departamento | Fecha YMYL visible, `FAQPage` JSON-LD, 101 departamentos | **Alto** (695 imp en GSC; buen CTR potencial en multas/radares) |
| **`/fr/controle-technique`** | **8,5/10** | Precios oficiales DGCCRF (>6.100 centres, 538 villes) | Título optimizado para `controle technique prix` (`Contrôle technique prix 2026 : dès 45 € et date`) + fecha visible | **Muy alto** (**2.146 imp** en GSC, gran margen al subir de pos. 23–35 a Top 10) |
| **`/fr/prix-carburants`** | **8,5/10** | Flujo oficial diario `data.economie.gouv.fr` + histórico desde 2016 | `sitemap.ts` usa fecha real `data.updatedAt` y enlaza a otras webs FR (`FooterReseau`) | **Alto en volumen** (1.369 imp, 8 clics; base de autoridad en Francia) |
| **`/fr/malus-ecologique`** *(nueva)* | **9,0/10** | Baremo WLTP 2026 (108–192 g/km, techo 80.000 €) + malus poids ≥1.500 kg + décote import −10%/año | Título/descripción optimizados, tabla WLTP, `WebApplication` + `FAQPage` JSON-LD. Desplegada | **Muy alto** (complemento directo de `carte-grise`, CPC alto) |
| **`/fr/plaque-immatriculation`** *(nueva)* | **9,0/10** | Cronología SIV (2009–2026) + FNI por departamento + Crit'Air + CT | Título/descripción optimizados, tabla SIV completa, enlaces a ZFE/CT/Carte Grise. Desplegada | **Alto** (volumen orgánico constante + afiliación historial) |
| **`/fr/peages`** | **8,0/10** | Baremo 2026 y guía *flux libre* (A13, A14, A79) | Título principal y guía *flux libre* optimizados para `péage flux libre payer en ligne` + fecha visible. Desplegada | **Medio-Alto** (**3.879 imp** en GSC; objetivo subir CTR del 0,10%) |
| **`/fr/zfe`** | **8,0/10** | **GeoJSON oficial importado** (`aires.geojson`, 35 features, `AIRES_DATA_IS_SAMPLE = false`) | Indexable (`sampleDataRobots(false)`), `WebApplication` JSON-LD y `og:image`. Desplegada con `titular.json` | **Medio** (complemento de `plaque-immatriculation` para consultas Crit'Air) |

---

## 3. Siguientes palancas para Francia
1. **Afiliación prioritaria:** activar enlaces de *stages* en `/fr/permis-points` y de tramitación en `/fr/carte-grise` (mayor retorno inmediato que AdSense).
2. **Importar GeoJSON oficial en `/fr/zfe`** cuando se quiera indexar esa sección; mientras tanto, mantener su `noindex`.
3. **Publicar el Worker principal `ododex`** (cuando esté `es-itv`) para que `/fr/`, `/fr/a-propos`, `/fr/contact` y `robots.txt` queden activos en producción con las 10 webs francesas enlazadas.
