# 14. Repositorios de la red

Estado comprobado el 2/12/2026 con `git remote get-url origin` y la rama actual de cada carpeta. Todas las carpetas son hermanas de `ododex-sitio` (`C:\Users\Usuario\Desktop\pruebas\`). La rama indicada es **la que se compila y publica**; si no es `main`, la fusión con `main` sigue pendiente (ver [06-pendientes-y-mejoras.md](06-pendientes-y-mejoras.md)).

Regla: actualizar esta tabla cada vez que se cree, renombre, retire o cambie de rama un repositorio.

## Ensamblador

| Carpeta | Repositorio | Rama publicada |
|---|---|---|
| `ododex-sitio` | https://github.com/jbermejo14/ododex-sitio | `master` |

## España

| Ruta | Carpeta | Repositorio | Rama publicada | Notas |
|---|---|---|---|---|
| `/es/multas` | `multas-dgt` | https://github.com/jbermejo14/multas-dgt | `fix/seo-legal-audit` | `main` de GitHub está atrasado |
| `/es/impuestos` | `calculadora-impuestos` | https://github.com/jbermejo14/calculadora-impuestos | `feature/nextjs-migration` | |
| `/es/itv` | `es-itv` | https://github.com/jbermejo14/itv-es | `main` | el nombre del repo no coincide con el de la carpeta; subido el 9/12/2026 |
| `/es/gasolineras` | `gasolineras` | https://github.com/jbermejo14/gasolineras | `feature/seo-programatico-nextjs` | |
| `/es/electrico-vs-gasolina` | `electrico-vs-gasolina` | https://github.com/jbermejo14/electrico-vs-gasolina | `main` | |
| `/es/zbe` | `zbe-map` | https://github.com/jbermejo14/zbe-map | `refactor/zbe-reglas-oficiales-seo` | |
| `/es/puntos-recarga` | `charger-map` | https://github.com/jbermejo14/charger-map | `feature/nextjs-migration` | |
| `/es/autoescuelas` | `es-autoescuelas` | https://github.com/jbermejo14/jbermejo14-es-autoescuelas | `main` | el nombre del repo no coincide con el de la carpeta |
| `/es/llamadas-revision` y `/en/recalls` | `recalls-web` | https://github.com/jbermejo14/recalls-web | `feature/nextjs-migration` | |
| `/es/zaragoza-bus` (retirada) | `zarabus` | https://github.com/jbermejo14/zaragoza-bus | `master` | retirada el 26/11/2026; responde 410 |
| `/es/tranvia-zaragoza` (retirada) | `zaratram-live` | **sin remoto** | `master` | retirada el 26/11/2026; responde 410 |

## Francia

| Ruta | Carpeta | Repositorio | Rama publicada | Notas |
|---|---|---|---|---|
| `/fr/prix-carburants` | `prix-carburants-fr` | https://github.com/jbermejo14/fr-gasolineras | `main` | el nombre del repo no coincide con el de la carpeta |
| `/fr/zfe` | `zfe-fr` | https://github.com/jbermejo14/fr-zbe | `main` | el nombre del repo no coincide con el de la carpeta |
| `/fr/carte-grise` | `carte-grise-fr` | https://github.com/jbermejo14/carte-grise-fr | `main` | |
| `/fr/radars` | `radars-fr` | https://github.com/jbermejo14/radars-fr | `main` | |
| `/fr/controle-technique` | `controle-technique-fr` | https://github.com/jbermejo14/controle-technique-fr | `main` | |
| `/fr/peages` | `peages-fr` | https://github.com/jbermejo14/peages-fr | `main` | |
| `/fr/permis-points` | `permis-points-fr` | https://github.com/jbermejo14/permis-points-fr | `main` | |
| `/fr/bareme-kilometrique` | `bareme-kilometrique-fr` | https://github.com/jbermejo14/bareme-kilometrique-fr | `main` | |

## Sin publicar

Según [03-proyectos.md](03-proyectos.md) (no comprobado el 2/12/2026): `vehicle-stats`, `uk-petrostation` y `uk-ulez-map` están en GitHub.

## Ficheros locales fuera de git

Cada web lee `config/titular.json` (datos del aviso legal; ignorado por git). Al crear un repositorio nuevo hay que copiarlo desde otra web del mismo país: las españolas usan el formato de `es-itv` y las francesas el de `radars-fr`. Sin él, las páginas legales muestran « [à compléter] » o equivalente.
