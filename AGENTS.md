# Test

Guía común para las tres IA de este proyecto. Léela entera antes de empezar.

## La idea

> Quiero hacer una app chorra para testear que las 23 AIs funcionan, y queiro ver como es el flujo en si.

## El equipo

| Paso | IA | Qué hace | Dónde lo deja |
|---|---|---|---|
| 1. Investigar | Gemini | Compara opciones y avisa de riesgos | `INVESTIGACION.md` |
| 2. Planificar | Claude | Divide el trabajo en tareas | `PLAN.md` |
| 3. Construir | Claude | Hace una tarea y la prueba | El código |
| 4. Revisar | Codex | Busca fallos sin tocar el código | `REVISION.md` |
| 5. Corregir | Claude | Arregla lo revisado y cierra la tarea | El código y `PLAN.md` |

Adrian decide: aprueba el plan, prueba el resultado y tiene la última palabra. Los pasos 3, 4 y 5 se repiten con cada tarea.

Las instrucciones de cada paso están en `roles/`. Haz solo el paso que te pidan.

## Reglas

- Habla con Adrian en español claro, sin jerga innecesaria.
- Las IA no comparten conversación. Lo que no quede escrito en estos archivos, la siguiente no lo sabrá.
- Trabaja una sola IA a la vez en esta carpeta.
- No cambies lo que ya está en `DECISIONES.md` sin preguntar. Si decides algo importante, apúntalo ahí con su motivo.
- Elige lo más sencillo que funcione. No añadas nada que no se haya pedido.
- No digas que algo funciona sin haberlo comprobado. Si no has podido, dilo.
- No escribas contraseñas, claves ni datos confidenciales de ninguna empresa en estos archivos. Las claves van en `.env`, que Git ignora.
- Pregunta antes de publicar, gastar dinero, enviar mensajes o borrar algo que no hayas creado tú.
- No cambies el formato de las líneas `Estado:` ni de las casillas de `PLAN.md`: el dashboard las lee.

## Commits

Los commits nuevos usan Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `test:`, `style:`) con el texto en español. Usa el correo `noreply` de GitHub que ya está configurado en esta carpeta: el repositorio es público.

## Cómo se arranca y se prueba

- **Abrir la app:** doble clic en `index.html` (o `open index.html`). No hay que instalar nada ni tener internet.
- **Probar a mano:** pulsa «Dame una excusa»; debe aparecer una excusa encima del botón.
- **Cambiar los GIFs:** salen en las excusas 3, 6, 9… (con «reducir movimiento» activado no se ven). Están en `gifs/`. Para cambiarlos, deja ahí el archivo `.gif` y pon su nombre en la lista `gifs` de `index.html` (mínimo 5, sin espacios ni acentos). Se ven mejor con proporción 4:3 (por ejemplo, 240×180).
- **Pruebas automáticas:** `node --test prueba.js` (solo para desarrollar; la app no necesita Node).
