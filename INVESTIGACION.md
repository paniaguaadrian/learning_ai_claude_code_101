# Investigación

Estado: Hecha

## Recomendación

Haz una miniaplicación web en un único archivo (`index.html`) con HTML, CSS y JavaScript sin instalar nada, como el generador de excusas absurdas ya esbozado en `PLAN.md`. Es la forma más rápida de probar el flujo completo entre Gemini, Claude y Codex porque se abre con doble clic en cualquier navegador y cada tarea se comprueba en segundos. Deja fuera servidores, bases de datos, herramientas complejas e inteligencia artificial en directo, ya que solo añadirían tiempo de montaje sin aportar nada a la prueba.

## Qué existe ya y qué le falta

Ya existen generadores de excusas gratuitos en internet, como el clásico **BOFH Excuse Server** (`bofh.d00t.org`) y servicios públicos como **BOFH Excuses API** (`bofh.bombeck.io`). Sin embargo, usar algo ya hecho no cubre el verdadero objetivo de este proyecto: ver en tu ordenador cómo trabajan en cadena tus tres IA (investigar, planificar, construir, revisar y corregir) sobre un proyecto real.

## Opciones comparadas

| Opción | Qué necesita | Ventajas | Inconvenientes | Coste |
|---|---|---|---|---|
| **1. Un solo archivo `index.html` (recomendada)** | Solo un navegador web. | Cero instalación, funciona sin internet, es visual y muy fácil de dividir en tareas pequeñas para construir y revisar. | Si el proyecto creciera mucho, convendría separar estructura, diseño y lógica en varios archivos. | 0 € (15–30 min aprox.). |
| **2. Programa de consola en Python** | Python (comprobado en este Mac: `3.9.6`). | Muy simple y sin parte visual que maquetar; fácil de probar desde la terminal. | Menos vistosa y menos parecida a una app normal que una página con botón. | 0 € (15–30 min aprox.). |
| **3. App web con Vite (entorno moderno)** | Node.js 20.19+ o 22.12+ (comprobado aquí: `v24.24.0`) e instalar paquetes. | Preparada para proyectos grandes y recarga automática al guardar cambios. | Excesivo para una prueba rápida: añade dependencias, carpetas extra y más cosas que pueden fallar. | 0 € (45–60 min aprox.). |

## Riesgos principales

- **Técnicos:** abrir `index.html` directamente desde el ordenador (sin servidor) impide cargar archivos externos con ciertas funciones modernas de JavaScript; si todo va dentro del mismo `index.html`, este riesgo desaparece. Además, si dos IA trabajaran a la vez o sin actualizar los archivos de estado, podrían pisarse los cambios.
- **Legales:** ninguno relevante si las excusas se redactan dentro del proyecto (sin copiar textos con derechos de autor de otras webs) y la app se queda en local.
- **Privacidad:** riesgo nulo mientras funcione sin internet, sin cuentas y sin enviar datos fuera. No hace falta ninguna clave ni archivo `.env`.
- **De tiempo:** el mayor riesgo es añadir extras (guardar historial, diseño muy elaborado o conectar una IA externa) y alargar una prueba cuyo fin es observar el flujo de trabajo.

## Fuentes y límites (fecha: 2026-12-28)

### Comprobado
- **Estado del proyecto y entorno local:** archivos del repositorio (`AGENTS.md`, `DECISIONES.md`, `PLAN.md`) y versiones instaladas en este equipo (`Python 3.9.6` y `Node.js v24.24.0`), verificados el 2026-12-28.
- **Uso de HTML, CSS y JavaScript directamente en el navegador:** [MDN Web Docs — Getting started with the web](https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web) (consultado el 2026-12-28).
- **Requisitos de Node.js para Vite (20.19+ o 22.12+):** [Vite — Getting Started](https://vite.dev/guide/) (consultado el 2026-12-28).
- **Generadores de excusas ya existentes:** [BOFH Excuses Generator](https://bofh.d00t.org/) y [BOFH Excuses API](https://bofh.bombeck.io/) (encontrados en búsqueda web el 2026-12-28; no se han abierto directamente en el navegador).

### Lo que suponemos
- En `AGENTS.md` pone *"testear que las 23 AIs funcionan"*; suponemos que es una errata por **"las 3 IA"** (Gemini, Claude y Codex), tal como indican el resto del documento y `DECISIONES.md`. Si realmente quisieras probar más de tres IA, habría que revisar el planteamiento.
- Suponemos que la app es solo para uso local en tu ordenador y no se va a publicar en internet, en línea con el borrador actual de `PLAN.md`.
- Los tiempos estimados en la tabla son aproximados y dependen de cuántas rondas de revisión haga Codex.
