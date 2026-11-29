# Benchmark búsqueda en archivos indexados (issue #18)

- Node v24.21.0 | win32 x64 | semilla 20261118
- 30 mediciones válidas por clave, 5 de calentamiento descartadas
- Acceso al archivo y búsqueda se miden por separado.

## A. Tiempo de acceso al archivo

| n | Tamaño (KB) | Lectura media (ms) | Parseo JSON medio (ms) | Total medio (ms) |
| --- | --- | --- | --- | --- |
| 1000 | 262.2 | 0.806 | 1.588 | 2.394 |
| 50000 | 13132.4 | 55.760 | 157.620 | 213.381 |
| 500000 | 131325.3 | 534.938 | 1939.926 | 2474.864 |

## B. Búsqueda: comparaciones y tiempo

### n = 1000

| Categoría | Sec. comparaciones | Bin. comparaciones | Sec. tiempo (ms) | Bin. tiempo (ms) | Razón tiempo sec/bin |
| --- | --- | --- | --- | --- | --- |
| exitosa-primera | 1.0 | 9.0 | 0.000269 | 0.005867 | 0.0x |
| exitosa-mitad | 501.0 | 9.0 | 0.048923 | 0.007995 | 6.1x |
| exitosa-ultima | 1000.0 | 10.0 | 0.164688 | 0.007854 | 21.0x |
| exitosa-aleatorias | 582.9 | 9.4 | 0.248411 | 0.007780 | 31.9x |
| fallida | 1000.0 | 9.7 | 0.286874 | 0.004964 | 57.8x |

### n = 50000

| Categoría | Sec. comparaciones | Bin. comparaciones | Sec. tiempo (ms) | Bin. tiempo (ms) | Razón tiempo sec/bin |
| --- | --- | --- | --- | --- | --- |
| exitosa-primera | 1.0 | 15.0 | 0.000490 | 0.003233 | 0.2x |
| exitosa-mitad | 25001.0 | 15.0 | 7.276501 | 0.007707 | 944.1x |
| exitosa-ultima | 50000.0 | 16.0 | 19.801656 | 0.008517 | 2324.9x |
| exitosa-aleatorias | 29572.4 | 14.6 | 11.908477 | 0.008912 | 1336.2x |
| fallida | 50000.0 | 15.7 | 8.845142 | 0.007717 | 1146.1x |

### n = 500000

| Categoría | Sec. comparaciones | Bin. comparaciones | Sec. tiempo (ms) | Bin. tiempo (ms) | Razón tiempo sec/bin |
| --- | --- | --- | --- | --- | --- |
| exitosa-primera | 1.0 | 18.0 | 0.000380 | 0.011826 | 0.0x |
| exitosa-mitad | 250001.0 | 18.0 | 84.299800 | 0.020733 | 4066.0x |
| exitosa-ultima | 500000.0 | 19.0 | 242.500807 | 0.018586 | 13047.5x |
| exitosa-aleatorias | 262251.4 | 17.9 | 148.123572 | 0.017866 | 8290.8x |
| fallida | 500000.0 | 18.7 | 213.334203 | 0.010709 | 19921.2x |

