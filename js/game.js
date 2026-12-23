/* Juego «¿Cuánto nos conocemos, Peque?». Lee DATOS.preguntas. */
(function () {
  "use strict";
  const preguntas = window.DATOS.preguntas;
  if (!preguntas.length) return;
  const $ = (s) => document.querySelector(s);
  const seguir = $("#juego-seguir");
  let actual = 0;
  let aciertos = 0;
  let fallos = 0;

  function mostrar() {
    const p = preguntas[actual];
    $("#juego-paso").textContent = "Pregunta " + (actual + 1) + " de " + preguntas.length;
    $("#juego-pregunta").textContent = p.pregunta;
    $("#juego-respuesta").textContent = "";
    seguir.hidden = true;
    const orden = p.opciones.map((_, i) => i).sort(() => Math.random() - 0.5);
    $("#juego-opciones").replaceChildren(...orden.map((i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "opcion";
      b.textContent = p.opciones[i];
      b.dataset.indice = i;
      b.addEventListener("click", () => responder(b, p));
      return b;
    }));
  }

  function responder(elegida, p) {
    const bien = Number(elegida.dataset.indice) === p.correcta;
    const frases = bien ? window.DATOS.frasesAcierto : window.DATOS.frasesFallo;
    const turno = bien ? aciertos++ : fallos++;
    if (!bien) elegida.classList.add("opcion--mal");
    document.querySelectorAll(".opcion").forEach((b) => {
      b.disabled = true;
      if (Number(b.dataset.indice) === p.correcta) b.classList.add("opcion--bien");
    });
    $("#juego-respuesta").textContent = frases[turno % frases.length];
    seguir.textContent = actual === preguntas.length - 1 ? "Ver resultado" : "Siguiente";
    seguir.hidden = false;
  }

  function final() {
    $("#juego-paso").textContent = "Resultado";
    $("#juego-pregunta").textContent = "Has acertado " + aciertos + " de " + preguntas.length;
    $("#juego-opciones").replaceChildren();
    $("#juego-respuesta").textContent = aciertos === preguntas.length
      ? "Me conoces de sobra, mi amor."
      : "Me tendrás que dejar explicártelo en persona.";
    seguir.textContent = "Jugar otra vez";
    actual = -1;
  }

  seguir.addEventListener("click", () => {
    if (actual === -1) { actual = 0; aciertos = 0; fallos = 0; mostrar(); }
    else if (actual < preguntas.length - 1) { actual += 1; mostrar(); }
    else final();
    $("#juego-pregunta").focus({ preventScroll: true });
  });

  mostrar();
})();
