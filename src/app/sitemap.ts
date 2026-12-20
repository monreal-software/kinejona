import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://kinejonamolina.cl";
  const lastModified = new Date("2026-03-20");

  return [
    { url: baseUrl, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/kinesiologia-a-domicilio-rancagua`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/kinesiologo-deportivo-rancagua`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/rehabilitacion-kinesica-postoperatoria-rancagua`, lastModified, changeFrequency: "monthly", priority: 0.9 },
  ];
}
