import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import ServicePageLayout from "@/components/seo/ServicePageLayout";

export const metadata: Metadata = {
  title: "Kinesiólogo Deportivo en Rancagua",
  description:
    "Kinesiólogo deportivo en Rancagua para lesiones musculares, esguinces, tendinopatías y retorno seguro al deporte. Atención en box y a domicilio.",
  alternates: { canonical: "https://kinejonamolina.cl/kinesiologo-deportivo-rancagua" },
  openGraph: {
    title: "Kinesiólogo Deportivo en Rancagua | Jonathan Molina",
    description:
      "Rehabilitación deportiva personalizada en Rancagua. Evaluación, tratamiento y prevención de lesiones.",
    url: "https://kinejonamolina.cl/kinesiologo-deportivo-rancagua",
  },
};

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Kinesiología deportiva en Rancagua",
    provider: { "@type": "MedicalBusiness", name: "Kinesiólogo Jonathan Molina", telephone: SITE_CONFIG.phone, url: "https://kinejonamolina.cl" },
    areaServed: { "@type": "City", name: "Rancagua" },
    serviceType: "Kinesiología deportiva",
    url: "https://kinejonamolina.cl/kinesiologo-deportivo-rancagua",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ServicePageLayout
        title="Kinesiólogo Deportivo en Rancagua"
        subtitle="Recupera tu rendimiento y vuelve a entrenar con un plan de rehabilitación deportivo personalizado."
        intro="La kinesiología deportiva se enfoca en evaluar la lesión, tratar el dolor y recuperar la función para que puedas volver a tu actividad de forma segura y progresiva."
        bullets={[
          "Evaluación funcional y deportiva según tu disciplina.",
          "Tratamiento de lesiones musculares, articulares y tendinosas.",
          "Ejercicio terapéutico para fuerza, control y movilidad.",
          "Prevención de recidivas y guía de retorno al deporte.",
          "Atención 1 a 1 en box en Rancagua o a domicilio.",
        ]}
        conditions={["Esguince de tobillo", "Distensiones musculares", "Tendinopatías", "Dolor de rodilla", "Sobrecarga por entrenamiento", "Lesiones de hombro"]}
        ctaText="Hola Jonathan, quiero agendar una evaluación de kinesiología deportiva en Rancagua."
      />
    </>
  );
}
