// Pruebas de index.html. Se ejecutan con: node --test prueba.js
const { test } = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");

// Ejecuta el script de la página con elementos de mentira.
function abrir(azar) {
  let pulsar;
  const texto = { textContent: "" };
  const boton = { addEventListener: (_, funcion) => { pulsar = funcion; } };
  const contador = { textContent: "0" };
  const gif = { src: "", hidden: true };
  let pulsarTema;
  const atributos = { "aria-pressed": "false" };
  const tema = {
    addEventListener: (_, funcion) => { pulsarTema = funcion; },
    getAttribute: (nombre) => atributos[nombre],
    setAttribute: (nombre, valor) => { atributos[nombre] = valor; },
  };
  const document = { getElementById: (id) => ({ boton, excusa: texto, contador, gif, tema })[id] };
  const Math_ = Object.create(Math);
  Math_.random = () => azar;
  const script = html.match(/<script>([\s\S]*)<\/script>/)[1];
  const { excusas, gifs } = vm.runInNewContext(script + "\n({ excusas, gifs });", { document, Math: Math_ });
  return { excusas, gifs, texto, contador, gif, pulsar: () => pulsar(), atributos, pulsarTema: () => pulsarTema() };
}

test("hay al menos 10 excusas distintas", () => {
  const { excusas } = abrir(0);
  assert.ok(new Set(excusas).size >= 10);
});

test("al pulsar sale una excusa, desde la primera hasta la última", () => {
  for (const azar of [0, 0.9999]) {
    const pagina = abrir(azar);
    assert.strictEqual(pagina.texto.textContent, "");
    pagina.pulsar();
    assert.ok(pagina.excusas.includes(pagina.texto.textContent));
  }
});

test("en 30 pulsaciones nunca sale la misma dos veces seguidas", () => {
  // Con el azar clavado en un valor, sin la protección se repetiría siempre.
  for (const azar of [0, 0.5, 0.9999]) {
    const pagina = abrir(azar);
    let antes = "";
    for (let i = 0; i < 30; i++) {
      pagina.pulsar();
      assert.ok(pagina.excusas.includes(pagina.texto.textContent));
      assert.notStrictEqual(pagina.texto.textContent, antes);
      antes = pagina.texto.textContent;
    }
  }
});

test("el contador empieza en 0 y suma 1 con cada pulsación", () => {
  assert.match(html, /<span id="contador">0<\/span>/);
  const pagina = abrir(0);
  for (let i = 1; i <= 30; i++) {
    pagina.pulsar();
    assert.strictEqual(String(pagina.contador.textContent), String(i));
  }
});

test("el GIF sale solo en las excusas 3, 6, 9… y no repite el anterior", () => {
  assert.match(html, /<img id="gif"[^>]* hidden>/);
  for (const azar of [0, 0.5, 0.9999]) {
    const pagina = abrir(azar);
    let antes = "";
    for (let i = 1; i <= 30; i++) {
      pagina.pulsar();
      assert.strictEqual(pagina.gif.hidden, i % 3 !== 0, `excusa ${i}`);
      if (i % 3 === 0) {
        assert.ok(pagina.gifs.some((nombre) => pagina.gif.src === "gifs/" + nombre));
        assert.notStrictEqual(pagina.gif.src, antes);
        antes = pagina.gif.src;
      }
    }
  }
});

test("hay al menos 5 GIFs distintos y están en gifs/", () => {
  const { gifs } = abrir(0);
  assert.ok(new Set(gifs).size >= 5);
  for (const nombre of gifs) {
    // Solo nombres de archivo: nada de direcciones ni de otras carpetas.
    assert.match(nombre, /^[\w-]+\.gif$/);
    const cabecera = fs.readFileSync(path.join(__dirname, "gifs", nombre)).toString("latin1", 0, 6);
    assert.match(cabecera, /^GIF8[79]a$/);
  }
});

test("el botón de tema cambia a oscuro y vuelve a claro sin tocar lo demás", () => {
  // La página arranca en claro, así que al recargar vuelve a claro.
  assert.match(html, /<button id="tema"[^>]*aria-label="Modo oscuro" aria-pressed="false"/);
  const pagina = abrir(0);
  pagina.pulsar();
  const excusa = pagina.texto.textContent;
  for (const esperado of ["true", "false", "true"]) {
    pagina.pulsarTema();
    assert.strictEqual(pagina.atributos["aria-pressed"], esperado);
  }
  assert.strictEqual(pagina.texto.textContent, excusa);
  assert.strictEqual(String(pagina.contador.textContent), "1");
  const oscuro = html.match(/:root:has\(#tema\[aria-pressed="true"\]\) \{([^}]*)\}/)[1];
  for (const color of ["#14141B", "#22222E", "#F7F4EA", "#E8E2D0", "#1A3A3A"]) assert.ok(oscuro.includes(color), color);
});

test("no carga nada de fuera", () => {
  assert.doesNotMatch(html, /https?:|<link|src=|@import|fetch\(/);
});
