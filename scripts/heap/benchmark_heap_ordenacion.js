// Benchmark complementario del Heap: construcción (Floyd vs inserciones) y heapSort vs MergeSort/QuickSort.
// Ejecutar desde la raíz: node scripts/heap/benchmark_heap_ordenacion.js
'use strict';
const path = require('node:path');
const { performance } = require('node:perf_hooks');
const root = path.join(__dirname, '..', '..', 'src/main/domain');
const { MonticuloBinario, heapSort } = require(path.join(root, 'datos/MonticuloBinario'));
const { mergeSort } = require(path.join(root, 'sort/MergeSort'));
const { quickSort } = require(path.join(root, 'sort/QuickSort'));

// mulberry32: el LCG anterior perdía precisión (semilla * 1103515245 > 2^53) y repetía valores.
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
const azar = crearAleatorio(20261127);
const REP = 15, CAL = 3;
const mediana = (a) => { const s = a.slice(); for (let i = 1; i < s.length; i++) { const v = s[i]; let j = i - 1; while (j >= 0 && s[j] > v) { s[j + 1] = s[j]; j--; } s[j + 1] = v; } const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const medir = (fn) => { for (let i = 0; i < CAL; i++) fn(); const t = []; for (let i = 0; i < REP; i++) { const a = performance.now(); fn(); t.push(performance.now() - a); } return mediana(t); };
const contar = (fn) => { let c = 0; fn((a, b) => { c++; return a - b; }); return c; };

console.log(`Node ${process.version} | ${process.platform} ${process.arch} | semilla 20261127 | ${REP} mediciones (+${CAL} calentamiento), mediana`);
console.log('n | construir Floyd (ms) | construir n inserciones (ms) | heapSort (ms) | MergeSort (ms) | QuickSort (ms) | comp heapSort | comp MergeSort | comp QuickSort');
for (const n of [1000, 10000, 100000, 1000000]) {
  const datos = Array.from({ length: n }, () => Math.floor(azar() * 1e9));
  const cmp = (a, b) => a - b;
  const tF = medir(() => MonticuloBinario.desdeArreglo(datos, cmp));
  const tI = medir(() => { const h = new MonticuloBinario(cmp); for (const x of datos) h.insertar(x); });
  const tH = medir(() => heapSort(datos, cmp));
  const tM = medir(() => mergeSort(datos, cmp));
  const tQ = medir(() => quickSort(datos, cmp));
  const cH = contar((c) => heapSort(datos, c)), cM = contar((c) => mergeSort(datos, c)), cQ = contar((c) => quickSort(datos, c));
  console.log([n, tF.toFixed(2), tI.toFixed(2), tH.toFixed(2), tM.toFixed(2), tQ.toFixed(2), cH, cM, cQ].join(' | '));
}