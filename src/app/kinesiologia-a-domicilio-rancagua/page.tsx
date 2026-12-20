import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import ServicePageLayout from "@/components/seo/ServicePageLayout";

export const metadata: Metadata = {
  title: "Kinesiología a Domicilio en Rancagua",
  description:
    "Kinesiólogo a domicilio en Rancagua, Machalí, Los Lirios, Gultro, Coinco, Requínoa y Coya. Evaluación y rehabilitación personalizada en tu hogar.",
  alternates: { canonical: "https://kinejonamolina.cl/kinesiologia-a-domicilio-rancagua" },
  openGraph: {
    title: "Kinesiología a Domicilio en Rancagua | Jonathan Molina",
    description:
      "Atención de kinesiología a domicilio en Rancagua y comunas cercanas. Agenda por WhatsApp.",
    url: "https://kinejonamolina.cl/kinesiologia-a-domicilio-rancagua",
  },
};

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Kinesiología a domicilio en Rancagua",
    provider: { "@type": "MedicalBusiness", name: "Kinesiólogo Jonathan Molina", telephone: SITE_CONFIG.phone, url: "https://kinejonamolina.cl" },
    areaServed: SITE_CONFIG.serviceAreas.map((name) => ({ "@type": "City", name })),
    serviceType: "Kinesiología a domicilio",
    url: "https://kinejonamolina.cl/kinesiologia-a-domicilio-rancagua",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ServicePageLayout
        title="Kinesiología a Domicilio en Rancagua"
        subtitle="Rehabilitación y tratamiento kinésico en tu hogar, con atención personalizada y horarios coordinados."
        intro="La atención a domicilio permite continuar tu tratamiento con comodidad y seguridad, especialmente cuando el traslado es difícil o necesitas rehabilitación en tu propio entorno."
        bullets={[
          "Evaluación inicial y plan de tratamiento personalizado.",
          "Rehabilitación de lesiones musculoesqueléticas y deportivas.",
          "Apoyo en recuperación postoperatoria y funcional.",
          "Ejercicios terapéuticos adaptados al espacio y objetivos del paciente.",
          "Atención puntual y cercana en Rancagua y comunas cercanas.",
        ]}
        conditions={["Dolor lumbar o cervical", "Esguinces y lesiones deportivas", "Post cirugía", "Pérdida de movilidad", "Adulto mayor (movilidad)", "Rehabilitación funcional"]}
        ctaText="Hola Jonathan, quiero agendar kinesiología a domicilio en Rancagua o alrededores."
      />
    </>
  );
}
