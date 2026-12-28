# Revisión

Estado: Nada que revisar

## Tarea

Botón que da una excusa

## Qué se ha cambiado

- `index.html` (nuevo): la app, con un botón y 12 excusas propias que salen al azar.
- `prueba.js` (nuevo): 3 pruebas sin dependencias.
- `AGENTS.md`: cómo abrir y probar la app.

## Cómo probarlo

1. `node --test prueba.js`
2. Sin internet, doble clic en `index.html` y pulsar «Dame una excusa».

Comprobado al construir: las 3 pruebas pasan. En Chrome sin ventana, abriendo el archivo local con la red desactivada, 30 clics dieron 30 excusas, sin errores. No se ha probado con doble clic desde el Finder ni en otros navegadores.

## Dudas

- Puede salir la misma excusa dos veces seguidas. Es la siguiente tarea del plan.
- `prueba.js` es un segundo archivo. La app sigue siendo solo `index.html`, como dice `DECISIONES.md`.
- La idea habla de «23 AIs»; la investigación supone que es una errata por las tres IA.

## Resultado

Sin fallos que corregir en «Botón que da una excusa». Revisé los cambios de Git y confirmé que `index.html` contiene todo lo necesario para funcionar sin conexión y que `AGENTS.md` explica cómo abrirlo y probarlo.

Pasaron las 3 pruebas de `node --test prueba.js`. Además, simulé clics en Node con valores de azar controlados y comprobé que el botón puede mostrar cada una de las 12 excusas distintas. No repetí la prueba en navegador ni el doble clic desde Finder.

Evitar repeticiones consecutivas corresponde a la siguiente tarea del plan.
