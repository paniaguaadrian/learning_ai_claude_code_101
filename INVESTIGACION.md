# Investigación

Estado: Hecha

## Recomendación

Añade el modo oscuro y claro usando variables CSS dentro de `index.html`, un atributo `data-theme` en el documento y un botón fijo arriba a la derecha con iconos de sol y luna dibujados en SVG propio que giran y se intercambian con una transición CSS. Esta solución conserva el estilo de tarjeta cómic en ambos temas (con una paleta nocturna de alto contraste ya comprobada), funciona al 100 % sin internet ni librerías externas y respeta el ajuste de «reducir movimiento». Evita librerías por CDN, el filtro `filter: invert(1)` (estropearía los GIFs) y el atributo `xmlns="http://..."` en el SVG, ya que haría fallar la prueba automática de `prueba.js` que prohíbe direcciones web en el HTML.

## Qué existe ya y qué le falta

Hoy `index.html` solo tiene los colores del modo claro escritos directamente en cada regla (sin variables CSS), y en `PLAN.md` figura aún «Modo oscuro y selector de temas» en «Fuera de esta versión». Fuera del proyecto existen botones animados listos para usar como **Toggles.dev** (`theme-toggles`) o packs de iconos por internet, además del modo oscuro automático del sistema (`prefers-color-scheme`); los primeros rompen el funcionamiento sin conexión y fallan `prueba.js`, y el modo automático del sistema por sí solo no ofrece el botón manual de sol y luna arriba a la derecha.

## Opciones comparadas

| Opción | Qué necesita | Ventajas | Inconvenientes | Coste |
|---|---|---|---|---|
| **1. Variables CSS + botón `<button>` con SVG propio animado (recomendada)** | Variables CSS en `<style>`, un `<button>` con dos SVG sencillos (sin `xmlns`) y unas líneas de JS. | 100 % offline; conserva el estilo cómic en modo noche; animación limpia y nítida en cualquier pantalla; accesible por teclado y lector de pantalla; fácil de probar. | Obliga a añadir el botón y el tema al entorno simulado de `prueba.js` y actualizar `PLAN.md` / `DECISIONES.md`. | 0 € (20–35 min aprox.). |
| **2. Solo CSS (`<input type="checkbox">` + `:has()`) con emojis (☀️/🌙)** | Un checkbox oculto, su etiqueta arriba a la derecha y reglas CSS sin JS. | No toca el `<script>` actual de `index.html`. | Los emojis cambian según el sistema y se animan peor; menos accesible que un `<button aria-pressed>`; no puede leer el tema del sistema ni guardarse sin conflictos. | 0 € (20–30 min aprox.). |
| **3. Librería externa (`toggles.dev` / CDN) o `filter: invert(1)`** | Cargar estilos/iconos externos, copiar una librería entera o invertir colores por CSS. | Animaciones prediseñadas o muy poco código con `invert(1)`. | Los CDN rompen el uso sin internet y fallan `prueba.js`; copiar la librería infla el archivo; `invert(1)` convierte los 5 GIFs de `gifs/` en negativos. | 0 € (15–30 min, con fallos o ruptura de reglas). |

**Diseño concreto propuesto (opción 1):** pasar la paleta clara actual a variables CSS y añadir una paleta nocturna cómic (fondo `#14141B`, tarjeta `#22222E`, texto `#F7F4EA`, bordes `#E8E2D0`, etiqueta `h1` `#FFD166` con texto `#1E1E24`, caja de excusa verde noche `#1A3A3A` y botón `#C93B1D` con texto blanco). Arriba a la derecha, un botón fijo de estilo cómic (`aria-label` y `aria-pressed`) con dos iconos SVG superpuestos (sol y luna) que rotan y cambian de escala/opacidad (~0,3 s), dejando margen superior en `body` para que en `320 px` nunca tape la tarjeta.

## Riesgos principales

