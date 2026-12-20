import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import ServicePageLayout from "@/components/seo/ServicePageLayout";

export const metadata: Metadata = {
  title: "Rehabilitación Postoperatoria en Rancagua",
  description:
    "Rehabilitación kinésica postoperatoria en Rancagua. Plan personalizado tras cirugía de rodilla, hombro, tobillo o columna. Atención en box y a domicilio.",
  alternates: { canonical: "https://kinejonamolina.cl/rehabilitacion-kinesica-postoperatoria-rancagua" },
  openGraph: {
    title: "Rehabilitación Postoperatoria en Rancagua | Jonathan Molina",
    description:
      "Recuperación postquirúrgica con kinesiología personalizada en Rancagua y alrededores.",
    url: "https://kinejonamolina.cl/rehabilitacion-kinesica-postoperatoria-rancagua",
  },
};

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Rehabilitación postoperatoria en Rancagua",
    provider: { "@type": "MedicalBusiness", name: "Kinesiólogo Jonathan Molina", telephone: SITE_CONFIG.phone, url: "https://kinejonamolina.cl" },
    areaServed: SITE_CONFIG.serviceAreas.map((name) => ({ "@type": "City", name })),
    serviceType: "Rehabilitación postquirúrgica",
    url: "https://kinejonamolina.cl/rehabilitacion-kinesica-postoperatoria-rancagua",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ServicePageLayout
        title="Rehabilitación Postoperatoria en Rancagua"
        subtitle="Acompañamiento kinésico personalizado para recuperar movilidad, fuerza y confianza después de una cirugía."
        intro="Cada cirugía y cada persona requieren un plan distinto. La rehabilitación postoperatoria busca recuperar función de forma progresiva, respetando tiempos clínicos y objetivos reales."
        bullets={[
          "Evaluación inicial según cirugía, indicaciones y etapa de recuperación.",
          "Control de dolor, inflamación y movilidad en fases tempranas.",
          "Progresión de fuerza, equilibrio y funcionalidad.",
          "Ejercicios guiados para volver a actividades diarias o deporte.",
          "Atención en box o a domicilio en Rancagua y alrededores.",
        ]}
        conditions={["Cirugía de rodilla (LCA/menisco)", "Cirugía de hombro", "Cirugía de tobillo/tendón de Aquiles", "Cirugía de columna", "Fracturas operadas", "Prótesis"]}
        ctaText="Hola Jonathan, quiero agendar rehabilitación postoperatoria en Rancagua."
      />
    </>
  );
}
