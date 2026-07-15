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
  address: "Sector Cinemark, Rancagua",
  phone: "+56912345678",
  email: "contacto@jonathanmolinakinesiologo.cl",
  whatsapp: "56912345678",
  youtube: "https://www.youtube.com/@jonathanmolinakinesiologo",
  instagram: "https://www.instagram.com/jonathanmolinakinesiologo",
  linkedin: "https://www.linkedin.com/in/jonathanmolinakinesiologo",
  tagline: "Recupera tu movimiento. Recupera tu calidad de vida.",
  description:
    "Kinesiólogo Deportivo en Rancagua. Atención personalizada 100%, disponibilidad total. Consulta en box o a domicilio. Horarios flexibles.",
  schedule: "Lunes a Sábado — Horarios flexibles",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3344.123456789!2d-70.73!3d-34.17!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDEwJzEyLjAiUyA3MMKwNDMnNDguMCJX!5e0!3m2!1ses!2scl!4v1234567890",
  mapsLink:
    "https://www.google.com/maps/search/Sector+Cinemark+Rancagua",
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
    name: "Carolina Muñoz",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    comment:
      "Después de meses con dolor lumbar, Jonathan me ayudó a recuperarme completamente. Su trato es excelente y muy profesional. Lo recomiendo totalmente.",
    rating: 5,
  },
  {
    name: "Roberto Fernández",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    comment:
      "Tuve una lesión deportiva y gracias a su tratamiento pude volver a jugar en menos tiempo del que esperaba. Muy buen profesional y cercano.",
    rating: 5,
  },
  {
    name: "María José Soto",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    comment:
      "Lo que más valoro es la atención personalizada. Te sientes escuchado y cuidado en todo momento. La diferencia con otros kinesiólogos es notable.",
    rating: 5,
  },
  {
    name: "Andrés Contreras",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    comment:
      "Me operé de rodilla y Jonathan me diseñó un plan de recuperación perfecto. Hoy estoy mejor que antes de la cirugía. ¡Gracias!",
    rating: 5,
  },
];

export const STATS = [
  { value: 500, suffix: "+", label: "Pacientes atendidos" },
  { value: 10, suffix: "+", label: "Años de experiencia" },
  { value: 98, suffix: "%", label: "Satisfacción" },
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
      "Sí, ofrezco atención tanto en mi box en el sector Cinemark como a domicilio en Rancagua y alrededores. Los horarios son flexibles para adaptarme a tu agenda.",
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
