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
  address: "Sector San Joaquín, Rancagua",
  phone: "+56984429171",
  email: "contacto@jonathanmolinakinesiologo.cl",
  whatsapp: "56984429171",
  youtube: "https://www.youtube.com/@jonathanmolinakinesiologo",
  instagram: "https://www.instagram.com/jonathanmolinakinesiologo",
  tagline: "Recupera tu movimiento. Recupera tu calidad de vida.",
  description:
    "Kinesiólogo Deportivo en Rancagua. Atención personalizada 100%, disponibilidad total. Consulta en box o a domicilio. Horarios flexibles.",
  schedule: "Lunes a Sábado — Horarios flexibles",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3344.123456789!2d-70.7406!3d-34.1701!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sR7CV%2BGR+Rancagua!5e0!3m2!1ses!2scl",
  mapsLink:
    "https://maps.app.goo.gl/c2qX4MuGZGU97jz39",
};

export const NAV_LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Sobre Mí", href: "#sobre-mi" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "Ubicación", href: "#ubicacion" },
  { label: "Contacto", href: "#contacto" },
] as const;

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const SERVICES: Service[] = [
  {
    icon: Dumbbell,
    title: "Kinesiología Deportiva",
    description:
      "Prevención y tratamiento de lesiones deportivas para que vuelvas a rendir al máximo.",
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
      "Técnicas avanzadas de movilización y masaje terapéutico para aliviar el dolor.",
  },
  {
    icon: Stethoscope,
    title: "Rehabilitación Postquirúrgica",
    description:
      "Plan de recuperación integral tras cirugías para recuperar función y movimiento.",
  },
  {
    icon: Waypoints,
    title: "Dolor Lumbar",
    description:
      "Tratamiento especializado del dolor lumbar crónico y agudo con enfoque integral.",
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
      "Diagnóstico y tratamiento de esguinces, distensiones, tendinopatías y más.",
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
      "Recuperación de capacidades funcionales para volver a tus actividades diarias.",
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
      "Tras una cirugía o lesión, el camino de recuperación puede ser largo. Te acompaño en cada paso.",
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
      "No esperes a que duela. La prevención es la mejor forma de cuidar tu cuerpo y tu salud.",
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
      "Increíble profesionalismo, atención personalizada y un trato excepcional. Desde la primera sesión, se nota el conocimiento y la dedicación. Explica todo con claridad y adapta los tratamientos para lograr la mejor recuperación.",
    rating: 5,
  },
  {
    name: "Víctor Ferrada",
    avatar: "",
    comment:
      "Buenísima experiencia junto a Jonathan. Muy profesional y claro en contestar todo tipo de dudas. 1000% recomendado. Es literal 1 hora de sesión en donde te acompaña en todo momento en la recuperación.",
    rating: 5,
  },
  {
    name: "Gonzalo Corvalán",
    avatar: "",
    comment:
      "Llegué a él por recomendación. Sufrí una rotura total del tendón de Aquiles y él fue el kinesiólogo que me trató durante todo mi periodo de recuperación post operación. Excelente profesional, muy comprometido.",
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
      "Excelente la atención a mi papá; metódico, con mucha paciencia, y puntual en sus visitas al domicilio. Recomendable 100%.",
    rating: 5,
  },
];

export const STATS = [
  { value: 500, suffix: "+", label: "Pacientes atendidos" },
  { value: 10, suffix: "+", label: "Años de experiencia" },
  { value: 5, suffix: "★", label: "Satisfacción" },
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
      "La kinesiología deportiva se especializa en la prevención y tratamiento de lesiones relacionadas con la actividad física y el deporte. Incluye rehabilitación de lesiones, mejora del rendimiento y programas de prevención.",
  },
  {
    question: "¿Cuánto dura una sesión de kinesiología?",
    answer:
      "Cada sesión tiene una duración aproximada de 45 a 60 minutos, dependiendo del tratamiento y las necesidades de cada paciente. El primer incluye una evaluación completa.",
  },
  {
    question: "¿Atiendes a domicilio en Rancagua?",
    answer:
      "Sí, ofrezco atención tanto en mi box en el sector San Joaquín como a domicilio en Rancagua y alrededores. Los horarios son flexibles para adaptarme a tu agenda.",
  },
  {
    question: "¿Necesito orden médica para asistir?",
    answer:
      "No es estrictamente necesaria, pero si tienes una orden médica o informe de imágenes, esto ayuda a diseñar un tratamiento más preciso. Puedes asistir directamente.",
  },
  {
    question: "¿Cuánto cuesta una consulta de kinesiología en Rancagua?",
    answer:
      "Los valores varían según el tipo de tratamiento. Contáctame por WhatsApp para conocer precios actualizados y agendar una primera evaluación sin compromiso.",
  },
  {
    question: "¿Trabajas con pacientes postquirúrgicos?",
    answer:
      "Sí, la rehabilitación postquirúrgica es uno de mis principales áreas de especialización. Trabajo con planes personalizados para cada tipo de cirugía, ya sea rodilla, hombro, columna u otras.",
  },
];
