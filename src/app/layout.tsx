import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/constants";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} — Kinesiólogo en Rancagua | Kinesiología Deportiva y Rehabilitación`,
    template: `%s | ${SITE_CONFIG.shortName} — Kinesiólogo en Rancagua`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "kinesiólogo en Rancagua",
    "kinesiología Rancagua",
    "rehabilitación deportiva Rancagua",
    "dolor lumbar Rancagua",
    "lesiones deportivas Rancagua",
    "terapia manual Rancagua",
    "kinesiólogo deportivo Rancagua",
    "rehabilitación postquirúrgica Rancagua",
    "dolor cervical Rancagua",
    "ejercicio terapéutico Rancagua",
    "kinesiólogo cerca de Cinemark Rancagua",
    "kinesiología Región de O'Higgins",
  ],
  authors: [{ name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.name,
  metadataBase: new URL("https://jonathanmolinakinesiologo.cl"),
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: "https://jonathanmolinakinesiologo.cl",
    siteName: `${SITE_CONFIG.name} — Kinesiólogo en Rancagua`,
    title: `${SITE_CONFIG.name} — Kinesiólogo en Rancagua`,
    description: SITE_CONFIG.description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} - Kinesiólogo en Rancagua`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — Kinesiólogo en Rancagua`,
    description: SITE_CONFIG.description,
    images: ["/og-image.jpg"],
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
    canonical: "https://jonathanmolinakinesiologo.cl",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    url: "https://jonathanmolinakinesiologo.cl",
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.address,
      addressLocality: "Rancagua",
      addressRegion: "Región de O'Higgins",
      addressCountry: "CL",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -34.17,
      longitude: -70.73,
    },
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
      closes: "19:00",
    },
    medicalSpecialty: "Kinesiología",
    availableService: [
      {
        "@type": "MedicalProcedure",
        name: "Kinesiología Deportiva",
        description: "Prevención y tratamiento de lesiones deportivas",
      },
      {
        "@type": "MedicalProcedure",
        name: "Terapia Manual",
        description: "Técnicas avanzadas de movilización y masaje terapéutico",
      },
      {
        "@type": "MedicalProcedure",
        name: "Rehabilitación Postquirúrgica",
        description: "Plan de recuperación integral tras cirugías",
      },
      {
        "@type": "MedicalProcedure",
        name: "Tratamiento de Dolor Lumbar",
        description: "Tratamiento del dolor lumbar crónico y agudo",
      },
      {
        "@type": "MedicalProcedure",
        name: "Tratamiento de Dolor Cervical",
        description: "Alivio del dolor cervical y tortícolis",
      },
      {
        "@type": "MedicalProcedure",
        name: "Ejercicio Terapéutico",
        description: "Programas de ejercicios personalizados para recuperación",
      },
    ],
    sameAs: [
      SITE_CONFIG.youtube,
      SITE_CONFIG.instagram,
      SITE_CONFIG.linkedin,
    ],
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&h=750&fit=crop&crop=center",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5",
      reviewCount: "48",
      bestRating: "5",
      worstRating: "1",
    },
    priceRange: "$$",
    areaServed: {
      "@type": "City",
      name: "Rancagua",
    },
  };

  return (
    <html lang="es" className={`${inter.variable} h-full antialiased`}>
      <head>
        <link
          rel="preconnect"
          href="https://images.unsplash.com"
        />
        <meta name="theme-color" content="#0f2b46" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-surface text-text">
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
