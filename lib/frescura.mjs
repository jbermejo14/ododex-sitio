const HORAS_MAXIMAS_DATOS = 36;
const MS_POR_HORA = 3_600_000;
const DECIMAS_POR_HORA = 10;
const HORAS_MAXIMAS_FUTURO = 1;
const MOTIVO_SIN_FECHA = "no se encuentra la fecha de los datos en la página";
const MOTIVO_FECHA_FUTURA = "la fecha de los datos está en el futuro";

/**
 * Secciones vigiladas. `patron` captura día, mes, año, hora y minuto de la fecha de los datos
 * tal como aparece en el HTML publicado.
 * @type {readonly { ruta: string, patron: RegExp, horasMaximas: number }[]}
 */
export const SECCIONES_VIGILADAS = [
  { ruta: "/es/gasolineras", patron: /(\d{2})\/(\d{2})\/(\d{4}) (\d{1,2}):(\d{2})/, horasMaximas: HORAS_MAXIMAS_DATOS },
  { ruta: "/fr/prix-carburants", patron: /(\d{2})\/(\d{2})\/(\d{4}) à (\d{1,2}):(\d{2})/, horasMaximas: HORAS_MAXIMAS_DATOS },
];

/**
 * Primera fecha que casa con `patron` en `html`, interpretada como hora UTC (el desfase de 1-2 h con
 * la hora local es despreciable frente al margen de 36 h). null si no hay ninguna o no es una fecha real
 * (por ejemplo 31/02).
 * @param {string} html
 * @param {RegExp} patron
 * @returns {Date | null}
 */
export function extraerFechaDatos(html, patron) {
  // Se recompila sin flags para que el resultado no dependa de lastIndex (patrones g o y).
  const coincidencia = html.match(new RegExp(patron.source));
  if (coincidencia === null) {
    return null;
  }
  const [dia, mes, anio, hora, minuto] = coincidencia.slice(1, 6).map(Number);
  const fecha = new Date(Date.UTC(anio, mes - 1, dia, hora, minuto));
  // Date.UTC desborda las fechas imposibles (31/02 pasa a marzo): se descartan comparando los campos.
  const coincide = fecha.getUTCFullYear() === anio && fecha.getUTCMonth() === mes - 1 && fecha.getUTCDate() === dia && fecha.getUTCHours() === hora && fecha.getUTCMinutes() === minuto;
  return coincide ? fecha : null;
}

/**
 * @param {{ ruta: string, patron: RegExp, horasMaximas: number }} seccion
 * @param {string} html
 * @param {Date} ahora
 * @returns {{ ruta: string, fecha: Date | null, horas: number | null, correcta: boolean, motivo: string }}
 *   `horas`: antigüedad redondeada a una décima. `motivo` en español: "datos de hace N h" o
 *   "no se encuentra la fecha de los datos en la página". Una fecha más de 1 h posterior a `ahora`
 *   es incorrecta ("la fecha de los datos está en el futuro").
 */
export function comprobarFrescura(seccion, html, ahora) {
  const fecha = extraerFechaDatos(html, seccion.patron);
  if (fecha === null) {
    return { ruta: seccion.ruta, fecha: null, horas: null, correcta: false, motivo: MOTIVO_SIN_FECHA };
  }
  const horas = Math.round(((ahora.getTime() - fecha.getTime()) / MS_POR_HORA) * DECIMAS_POR_HORA) / DECIMAS_POR_HORA;
  if (horas < -HORAS_MAXIMAS_FUTURO) {
    return { ruta: seccion.ruta, fecha, horas, correcta: false, motivo: MOTIVO_FECHA_FUTURA };
  }
  return { ruta: seccion.ruta, fecha, horas, correcta: horas <= seccion.horasMaximas, motivo: `datos de hace ${horas} h` };
}
