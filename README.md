<div align="center">

# 🎭 Generador de excusas absurdas

**Una app muy tonta hecha con un método muy serio:<br>tres IA con papeles distintos y una persona que decide.**

![HTML](https://img.shields.io/badge/HTML-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-663399?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Sin dependencias](https://img.shields.io/badge/dependencias-0-2ea44f?style=for-the-badge)

| ☀️ Modo claro | 🌙 Modo oscuro |
|:---:|:---:|
| <img src="docs/claro.png" alt="La app en modo claro, con una excusa y el GIF de un caracol" width="380"> | <img src="docs/oscuro.png" alt="La app en modo oscuro, con una excusa y el GIF de un caracol" width="380"> |

*«El ascensor solo quería subir en sentido figurado.»*

</div>

---

## ✨ Qué hace

- 🎲 **Excusas al azar**, escritas para este proyecto y sin repetir la anterior.
- 🔢 **Contador** de las excusas que has necesitado.
- 🎨 **Diseño de tarjeta cómic**, adaptado a pantallas de móvil.
- 🌗 **Modo claro y oscuro** con un botón de sol y luna.
- 🐌 **Un GIF propio cada 3 excusas.**
- ♿ Se puede usar con teclado y respeta el ajuste «reducir movimiento».
- 📴 **Funciona sin internet**: sin instalación, librerías ni servidor.

<div align="center">
<img src="gifs/caracol.gif" alt="Caracol" width="150"> <img src="gifs/tostadora.gif" alt="Tostadora" width="150"> <img src="gifs/planta.gif" alt="Planta" width="150"> <img src="gifs/calcetines.gif" alt="Calcetines" width="150"> <img src="gifs/gato.gif" alt="Gato con despertador" width="150">
</div>

## 🚀 Pruébalo

```bash
git clone https://github.com/paniaguaadrian/learning_ai_claude_code_101.git
cd learning_ai_claude_code_101
open index.html   # en macOS; en otros sistemas, doble clic en el archivo
```

Necesita un navegador actual. Para las pruebas automáticas hace falta [Node.js](https://nodejs.org):

```bash
node --test prueba.js
```

## 🤖 Cómo se construyó

El objetivo real no era la app, sino **aprender a coordinar varias IA** en un proyecto. No comparten conversación: se entienden únicamente a través de archivos del repositorio.

```mermaid
flowchart LR
    G["🔍 Gemini<br>investiga"] --> P["🗺️ Claude<br>planifica"]
    P --> A{"🧑 Adrian<br>¿aprueba?"}
    A -- sí --> B["🔨 Claude<br>construye"]
    B --> R["🕵️ Codex<br>revisa"]
    R --> F["✅ Claude<br>corrige y cierra"]
    F -. siguiente idea .-> G
```

| Regla | Por qué |
|---|---|
| Quien construye no revisa | La revisión llega con ojos nuevos |
| Nada se construye sin un plan aprobado | La última palabra es humana |
| Cada tarea dice cuándo está terminada | Se puede comprobar, no opinar |
| Las decisiones se apuntan con su motivo | La siguiente IA sabe qué pasó y por qué |

## 📚 El rastro completo

Todo el proceso está a la vista:

| Archivo | Qué cuenta |
|---|---|
| [`AGENTS.md`](AGENTS.md) | Las reglas comunes para las tres IA |
| [`roles/`](roles) | Las instrucciones de cada paso |
| [`INVESTIGACION.md`](INVESTIGACION.md) | La última comparativa de Gemini |
| [`PLAN.md`](PLAN.md) | Las tareas y cómo se comprueban |
| [`DECISIONES.md`](DECISIONES.md) | Qué se eligió, qué se descartó y por qué |
| [`REVISION.md`](REVISION.md) | La última revisión |

El [historial de commits](../../commits/main) muestra el proyecto paso a paso.

---

<div align="center">

Proyecto de aprendizaje de <a href="https://github.com/paniaguaadrian">@paniaguaadrian</a> · con Claude, Gemini y Codex

</div>
