# Benchmark búsqueda en archivos indexados (issue #18)

- Node v24.21.0 | linux x64 | semilla 20261118
- 30 mediciones válidas por clave, 5 de calentamiento descartadas
- Acceso al archivo y búsqueda se miden por separado.

## A. Tiempo de acceso al archivo

| n | Tamaño (KB) | Lectura media (ms) | Parseo JSON medio (ms) | Total medio (ms) |
| --- | --- | --- | --- | --- |
| 1000 | 262.2 | 1.562 | 3.280 | 4.842 |
| 50000 | 13132.4 | 70.604 | 156.444 | 227.048 |
| 500000 | 131325.3 | 711.444 | 1642.566 | 2354.010 |

## B. Búsqueda: comparaciones y tiempo

### n = 1000

| Categoría | Sec. comparaciones | Bin. comparaciones | Sec. tiempo (ms) | Bin. tiempo (ms) | Razón tiempo sec/bin |
| --- | --- | --- | --- | --- | --- |
| exitosa-primera | 1.0 | 9.0 | 0.000583 | 0.004191 | 0.1x |
| exitosa-mitad | 501.0 | 9.0 | 0.110236 | 0.006189 | 17.8x |
| exitosa-ultima | 1000.0 | 10.0 | 0.328673 | 0.006458 | 50.9x |
| exitosa-aleatorias | 582.9 | 9.4 | 0.220433 | 0.004506 | 48.9x |
| fallida | 1000.0 | 9.7 | 0.232611 | 0.003761 | 61.8x |

### n = 50000

| Categoría | Sec. comparaciones | Bin. comparaciones | Sec. tiempo (ms) | Bin. tiempo (ms) | Razón tiempo sec/bin |
| --- | --- | --- | --- | --- | --- |
| exitosa-primera | 1.0 | 15.0 | 0.000409 | 0.005410 | 0.1x |
| exitosa-mitad | 25001.0 | 15.0 | 7.992993 | 0.008238 | 970.3x |
| exitosa-ultima | 50000.0 | 16.0 | 19.848029 | 0.013149 | 1509.5x |
| exitosa-aleatorias | 29572.4 | 14.6 | 11.143989 | 0.011228 | 992.5x |
| fallida | 50000.0 | 15.7 | 15.129077 | 0.006496 | 2328.9x |

### n = 500000

| Categoría | Sec. comparaciones | Bin. comparaciones | Sec. tiempo (ms) | Bin. tiempo (ms) | Razón tiempo sec/bin |
| --- | --- | --- | --- | --- | --- |
| exitosa-primera | 1.0 | 18.0 | 0.000510 | 0.009420 | 0.1x |
| exitosa-mitad | 250001.0 | 18.0 | 95.448419 | 0.012422 | 7684.0x |
| exitosa-ultima | 500000.0 | 19.0 | 223.907418 | 0.010797 | 20738.4x |
| exitosa-aleatorias | 262251.4 | 17.9 | 114.677917 | 0.015011 | 7639.5x |
| fallida | 500000.0 | 18.7 | 219.841871 | 0.009329 | 23565.1x |

