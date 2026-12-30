# Revisión

Estado: Nada que revisar

## Tarea

Modo oscuro con botón de sol y luna

## Qué se ha cambiado

- `index.html`:
  - Los colores que cambian son ahora variables CSS.
  - Botón nuevo arriba a la derecha, con luna y sol en SVG propios. El script solo cambia su `aria-pressed`; el CSS (`:root:has(...)`) cambia colores e icono.
  - Los estilos `button` del botón de excusas pasan a `#boton`, para que no afecten al nuevo.
  - La tarjeta empieza algo más abajo (mínimo 4rem) para dejar sitio al botón, y el GIF tiene menos margen arriba.
  - En oscuro, las sombras usan el color del borde (#E8E2D0). El plan no decía qué color debían tener.
- `prueba.js`: una prueba nueva del cambio de tema.

## Cómo probarlo

1. `node --test prueba.js`
2. Sin internet, doble clic en `index.html`: empieza en claro. Pulsar la luna (pasa a oscuro y sale el sol), volver a pulsar y recargar estando en oscuro (vuelve a claro).
3. Con el teclado: Tab hasta el botón, Enter o Espacio.
4. Probar a 320 px y con «reducir movimiento».

Comprobado al construir: las 8 pruebas pasan. En Chrome sin ventana, abriendo `index.html` como archivo local, a 320×640, 1100×760 y 700×400:

- Los colores de los dos temas coinciden con el plan y los GIFs no llevan filtro.
- El botón no tapa la tarjeta, se desplaza con la página y no hay desplazamiento lateral.
- Cambia con ratón, Enter y Espacio; el árbol de accesibilidad da «Modo oscuro», pulsado sí/no.
- El foco se ve en los dos temas y al recargar vuelve a claro.
- El giro dura 0,3 s, y 0 s con «reducir movimiento».

No se ha probado a mano, con doble clic desde el Finder, con un lector de pantalla real, en Safari o Firefox ni en un móvil real. El giro no lo he visto en movimiento.

## Dudas

- El cambio de tema usa `:has()`, que no existe en navegadores antiguos (Firefox anterior a la versión 121, por ejemplo): allí el botón no cambiaría nada.

## Resultado

Sin fallos que corregir. Revisé el cambio `0e283e1` y pasaron las 8 pruebas de `node --test prueba.js`.

En Chrome sin ventana comprobé que Enter alterna entre los dos temas. A 320 px y sin conexión, Tab mostró el foco, Espacio activó el modo oscuro y la recarga restauró el claro. El botón quedó 12 px por encima de la tarjeta y no hubo desplazamiento lateral. La transición pasó de 0,3 s a 0 s con movimiento reducido.

Verifiqué el cambio de `aria-pressed`. No probé un lector de pantalla real ni otros navegadores.