- **Técnicos:**
  1. **`prueba.js` y SVG:** la prueba `"no carga nada de fuera"` busca `https?:` en todo `index.html`; si un `<svg>` lleva `xmlns="http://www.w3.org/2000/svg"`, la prueba fallará (en HTML5 `xmlns` es opcional y debe omitirse). Además, habrá que ampliar el entorno simulado de `prueba.js` con el botón de tema y `document.documentElement`.
  2. **`localStorage` en archivos locales (`file://`):** al abrir `index.html` con doble clic, navegadores como Firefox o Safari pueden lanzar `SecurityError` al leer o escribir `localStorage`. Si no se guarda el tema al recargar (como pasa con el contador), no hay fallo posible; si se quiere recordar, debe ir protegido en un bloque `try/catch`.
  3. **Móvil (`320 px`) y «reducir movimiento»:** el botón fijo arriba a la derecha no debe pisar la tarjeta ni provocar desplazamiento lateral; con `prefers-reduced-motion: reduce`, el cambio de sol a luna y de colores debe ser instantáneo (sin animación).
  4. **Alcance y decisiones:** Claude deberá sacar el modo oscuro de «Fuera de esta versión» en `PLAN.md` y anotar el cambio en `DECISIONES.md` cuando Adrian apruebe el plan.
- **Legales:** ninguno si los dos iconos SVG y el CSS se escriben para este proyecto sin copiar código ni iconos de terceros.
- **Privacidad:** riesgo nulo mientras todo se cargue en local sin peticiones a internet.
- **De tiempo:** intentar animaciones complejas deformando trazos SVG puede alargar la tarea y complicar la revisión; girar y cruzar dos iconos SVG limpios logra un efecto muy bueno en pocas líneas de CSS.

## Fuentes y límites (fecha: 2026-12-30)

### Comprobado
- **Estado actual del proyecto:** lectura de `index.html` (94 líneas), `prueba.js` (7 pruebas), `PLAN.md`, `REVISION.md`, `DECISIONES.md` y `gifs/` (5 archivos) el 2026-12-30 (el proyecto constaba como abierto).
- **Contrastes WCAG AA/AAA de la paleta nocturna calculados con Node.js el 2026-12-30:** `#F7F4EA` sobre `#14141B` (16,66:1), sobre `#22222E` (14,28:1) y sobre `#1A3A3A` (11,16:1); `#1E1E24` sobre `#FFD166` (11,50:1); `#FFFFFF` sobre `#C93B1D` (5,09:1); `#FFD166` sobre `#22222E` (10,90:1); `#E8E2D0` sobre `#14141B` (14,16:1).
- **`xmlns` opcional en SVG incrustado en HTML5:** [MDN Web Docs — `<svg>`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/svg) (consultado el 2026-12-30).
- **Restricciones (`SecurityError`) de `localStorage` bajo `file://`:** [MDN Web Docs — `Window: localStorage`](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) (consultado el 2026-12-30).
- **Temas claro/oscuro nativos en CSS (`prefers-color-scheme` y `color-scheme`):** [MDN Web Docs — `prefers-color-scheme`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme) (consultado el 2026-12-30).
- **Alternativa externa de botones animados evaluada:** [Toggles.dev (`theme-toggles`)](https://toggles.dev/) (consultado el 2026-12-30).

### Lo que suponemos
- Suponemos que al abrir `index.html` empieza en modo claro (o siguiendo el ajuste del sistema) y que no hace falta guardar la elección al recargar, igual que el contador vuelve a 0; si prefieres recordar el tema cuando el navegador lo permita (con `try/catch`), puedes pedirlo al aprobar el plan.
- Suponemos que los 5 GIFs de `gifs/` se muestran tal cual en modo oscuro, dentro del marco cómic, sin alterar sus colores.
- No se ha abierto `index.html` en el navegador en este paso; el diagnóstico se basa en leer el código actual y calcular los contrastes.
