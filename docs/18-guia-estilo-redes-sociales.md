# Guía de estilo visual y de marca Ododex (Web y Redes Sociales)

Documento de referencia listo para copiar en **Canva, Figma, CapCut, Illustrator** o como contexto en prompts de diseño/contenido para redes sociales de **Ododex** (`ododex.com`). Todos los colores, tipografías, radios y logotipos coinciden exactamente con los estilos activos en producción.

---

## 1. Identidad verbal y mensajes clave

- **Nombre:** `Ododex` (en el logotipo se divide visualmente en **`odo`** + **`dex`**).
- **Lema principal (ES):** `Los datos de tu coche, claros.`
- **Lema principal (FR):** `Les données de votre voiture, en clair.`
- **Propuesta de valor (bio / pies de publicación):**
  - *Calculadoras y consultas independientes para quien tiene coche: datos oficiales, gratis y sin registro.*
  - *Multas y radares DGT, gasolina hoy, ZBE, ITV, impuestos y valor venal en `ododex.com`.*
- **Tono de comunicación:**
  - Directo, claro, práctico y basado en cifras reales (sin clickbait vacío).
  - Transparente e independiente: citar siempre la fuente del dato cuando aparezca en la pieza (**DGT, MITECO, BOE, Safety Gate, OpenStreetMap, ayuntamientos**).

---

## 2. Paleta de colores oficial (copiar Hex)

### Modo Oscuro *(recomendado como base principal en Instagram, TikTok, X, YouTube y miniaturas OG)*

| Token CSS | Uso | Color Hex / RGBA | Muestra |
|---|---|---|---|
| `--bg-body` | Fondo principal del lienzo / slide | `#0A0A0A` | Negro carbón profundo |
| `--bg-surface` | Tarjetas, cajas de datos, cabecera | `#141414` | Gris grafito oscuro |
| `--bg-surface-elevated` | Chips, pills, botones secundarios, inputs | `#1C1C1C` | Gris elevado |
| `--border-color` | Bordes de tarjeta y divisores (`1px`) | `#2A2A2A` | Gris borde sutil |
| `--border-hover` | Bordes resaltados / separadores | `#3F3F46` | Zinc oscuro |
| `--text-primary` | Titulares, cifras principales, texto base | `#F5F5F5` | Blanco roto suave |
| `--text-secondary` | Subtítulos, explicaciones, pies y fuentes | `#A3A3A3` | Gris neutro claro |
| `--accent-primary` | **Naranja Ododex** (subtítulos clave, barras, acentos, iconos) | `#FF6B00` | Naranja vivo |
| `--accent-hover` | Naranja secundario / resaltado suave | `#FF8533` | Naranja claro |
| `--accent-subtle` | Fondo suave de avisos o cajas destacadas | `#2A1708` | Marrón naranja oscuro |
| `--accent-border` | Borde de caja destacada naranja | `rgba(255, 107, 0, 0.4)` *(~`#6E3307` en opaco)* | Naranja translúcido |

### Modo Claro *(ideal para infografías editoriales, documentos imprimibles o contraste alto de día)*

| Token CSS | Uso | Color Hex / RGBA | Muestra |
|---|---|---|---|
| `--bg-body` | Fondo principal del lienzo | `#FFFFFF` | Blanco puro |
| `--bg-surface` | Tarjetas y bloques de contenido | `#FAFAFA` | Blanco humo |
| `--bg-surface-elevated` | Pills, etiquetas, cajas elevadas | `#F4F4F5` | Gris muy claro |
| `--border-color` | Bordes de tarjeta (`1px`) | `#E4E4E7` | Gris claro |
| `--border-hover` | Bordes más marcados | `#D4D4D8` | Gris medio claro |
| `--text-primary` | Titulares y texto principal | `#111111` | Negro casi puro |
| `--text-secondary` | Subtítulos y notas secundarias | `#525252` | Gris pizarra |
| `--accent-primary` | **Naranja Ododex accesible** (texto y acentos sobre blanco) | `#C2410C` | Naranja quemado |
| `--accent-hover` | Naranja oscuro (hover) | `#9A3412` | Teja oscuro |
| `--accent-subtle` | Fondo suave de avisos | `#FFF7ED` | Crema naranja |
| `--accent-border` | Borde suave naranja | `#FDBA74` | Melocotón |

### Colores de botones y contraste WCAG AA (regla importante)

