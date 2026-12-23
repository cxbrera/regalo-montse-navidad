/* Galería Polaroid. Lee DATOS.fotos; al tocar una foto se amplía. */
(function () {
  "use strict";
  const rejilla = document.querySelector("#galeria-rejilla");
  const visor = document.querySelector("#visor");
  const grande = document.querySelector("#visor-img");

  window.DATOS.fotos.forEach((foto) => {
    const marco = document.createElement("button");
    marco.type = "button";
    marco.className = "polaroid";
    const img = document.createElement("img");
    img.src = foto.archivo;
    img.alt = foto.alt;
    img.loading = "lazy";
    const pie = document.createElement("span");
    pie.textContent = foto.pie;
    marco.append(img, pie);
    marco.addEventListener("click", () => {
      grande.src = foto.archivo;
      grande.alt = foto.alt;
      visor.showModal();
    });
    rejilla.append(marco);
  });

  document.querySelector("#visor-cerrar").addEventListener("click", () => visor.close());
  visor.addEventListener("click", (e) => { if (e.target === visor) visor.close(); });
})();
