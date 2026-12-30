# Investigación

Estado: Hecha

## Recomendación

Crea el repositorio `learning_ai_claude_code_101` usando la herramienta oficial de GitHub (`gh`, ya instalada en este Mac) en modo **privado** por defecto —salvo que confirmes hacerlo público— y sube la rama `main` tal cual para conservar los 18 commits que documentan todo el experimento con las tres IA. Aplica a partir de ahora **Conventional Commits** (`feat:`, `fix:`, `docs:`, `chore:`) en todos los commits nuevos (dejando intacto el historial previo, salvo que quieras cambiar antes el correo de autor de los últimos 3 commits) y añade `.claude/settings.local.json` a `.gitignore` para no subir permisos locales. Antes de ejecutar la creación y el `push`, Claude deberá confirmar contigo la visibilidad (privado o público), qué hacer con el correo personal presente en los 3 últimos commits y que `gh` tiene sesión iniciada.

## Qué existe ya y qué le falta

En esta carpeta ya existe un repositorio Git limpio en la rama `main` con 18 commits en español, 21 archivos rastreados (código, documentación, pruebas y los 5 GIFs, sin `.env` ni claves) y `gh` instalado en `/opt/homebrew/bin/gh`. Falta configurar un repositorio remoto (`git remote -v` está vacío), definir qué convención de commits usar a partir de ahora, proteger `.claude/settings.local.json` dentro del `.gitignore` del proyecto (hoy solo lo ignora la configuración global de este Mac) y crear/subir el repositorio `learning_ai_claude_code_101` en tu GitHub.

## Opciones comparadas

| Opción | Qué necesita | Ventajas | Inconvenientes | Coste |
|---|---|---|---|---|
| **1. GitHub CLI (`gh repo create --source=. --push`) desde Claude (recomendada)** | Tener sesión iniciada en `gh` (ya instalado) y tu confirmación antes de publicar. | Un solo paso limpio: crea el repo, enlaza `origin` y sube `main` sin copiar tokens ni pegar URLs. | Requiere permiso de red/sesión en `gh` (`gh auth login` si no está logueado). | 0 € (10–20 min aprox.). |
| **2. Crear el repo a mano en `github.com` y subir con `git push`** | Crearlo en el navegador y tener SSH o credenciales de Git listas. | Control visual directo de visibilidad y ajustes en la web; no depende de `gh`. | Paso manual extra y puede pedir configuración previa de SSH o credenciales. | 0 € (10–20 min aprox.). |
| **3. API de GitHub con token personal (PAT) en `.env` o servidor MCP** | Generar un token personal o instalar y configurar un servidor MCP de GitHub. | Automatizable sin `gh`. | Innecesariamente complejo teniendo `gh` instalado; añade riesgo de gestionar un token personal. | 0 € (25–40 min aprox.). |

**Convención de commits:** el estándar más extendido es **Conventional Commits v1.0.0** (`feat:`, `fix:`, `docs:`, `chore:`, `test:`, `style:`), por ejemplo `chore: añade configuración local de Claude a .gitignore` o `docs: documenta la convención de commits`. Lo más sencillo es conservar los 18 commits actuales (que muestran el flujo real de las tres IA) y aplicar Conventional Commits desde ahora, salvo que prefieras reescribir el historial o unificarlo en un único commit inicial.

## Riesgos principales

- **Privacidad (crítico antes de subir):** los 15 primeros commits usan la dirección privada `noreply` de GitHub, pero los **3 últimos commits** (`2830236`, `0e283e1`, `abb843b`) llevan una dirección personal de Gmail como autor. Si el repositorio es **público**, ese correo quedará visible para cualquiera; además, si tienes activada en GitHub la opción de bloquear `push` que expongan tu correo personal, GitHub rechazará la subida hasta corregir esos 3 commits y fijar `user.email` con tu dirección `noreply`. También conviene añadir `.claude/settings.local.json` a `.gitignore`.
- **Técnicos:** no hemos podido comprobar si `gh` tiene sesión activa ni si ya existe `learning_ai_claude_code_101` en tu cuenta. Además, `AGENTS.md` exige preguntar antes de publicar y `PLAN.md` mantiene «Publicar la app en internet» en «Fuera de esta versión»: Claude deberá diferenciar «guardar el código en GitHub» de «publicar la web (GitHub Pages)» y anotarlo en `DECISIONES.md`.
- **Legales:** todo el código, los textos y los 5 GIFs de `gifs/` se han creado para este proyecto sin material de terceros. Si el repositorio va a ser público, conviene decidir más adelante si añadir una licencia (`LICENSE`), aunque no es obligatorio para una prueba personal.
- **De tiempo:** reescribir los 18 commits antiguos o añadir extras no pedidos (GitHub Pages, GitHub Actions, MCP) complicaría innecesariamente una tarea corta.

## Fuentes y límites (fecha: 2026-12-30)

### Comprobado
- **Estado del repositorio local (2026-12-30):** rama `main` limpia, sin remoto, 18 commits, 21 archivos rastreados sin `.env` ni claves; `.claude/settings.local.json` ignorado solo por el gitignore global del Mac; `/opt/homebrew/bin/gh` instalado; 15 commits con correo `noreply` de GitHub y 3 últimos commits con correo personal de Gmail.
- **Documentación del proyecto (2026-12-30):** lectura de `AGENTS.md`, `PLAN.md`, `REVISION.md`, `DECISIONES.md`, `README.md`, `.gitignore` y `roles/` (el proyecto constaba como abierto).
- **Creación y subida con GitHub CLI:** [GitHub CLI Manual — `gh repo create`](https://cli.github.com/manual/gh_repo_create) (consultado el 2026-12-30).
- **Estándar de commits:** [Conventional Commits v1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) (consultado el 2026-12-30).
- **Bloqueo y privacidad de correo en GitHub:** [GitHub Docs — Blocking command line pushes that expose your personal email address](https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-personal-account-on-github/managing-email-preferences/blocking-command-line-pushes-that-expose-your-personal-email-address) (consultado el 2026-12-30).

### No comprobado y lo que suponemos
- **No comprobado:** no se ha podido ejecutar `gh auth status` (sin permiso de lectura a `~/.config/gh/config.yml` ni red en este entorno) ni verificar si `learning_ai_claude_code_101` ya existe en tu GitHub.
- **Suponemos** que prefieres crear el repo como **privado** salvo que digas lo contrario, conservar los 18 commits previos y aplicar Conventional Commits a partir de ahora, y subir solo el código (sin activar GitHub Pages).
