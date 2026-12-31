@echo off
chcp 65001 > nul
cd /d "%~dp0"
set "SIN_PAUSA=0"
if /I "%~1"=="--sin-pausa" set "SIN_PAUSA=1"
if /I "%~1"=="/auto" set "SIN_PAUSA=1"

echo [%DATE% %TIME%] Actualizando /es/gasolineras y /es/electrico-vs-gasolina...
call npm run actualizar:gasolineras:es
set "CODIGO=%ERRORLEVEL%"

if "%CODIGO%"=="0" (
  echo.
  echo [%DATE% %TIME%] Listo: /es/gasolineras y /es/electrico-vs-gasolina actualizados y publicados.
) else (
  echo.
  echo [%DATE% %TIME%] ERROR ^(codigo %CODIGO%^): no se pudo actualizar. Revisa los mensajes de arriba.
)

if "%SIN_PAUSA%"=="0" pause
exit /b %CODIGO%
