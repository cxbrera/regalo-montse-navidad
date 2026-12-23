/*
  DATOS PERSONALES DEL REGALO
  Cambia aquí textos, fechas, fotos, canción y preguntas.
  Respeta las comillas y las comas.
*/
window.DATOS = {
  titulo: "Nuestro pedacito",

  pareja: {
    el:   { nombre: "Javier", apodo: "nene" },
    ella: { nombre: "Montse", apodo: "peque" }
  },

  // Formato año-mes-día
  fechaInicio: "2025-01-25",

  portada: {
    dedicatoria: "Para mi peque",
    saludoCarta: "Feliz Navidad,",
    sello: "J y M",
    desde: "Tu nene y tú, desde el",
    boton: "Abrir mi regalo"
  },

  prologo: {
    titulo: "Hola, peque",
    texto: "He guardado aquí un pedacito de nosotros. Ve despacio, que es para ti.",
    cerrar: "Volver al sobre"
  },

  // Índice de la web. Pon "listo: true" cuando la sección exista.
  secciones: [
    { id: "historia",     nombre: "Nuestra historia",                listo: true },
    { id: "linea-tiempo", nombre: "Nuestro tiempo juntos",           listo: false },
    { id: "galeria",      nombre: "Nuestras fotos",                  listo: false },
    { id: "motivos",      nombre: "Motivos por los que nos queremos", listo: false },
    { id: "cancion",      nombre: "Nuestra canción",                 listo: false },
    { id: "juego",        nombre: "¿Cuánto nos conocemos, Peque?",   listo: false },
    { id: "carta",        nombre: "Una carta para ti",               listo: false }
  ],

  // ----- Se rellenarán en las siguientes fases -----
  // Para poner una foto: foto: "assets/fotos/01.jpg"
  historia: [
    {
      numero: "Capítulo uno",
      titulo: "El día del Parque Sur",
      parrafos: [
        "Yo había quedado con unos amigos. Tú eras amiga de ellos. Y así coincidimos, en el Parque Sur.",
        "Aquel día nos flechamos los dos.",
        "Por la noche, al llegar a casa, me atreví a escribirte. Y empezamos a hablar."
      ],
      foto: "", pie: "Parque Sur", alt: "Foto del capítulo uno"
    },
    {
      numero: "Capítulo dos",
      titulo: "Un tema más",
      parrafos: [
        "Yo siempre intentaba sacar algún tema de conversación, para seguir hablando contigo.",
        "Y poco a poco, a ti y a mí nos fue creciendo algo por dentro."
      ],
      foto: "", pie: "Nuestros primeros días", alt: "Foto del capítulo dos"
    },
    {
      numero: "Capítulo tres",
      titulo: "Enamorarnos de verdad",
      parrafos: [
        "Lo especial de lo nuestro es que nunca nos hizo falta el contacto físico para enamorarnos.",
        "Nació de lo que sentíamos, de cómo nos tratábamos y de cómo nos hacíamos sentir.",
        "De vez en cuando quedábamos para vernos. Y los dos íbamos siempre nerviosos."
      ],
      foto: "", pie: "Con los nervios de siempre", alt: "Foto del capítulo tres"
    },
    {
      numero: "Capítulo cuatro",
      titulo: "25 de enero de 2025",
      parrafos: [
        "Ese día te pedí salir.",
        "Y ahí empezó, oficialmente, lo nuestro."
      ],
      foto: "", pie: "Tu nene y tu peque", alt: "Foto del capítulo cuatro"
    }
  ],
  historiaFinal: "Y esto, peque, continuará.",
  momentos: [],   // { fecha: "2025-01-25", titulo, texto }
  fotos: [],      // { archivo: "assets/fotos/01.jpg", pie, alt }
  motivos: [],    // "texto del motivo"
  cancion: { titulo: "", artista: "", archivo: "assets/musica/cancion.mp3" },
  preguntas: [],  // { pregunta, opciones: [], correcta: 0 }
  carta: []       // un párrafo por línea
};
