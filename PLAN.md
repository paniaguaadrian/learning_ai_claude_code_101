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
- [x] Un GIF cada 3 excusas
  - Terminada cuando: al abrir `index.html` con doble clic y sin internet, en las excusas 3, 6, 9… aparece dentro de la tarjeta un GIF al azar de al menos 5 propios guardados en `gifs/`, distinto del anterior, y en las demás no se ve ninguno; en una pantalla de 320 px de ancho no hay desplazamiento lateral; con «reducir movimiento» activado no se muestra el GIF; `AGENTS.md` explica cómo cambiar los GIFs; y `prueba.js` comprueba los múltiplos de 3, que no se repita y que los archivos existan, sigue prohibiendo cargas de internet y pasa entera.
- [x] Modo oscuro con botón de sol y luna
  - Terminada cuando: al abrir `index.html` se ve en claro, como ahora, y un botón arriba a la derecha de la página (se desplaza con ella y nunca tapa la tarjeta, tampoco a 320 px) cambia a oscuro y vuelve a claro; en oscuro el fondo es #14141B, la tarjeta #22222E, el texto #F7F4EA, los bordes #E8E2D0, la caja de la excusa #1A3A3A, la etiqueta sigue amarilla con texto oscuro, el botón de excusas sigue rojo coral y los GIFs no cambian de color; el icono pasa de luna a sol (dibujos SVG propios) con un giro de unos 0,3 s, sin animación si está «reducir movimiento»; el botón se usa con el teclado, el foco se ve en los dos temas y el lector de pantalla sabe si el modo oscuro está activado; al recargar vuelve a claro; sigue sin haber desplazamiento lateral ni cargas de internet; y `prueba.js` comprueba el cambio de tema y pasa entera.
- [ ] Preparar el repositorio para subirlo
  - Terminada cuando: `.gitignore` incluye `.claude/settings.local.json`; `AGENTS.md` explica que los commits nuevos usan Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `test:`, `style:`) con el texto en español; Git usa en esta carpeta el correo `noreply` de GitHub; ningún commit de `main` lleva el correo personal, sin cambiar el contenido ni los mensajes de los anteriores; y las 8 pruebas pasan.
- [ ] Subir el código a un repositorio público de GitHub con un README vistoso
  - Terminada cuando: existe `paniaguaadrian/learning_ai_claude_code_101` como público, creado con `gh` después de comprobar que ni los archivos ni el historial llevan datos personales o claves; `README.md` explica con capturas qué es la app, cómo probarla y cómo trabajaron las tres IA, sin afirmar nada que no haya pasado; el repositorio, es el remoto `origin` de esta carpeta, y su rama `main` tiene el mismo último commit que la local, también después de cerrar la tarea; GitHub Pages queda desactivado.

## Fuera de esta versión

- Guardar el contador o un historial.
- Copiar o compartir excusas.
- Generar excusas con una IA en directo.
- Servidores, bases de datos y herramientas como Vite.
- Recordar el tema al recargar o seguir el del sistema.
- Más temas aparte del claro y el oscuro.
- Librerías CSS, fuentes de internet, ilustraciones aparte de los GIFs y animaciones con JavaScript.
- GIFs de internet (GIPHY u otros).
- Ventana superpuesta con botón de cerrar para el GIF.
- Publicar la app en internet (subir el código al repositorio no publica la web).
- Licencia, GitHub Pages y GitHub Actions.
- Reescribir los mensajes de los commits anteriores.
