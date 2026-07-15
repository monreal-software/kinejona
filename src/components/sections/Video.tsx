"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Video() {
  return (
    <section id="video" className="py-20 md:py-28 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            title="Conoce mi trabajo"
            subtitle="Mira cómo ayudo a mis pacientes a recuperar su movimiento y calidad de vida."
          />
        </ScrollReveal>

        <ScrollReveal>
          <div className="relative max-w-4xl mx-auto">
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border border-muted-dark/50 bg-primary">
              <Image
                src="/imagenes/KineJona3.jpg"
                alt="Video de Jonathan Molina - Kinesiólogo Deportivo en Rancagua"
                width={1280}
                height={720}
                sizes="(max-width: 768px) 100vw, 1280px"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/20 to-transparent" />

              {/* Play button */}
              <a
                href={SITE_CONFIG.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 flex items-center justify-center group"
                aria-label="Ver video en YouTube"
              >
                <div className="w-20 h-20 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300">
                  <Play
                    size={32}
                    className="text-accent ml-1 fill-accent"
                  />
                </div>
              </a>

              {/* Label */}
              <div className="absolute bottom-4 left-4 right-4 text-center">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-white">
                  <Play size={14} className="fill-white" />
                  Ver en YouTube
                </span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
