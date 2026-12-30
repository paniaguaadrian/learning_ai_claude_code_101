# Revisión

Estado: Por revisar

## Tarea

Preparar el repositorio para subirlo, y subirlo a GitHub como público con un README vistoso (las dos tareas juntas: Adrian pidió crear el repositorio ya, antes de la revisión).

## Qué se ha cambiado

- `.gitignore`: ignora `.claude/settings.local.json`.
- `AGENTS.md`: convención de commits.
- Historial: los 3 commits con correo personal, y el de preparación, llevan el correo `noreply` de GitHub. El contenido y los mensajes no cambian. Los identificadores sí: `2830236`, `0e283e1` y `abb843b` ya no existen en `main`.
- `README.md` nuevo y capturas en `docs/`, hechas con Chrome sin ventana sobre una copia temporal que fija el azar.
- Repositorio público `paniaguaadrian/learning_ai_claude_code_101`.

## Cómo probarlo

1. `node --test prueba.js`
2. `git log main --format='%ae %ce' | sort | uniq -c`: solo debe salir el correo `noreply`.
3. `gh repo view paniaguaadrian/learning_ai_claude_code_101 --web`: mirar que es público y que el README se ve bien (imágenes, tablas y diagrama).
4. `git rev-parse main` y `git ls-remote origin main`: mismo commit.

Antes de subir se buscó en todos los archivos y en el historial: correos, rutas del equipo, apellido, claves y comentarios en los GIFs.

## Dudas

- El repositorio no tiene licencia: se puede ver, pero no se concede permiso para reutilizarlo.
