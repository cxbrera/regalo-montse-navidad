/* Nuestra canción: enlaza el botón con DATOS.cancion. */
(function () {
  "use strict";
  document.querySelector("#cancion-enlace").href = window.DATOS.cancion.spotify;
})();
