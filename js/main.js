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

  const boton = $("#abrir");

  /* ---------- Índice ---------- */
  datos.secciones.forEach((seccion) => {
    // Solo se ven (y aparecen en el índice) las secciones marcadas como listas
    $("#" + seccion.id).hidden = !seccion.listo;
    if (!seccion.listo) return;
    const item = document.createElement("li");
    const enlace = document.createElement("a");
    enlace.href = "#" + seccion.id;
    enlace.textContent = seccion.nombre;
    item.append(enlace);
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

  /* ---------- Línea del tiempo ---------- */
  function pintarContador() {
    const ahora = new Date();
    const hoy = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());
    let meses = (hoy.getFullYear() - anio) * 12 + hoy.getMonth() - (mes - 1);
    if (hoy.getDate() < dia) meses -= 1;
    const ultimoMes = new Date(anio, mes - 1 + meses, dia);
    const diaEnMs = 86400000;
    const partes = [
      [Math.floor(meses / 12), "año", "años"],
      [meses % 12, "mes", "meses"],
      [Math.round((hoy - ultimoMes) / diaEnMs), "día", "días"]
    ];
    $("#contador").replaceChildren(...partes.map(([n, uno, varios]) => {
      const grupo = crear("div");
      grupo.append(crear("dt", "", n === 1 ? uno : varios), crear("dd", "", String(n)));
      return grupo;
    }));
    $("#total-dias").textContent = "Son " + Math.round((hoy - inicio) / diaEnMs) + " días contigo.";
  }
  pintarContador();
  boton.addEventListener("click", pintarContador);

  datos.momentos.forEach((momento) => {
    const item = crear("li");
    if (momento.fecha) {
      const [a, me, d] = momento.fecha.split("-").map(Number);
      item.append(crear("time", "", new Date(a, me - 1, d).toLocaleDateString("es-ES", formatos.larga)));
    }
    item.append(crear("h3", "", momento.titulo), crear("p", "", momento.texto));
    $("#momentos").append(item);
  });
  for (let i = 0; i < datos.huecosMomentos; i++) {
    $("#momentos").append(crear("li", "hilo__hueco", "Un momento por añadir"));
  }

  /* ---------- Motivos ---------- */
  const abiertos = new Set();
  datos.motivos.forEach((motivo, i) => {
    const item = crear("li", "carta-motivo");
    const sobre = crear("button", "carta-motivo__boton");
    sobre.type = "button";
    sobre.setAttribute("aria-expanded", "false");
    const etiqueta = crear("span", "carta-motivo__numero", "Motivo " + (i + 1));
    const texto = crear("span", "carta-motivo__texto", motivo);
    texto.hidden = true;
    sobre.append(etiqueta, texto);
    sobre.addEventListener("click", () => {
      const abrir = texto.hidden;
      texto.hidden = !abrir;
      sobre.setAttribute("aria-expanded", String(abrir));
      item.classList.toggle("carta-motivo--abierta", abrir);
      abiertos.add(i);
      const total = datos.motivos.length;
      $("#cuenta").textContent = abiertos.size === total
        ? "Ya los has abierto todos, mi amor."
        : "Has abierto " + abiertos.size + " de " + total;
    });
    item.append(sobre);
    $("#sobres").append(item);
  });

  /* ---------- Carta final ---------- */
  datos.carta.forEach((parrafo) => $("#carta-papel").append(crear("p", "", parrafo)));
  $("#carta-abrir").addEventListener("click", () => {
    const sobre = $("#carta-abrir");
    sobre.setAttribute("aria-expanded", "true");
    sobre.classList.add("final__sobre--abierto");
    setTimeout(() => {
      sobre.hidden = true;
      $("#carta-papel").hidden = false;
      $("#carta-papel").focus({ preventScroll: true });
    }, sinMovimiento.matches ? 0 : 700);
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
