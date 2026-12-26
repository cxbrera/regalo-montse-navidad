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
    { id: "linea-tiempo", nombre: "Nuestro tiempo juntos",           listo: true },
    { id: "galeria",      nombre: "Nuestras fotos",                  listo: true },
    { id: "motivos",      nombre: "Motivos por los que te quiero",    listo: true },
    { id: "cancion",      nombre: "Nuestra canción",                 listo: true },
    { id: "juego",        nombre: "¿Cuánto nos conocemos, Peque?",   listo: true },
    { id: "carta",        nombre: "Una carta para ti",               listo: true }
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
      foto: "assets/fotos/parque-sur.jpg", pie: "De vuelta en el Parque Sur", alt: "Foto del capítulo uno"
    },
    {
      numero: "Capítulo dos",
      titulo: "Un tema más",
      parrafos: [
        "Yo siempre intentaba sacar algún tema de conversación, para seguir hablando contigo.",
        "Y poco a poco, a ti y a mí nos fue creciendo algo por dentro."
      ],
      foto: "assets/fotos/espejo-blanco.jpg", pie: "Contigo", alt: "Foto del capítulo dos"
    },
    {
      numero: "Capítulo tres",
      titulo: "Enamorarnos de verdad",
      parrafos: [
        "Lo especial de lo nuestro es que nunca nos hizo falta el contacto físico para enamorarnos.",
        "Nació de lo que sentíamos, de cómo nos tratábamos y de cómo nos hacíamos sentir.",
        "De vez en cuando quedábamos para vernos. Y los dos íbamos siempre nerviosos."
      ],
      foto: "assets/fotos/blanco-y-negro.jpg", pie: "Tú y yo", alt: "Foto del capítulo tres"
    },
    {
      numero: "Capítulo cuatro",
      titulo: "25 de enero de 2025",
      parrafos: [
        "Ese día te pedí salir.",
        "Y ahí empezó, oficialmente, lo nuestro."
      ],
      foto: "assets/fotos/beso-espejo.jpg", pie: "Los bebitos juntitos", alt: "Foto del capítulo cuatro"
    }
  ],
  historiaFinal: "Y esto, peque, continuará.",
  // Línea del tiempo. fecha: "2025-01-25". Si está vacía, no se muestra ninguna fecha.
  momentos: [
    { fecha: "", titulo: "Parque Sur", texto: "Coincidimos por casualidad y nos flechamos." },
    { fecha: "", titulo: "Aquella noche", texto: "Llegué a casa y me atreví a escribirte." },
    { fecha: "2025-01-05", titulo: "Nuestro primer beso", texto: "" },
    { fecha: "2025-01-06", titulo: "Nuestro primer «te quiero»", texto: "Y nuestro primer «te amo»." },
    { fecha: "2025-01-25", titulo: "Lo nuestro", texto: "Te pedí salir." },
    { fecha: "2025-02-22", titulo: "Conocí a tu familia", texto: "Y cené en tu casa." }
  ],
  huecosMomentos: 0,

  // ----- Preparado para las siguientes fases -----
  fotos: [
    { archivo: "assets/fotos/sofa.jpg", pie: "", alt: "Javier besando a Montse en la mejilla" },
    { archivo: "assets/fotos/abrazo.jpg", pie: "", alt: "Montse abrazando a Javier" },
    { archivo: "assets/fotos/espejo-abrazo.jpg", pie: "", alt: "Abrazo frente al espejo" }
  ],
  motivos: [
    "Me encantan tus ojos.",
    "Me encanta cómo me tratas, como si fuera tu bebé.",
    "Me gusta muchísimo lo bien que me cuidas.",
    "Me haces sentir querido.",
    "Siempre intentas demostrarme lo que sientes.",
    "Me encanta tu forma de ser y todo lo que te hace única.",
    "Contigo puedo ser yo mismo, sin tener que aparentar nada.",
    "Hasta los momentos más sencillos contigo tienen algo especial.",
    "Me gusta la confianza y la conexión que hemos construido juntos.",
    "Incluso en los días normales, sigues siendo mi persona favorita."
  ],
  totalMotivos: 10,
  cancion: { titulo: "Eazt", artista: "Jay Wheeler", spotify: "https://open.spotify.com/track/4et8cFiIp4NPpWfULoukzc" },
  // correcta: 0 = primera opción (en la web se muestran desordenadas)
  // Frases al responder; se van turnando
  frasesAcierto: ["mu bieee", "mu biee mi bebé"],
  frasesFallo: ["caaasii", "esa no bobita"],
  preguntas: [
    { pregunta: "¿Qué parte de ti me encanta?", opciones: ["Tus ojos", "Tus pies", "Tus uñas"], correcta: 0 },
    { pregunta: "¿Qué plan nunca te voy a decir que no?", opciones: ["Ir a un buffet", "Ir al cine", "Ir a la playa"], correcta: 0 },
    { pregunta: "¿Cuál es mi capricho favorito?", opciones: ["Los videojuegos", "Las zapatillas", "Los perfumes"], correcta: 0 },
    { pregunta: "¿Quién pide perdón primero?", opciones: ["Yo 😛", "Tú, mi peque", "Ninguno de los dos"], correcta: 0 },
    { pregunta: "¿Qué es lo primero que voy a buscar en el buffet?", opciones: ["Las croquetas", "La pizza", "El sushi"], correcta: 0 }
  ],
  carta: [
    "Holaaa pequee:",
    "Ya es Navidad y quería tomarme el tiempo que estuve sin vernos para poder hacerte esta sorpresita, porque sé que aunq sea una bobada, te va a encantar.",
    "Bueno mi amor, que más voy a decirte. Sabes de sobra lo agradecido que estoy contigo por todo lo que has hecho y haces por mí bebé, por siempre haberme elegido a pesar de todo y estar ahí en cualquier momento.",
    "Sé que no soy el mejor novio, pero cada día que pasa me esfuerzo para poder serlo y que vivas totalmente tranquila, porque es lo que mereces.",
    "Y como es Navidad, también quiero darle las gracias a toda tu familia. Siempre se han preocupado por mí, me han abierto las puertas de su casa, me han puesto un plato de comida y nunca me han faltado el respeto. Ojalá poder ir ya con ustedes a Paraguay a conocer a los demás.",
    "Bueno peque, creo que iré dejando la carta aquí, porque por muy bonito que sea ya no sé qué más decirte, porque soy muy mono y siempre te digo cositas jiji.",
    "Feliz Navidad, te amu hasta el infinito y muchísimo más allá mi princesa hermosa y preciosa ❤️"
  ]

};
