/* Nuestra canción: enlaza el botón con DATOS.cancion. */
(function () {
  "use strict";
  const url = window.DATOS.cancion.spotify;
  document.querySelector("#cancion-enlace").href = url;
  // Reproductor oficial de Spotify dentro de la página
  document.querySelector("#cancion-reproductor").src = url.replace("/track/", "/embed/track/");
})();
