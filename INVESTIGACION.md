# Investigación

Estado: Hecha

## Recomendación

Muestra cada 3 excusas (3, 6, 9…) un GIF aleatorio sacado de una carpeta local `gifs/` con 5 o 6 GIFs propios y ligeros (creados para el proyecto y fáciles de cambiar después por los que tú quieras). Es la opción más limpia y fiable porque sigue funcionando sin internet ni claves de API, mantiene `index.html` legible para revisar y te permite poner cualquier GIF que te haga gracia con solo soltar archivos en la carpeta. Exige tu visto bueno para ajustar un punto de `DECISIONES.md` (pasar de un único archivo a `index.html` + carpeta `gifs/`) y adaptar la prueba automática de `prueba.js`, evitando así depender de internet, cuentas y reglas de APIs externas como GIPHY.

## Qué existe ya y qué le falta

La app ya cuenta las excusas pedidas (`pedidas`) y evita repetir la anterior, pero hoy no tiene imágenes ni soporte multimedia. Para mostrar GIFs existen bancos con API como **GIPHY** (`developers.giphy.com`) —**Tenor** cerró su API el 30 de junio de 2026—, pero todos obligan a tener conexión a internet, registrarse para conseguir una clave, mostrar atribución obligatoria y respetar límites de uso. Para una app local que se abre con doble clic, depender de servicios externos añade fricción innecesaria.

## Opciones comparadas

| Opción | Qué necesita | Ventajas | Inconvenientes | Coste |
|---|---|---|---|---|
| **1. Carpeta local `gifs/` con 5–6 GIFs propios (recomendada)** | Una carpeta `gifs/` junto a `index.html` y el estilo cómic actual. | 100 % offline con doble clic; cero claves ni cuentas; `index.html` sigue limpio y fácil de revisar; puedes cambiar o añadir GIFs fácilmente. | Cambia la regla de «un único archivo» en `DECISIONES.md` (requiere tu aprobación) y obliga a ajustar `prueba.js`. | 0 € (20–35 min aprox.). |
| **2. Mini-GIFs propios incrustados en `index.html` (base64)** | Codificar pequeños GIFs en texto `data:image/gif;base64,...` dentro del archivo. | Mantiene un único archivo `index.html` y funciona 100 % sin internet. | Base64 engorda el tamaño un ~33 % (solo viable para dibujos diminutos, no GIFs de vídeo); ensucia mucho `index.html` y dificulta cambiar imágenes; también toca `prueba.js`. | 0 € (25–40 min aprox.). |
| **3. API de GIFs de internet (GIPHY; Tenor cerró en junio de 2026)** | Internet, cuenta en GIPHY, clave API (beta: 100 peticiones/h) y sello «Powered by GIPHY». | Memes reales variados sin guardar archivos en el proyecto. | Rompe el uso sin internet; sin servidor no hay forma segura de ocultar la clave en `.env` (choca con `AGENTS.md`); depende de un tercero y puede fallar o limitar peticiones. | 0 € en clave beta (45–60 min + alta manual). |

**Comportamiento sugerido (opción 1):** en las excusas 3, 6, 9… aparece un bloque (o tarjeta superpuesta con estilo cómic y botón de cerrar) mostrando un GIF al azar sin repetir el anterior, y se oculta en las demás excusas; si el GIF está en la tarjeta, que se adapte a 320 px sin desplazamiento lateral.

## Riesgos principales

- **Técnicos:** `prueba.js` hoy prohíbe `src=` (junto a `https?:`, `<link`, `@import`, `fetch(`) y solo simula los elementos `boton`, `excusa` y `contador`. Habrá que actualizar `prueba.js` para seguir prohibiendo cargas externas (`https?:`, `fetch(`) mientras permite rutas locales `gifs/...`, y probar que el GIF aparece solo en múltiplos de 3. Además, los GIFs animados se reproducen solos y el CSS no los pausa: para respetar «reducir movimiento» (`prefers-reduced-motion`), conviene no animar la aparición y ofrecer cierre fácil o no mostrar el GIF animado automáticamente cuando esa preferencia esté activa.
- **Legales:** usar GIFs de películas, series o memes descargados de internet tiene riesgo de derechos de autor si algún día se publica la app. Crear 5–6 GIFs sencillos propios (o usar material con licencia libre verificada) elimina este riesgo; con GIPHY, además, sus términos prohíben guardar sus GIFs en caché y exigen el logotipo «Powered by GIPHY».
- **Privacidad:** nulo en las opciones locales (1 y 2). En la opción 3 (GIPHY o URLs externas), cada carga avisa a servidores de terceros desde tu navegador.
- **De tiempo:** buscar, descargar y recortar GIFs reales a mano o tramitar claves de API alarga una prueba rápida; generar 5–6 GIFs ligeros propios en `gifs/` permite probar todo el flujo en una sola ronda corta y cambiar las imágenes después si quieres.

## Fuentes y límites (fecha: 2026-12-28)

### Comprobado
- **Estado actual del proyecto:** lectura de `index.html`, `prueba.js`, `PLAN.md`, `REVISION.md` y `DECISIONES.md` el 2026-12-28 (el proyecto ya constaba como reabierto en `DECISIONES.md`).
- **Límites, clave beta (100 peticiones/hora) y atribución «Powered by GIPHY»:** [GIPHY Developers — API Docs](https://developers.giphy.com/docs/api/) (consultado el 2026-12-28).
- **Cierre de la API de Tenor (anunciado el 13/01/2026 y cerrada el 30/06/2026):** búsqueda web sobre el estado oficial de Tenor API en Google Developers (consultado el 2026-12-28; no se ha accedido a una página activa de `developers.google.com/tenor` tras su cierre).
- **Funcionamiento y límites de `data:` URLs (base64):** [MDN Web Docs — Data URLs](https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Schemes/data) (consultado el 2026-12-28).

### Lo que suponemos
- Suponemos que quieres mantener la app funcionando en local, sin internet y sin montar un servidor para guardar claves en `.env`. Si en realidad prefieres conectar con internet para ver memes reales de GIPHY, puedes elegir la opción 3 antes de aprobar el plan.
- Suponemos que «cada 3 excusas» significa al llegar a 3, 6, 9… (y ocultar el GIF en las excusas intermedias o al cerrarlo).
- Suponemos que quieres que el proyecto incluya sus propios GIFs ligeros listos para probar sin que tengas que descargarlos tú antes.
