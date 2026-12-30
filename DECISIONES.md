# Decisiones

Lo más reciente, arriba. Cada decisión lleva fecha, qué se eligió y por qué.

## 2026-12-30: repositorio público en GitHub

Adrian aprueba subir el proyecto a `paniaguaadrian/learning_ai_claude_code_101` como público, con un README vistoso, porque quiere que forme parte de su CV; la condición es que no lleve información personal comprometida. Se usa `gh`, ya instalado y con sesión. El autor de los 3 commits con correo personal se cambia por la dirección `noreply` de GitHub, sin tocar contenido ni mensajes. Desde ahora, commits con Conventional Commits en español. Sin licencia, GitHub Pages ni Actions, que no se han pedido.

## 2026-12-30: modo oscuro con botón de sol y luna

Adrian aprueba añadirlo, así que el modo oscuro deja de estar fuera de la versión. Se hace con variables CSS, un botón y dos iconos SVG propios dentro de `index.html`: funciona sin internet y conserva el estilo cómic. Empieza en claro y no guarda la elección, que es lo más sencillo. El botón va arriba de la página, no fijo, para no tapar la tarjeta en móvil. Se descartan las librerías externas (rompen el uso sin internet), invertir los colores con un filtro (estropea los GIFs) y la versión solo CSS con emojis (menos accesible).

## 2026-12-28: GIFs propios en una carpeta `gifs/`

Adrian aprueba mostrar un GIF cada 3 excusas. Los GIFs son propios y van en `gifs/`, junto a `index.html`; los nombres se listan dentro de `index.html`. Así funciona sin internet ni claves y el código sigue legible. Cambia en parte «un único index.html sin dependencias»: ya no es un solo archivo, pero sigue sin cargar nada de internet. Se descartan incrustarlos en base64 (engorda y ensucia el archivo) y GIPHY (necesita internet, cuenta y una clave visible en la página).

## 2026-12-28: rediseño estilo tarjeta cómic

Adrian aprueba el diseño propuesto por Gemini: tarjeta cómic hecha con CSS propio y tipografías del sistema, dentro de `index.html`. Encaja con el humor de la app, funciona sin internet y no toca el código de las excusas. Se descartan el minimalista con modo oscuro (más sobrio) y las librerías o fuentes externas (necesitan cargar de fuera o inflan el archivo).

## 2026-12-28: proyecto reabierto

Adrian reabre el proyecto para seguir con las tareas pendientes del plan, empezando por «No repetir la excusa anterior». Sustituye al cierre de abajo.

## 2026-12-28: proyecto cerrado tras la primera tarea

Adrian probó la app en el navegador, funciona y decide cerrar el proyecto. «No repetir la excusa anterior» y «Contador de excusas» quedan sin hacer.

## 2026-12-28: un único index.html sin dependencias

La app (un generador de excusas absurdas) se hace con HTML, CSS y JavaScript dentro de un solo archivo. Se abre con doble clic, funciona sin internet y es lo más sencillo para probar el flujo. Se descartan Python en consola (menos visual) y Vite (añade instalación y dependencias).

## 2026-12-28: trabajar con tres IA

Gemini investiga, Claude construye y Codex revisa. Así, quien construye no es quien revisa.
