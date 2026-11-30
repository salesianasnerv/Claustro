/*
  LISTA DE UTILIDADES DEL PORTAL
  ------------------------------
  Para añadir una utilidad, copia un bloque { ... } y cambia los datos.

  - titulo:      nombre que aparece en la tarjeta.
  - descripcion: una frase corta.
  - url:         dirección completa (https://...).
  - icono:       uno de estos: pastoral, estrella, sol, corazon, wc, calendario,
                 documento, personas, reloj, libro, regalo, grafica, reserva, carpeta, correo, enlace, aula,
                 incidencia.
  - etiqueta:    (opcional) texto pequeño, p. ej. "Nuevo".
                 Para poner varias: ["ESO", "Bachillerato"].
  - externa:     (opcional) true para que se abra en una pestaña nueva
                 (Outlook, SharePoint…). Las demás se abren en la misma pestaña.

  Hay tres apartados: general, pastoral y etapas.
  GENERAL está dividido en grupos (Enlaces y Utilidades): cada utilidad va
  dentro del grupo que le corresponda, en el orden en que quieras que salga.
  Las ETAPAS aparecen en el orden en que están escritas. Para crear una etapa
  nueva (p. ej. Infantil o Primaria), copia un bloque de etapa completo.
*/

window.PORTAL = {
  curso: "2026-2027",

  // Formulario de propuestas (al final del portal).
  // prueba: true  -> no envía nada; muestra en pantalla el asunto y el contenido del correo.
  // prueba: false -> envía el correo de verdad.
  propuestas: { correo: "web@nervion.salesianas.org", prueba: false },

  // General se divide en grupos; aparecen en el orden en que están escritos.
  general: [
    {
      nombre: "Enlaces",
      utilidades: [
        {
          titulo: "Outlook",
          descripcion: "Correo del colegio (cuenta @salesianas.org).",
          url: "https://outlook.office.com/mail/",
          icono: "correo",
          externa: true,
        },
        {
          titulo: "SharePoint",
          descripcion: "Sitio del colegio en SharePoint: documentos y carpetas compartidas del claustro.",
          url: "https://salesianas.sharepoint.com/sites/E-NER",
          icono: "carpeta",
          externa: true,
        },
      ],
    },
    {
      nombre: "Utilidades",
      utilidades: [
        {
          titulo: "Calendario",
          descripcion: "Calendario del curso por meses, con filtros por etapa y suscripción en el móvil.",
          url: "https://calendario-nervion.vercel.app/",
          icono: "calendario",
        },
        {
          titulo: "Reserva de espacios",
          descripcion: "Reserva de aulas, espacios, iPads y portátiles del colegio.",
          url: "https://reserva-espacios.vercel.app/",
          icono: "reserva",
        },
        {
          titulo: "Biblioteca",
          descripcion: "Catálogo, reservas y préstamos de libros de la biblioteca del colegio.",
          url: "https://biblioteca-nervion.vercel.app/",
          icono: "libro",
        },
        {
          titulo: "PAC",
          descripcion: "Plan Anual de Centro: cada equipo redacta sus apartados y se descarga en PDF o Word.",
          url: "https://pac-nervion.vercel.app/",
          icono: "documento",
        },
        {
          titulo: "Incidencias",
          descripcion: "Avisos de averías, mobiliario, mantenimiento, material y cuentas de Microsoft 365 y Google, con seguimiento de cada ticket.",
          url: "https://incidencias-nervion.vercel.app/",
          icono: "incidencia",
        },
      ],
    },
  ],

  // La primera es la web de Pastoral completa; las demás aparecen debajo,
  // como accesos directos a lo que hay dentro de ella.
  pastoral: [
    {
      titulo: "Pastoral | General",
      descripcion: "Lema, Buenos días, Bocadillo Solidario, Adviento y otras propuestas de Pastoral.",
      url: "https://pastoral-claustro.vercel.app/",
      icono: "pastoral",
    },
    {
      titulo: "Lema del curso",
      descripcion: "«Aquí y ahora»: el lema, la canción y su sentido para este curso.",
      url: "https://salesianas.org/aqui-y-ahora/",
      icono: "estrella",
    },
    {
      titulo: "Buenos Días",
      descripcion: "Calendario y guías de los Buenos Días por etapas.",
      url: "https://pastoral-bbdd.vercel.app/",
      icono: "sol",
    },
    {
      titulo: "Bocadillo solidario",
      descripcion: "Recuento del Bocadillo solidario para tutores y responsables de Pastoral.",
      url: "https://pastoral-bocadillo.vercel.app/",
      icono: "corazon",
    },
    {
      titulo: "Adviento 2026",
      descripcion: "Campaña «Presente»: Buenos días de todas las etapas, celebraciones y el símbolo de la caja de regalo.",
      url: "https://pastoral-adviento.vercel.app/",
      icono: "regalo",
    },
    {
      titulo: "Angelito Burlón",
      descripcion: "El cuento ilustrado, el vídeo y los proyectos de Adviento para Infantil, 1.º a 3.º de Primaria y familias.",
      url: "https://angelito-burlon.vercel.app/",
      icono: "libro",
      etiqueta: ["Infantil", "Primaria"],
    },
  ],

  // Webs de cada equipo (aparecen en el formulario de propuestas, sección "Por equipos").
  // Mismo formato que las demás utilidades. De momento no hay ninguna.
  equipos: [],

  etapas: [
    {
      nombre: "Primaria, ESO y Bachillerato",
      utilidades: [
        {
          titulo: "Horarios y sustituciones",
          descripcion: "Sustituciones y avisos del día, dónde está cada compañero/a, horarios de profesorado y grupos, y recreos.",
          url: "https://horarios-nervion.vercel.app/",
          icono: "reloj",
          etiqueta: ["ESO", "Bachillerato"],
        },
        {
          titulo: "Control de baños",
          descripcion: "Registro de las salidas al baño del alumnado e informes por clase, franjas horarias o alumno/a.",
          url: "https://control-wc.vercel.app/",
          icono: "wc",
          etiqueta: ["ESO", "Bachillerato"],
        },
        {
          titulo: "Orientación",
          descripcion: "Atención a la diversidad: alumnado con seguimiento, medidas, proceso de derivación, plantillas y recursos.",
          url: "https://orientacion-nervion.vercel.app/",
          icono: "personas",
          etiqueta: "ESO",
        },
        {
          titulo: "Bachillerato",
          descripcion: "Calendario de exámenes (el profesorado los añade con Microsoft 365), suscripción a los calendarios de cada clase y enlaces de la PEvAU.",
          url: "https://bachillerato-nervion.vercel.app/",
          icono: "calendario",
          etiqueta: "Bachillerato",
        },
        {
          titulo: "Distribución del aula",
          descripcion: "Monta el plano del aula, sienta al alumnado (por niveles, parejas que no deben coincidir, atención a la diversidad) e imprime la distribución.",
          url: "https://aula-nervion.vercel.app/",
          icono: "aula",
          etiqueta: ["Primaria", "ESO", "Bachillerato"],
        },
      ],
    },
  ],
};
