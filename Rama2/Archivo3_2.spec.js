const { test, expect } = require('@playwright/test');
const { FJ, tiempo_Global, cantidad_Global, Url_actual, usuario, passw } = require('./Funciones_curso');
const XLSX = require('xlsx');

const { waitForDebugger } = require('inspector');
const fs = require('fs');

function generarNumeroAleatorio() {
  var numero = "";
  for (var i = 0; i < 25; i++) {
    numero += Math.floor(Math.random() * 10);
  }
  return numero;
}
console.log(generarNumeroAleatorio());

function obtenerFechaHoy() {
  const fechaHoy = new Date();
  const dia = String(fechaHoy.getDate()).padStart(2, '0');
  const mes = String(fechaHoy.getMonth() + 1).padStart(2, '0');
  const anio = fechaHoy.getFullYear();
  return `${dia}/${mes}/${anio}`;
}
console.log(obtenerFechaHoy());

var tp = tiempo_Global;

function obtenerFoliosDeExcel(rutaArchivo) {
  const workbook = XLSX.readFile(rutaArchivo);
  const hoja = workbook.Sheets[workbook.SheetNames[0]];
  const datos = XLSX.utils.sheet_to_json(hoja);
  return datos.map(d => d["Folio"]);
}

async function runTests3_2() {


  for (let x = 0; x < cantidad_Global; x++) {
    test(`Prueba sistema Vista Folio Ok 3_2 ${x + 1}`, async ({ page }) => {
      const f = new FJ(page);
      const startTime = Date.now();
      console.log("Tiempo de las pruebas: " + tp);
      

      try {
      await f.openURL(Url_actual);      
     
      await f.Archivo3(usuario,passw,tp)
      await f.tiempo(tp)
      

      } catch (e) {
        console.log("Datos ok " + e.message);
      }

      const endTime = Date.now();
      const elapsedTime = endTime - startTime;
      const segundos = elapsedTime / 1000;
      const minutos = segundos / 60;
      console.log(`Tiempo de ejecución de la prueba: ${elapsedTime}ms`);
      console.log(`Tiempo de ejecución de la prueba: ${segundos}s`);
      console.log(`Tiempo de ejecución de la prueba: ${minutos}m`);
      await f.tiempo(5000);
    });
  }
}

module.exports = runTests3_2;
