import assert from "node:assert/strict";
import test from "node:test";
import { SECCIONES_VIGILADAS, comprobarFrescura, extraerFechaDatos } from "../lib/frescura.mjs";

const [GASOLINERAS, FRANCIA] = SECCIONES_VIGILADAS;
const MS_POR_HORA = 3_600_000;
const HTML_ES = "<p>Actualizado 14/12/2026 16:40</p>";
const HTML_FR = "<p>Mis à jour 14/12/2026 à 15:49</p>";
const FECHA_ES = new Date(Date.UTC(2026, 11, 14, 16, 40));

test("extrae la fecha de gasolineras y la francesa", () => {
  assert.deepEqual(extraerFechaDatos(HTML_ES, GASOLINERAS.patron), FECHA_ES);
  assert.deepEqual(extraerFechaDatos(HTML_FR, FRANCIA.patron), new Date(Date.UTC(2026, 11, 14, 15, 49)));
  assert.deepEqual(
    extraerFechaDatos("<p>Actualizado 26/12/2026 9:05:12</p>", GASOLINERAS.patron),
    new Date(Date.UTC(2026, 11, 26, 9, 5)),
  );
});

test("devuelve null sin fecha o con fecha imposible", () => {
  assert.equal(extraerFechaDatos("<p>nada</p>", GASOLINERAS.patron), null);
  assert.equal(extraerFechaDatos("31/02/2026 10:00", GASOLINERAS.patron), null);
});

test("los patrones no casan con el formato ajeno", () => {
  assert.equal(extraerFechaDatos(HTML_FR, GASOLINERAS.patron), null);
  assert.equal(extraerFechaDatos(HTML_ES, FRANCIA.patron), null);
});

const despues = (horas) => new Date(FECHA_ES.getTime() + horas * MS_POR_HORA);

test("justo en el límite de horas máximas es correcta", () => {
  const resultado = comprobarFrescura(GASOLINERAS, HTML_ES, despues(GASOLINERAS.horasMaximas));
  assert.equal(resultado.correcta, true);
  assert.equal(resultado.horas, GASOLINERAS.horasMaximas);
});

test("por debajo del límite es correcta", () => {
  assert.equal(comprobarFrescura(GASOLINERAS, HTML_ES, despues(GASOLINERAS.horasMaximas - 1)).correcta, true);
});

test("por encima del límite es incorrecta y lo explica", () => {
  const horas = GASOLINERAS.horasMaximas + 1;
  const resultado = comprobarFrescura(GASOLINERAS, HTML_ES, despues(horas));
  assert.equal(resultado.correcta, false);
  assert.equal(resultado.motivo, `datos de hace ${horas} h`);
});

test("comprobarFrescura funciona con la fecha francesa", () => {
  const resultado = comprobarFrescura(FRANCIA, HTML_FR, new Date(Date.UTC(2026, 11, 14, 17, 49)));
  assert.equal(resultado.correcta, true);
  assert.equal(resultado.horas, 2);
});

test("dos llamadas seguidas con el mismo patrón dan el mismo resultado", () => {
  const patron = new RegExp(GASOLINERAS.patron.source, "g");
  assert.deepEqual(extraerFechaDatos(HTML_ES, patron), FECHA_ES);
  assert.deepEqual(extraerFechaDatos(HTML_ES, patron), FECHA_ES);
});

test("una fecha futura de más de 1 h es incorrecta", () => {
  const resultado = comprobarFrescura(GASOLINERAS, HTML_ES, despues(-2));
  assert.equal(resultado.correcta, false);
  assert.equal(resultado.motivo, "la fecha de los datos está en el futuro");
});

test("una fecha futura de menos de 1 h se tolera", () => {
  assert.equal(comprobarFrescura(GASOLINERAS, HTML_ES, despues(-0.5)).correcta, true);
});

test("sin fecha es incorrecta con el motivo", () => {
  const resultado = comprobarFrescura(GASOLINERAS, "<p>nada</p>", FECHA_ES);
  assert.equal(resultado.correcta, false);
  assert.equal(resultado.fecha, null);
  assert.equal(resultado.horas, null);
  assert.equal(resultado.motivo, "no se encuentra la fecha de los datos en la página");
});
