"use client";

import { MapPin, Clock, Navigation } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";

export default function Location() {
  return (
    <section id="ubicacion" className="py-20 md:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            title="Ubicación"
            subtitle="Encuéntrame en el sector San Joaquín de Rancagua. Horarios flexibles para adaptarme a tu agenda."
          />
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Map */}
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
                title="Ubicación de Jonathan Molina Kinesiólogo en Rancagua"
                className="w-full h-full"
              />
            </div>
          </ScrollReveal>

          {/* Info */}
          <ScrollReveal direction="right">
            <div className="h-full flex flex-col justify-between space-y-6">
              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4 p-5 rounded-2xl bg-muted border border-muted-dark/50">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                    <MapPin size={22} className="text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary">Dirección</h3>
                    <p className="text-text-light mt-1">
                      {SITE_CONFIG.address}
                    </p>
                  </div>
                </div>

                {/* Schedule */}
                <div className="flex items-start gap-4 p-5 rounded-2xl bg-muted border border-muted-dark/50">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                    <Clock size={22} className="text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary">
                      Horarios de Atención
                    </h3>
                    <p className="text-text-light mt-1">
                      {SITE_CONFIG.schedule}
                    </p>
                    <p className="text-sm text-accent mt-1 font-medium">
                      También atiendo a domicilio
                    </p>
                  </div>
                </div>
              </div>

              <Button
                variant="accent"
                size="lg"
                className="w-full"
                onClick={() => window.open(SITE_CONFIG.mapsLink, "_blank", "noopener,noreferrer")}
              >
                <Navigation size={20} />
                Cómo Llegar
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
