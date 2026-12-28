# Plan

Estado: Aprobado

## Objetivo

- **Para quién:** Adrian.
- **Qué resuelve:** probar el flujo de trabajo entre las tres IA con una app tonta, un generador de excusas absurdas.
- **Cómo sabremos que funciona:** se abre `index.html` con doble clic, se pulsa un botón y sale una excusa. Además, cada tarea habrá pasado por construir, revisar y corregir.

La app es `index.html`, con el HTML, el CSS y el JavaScript dentro, más una carpeta `gifs/` con sus imágenes: sin nada cargado de internet y sin instalar nada. Las excusas se escriben para este proyecto, sin copiarlas de otras webs.

## Tareas

- [x] Botón que da una excusa
  - Terminada cuando: al abrir `index.html` con doble clic y sin internet hay un botón y, al pulsarlo, aparece una excusa al azar de una lista propia de al menos 10; y `AGENTS.md` explica cómo abrir y probar la app.
- [x] No repetir la excusa anterior
  - Terminada cuando: al pulsar 30 veces seguidas, nunca sale la misma excusa dos veces seguidas.
- [x] Contador de excusas
  - Terminada cuando: la página muestra cuántas excusas se han pedido, empieza en 0, suma 1 con cada pulsación y vuelve a 0 al recargar.
- [x] Rediseño estilo tarjeta cómic
  - Terminada cuando: al abrir `index.html` se ve sobre fondo crema (#FFF8E7) una tarjeta blanca con borde oscuro (#1E1E24) y sombra sólida, con una etiqueta amarilla (#FFD166) arriba, la excusa en una caja menta (#E6F7F2) con un mensaje inicial, un botón rojo coral (#C93B1D, texto blanco) que se hunde al pulsarlo y muestra el foco con el teclado, y el contador en una insignia debajo; la caja mantiene su altura al salir la primera excusa; en una pantalla de 320 px de ancho no hay desplazamiento lateral; con «reducir movimiento» activado no hay animación; solo cambian el CSS y los contenedores HTML (el `<script>` queda igual) y las 5 pruebas de `prueba.js` pasan.
- [ ] Un GIF cada 3 excusas
  - Terminada cuando: al abrir `index.html` con doble clic y sin internet, en las excusas 3, 6, 9… aparece dentro de la tarjeta un GIF al azar de al menos 5 propios guardados en `gifs/`, distinto del anterior, y en las demás no se ve ninguno; en una pantalla de 320 px de ancho no hay desplazamiento lateral; con «reducir movimiento» activado no se muestra el GIF; `AGENTS.md` explica cómo cambiar los GIFs; y `prueba.js` comprueba los múltiplos de 3, que no se repita y que los archivos existan, sigue prohibiendo cargas de internet y pasa entera.

## Fuera de esta versión

- Guardar el contador o un historial.
- Copiar o compartir excusas.
- Generar excusas con una IA en directo.
- Servidores, bases de datos y herramientas como Vite.
- Modo oscuro y selector de temas.
- Librerías CSS, fuentes de internet, ilustraciones aparte de los GIFs y animaciones con JavaScript.
- GIFs de internet (GIPHY u otros).
- Ventana superpuesta con botón de cerrar para el GIF.
- Publicar la app en internet.
