// Casos de prueba del Heap para la guía de defensa (HP-xx y LH-xx).
// Ejecutar desde la raíz: node scripts/heap/pruebas_heap.js
'use strict';
const path = require('node:path');
const { performance } = require('node:perf_hooks');
const { MonticuloBinario, heapSort } = require(path.join(__dirname, '..', '..', 'src/main/domain/datos/MonticuloBinario'));
const { mergeSort } = require(path.join(__dirname, '..', '..', 'src/main/domain/sort/MergeSort'));
const { compararRutas } = require(path.join(__dirname, '..', '..', 'src/main/domain/sort/comparadorRutas'));
const { rutas } = require(path.join(__dirname, '..', '..', 'src/main/data/rutas.json'));

const cumplePropiedad = (m) => m.datos.every((x, i) => i === 0 || m.comparador(m.datos[(i - 1) >> 1], x) <= 0);
const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);
let ok = 0, fallos = 0;
const caso = (id, nombre, resultado, esperado) => {
  const pasa = igual(resultado, esperado);
  pasa ? ok++ : fallos++;
  console.log(`${pasa ? 'OK   ' : 'FALLA'} ${id} ${nombre}\n        obtenido: ${JSON.stringify(resultado)}\n        esperado: ${JSON.stringify(esperado)}`);
};

const valores = [5, 3, 8, 1, 9, 2, 7];

// HP-01 Inserción
const h1 = new MonticuloBinario();
valores.forEach((v) => h1.insertar(v));
caso('HP-01', 'Inserción de [5,3,8,1,9,2,7] (min-heap)', { raiz: h1.ver(), size: h1.size, propiedad: cumplePropiedad(h1) }, { raiz: 1, size: 7, propiedad: true });
console.log('        arreglo interno:', JSON.stringify(h1.datos));

// HP-02 Extracción de la raíz
const h2 = MonticuloBinario.desdeArreglo(valores);
const sacado = h2.extraer();
caso('HP-02', 'Extracción de la raíz', { extraido: sacado, size: h2.size, nuevaRaiz: h2.ver(), propiedad: cumplePropiedad(h2) }, { extraido: 1, size: 6, nuevaRaiz: 2, propiedad: true });

// HP-03 Consulta sin extraer
const h3 = MonticuloBinario.desdeArreglo(valores);
const antes = h3.datos.slice();
caso('HP-03', 'ver() no modifica el Heap', { raiz: h3.ver(), size: h3.size, sinCambios: igual(h3.datos, antes) }, { raiz: 1, size: 7, sinCambios: true });

// HP-04 Extracción sucesiva
const h4 = MonticuloBinario.desdeArreglo(valores);
const salida = [];
while (!h4.estaVacio()) salida.push(h4.extraer());
caso('HP-04', 'Extracción sucesiva (min-heap)', salida, [1, 2, 3, 5, 7, 8, 9]);

// HP-05 Max-heap con comparador
const h5 = new MonticuloBinario((a, b) => b - a);
[4, 10, 2, 6].forEach((v) => h5.insertar(v));
caso('HP-05', 'Max-heap con comparador (a,b)=>b-a', [h5.extraer(), h5.extraer(), h5.extraer(), h5.extraer()], [10, 6, 4, 2]);

// HP-06 heapSort con rutas reales
const copia = rutas.map((r) => r.id);
const hr = MonticuloBinario.desdeArreglo(rutas, compararRutas);
const sinModificar = igual(rutas.map((r) => r.id), copia);
const porHeap = heapSort(rutas, compararRutas).map((r) => r.id);
const porMerge = mergeSort(rutas, compararRutas).map((r) => r.id);
caso('HP-06', `heapSort con ${rutas.length} rutas reales = MergeSort; original intacto`, { igualAMerge: igual(porHeap, porMerge), originalIntacto: sinModificar, size: hr.size }, { igualAMerge: true, originalIntacto: true, size: rutas.length });

// LH-01 Heap vacío
const v = new MonticuloBinario();
caso('LH-01', 'extraer() y ver() en Heap vacío', { extraer: v.extraer() === undefined ? 'undefined' : 'otro', ver: v.ver() === undefined ? 'undefined' : 'otro', size: v.size, vacio: v.estaVacio() }, { extraer: 'undefined', ver: 'undefined', size: 0, vacio: true });

// LH-02 Un elemento
const u = new MonticuloBinario();
u.insertar(42);
const raizUno = u.ver(), extraidoUno = u.extraer();
caso('LH-02', 'Heap de un elemento', { raiz: raizUno, extraido: extraidoUno, sizeTras: u.size, vacio: u.estaVacio() }, { raiz: 42, extraido: 42, sizeTras: 0, vacio: true });

// LH-03 Duplicados
const d = MonticuloBinario.desdeArreglo([2, 2, 1, 1, 3]);
const propD = cumplePropiedad(d);
caso('LH-03', 'Valores duplicados [2,2,1,1,3]', { propiedad: propD, ordenados: d.ordenados() }, { propiedad: true, ordenados: [1, 1, 2, 2, 3] });

// LH-04 Volumen alto
let semilla = 20261127;
const azar = () => (semilla = (semilla * 1103515245 + 12345) % 2147483648) / 2147483648;
const N = 100000;
const t0 = performance.now();
const g = new MonticuloBinario();
for (let i = 0; i < N; i++) g.insertar(Math.floor(azar() * 1e9));
const propG = cumplePropiedad(g);
let previo = -Infinity, creciente = true, cuenta = 0;
while (!g.estaVacio()) { const x = g.extraer(); if (x < previo) creciente = false; previo = x; cuenta++; }
const ms = (performance.now() - t0).toFixed(1);
caso('LH-04', `Volumen alto (n = ${N})`, { propiedadTrasInsertar: propG, extraidos: cuenta, ordenNoDecreciente: creciente }, { propiedadTrasInsertar: true, extraidos: N, ordenNoDecreciente: true });
console.log(`        tiempo total: ${ms} ms`);

console.log(`\nResumen: ${ok} OK, ${fallos} FALLA`);
process.exitCode = fallos ? 1 : 0;
