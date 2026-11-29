const path = require('node:path');
const { performance } = require('node:perf_hooks');
const { MonticuloBinario } = require(path.join(__dirname, '..', '..', 'src/main/domain/datos/MonticuloBinario'));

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

for (const n of [1000, 10000, 100000, 1000000]) {
  const datos = Array.from({ length: n }, () => Math.floor(azar() * 1e9));
  let comps = 0;
  const h = new MonticuloBinario((a, b) => { comps++; return a - b; });

  let t0 = performance.now();
  for (const x of datos) h.insertar(x);
  const tIns = performance.now() - t0, cIns = comps;

  comps = 0; t0 = performance.now();
  while (!h.estaVacio()) h.extraer();
  const tExt = performance.now() - t0, cExt = comps;

  console.log(`n=${n}  insertar: ${tIns.toFixed(2)} ms, ${(cIns / n).toFixed(2)} comp/op | extraer: ${tExt.toFixed(2)} ms, ${(cExt / n).toFixed(2)} comp/op | log2(n)=${Math.log2(n).toFixed(1)}`);
}