- En botones o pastillas con **texto blanco `#FFFFFF`**, el fondo naranja debe ser **`#C2410C`** (no `#FF6B00`, porque el blanco sobre `#FF6B00` pierde legibilidad).
- Si quieres usar **`#FF6B00`** como fondo de pastilla/etiqueta, pon el texto en **`#0A0A0A`** o **`#111111`** en negrita.

### Colores semánticos (para semáforos, ahorros, multas y alertas)

| Significado | En Modo Oscuro (`texto` / `fondo` / `borde`) | En Modo Claro (`texto` / `fondo` / `borde`) | Uso típico en redes |
|---|---|---|---|
| **Positivo / Ahorro / Permitido** | `#4ADE80` / `rgba(74, 222, 128, 0.12)` / `rgba(74, 222, 128, 0.4)` | `#15803D` / `rgba(21, 128, 61, 0.10)` / `rgba(21, 128, 61, 0.4)` | Pronto pago, gasolinera más barata, etiqueta ECO/0, ITV favorable |
| **Negativo / Multa / Restricción** | `#F87171` / `rgba(248, 113, 113, 0.12)` / `rgba(248, 113, 113, 0.4)` | `#B91C1C` / `rgba(185, 28, 28, 0.10)` / `rgba(185, 28, 28, 0.4)` | Pérdida de puntos, prohibición ZBE, ITV desfavorable |
| **Aviso / Precaución** | `#FBBF24` / `rgba(251, 191, 36, 0.12)` / `rgba(251, 191, 36, 0.4)` | `#92400E` / `rgba(146, 64, 14, 0.10)` / `rgba(146, 64, 14, 0.4)` | Condiciones, límites, avisos de fecha o norma |

---

## 3. Tipografía

La web usa dos fuentes gratuitas de **Google Fonts** (disponibles en Canva, Figma, CapCut y Windows):

1. **Fuente principal (UI, titulares y texto):** **`Inter`**
   - Pesos usados: `400` (Regular), `500` (Medium), `600` (SemiBold), `700` (Bold; en titulares grandes también `800` ExtraBold).
   - Fallback del sistema: `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`.
   - Interlineado: `1.15–1.2` en titulares grandes; `1.5` en bloques de lectura.
2. **Fuente técnica / numérica (precios, km/h, euros, matrículas, puntos):** **`JetBrains Mono`**
   - Pesos usados: `500` (Medium) y `700` (Bold).
   - Úsala para destacar precios de gasolina (`1,429 €/L`), multas (`300 € · -2 pts`), velocidades (`120 km/h`) o fechas (`01/01/2027`), igual que en los pines de mapa y resultados de calculadora.

---

## 4. Lenguaje visual y reglas estrictas de diseño

1. **Prohibido usar degradados:** toda la identidad visual de Ododex se construye con **colores planos** y jerarquía limpia de capas (`#0A0A0A` → `#141414` → `#1C1C1C` en oscuro; `#FFFFFF` → `#FAFAFA` → `#F4F4F5` en claro).
2. **Bordes finos de `1px` en lugar de sombras pesadas:** las tarjetas y pills se separan del fondo con bordes de `1px solid #2A2A2A` (oscuro) o `#E4E4E7` (claro).
3. **Radios consistentes:**
   - Botones pequeños / inputs / etiquetas internas (`--radius-sm`): **`8px`**
   - Tarjetas, bloques y botones principales (`--radius-md`): **`12px`**
   - Contenedores destacados (`--radius-lg`): **`14px`**
   - Pills / badges de categoría (`--radius-full`): **`9999px`** (o `6px–8px` para chips de sección como en la imagen OG).
   - Pines/etiquetas tipo radar o estación: fondo `#000000`, borde `2px solid #FF6B00`, radio `6px`, texto en `JetBrains Mono Bold` `#F5F6F8`.
4. **Filete superior de marca (firma visual de `ododex-og.png`):** en portadas de carrusel, vídeos o banners horizontales, una línea superior horizontal de **`4px`–`6px`** de alto en color `#FF6B00` sobre la tarjeta `#141414` da reconocimiento inmediato sin recargar el diseño.

---

## 5. Logotipos listos para copiar (rutas y código SVG)

Los archivos originales del proyecto están en:

