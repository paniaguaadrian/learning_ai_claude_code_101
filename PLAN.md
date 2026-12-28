# Plan

Estado: Aprobado

## Objetivo

- **Para quién:** Adrian.
- **Qué resuelve:** probar el flujo de trabajo entre las tres IA con una app tonta, un generador de excusas absurdas.
- **Cómo sabremos que funciona:** se abre `index.html` con doble clic, se pulsa un botón y sale una excusa. Además, cada tarea habrá pasado por construir, revisar y corregir.

Será un único archivo (`index.html`) con el HTML, el CSS y el JavaScript dentro: sin archivos externos, sin instalar nada y sin conexión a internet. Las excusas se escriben para este proyecto, sin copiarlas de otras webs.

## Tareas

- [x] Botón que da una excusa
  - Terminada cuando: al abrir `index.html` con doble clic y sin internet hay un botón y, al pulsarlo, aparece una excusa al azar de una lista propia de al menos 10; y `AGENTS.md` explica cómo abrir y probar la app.
- [x] No repetir la excusa anterior
  - Terminada cuando: al pulsar 30 veces seguidas, nunca sale la misma excusa dos veces seguidas.
- [x] Contador de excusas
  - Terminada cuando: la página muestra cuántas excusas se han pedido, empieza en 0, suma 1 con cada pulsación y vuelve a 0 al recargar.

## Fuera de esta versión

- Guardar el contador o un historial.
- Copiar o compartir excusas.
- Generar excusas con una IA en directo.
- Servidores, bases de datos y herramientas como Vite.
- Un diseño muy elaborado.
- Publicar la app en internet.
