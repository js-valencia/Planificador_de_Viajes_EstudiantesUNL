// Cuenta comparaciones de MergeSort y QuickSort según el orden inicial (determinista, no depende del equipo).
// Ejecutar desde la raíz: node scripts/ordenamiento/comparaciones_orden.js
'use strict';
const path = require('node:path');
const root = path.join(__dirname, '..', '..', 'src/main/domain/sort');
const { quickSort } = require(path.join(root, 'QuickSort'));
const { mergeSort } = require(path.join(root, 'MergeSort'));

function crearAleatorio(semilla) {
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const azar = crearAleatorio(1);
console.log('n | orden | QuickSort comp | QuickSort comp/(n log2 n) | MergeSort comp | MergeSort comp/(n log2 n)');
for (const n of [1000, 10000, 100000]) {
  const aleatorio = Array.from({ length: n }, () => Math.floor(azar() * 1e9));
  const ordenado = Array.from({ length: n }, (_, i) => i);
  const inverso = ordenado.slice().reverse();
  const base = n * Math.log2(n);
  for (const [nombre, datos] of [['aleatorio', aleatorio], ['ordenado', ordenado], ['inverso', inverso]]) {
    let q = 0, m = 0;
    quickSort(datos, (a, b) => { q++; return a - b; });
    mergeSort(datos, (a, b) => { m++; return a - b; });
    console.log([n, nombre, q, (q / base).toFixed(2), m, (m / base).toFixed(2)].join(' | '));
  }
}