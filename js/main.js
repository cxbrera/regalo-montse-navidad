/* Portada: rellena los textos y gestiona la apertura del sobre. */
(function () {
  "use strict";
  const datos = window.DATOS;
  const $ = (selector) => document.querySelector(selector);

  /* ---------- Textos desde data.js ---------- */
  // data-texto="portada.boton" busca DATOS.portada.boton
  document.querySelectorAll("[data-texto]").forEach((el) => {
    const valor = el.dataset.texto.split(".").reduce((obj, clave) => obj && obj[clave], datos);
    if (valor !== undefined) el.textContent = valor;
  });

  // La fecha se crea por partes para evitar desfases de zona horaria
  const [anio, mes, dia] = datos.fechaInicio.split("-").map(Number);
  const inicio = new Date(anio, mes - 1, dia);
  const formatos = {
    larga: { day: "numeric", month: "long", year: "numeric" },
    corta: { day: "2-digit", month: "2-digit", year: "numeric" }
  };
  document.querySelectorAll("[data-fecha]").forEach((el) => {
    el.textContent = inicio.toLocaleDateString("es-ES", formatos[el.dataset.fecha]);
    if (el.tagName === "TIME") el.dateTime = datos.fechaInicio;
  });

  /* ---------- Índice ---------- */
  datos.secciones.forEach((seccion) => {
    const item = document.createElement("li");
    if (seccion.listo) {
      const enlace = document.createElement("a");
      enlace.href = "#" + seccion.id;
      enlace.textContent = seccion.nombre;
      item.append(enlace);
    } else {
      item.textContent = seccion.nombre;
    }
    $("#indice").append(item);
  });

  /* ---------- Nuestra historia ---------- */
  function crear(etiqueta, clase, texto) {
    const el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto) el.textContent = texto;
    return el;
  }

  datos.historia.forEach((cap) => {
    const articulo = crear("article", "capitulo");
    const foto = crear("figure", "capitulo__foto");
    if (cap.foto) {
      const img = crear("img");
      img.src = cap.foto;
      img.alt = cap.alt;
      img.loading = "lazy";
      foto.append(img);
    } else {
      foto.append(crear("div", "capitulo__hueco", "Aquí va una foto nuestra"));
    }
    foto.append(crear("figcaption", "", cap.pie));

    const texto = crear("div", "capitulo__texto");
    texto.append(crear("p", "capitulo__numero", cap.numero), crear("h3", "", cap.titulo));
    cap.parrafos.forEach((p) => texto.append(crear("p", "", p)));

    articulo.append(foto, texto);
    $("#capitulos").append(articulo);
  });

  // Cada capítulo aparece al llegar a él. Sin soporte, se ve todo directamente.
  if ("IntersectionObserver" in window) {
    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        entrada.target.classList.remove("por-revelar");
        observador.unobserve(entrada.target);
      });
    }, { threshold: 0.2 });
    document.querySelectorAll(".capitulo__foto, .capitulo__texto").forEach((el) => {
      el.classList.add("por-revelar");
      observador.observe(el);
    });
  }

  /* ---------- Apertura ---------- */
  const portada = $("#portada");
  const contenido = $("#contenido");
  const boton = $("#abrir");
  const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");

  function mostrarContenido() {
    portada.classList.add("portada--fuera");
    portada.inert = true;
    contenido.inert = false;
    document.body.classList.remove("cerrado");
    window.scrollTo(0, 0);
    $("#prologo-titulo").focus({ preventScroll: true });
  }

  boton.addEventListener("click", () => {
    boton.disabled = true;           // evita toques dobles
    portada.classList.add("portada--abriendo");
    // Fase 4: aquí se iniciará la canción (el móvil exige un toque previo)
    setTimeout(mostrarContenido, sinMovimiento.matches ? 0 : 2800);
  });

  $("#cerrar").addEventListener("click", () => {
    portada.classList.remove("portada--abriendo", "portada--fuera");
    portada.inert = false;
    contenido.inert = true;
    boton.disabled = false;
    window.scrollTo(0, 0);
    document.body.classList.add("cerrado");
    boton.focus({ preventScroll: true });
  });
})();
