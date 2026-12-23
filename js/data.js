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
    { id: "historia",     nombre: "Nuestra historia",                listo: false },
    { id: "linea-tiempo", nombre: "Nuestro tiempo juntos",           listo: false },
    { id: "galeria",      nombre: "Nuestras fotos",                  listo: false },
    { id: "motivos",      nombre: "Motivos por los que nos queremos", listo: false },
    { id: "cancion",      nombre: "Nuestra canción",                 listo: false },
    { id: "juego",        nombre: "¿Cuánto nos conocemos, Peque?",   listo: false },
    { id: "carta",        nombre: "Una carta para ti",               listo: false }
  ],

  // ----- Se rellenarán en las siguientes fases -----
  historia: [],   // { titulo, texto, foto }
  momentos: [],   // { fecha: "2025-01-25", titulo, texto }
  fotos: [],      // { archivo: "assets/fotos/01.jpg", pie, alt }
  motivos: [],    // "texto del motivo"
  cancion: { titulo: "", artista: "", archivo: "assets/musica/cancion.mp3" },
  preguntas: [],  // { pregunta, opciones: [], correcta: 0 }
  carta: []       // un párrafo por línea
};
