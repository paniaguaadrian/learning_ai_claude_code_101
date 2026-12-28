# Revisión

Estado: Por revisar

## Tarea

Rediseño estilo tarjeta cómic

## Qué se ha cambiado

- `index.html`: CSS nuevo y contenedores HTML (una tarjeta `main`, la excusa encima del botón, el contador como insignia). El título hace de etiqueta amarilla. El mensaje inicial «Aquí saldrá tu excusa.» se pone con CSS, así `#excusa` sigue vacío. El `<script>` no cambia.

## Cómo probarlo

1. `node --test prueba.js`
2. Doble clic en `index.html`. Mirar el diseño, pulsar el botón (se hunde), recargar y usar Tab (se ve el foco).
3. Estrechar a 320 px: no debe haber desplazamiento lateral. Activar «reducir movimiento»: sin animación.

Comprobado al construir: las 5 pruebas pasan y el `<script>` es idéntico al anterior. En Chrome sin ventana, sobre `index.html`, a 320 y 1100 px de ancho:

- La caja mide 160 px vacía, al pulsar y con cada una de las 12 excusas.
- No hay desplazamiento lateral.
- Con el ratón pulsado el botón baja 5 px y pierde la sombra.
- Con Tab aparece el borde de foco.
- Con «reducir movimiento» la transición dura 0 s.
- He mirado capturas de la pantalla a 320 y 1100 px.

No se ha probado a mano, con doble clic desde el Finder, en Safari o Firefox ni en un móvil real.

## Dudas

- La altura fija de la caja está calculada para las excusas actuales. Una mucho más larga, o una letra muy ampliada, la haría crecer (el texto no se corta).
