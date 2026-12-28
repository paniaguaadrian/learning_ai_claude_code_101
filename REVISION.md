# Revisión

Estado: Por revisar

## Tarea

No repetir la excusa anterior

## Qué se ha cambiado

- `index.html`: el botón recuerda la última excusa y sortea entre las demás.
- `prueba.js`: una prueba nueva, 30 pulsaciones seguidas con el azar fijado en tres valores, sin repeticiones consecutivas.
- `DECISIONES.md`: Adrian reabre el proyecto.

## Cómo probarlo

1. `node --test prueba.js`
2. Doble clic en `index.html` y pulsar «Dame una excusa» 30 veces: nunca debe salir la misma dos veces seguidas.

Comprobado al construir: las 4 pruebas pasan. En Chrome sin ventana, sobre una copia temporal de `index.html` que pulsa el botón por código 3000 veces: 0 repeticiones seguidas, 0 textos vacíos y salieron las 12 excusas. No se ha probado con clics a mano, con doble clic desde el Finder ni en otros navegadores.

## Dudas

- Una excusa puede volver a salir después de otra distinta. La tarea solo pide que no salga dos veces seguidas.
