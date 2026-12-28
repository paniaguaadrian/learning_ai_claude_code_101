# Revisión

Estado: Nada que revisar

## Tarea

Un GIF cada 3 excusas

## Qué se ha cambiado

- `gifs/` (nueva): 5 GIFs propios de 240×180, dibujados para este proyecto (caracol, tostadora, planta, calcetines y gato con despertador).
- `index.html`: en las excusas 3, 6, 9… muestra debajo del contador un GIF al azar, distinto del anterior; en las demás lo esconde. Con «reducir movimiento» el CSS no lo muestra. El sorteo sin repetir es ahora una función que usan las excusas y los GIFs. La tarjeta ya no se centra en vertical, sino que queda anclada arriba, para que el botón no se mueva cuando sale o desaparece el GIF.
- `prueba.js`: dos pruebas nuevas (múltiplos de 3 sin repetir, y archivos de `gifs/`). La prueba que prohíbe cargas de internet no cambia.
- `AGENTS.md`: cómo cambiar los GIFs.

## Cómo probarlo

1. `node --test prueba.js`
2. Sin internet, doble clic en `index.html` y pulsar el botón: GIF en la 3, 6, 9… y en las demás no.
3. Activar «reducir movimiento»: no debe verse ningún GIF.

Comprobado al construir: las 7 pruebas pasan. En Chrome sin ventana, abriendo `index.html` como archivo local y con 30 clics de ratón a 320 y 1100 px de ancho:

- El GIF salió solo en los múltiplos de 3, se cargó siempre y nunca se repitió seguido.
- No hubo desplazamiento lateral y el botón no se movió.
- En 320×640 el GIF cabe entero; el borde inferior de la tarjeta queda fuera y hay algo de desplazamiento vertical.
- Con «reducir movimiento» no se vio ningún GIF.

No se ha probado a mano, con doble clic desde el Finder, en Safari o Firefox ni en un móvil real. La animación solo la he mirado en fotogramas sueltos, no en movimiento.

## Dudas

- El programa que dibujó los GIFs no está en el proyecto: los GIFs son archivos normales que se pueden sustituir.

## Resultado

Sin fallos que corregir. Revisé el cambio `368e239` y pasaron las 7 pruebas de `node --test prueba.js`.

Abrí el archivo local en Chrome sin ventana, con la red desactivada y a 320 px de ancho. En 90 pulsaciones automáticas aparecieron 30 GIFs, solo en los múltiplos de 3 y sin repeticiones consecutivas. Se cargaron los cinco archivos. Con «reducir movimiento» activado no se mostró ningún GIF en otras 90 pulsaciones. No hubo desplazamiento lateral en ninguna serie.

No probé el doble clic desde Finder ni otros navegadores.
