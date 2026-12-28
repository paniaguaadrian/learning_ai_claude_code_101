# Investigación

Estado: Hecha

## Recomendación

Rediseña la app usando solo CSS dentro del mismo `index.html` con un estilo de **tarjeta pop / cómic** (fondo crema cálido, tarjeta blanca con borde oscuro y sombra marcada, caja destacada para la excusa, botón llamativo con efecto de pulsación y contador en forma de insignia). Esta estética encaja con el humor del generador de excusas, transforma por completo su aspecto actual (hoy solo tiene 3 líneas de CSS) y respeta la decisión vigente de funcionar en local, sin internet ni archivos externos. Evita librerías externas, fuentes online y animaciones con JavaScript que puedan romper la batería de pruebas actual (`prueba.js`).

## Qué existe ya y qué le falta

Hoy `index.html` apenas tiene 3 líneas de CSS: fondo blanco sin color, el botón gris por defecto del navegador y texto suelto sin jerarquía visual. Fuera del proyecto existen hojas de estilo minimalistas como **Pico CSS** (`picocss.com`), Tailwind por CDN o fuentes de Google Fonts, pero todas cargan recursos externos o añaden cientos de líneas ajenas a la app; usarlas rompería la decisión de `DECISIONES.md` (un solo archivo sin conexión) y haría fallar la prueba automática `"no carga nada de fuera"` de `prueba.js`.

## Opciones comparadas

| Opción | Qué necesita | Ventajas | Inconvenientes | Coste |
|---|---|---|---|---|
| **1. CSS propio estilo «tarjeta pop / cómic» en `index.html` (recomendada)** | Solo CSS dentro de `<style>` y pequeños contenedores HTML. | Mucha personalidad y humor; 100 % offline; alto contraste comprobado; no toca el `<script>` ni rompe `prueba.js`. | Estética llamativa; si prefieres algo serio o modo oscuro, habría que cambiar la paleta. | 0 € (15–25 min aprox.). |
| **2. CSS propio minimalista + modo oscuro automático** | CSS dentro de `<style>` usando `prefers-color-scheme`. | Aspecto limpio, elegante y adaptado al tema claro/oscuro del sistema. | Más sobria para una app de excusas absurdas; obliga a comprobar el contraste en dos paletas. | 0 € (20–30 min aprox.). |
| **3. Librería CSS externa (Pico CSS / CDN) o Google Fonts** | Enlace a internet o copiar toda la librería dentro de `index.html`. | Aspecto cuidado con menos CSS propio. | Rompe el uso sin internet y falla `prueba.js`; copiarla entera inflaría innecesariamente `index.html`. | 0 € (15–25 min + cambiar reglas/pruebas). |

**Diseño concreto propuesto (opción 1):** página centrada sobre fondo crema (`#FFF8E7`) con tarjeta blanca (`#FFFFFF`), borde oscuro (`#1E1E24`) y sombra sólida desplazada; pequeña etiqueta superior en amarillo (`#FFD166`); caja de excusa en menta suave (`#E6F7F2`) con altura mínima fija (evita saltos) y mensaje inicial por CSS (`#excusa:empty::before`); botón principal en rojo coral (`#C93B1D`, texto blanco) con efecto de hundimiento al pulsar y foco visible; contador en una pastilla discreta debajo; adaptable a móvil y respetando `prefers-reduced-motion`.

## Riesgos principales

- **Técnicos:** `prueba.js` exige cero cargas externas (`https?:`, `<link`, `src=`, `@import`, `fetch(`), que `#excusa` arranque con texto vacío (`""`), mantener los identificadores `boton`, `excusa` y `<span id="contador">0</span>`, y simula un entorno mínimo sin `classList` ni `style`. Hacer todo el rediseño solo con CSS (sin añadir efectos en el `<script>`) evita romper esas pruebas. Además, en `PLAN.md` figura aún «Un diseño muy elaborado» en «Fuera de esta versión»: Claude deberá actualizar `PLAN.md` (y anotar el cambio en `DECISIONES.md` si procede) al planificar.
- **Legales:** ninguno si se usa CSS propio y tipografías del sistema, sin copiar hojas de estilo, ilustraciones ni fuentes de terceros.
- **Privacidad:** riesgo nulo mientras no se carguen fuentes ni librerías desde servidores externos (CDNs o Google Fonts), que podrían registrar peticiones.
- **De tiempo:** es fácil dispersarse probando colores o añadiendo funciones extra (selector de tema, botón de copiar, animaciones complejas); ceñirse a una única estética cerrada mantiene la tarea corta y fácil de revisar.

## Fuentes y límites (fecha: 2026-12-28)

### Comprobado
- **Estado actual del proyecto:** lectura directa de `index.html` (54 líneas, 3 de CSS), `prueba.js` (5 pruebas), `PLAN.md` (3 tareas hechas), `REVISION.md` y `DECISIONES.md` (proyecto ya constaba como reabierto) el 2026-12-28.
- **Contrastes WCAG AA (≥ 4,5:1) verificados con cálculo en Node.js el 2026-12-28:** `#1E1E24` sobre `#FFF8E7` (15,66:1), sobre `#FFFFFF` (16,58:1), sobre `#E6F7F2` (14,96:1) y sobre `#FFD166` (11,50:1); `#FFFFFF` sobre `#C93B1D` (5,09:1).
- **Guía de contraste accesible WCAG:** [MDN Web Docs — Color contrast](https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG/Perceivable/Color_contrast) (consultado el 2026-12-28).
- **Respeto a usuarios con movimiento reducido:** [MDN Web Docs — `prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) (consultado el 2026-12-28).
- **Alternativa externa evaluada:** [Pico CSS](https://picocss.com/) (consultado el 2026-12-28).

### Lo que suponemos
- Al no especificarse una estética concreta, suponemos que buscas un diseño alegre y con humor acorde a la app (si prefieres un estilo sobrio con modo oscuro, puedes elegir la opción 2 antes de aprobar el plan).
- Suponemos que sigue vigente la decisión de `DECISIONES.md` de mantener un único `index.html` sin internet ni dependencias.
- El aspecto actual se ha evaluado leyendo el código de `index.html`, no abriéndolo visualmente en el navegador.
