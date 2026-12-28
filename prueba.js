// Pruebas de index.html. Se ejecutan con: node --test prueba.js
const { test } = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");

// Ejecuta el script de la página con un botón y un párrafo de mentira.
function abrir(azar) {
  let pulsar;
  const texto = { textContent: "" };
  const boton = { addEventListener: (_, funcion) => { pulsar = funcion; } };
  const contador = { textContent: "0" };
  const document = { getElementById: (id) => ({ boton, excusa: texto, contador })[id] };
  const Math_ = Object.create(Math);
  Math_.random = () => azar;
  const script = html.match(/<script>([\s\S]*)<\/script>/)[1];
  const excusas = vm.runInNewContext(script + "\nexcusas;", { document, Math: Math_ });
  return { excusas, texto, contador, pulsar: () => pulsar() };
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

test("no carga nada de fuera", () => {
  assert.doesNotMatch(html, /https?:|<link|src=|@import|fetch\(/);
});
