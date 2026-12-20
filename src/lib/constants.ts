import {
  Activity,
  Bone,
  Dumbbell,
  HeartPulse,
  HandMetal,
  PersonStanding,
  Stethoscope,
  Swords,
  Waypoints,
  type LucideIcon,
} from "lucide-react";

export const SITE_CONFIG = {
  name: "Jonathan Molina Núñez",
  shortName: "Jonathan Molina",
  role: "Kinesiólogo Deportivo",
  location: "Rancagua, Región de O'Higgins, Chile",
  address: "Alto del Poqui 69, Rancagua, O'Higgins",
  fullAddress: "Alto del Poqui 69, 2820000 Rancagua, O'Higgins, Chile",
  phone: "+56984429171",
  phoneDisplay: "+56 9 8442 9171",
  email: "contacto@kinejonamolina.cl",
  whatsapp: "56984429171",
  whatsappMessage:
    "Hola Jonathan, necesito realizar una consulta de Kinesiología. Me podrías ayudar?",
  youtube: "https://www.youtube.com/@jonathanmolinakinesiologo",
  instagram: "https://www.instagram.com/kine_jonathan_molina/",
  googleReviews:
    "https://search.google.com/local/reviews?placeid=ChIJ34wQvBBFY5YRuSMVjW2fzkM",
  googleMapsProfile: "https://maps.app.goo.gl/c2qX4MuGZGU97jz39",
  tagline: "Recupera tu movimiento. Recupera tu calidad de vida.",
  description:
    "Kinesiólogo deportivo en Rancagua. Atención personalizada en box y a domicilio en Rancagua y alrededores. Rehabilitación deportiva, traumatológica y postoperatoria. Agenda por WhatsApp.",
  schedule: "Lunes a Sábado, 09:00 a 21:00 hrs",
  scheduleShort: "Lun a Sáb: 09:00 - 21:00",
  serviceAreas: [
    "Rancagua",
    "Machalí",
    "Los Lirios",
    "Gultro",
    "Coinco",
    "Requínoa",
    "Coya",
  ] as const,
  googleRating: 5,
  googleReviewCount: 63,
  mapEmbed:
    "https://www.google.com/maps?q=Alto+del+Poqui+69,+Rancagua,+O'Higgins,+Chile&z=17&output=embed",
  mapsLink: "https://maps.app.goo.gl/c2qX4MuGZGU97jz39",
  geo: {
    latitude: -34.1787428,
    longitude: -70.7054176,
  },
};

export const NAV_LINKS = [
  { label: "Inicio", href: "/#inicio" },
  { label: "Servicios", href: "/#servicios" },
  { label: "Sobre Mí", href: "/#sobre-mi" },
  { label: "Testimonios", href: "/#testimonios" },
  { label: "Ubicación", href: "/#ubicacion" },
  { label: "Contacto", href: "/#contacto" },
] as const;

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  href?: string;
}

export const SERVICES: Service[] = [
  {
    icon: Dumbbell,
    title: "Kinesiología Deportiva",
    description:
      "Prevención y tratamiento de lesiones deportivas para que vuelvas a rendir al máximo con seguridad.",
    href: "/kinesiologo-deportivo-rancagua",
  },
  {
    icon: Bone,
    title: "Kinesiología Traumatológica",
    description:
      "Rehabilitación de fracturas, esguinces y lesiones del sistema musculoesquelético.",
  },
  {
    icon: HandMetal,
    title: "Terapia Manual",
    description:
      "Técnicas de movilización y masaje terapéutico para aliviar el dolor y recuperar movilidad.",
  },
  {
    icon: Stethoscope,
    title: "Rehabilitación Postquirúrgica",
    description:
      "Plan de recuperación personalizado tras cirugías para recuperar función, fuerza y movimiento.",
    href: "/rehabilitacion-kinesica-postoperatoria-rancagua",
  },
  {
    icon: Waypoints,
    title: "Dolor Lumbar",
    description:
      "Evaluación y tratamiento del dolor lumbar agudo o crónico con un enfoque integral y progresivo.",
  },
  {
    icon: PersonStanding,
    title: "Dolor Cervical",
    description:
      "Alivio del dolor cervical, tortícolis y contracturas de la zona alta de la espalda.",
  },
  {
    icon: Swords,
    title: "Lesiones Deportivas",
    description:
      "Diagnóstico y tratamiento de esguinces, distensiones, tendinopatías y otras lesiones deportivas.",
    href: "/kinesiologo-deportivo-rancagua",
  },
  {
    icon: Activity,
    title: "Ejercicio Terapéutico",
    description:
      "Programas de ejercicios personalizados para recuperar fuerza, flexibilidad y equilibrio.",
  },
  {
    icon: HeartPulse,
    title: "Rehabilitación Funcional",
    description:
      "Recuperación de capacidades funcionales para volver a tus actividades diarias con confianza.",
  },
];

