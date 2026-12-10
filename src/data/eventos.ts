export interface ClubEvent {
  id: string;
  title: string;
  category: "Concurso" | "Sesión" | "Taller" | "Comunidad";
  description: string;
  /** Fecha legible para la tarjeta */
  dateLabel: string;
  /** Hora legible para la tarjeta */
  timeLabel: string;
  location: string;
  modality: "Presencial" | "En línea" | "Híbrido";
  /** ISO-8601 con offset de Puebla (-06:00) para Google Calendar y .ics */
  startIso: string;
  endIso: string;
  /** Ruta opcional a imagen en /public/images/eventos/ */
  imageUrl?: string;
  /** Marca eventos de demostración mientras no haya agenda confirmada */
  isSample?: boolean;
}

export const CLUB_EVENTS: ClubEvent[] = [
  {
    id: "cabuap-contest-practica-ejemplo",
    title: "Contest de Práctica Tipo ICPC — Inicio de Periodo",
    category: "Concurso",
    description:
      "Evento de prueba para mostrar la integración con Google Calendar y descarga de archivo .ics. Simulación por equipos de 3 integrantes con problemas de implementación, STL y búsqueda binaria.",
    dateLabel: "Sábado 29 de agosto de 2026",
    timeLabel: "10:00 – 14:00 hrs (Hora Puebla)",
    location: "Facultad de Ciencias de la Computación (BUAP) / Por confirmar",
    modality: "Presencial",
    startIso: "2026-08-29T10:00:00-06:00",
    endIso: "2026-08-29T14:00:00-06:00",
    isSample: true,
  },
  {
    id: "cabuap-sesion-intro-ejemplo",
    title: "Sesión Informativa: ¿Cómo empezar en Programación Competitiva?",
    category: "Sesión",
    description:
      "Evento de prueba. Charla abierta para estudiantes de cualquier semestre y facultad de la BUAP sobre cómo funciona el club, el ciclo del ICPC y preparación para internships.",
    dateLabel: "Miércoles 2 de septiembre de 2026",
    timeLabel: "15:00 – 16:30 hrs (Hora Puebla)",
    location: "En línea (enlace por Discord / redes oficiales)",
    modality: "En línea",
    startIso: "2026-09-02T15:00:00-06:00",
    endIso: "2026-09-02T16:30:00-06:00",
    isSample: true,
  },
];
