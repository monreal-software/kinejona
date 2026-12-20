import Link from "next/link";
import { Phone, MessageCircle, MapPin, Clock } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeader from "@/components/ui/SectionHeader";

interface ServicePageProps {
  title: string;
  subtitle: string;
  intro: string;
  bullets: string[];
  conditions: string[];
  ctaText: string;
}

export default function ServicePageLayout({ title, subtitle, intro, bullets, conditions, ctaText }: ServicePageProps) {
  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(ctaText)}`;

  return (
    <>
      <Navbar />
      <main className="bg-surface">
        <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-gradient-to-br from-primary via-primary-dark to-primary text-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-accent font-medium mb-4">
              <Link href="/" className="hover:underline">Inicio</Link> / <Link href="/#servicios" className="hover:underline">Servicios</Link>
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{title}</h1>
            <p className="mt-5 text-lg md:text-xl text-white/80 max-w-3xl">{subtitle}</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-semibold bg-accent text-white hover:bg-accent-dark transition-colors">
                <MessageCircle size={18} /> Agendar por WhatsApp
              </a>
              <a href={`tel:${SITE_CONFIG.phone}`} className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-semibold border border-white/30 text-white hover:bg-white/10 transition-colors">
                <Phone size={18} /> Llamar
              </a>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[2fr_1fr] gap-10">
            <ScrollReveal>
              <div>
                <SectionHeader title="¿En qué consiste?" subtitle={intro} centered={false} />
                <h2 className="text-2xl font-bold text-primary mb-4">Cómo te puedo ayudar</h2>
                <ul className="space-y-3 mb-10">
                  {bullets.map((item) => (
                    <li key={item} className="flex gap-3 text-text-light"><span className="text-accent mt-1">•</span><span>{item}</span></li>
                  ))}
                </ul>
                <h2 className="text-2xl font-bold text-primary mb-4">Motivos de consulta frecuentes</h2>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {conditions.map((item) => (
                    <li key={item} className="rounded-xl bg-muted border border-muted-dark/50 px-4 py-3 text-text-light text-sm">{item}</li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <aside className="bg-white rounded-2xl border border-muted-dark/50 shadow-lg p-6 space-y-4 h-fit">
                <h2 className="text-lg font-bold text-primary">Atención en Rancagua</h2>
                <div className="flex gap-3 text-sm text-text-light"><MapPin size={18} className="text-accent shrink-0 mt-0.5" /><span>{SITE_CONFIG.fullAddress}</span></div>
                <div className="flex gap-3 text-sm text-text-light"><Clock size={18} className="text-accent shrink-0 mt-0.5" /><span>{SITE_CONFIG.schedule}</span></div>
                <div className="text-sm text-text-light"><span className="font-medium text-text-dark">Domicilio:</span> {SITE_CONFIG.serviceAreas.join(", ")}.</div>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold bg-accent text-white hover:bg-accent-dark transition-colors">
                  <MessageCircle size={18} /> Consultar por WhatsApp
                </a>
                <p className="text-xs text-text-light">La evaluación y el tratamiento se adaptan a cada persona. No se prometen resultados iguales para todos los casos.</p>
              </aside>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
