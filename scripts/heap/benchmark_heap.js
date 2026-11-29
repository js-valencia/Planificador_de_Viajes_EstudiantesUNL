const path = require('node:path');
const { performance } = require('node:perf_hooks');
const { MonticuloBinario } = require(path.join(__dirname, '..', '..', 'src/main/domain/datos/MonticuloBinario'));

let semilla = 20261127;
const azar = () => (semilla = (semilla * 1103515245 + 12345) % 2147483648) / 2147483648;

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