- Logo oscuro (para fondos blancos/claros): [`raiz/brand/ododex-logo-light.svg`](file:///c:/Users/jpber/Desktop/ododex-sitio/raiz/brand/ododex-logo-light.svg)
- Logo claro (para fondos negros/oscuros): [`raiz/brand/ododex-logo-dark.svg`](file:///c:/Users/jpber/Desktop/ododex-sitio/raiz/brand/ododex-logo-dark.svg)
- Icono / avatar de perfil (`rx="10"`, fondo `#C2410C` con velocímetro blanco): [`raiz/ododex-favicon.svg`](file:///c:/Users/jpber/Desktop/ododex-sitio/raiz/ododex-favicon.svg)
- Tarjeta Open Graph de referencia (`1200×630`): [`raiz/brand/ododex-og.png`](file:///c:/Users/jpber/Desktop/ododex-sitio/raiz/brand/ododex-og.png)

### SVG para fondo oscuro (`#0A0A0A` / `#141414`) — copiar y guardar como `.svg`

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 198 48" role="img" aria-label="Ododex">
  <title>Ododex</title>
  <path d="M12.69 35.31 A16 16 0 1 1 35.31 35.31" fill="none" stroke="#FF6B00" stroke-width="5" stroke-linecap="round"/>
  <line x1="24" y1="24" x2="31.8" y2="16.2" stroke="#F5F5F5" stroke-width="4" stroke-linecap="round"/>
  <circle cx="24" cy="24" r="3" fill="#F5F5F5"/>
  <g fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    <g stroke="#F5F5F5">
      <circle cx="66" cy="30" r="8"/>
      <circle cx="90" cy="30" r="8"/>
      <line x1="98" y1="10" x2="98" y2="38"/>
      <circle cx="114" cy="30" r="8"/>
    </g>
    <g stroke="#FF6B00">
      <circle cx="138" cy="30" r="8"/>
      <line x1="146" y1="10" x2="146" y2="38"/>
      <path d="M154 30 H170 A8 8 0 1 0 167.66 35.66"/>
      <line x1="178" y1="22" x2="194" y2="38"/>
      <line x1="194" y1="22" x2="178" y2="38"/>
    </g>
  </g>
</svg>
```

### SVG para fondo claro (`#FFFFFF` / `#FAFAFA`) — copiar y guardar como `.svg`

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 198 48" role="img" aria-label="Ododex">
  <title>Ododex</title>
  <path d="M12.69 35.31 A16 16 0 1 1 35.31 35.31" fill="none" stroke="#C2410C" stroke-width="5" stroke-linecap="round"/>
  <line x1="24" y1="24" x2="31.8" y2="16.2" stroke="#111111" stroke-width="4" stroke-linecap="round"/>
  <circle cx="24" cy="24" r="3" fill="#111111"/>
  <g fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    <g stroke="#111111">
      <circle cx="66" cy="30" r="8"/>
      <circle cx="90" cy="30" r="8"/>
      <line x1="98" y1="10" x2="98" y2="38"/>
      <circle cx="114" cy="30" r="8"/>
    </g>
    <g stroke="#C2410C">
      <circle cx="138" cy="30" r="8"/>
      <line x1="146" y1="10" x2="146" y2="38"/>
      <path d="M154 30 H170 A8 8 0 1 0 167.66 35.66"/>
      <line x1="178" y1="22" x2="194" y2="38"/>
      <line x1="194" y1="22" x2="178" y2="38"/>
    </g>
  </g>
</svg>
```

### Avatar / Foto de perfil cuadrada (`48×48` escalable) — copiar y guardar como `.svg`

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" role="img" aria-label="Ododex">
  <title>Ododex</title>
  <rect width="48" height="48" rx="10" fill="#C2410C"/>
  <path d="M12.69 35.31 A16 16 0 1 1 35.31 35.31" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>
  <line x1="24" y1="24" x2="31.8" y2="16.2" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
  <circle cx="24" cy="24" r="3" fill="#FFFFFF"/>
</svg>
```

*(Nota: si usas avatar circular en Instagram, TikTok o X, centra el velocímetro blanco sobre fondo sólido `#C2410C` —o `#0A0A0A` con arco `#FF6B00` y aguja `#F5F5F5`— dejando al menos un 22 % de margen exterior para que no recorte el arco.)*

---

## 6. Plantillas rápidas por formato de red social

1. **Avatar de perfil (`400×400` / `800×800`):**
   - Fondo `#C2410C` + velocímetro centrado en `#FFFFFF` (o fondo `#141414` + arco `#FF6B00` + aguja `#F5F5F5`).
2. **Banner de perfil (`1500×500` en X / `1584×396` en LinkedIn / cabecera YouTube):**
   - Fondo `#0A0A0A`, tarjeta central `#141414` con borde `1px #2A2A2A` y barra superior `#FF6B00` (siguiendo exactamente la estética de [`ododex-og.png`](file:///c:/Users/jpber/Desktop/ododex-sitio/raiz/brand/ododex-og.png)).
   - Izquierda: isotipo del velocímetro; derecha: `Ododex`, lema `#FF6B00` («Los datos de tu coche, claros.») y pills `#1C1C1C` (`Gasolineras`, `Multas DGT`, `ZBE`, `ITV`, `Impuestos`).
3. **Carrusel Instagram / LinkedIn (`1080×1350`, 4:5):**
   - **Portada (Slide 1):** fondo `#0A0A0A`, barra superior `#FF6B00` (`6px`), pill arriba en `#1C1C1C` con borde `#2A2A2A` (`EJ. RADARES DGT` en `JetBrains Mono` `#FF6B00`), titular grande en `Inter Bold` `#F5F5F5`, subtítulo `#A3A3A3` y pie con logo `ododex` + `ododex.com`.
   - **Slides de dato / tabla:** tarjetas `#141414` (`radius 12px`, `border 1px #2A2A2A`), cifras clave en `JetBrains Mono Bold` (`#F5F5F5`, `#4ADE80` si es ahorro/permitido, `#F87171` si es multa/prohibido) y fuente oficial abajo en `#A3A3A3`.
   - **Slide final (CTA):** tarjeta destacada con botón/pastilla `#C2410C` y texto `#FFFFFF` (`Calcúlalo gratis en ododex.com`).
4. **Reels / TikTok / Shorts (`1080×1920`, 9:16):**
   - Subtítulos centrados en cajas planas `#141414` con borde `1px #2A2A2A` (`radius 12px`), texto `Inter Bold` `#F5F5F5`, y cifras o palabras clave resaltadas en `#FF6B00` o con cajas semánticas (`#4ADE80` / `#F87171`).
   - Dejar libres los 250 px superiores y 380 px inferiores para los controles de la app.

---

## 7. Bloque listo para copiar y pegar (CSS + Prompt de diseño)

Si quieres pasarle el estilo completo de golpe a cualquier herramienta o asistente para generar creatividades:

```text
Identidad visual de Ododex (ododex.com):
- Concepto: datos útiles del coche y calculadoras independientes, diseño técnico limpio, cero degradados.
- Tema oscuro principal: fondo #0A0A0A, tarjetas #141414, chips/pills #1C1C1C, borde 1px #2A2A2A, texto #F5F5F5, texto secundario #A3A3A3, naranja acento #FF6B00 (naranja suave #FF8533, fondo cálido #2A1708).
- Tema claro alternativo: fondo #FFFFFF, tarjetas #FAFAFA, pills #F4F4F5, borde 1px #E4E4E7, texto #111111, texto secundario #525252, naranja acento #C2410C (fondo cálido #FFF7ED, borde #FDBA74).
- Botón sólido con texto blanco: fondo #C2410C y texto #FFFFFF (no usar texto blanco sobre #FF6B00; sobre #FF6B00 usar texto oscuro #111111).
- Semánticos: positivo #4ADE80 (oscuro) / #15803D (claro); negativo #F87171 (oscuro) / #B91C1C (claro); aviso #FBBF24 (oscuro) / #92400E (claro).
- Tipografía: Inter (400, 500, 600, 700) para títulos y textos; JetBrains Mono (500, 700) para precios, velocidades, multas, matrículas y datos numéricos.
- Formas: radio 12px en tarjetas y botones, 8px en inputs/badges, 9999px en pills, bordes 1px planos, barra superior horizontal naranja #FF6B00 de 4-6px en portadas.
- Logo: velocímetro abierto 270° en naranja + wordmark "ododex" ("odo" en claro/oscuro según fondo, "dex" en naranja). Avatar cuadrado redondeado #C2410C con velocímetro blanco #FFFFFF.
- Lema ES: "Los datos de tu coche, claros." | Lema FR: "Les données de votre voiture, en clair."
```
