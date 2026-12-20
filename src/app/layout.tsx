import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { FAQ_ITEMS, SITE_CONFIG } from "@/lib/constants";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.shortName} | Kinesiólogo Deportivo en Rancagua`,
    template: `%s | ${SITE_CONFIG.shortName} - Kinesiólogo en Rancagua`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "kinesiólogo en Rancagua",
    "kinesiólogo deportivo Rancagua",
    "kinesiología Rancagua",
    "rehabilitación deportiva Rancagua",
    "kinesiología a domicilio Rancagua",
    "rehabilitación postoperatoria Rancagua",
    "dolor lumbar Rancagua",
    "dolor cervical Rancagua",
    "lesiones deportivas Rancagua",
    "terapia manual Rancagua",
    "kinesiólogo Machalí",
    "kinesiología Región de O'Higgins",
  ],
  authors: [{ name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.name,
  metadataBase: new URL("https://kinejonamolina.cl"),
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: "https://kinejonamolina.cl",
    siteName: `${SITE_CONFIG.shortName} - Kinesiólogo en Rancagua`,
    title: `${SITE_CONFIG.shortName} | Kinesiólogo Deportivo en Rancagua`,
    description: SITE_CONFIG.description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} - Kinesiólogo en Rancagua`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.shortName} | Kinesiólogo Deportivo en Rancagua`,
    description: SITE_CONFIG.description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://kinejonamolina.cl",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "@id": "https://kinejonamolina.cl/#business",
    name: "Kinesiólogo Jonathan Molina",
    description: SITE_CONFIG.description,
    url: "https://kinejonamolina.cl",
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    image: "https://kinejonamolina.cl/imagenes/KineJona1.jpg",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Alto del Poqui 69",
      addressLocality: "Rancagua",
      addressRegion: "Región de O'Higgins",
      postalCode: "2820000",
      addressCountry: "CL",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE_CONFIG.geo.latitude,
      longitude: SITE_CONFIG.geo.longitude,
    },
    hasMap: SITE_CONFIG.googleMapsProfile,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "21:00",
    },
    medicalSpecialty: "Physiotherapy",
    availableService: [
      { "@type": "MedicalTherapy", name: "Kinesiología Deportiva" },
      { "@type": "MedicalTherapy", name: "Kinesiología Traumatológica" },
      { "@type": "MedicalTherapy", name: "Terapia Manual" },
      { "@type": "MedicalTherapy", name: "Rehabilitación Postquirúrgica" },
      { "@type": "MedicalTherapy", name: "Tratamiento de Dolor Lumbar" },
      { "@type": "MedicalTherapy", name: "Tratamiento de Dolor Cervical" },
      { "@type": "MedicalTherapy", name: "Rehabilitación de Lesiones Deportivas" },
      { "@type": "MedicalTherapy", name: "Ejercicio Terapéutico" },
      { "@type": "MedicalTherapy", name: "Rehabilitación Funcional" },
    ],
    sameAs: [SITE_CONFIG.youtube, SITE_CONFIG.instagram],
    areaServed: SITE_CONFIG.serviceAreas.map((area) => ({
      "@type": "City",
      name: area,
    })),
    priceRange: "$$",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <html lang="es" className={`${inter.variable} h-full antialiased`}>
      <head>
        <meta name="theme-color" content="#0f2b46" />
        <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-WNBRS3KK');`}</Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-surface text-text">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WNBRS3KK"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <a
          href="#contenido-principal"
          className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:bg-accent focus:text-white focus:p-4"
        >
          Saltar al contenido principal
        </a>
        {children}
      </body>
    </html>
  );
}

