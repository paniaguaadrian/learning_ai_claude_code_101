# Revisión

Estado: Nada que revisar

## Tarea

Contador de excusas

## Qué se ha cambiado

- `index.html`: debajo de la excusa se muestra «Excusas pedidas», que empieza en 0 y suma 1 con cada pulsación. No se guarda en ningún sitio.
- `prueba.js`: una prueba nueva del contador (empieza en 0 y suma en 30 pulsaciones).

## Cómo probarlo

1. `node --test prueba.js`
2. Doble clic en `index.html`: debe verse 0. Pulsar «Dame una excusa» varias veces (suma de uno en uno) y recargar (vuelve a 0).

Comprobado al construir: las 5 pruebas pasan. En Chrome sin ventana, sobre una copia temporal de `index.html` que pulsa el botón por código: empezó en 0, sumó de uno en uno hasta 30 y al recargar volvió a 0. No se ha probado con clics a mano, con doble clic desde el Finder ni en otros navegadores.

## Dudas

Ninguna.

## Resultado

Sin fallos que corregir. Revisé el cambio `babec94` y pasaron las 5 pruebas de `node --test prueba.js`.

En Node simulé 100 pulsaciones y comprobé que el contador empezó en 0 y sumó 1 en cada pulsación. Al simular una recarga en un entorno nuevo, volvió a 0 y pasó a 1 con el primer clic. No hice la prueba manual en el navegador.
