import type { ClubEvent } from "@/types/eventos";

/**
 * Lista oficial de eventos de CABUAP.
 * Toda la información de las tarjetas, Google Calendar y archivos .ics
 * se genera automáticamente a partir de estas propiedades.
 */
export const CLUB_EVENTS: ClubEvent[] = [
  {
    id: "posada-navidena-de-clubes-2026",
    types: ["Comunidad", "Concurso"],
    modality: "Presencial",
    title: "Posada Navideña de Clubes 2026",
    location:
      "Campus Central UPAEP — 21 Sur No. 1103, Barrio de Santiago, C.P. 72410, Puebla, Pue.",
    date: "2026-12-04",
    startTime: "12:00",
    endTime: "19:00",
    description:
      "Este viernes 4 de diciembre nos vemos en Campus Central UPAEP, de 12:00 a 7:00 p.m., para cerrar el año juntos y convivir con otras universidades.\n\nDe 1:00 a 4:00 p.m. tendremos el Contest Navideño entre Universidades, y estas son las reglas:\n• Los equipos pueden ser de 1 a 3 personas, así que puedes venir solo o con tus amigos.\n• Se permite material impreso, entonces traigan sus apuntes, libros o un handbook.\n• Para participar hay que registrarse en el formulario.\n\n¡Los esperamos para competir, convivir y celebrar juntos!",
    thumbnail:
      "/images/eventos/posada-navidena-2026.webp",
    registrationUrl: "https://forms.gle/apTW4qoVYwMVMydm9",
    registrationLabel: "Registrarse",
  },
];
