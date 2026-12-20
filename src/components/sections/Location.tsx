"use client";

import { MapPin, Clock, Navigation } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Location() {
  return (
    <section id="ubicacion" className="py-20 md:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            title="Ubicación"
            subtitle="Atención en box en Rancagua y kinesiología a domicilio en comunas cercanas."
          />
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          <ScrollReveal direction="left">
            <div className="h-full min-h-[350px] rounded-2xl overflow-hidden shadow-lg border border-muted-dark/50">
              <iframe
                src={SITE_CONFIG.mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "350px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación de Jonathan Molina, kinesiólogo en Rancagua"
                className="w-full h-full"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div className="h-full flex flex-col justify-between space-y-6">
              <div className="space-y-6">
                <div className="flex items-start gap-4 p-5 rounded-2xl bg-muted border border-muted-dark/50">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                    <MapPin size={22} className="text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary">Dirección</h3>
                    <p className="text-text-light mt-1">{SITE_CONFIG.fullAddress}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-2xl bg-muted border border-muted-dark/50">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                    <Clock size={22} className="text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary">Horarios de atención</h3>
                    <p className="text-text-light mt-1">{SITE_CONFIG.schedule}</p>
                    <p className="text-sm text-accent mt-1 font-medium">
                      Atención a domicilio: {SITE_CONFIG.serviceAreas.join(", ")}
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={SITE_CONFIG.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-300 cursor-pointer px-8 py-4 text-lg bg-accent text-white hover:bg-accent-dark shadow-lg shadow-accent/20 hover:shadow-xl hover:shadow-accent/30 w-full"
              >
                <Navigation size={20} />
                Cómo llegar
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