export interface Benefit {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const BENEFITS: Benefit[] = [
  {
    icon: Activity,
    title: "Dolores musculares",
    description:
      "¿Te duele un músculo o zona del cuerpo? Con el tratamiento adecuado puedes volver a moverte sin dolor.",
  },
  {
    icon: Swords,
    title: "Lesiones deportivas",
    description:
      "Si practicas deporte y sufriste una lesión, te ayudo a recuperarte y prevenir futuras lesiones.",
  },
  {
    icon: HeartPulse,
    title: "Rehabilitación",
    description:
      "Tras una cirugía o lesión, te acompaño con un plan personalizado en cada etapa de tu recuperación.",
  },
  {
    icon: Waypoints,
    title: "Recuperación funcional",
    description:
      "Recupera la capacidad de realizar tus actividades diarias con confianza y sin limitaciones.",
  },
  {
    icon: Bone,
    title: "Prevención",
    description:
      "No esperes a que duela. La prevención es la mejor forma de cuidar tu cuerpo y tu rendimiento.",
  },
];

export interface Testimonial {
  name: string;
  avatar: string;
  comment: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Franco Monreal",
    avatar: "",
    comment:
      "Increíble profesionalismo, atención personalizada y un trato excepcional. Desde la primera sesión se nota el conocimiento y la dedicación. Explica todo con claridad y adapta los tratamientos para lograr la mejor recuperación.",
    rating: 5,
  },
  {
    name: "Víctor Ferrada",
    avatar: "",
    comment:
      "Buenísima experiencia junto a Jonathan. Muy profesional y claro en contestar todo tipo de dudas. 1000% recomendado. Es literalmente 1 hora de sesión en donde te acompaña en todo momento en la recuperación.",
    rating: 5,
  },
  {
    name: "Gonzalo Corvalán",
    avatar: "",
    comment:
      "Llegué a él por recomendación. Sufrí una rotura total del tendón de Aquiles y fue el kinesiólogo que me trató durante todo mi periodo de recuperación post operación. Excelente profesional, muy comprometido.",
    rating: 5,
  },
  {
    name: "Constanza Suazo",
    avatar: "",
    comment:
      "La atención fue excelente, muy profesional y dedicada. Me sentí escuchada y bien acompañada durante todo el proceso. Recomiendo totalmente su trabajo, se nota que sabe lo que hace y se preocupa por sus pacientes.",
    rating: 5,
  },
  {
    name: "Ricardo Acevedo",
    avatar: "",
    comment:
      "Muy buen profesional, desde la primera sesión se empezó a notar el cambio en mi tobillo. Es literalmente una hora de atención personalizada, no como en otros lugares.",
    rating: 5,
  },
  {
    name: "Mónica Romero",
    avatar: "",
    comment:
      "Excelente la atención a mi papá; metódico, con mucha paciencia y puntual en sus visitas al domicilio. Recomendable 100%.",
    rating: 5,
  },
];

export const STATS = [
  { value: 500, suffix: "+", label: "Pacientes atendidos" },
  { value: 10, suffix: "+", label: "Años de experiencia" },
  { value: 5, suffix: "★", label: "Valoración en Google" },
  { value: 24, suffix: "h", label: "Respuesta WhatsApp" },
] as const;

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "¿Qué es la kinesiología deportiva?",
    answer:
      "La kinesiología deportiva se especializa en la prevención y tratamiento de lesiones relacionadas con la actividad física y el deporte. Incluye rehabilitación de lesiones, recuperación funcional y programas de prevención para volver a entrenar con seguridad.",
  },
  {
    question: "¿Cuánto dura una sesión de kinesiología?",
    answer:
      "Cada sesión tiene una duración aproximada de 45 a 60 minutos, dependiendo del tratamiento y las necesidades de cada paciente. La primera sesión incluye una evaluación completa para definir el plan.",
  },
  {
    question: "¿Atiendes a domicilio en Rancagua y alrededores?",
    answer:
      "Sí. Ofrezco atención tanto en mi box en Alto del Poqui 69, Rancagua, como a domicilio en Rancagua, Machalí, Los Lirios, Gultro, Coinco, Requínoa y Coya. Los horarios son flexibles para adaptarme a tu agenda.",
  },
  {
    question: "¿Necesito orden médica para asistir?",
    answer:
      "No es estrictamente necesaria, pero si tienes una orden médica o informe de imágenes ayuda a diseñar un tratamiento más preciso. También puedes agendar directamente para una evaluación.",
  },
  {
    question: "¿Cómo puedo agendar una hora y conocer los valores?",
    answer:
      "Puedes escribirme por WhatsApp para coordinar una hora y resolver tus dudas. Los valores dependen del tipo de evaluación y tratamiento, por lo que te los confirmo directamente al agendar.",
  },
  {
    question: "¿Realizas rehabilitación postquirúrgica?",
    answer:
      "Sí. La rehabilitación postquirúrgica es una de mis principales áreas. Trabajo con planes personalizados según cada cirugía y etapa de recuperación, como rodilla, hombro, tobillo o columna.",
  },
];
