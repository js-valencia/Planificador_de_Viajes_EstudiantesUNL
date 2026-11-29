# Benchmark de ordenamiento: MergeSort vs QuickSort

- Dataset: src/main/data/rutas.json (22 rutas reales); criterio: cooperativa -> nombre -> id
- Node v24.21.0 | linux x64 | semilla 20261114
- 15 mediciones por celda (+3 de calentamiento descartadas); estadística sin Array.prototype.sort
- Memoria: process.memoryUsage().heapUsed en KB, con global.gc() antes de cada medición
- Δ heap = heapUsed después − antes (incluye el arreglo resultado y los temporales aún no recolectados)

### Muestra antes y después (dataset real, 22 rutas; huella de entrada e7cc21d55e31)

| Pos. | Antes (id) | Después (id) | Ruta ordenada |
| --- | --- | --- | --- |
| 1 | CATAMAYO-10 | CATAMAYO-02 | Catamayo · Loja - Cangonama x Catamayo, Velacruz y Catacocha |
| 2 | CATAMAYO-03 | CATAMAYO-04 | Catamayo · Loja - Casanga x Catamayo, Velacruz y Catacocha |
| 3 | LOJA-08 | CATAMAYO-10 | Catamayo · Loja - Catacocha (tramo común de las rutas 2, 3 y 4) |
| 4 | LOJA-10 | CATAMAYO-01 | Catamayo · Loja - Catamayo |
| 5 | CATAMAYO-04 | CATAMAYO-06B | Catamayo · Loja - Chagaimina x Catamayo y Gonzanamá |
| 6 | CATAMAYO-06A | CATAMAYO-08 | Catamayo · Loja - Chaguarpamba x Catamayo y Olmedo |
| 7 | LOJA-06 | CATAMAYO-07 | Catamayo · Loja - El Cisne x Catamayo y San Pedro de la Bendita |
| 8 | CATAMAYO-09 | CATAMAYO-03 | Catamayo · Loja - Lauro Guerrero x Catamayo, Velacruz y Catacocha |
| 9 | CATAMAYO-06B | CATAMAYO-09 | Catamayo · Loja - Orianga x Catamayo, Olmedo y Chaguarpamba |
| 10 | CATAMAYO-08 | CATAMAYO-05 | Catamayo · Loja - Quilanga x Catamayo y Gonzanamá |
| 11 | CATAMAYO-02 | CATAMAYO-06A | Catamayo · Loja - Sacapalca x Catamayo y Gonzanamá |
| 12 | LOJA-01 | LOJA-10 | Loja · Loja - Alamor |
| 13 | LOJA-02 | LOJA-11 | Loja · Loja - Amaluza |
| 14 | LOJA-11 | LOJA-07 | Loja · Loja - Cariamanga |
| 15 | LOJA-07 | LOJA-08 | Loja · Loja - Cariamanga (microbús) |
| 16 | CATAMAYO-01 | LOJA-09 | Loja · Loja - Catacocha |
| 17 | CATAMAYO-07 | LOJA-05 | Loja · Loja - Macará (microbuses) |
| 18 | LOJA-05 | LOJA-04 | Loja · Loja - Macará x Cariamanga |
| 19 | LOJA-04 | LOJA-03 | Loja · Loja - Macará x Catacocha |
| 20 | CATAMAYO-05 | LOJA-01 | Loja · Loja - Machala normal x Chaguarpamba |
| 21 | LOJA-09 | LOJA-06 | Loja · Loja - Sozoranga x Cariamanga |
| 22 | LOJA-03 | LOJA-02 | Loja · Loja - Zapotillo |

MergeSort y QuickSort devuelven la misma secuencia de ids (verificado), y el resultado cumple el comparador.

### Tabla comparativa (entrada aleatoria)

| n | Algoritmo | Mediana (ms) | Media (ms) | Desv. (ms) | Mín (ms) | Máx (ms) | heapUsed antes (KB) | heapUsed después (KB) | Δ heap (KB) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 11 | MergeSort | 0.090 | 0.093 | 0.022 | 0.066 | 0.134 | 4954.6 | 4959.0 | 4.3 |
| 11 | QuickSort | 0.145 | 0.140 | 0.036 | 0.080 | 0.219 | 4947.8 | 4955.5 | 7.7 |
| 100 | MergeSort | 0.415 | 0.484 | 0.182 | 0.385 | 1.138 | 4974.6 | 5046.8 | 72.2 |
| 100 | QuickSort | 0.513 | 0.525 | 0.038 | 0.476 | 0.614 | 4988.1 | 4989.3 | 1.3 |
| 1000 | MergeSort | 6.074 | 6.112 | 0.160 | 5.919 | 6.501 | 5153.0 | 5169.1 | 16.1 |
| 1000 | QuickSort | 7.814 | 7.874 | 0.235 | 7.622 | 8.259 | 5169.9 | 5178.1 | 8.3 |
| 10000 | MergeSort | 93.041 | 93.172 | 2.452 | 89.980 | 97.326 | 6688.3 | 6845.1 | 156.8 |
| 10000 | QuickSort | 115.377 | 120.649 | 9.971 | 112.790 | 146.433 | 6767.9 | 6846.5 | 78.6 |
| 100000 | MergeSort | 1556.891 | 1567.419 | 173.835 | 1094.488 | 1877.692 | 21704.3 | 23267.0 | 1562.7 |
| 100000 | QuickSort | 1913.870 | 1818.102 | 304.118 | 1219.205 | 2166.464 | 22489.3 | 23271.0 | 781.7 |

### Casos de entrada (n = 10000)

| Caso | Algoritmo | Mediana (ms) | Desv. (ms) | Δ heap (KB) |
| --- | --- | --- | --- | --- |
| aleatorio | MergeSort | 98.209 | 17.741 | 156.8 |
| aleatorio | QuickSort | 115.782 | 21.537 | 78.6 |
| ya ordenado | MergeSort | 57.433 | 13.126 | 156.8 |
| ya ordenado | QuickSort | 353.800 | 62.731 | 78.6 |
| inverso | MergeSort | 70.309 | 8.519 | 156.8 |
| inverso | QuickSort | 287.664 | 16.477 | 78.5 |

