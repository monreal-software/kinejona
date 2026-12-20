"use client";

import Image from "next/image";
import { Award, BookOpen, Heart } from "lucide-react";
import { InstagramIcon, YoutubeIcon } from "@/components/ui/SocialIcons";
import { SITE_CONFIG } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function About() {
  return (
    <section id="sobre-mi" className="py-20 md:py-28 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <ScrollReveal direction="left">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-accent/10 to-secondary/10 rounded-3xl blur-xl" />
              <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-xl border border-muted-dark/50">
                <Image
                  src="/imagenes/KineJona2.jpg"
                  alt="Jonathan Molina Núñez, kinesiólogo deportivo en Rancagua"
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary tracking-tight">
                Sobre Jonathan Molina
              </h2>
              <div className="mt-4 w-20 h-1 bg-gradient-to-r from-accent to-secondary rounded-full" />

              <div className="mt-8 space-y-4 text-text-light leading-relaxed">
                <p>
                  Hola, soy <strong className="text-text-dark">Jonathan Molina</strong>, kinesiólogo deportivo con atención en{" "}
                  <strong className="text-text-dark">{SITE_CONFIG.address}</strong>. Mi objetivo es ayudarte a recuperar tu movimiento, superar lesiones y volver a tus actividades con confianza.
                </p>
                <p>
                  Creo en la <strong className="text-text-dark">atención personalizada al 100%</strong>. Cada paciente es único, por eso diseño tratamientos a medida con un enfoque cercano, humano y basado en evidencia.
                </p>
                <p>
                  Atiendo en box y también a domicilio en {SITE_CONFIG.serviceAreas.join(", ")}. Ya sea una lesión deportiva, dolor musculoesquelético o rehabilitación postquirúrgica, te acompaño en cada etapa del proceso.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-white border border-muted-dark/50">
                  <Award size={20} className="text-accent shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-primary">Atención</p>
                    <p className="text-xs text-text-light">Personalizada</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-white border border-muted-dark/50">
                  <BookOpen size={20} className="text-accent shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-primary">Enfoque</p>
                    <p className="text-xs text-text-light">Basado en evidencia</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-white border border-muted-dark/50">
                  <Heart size={20} className="text-accent shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-primary">Acompañamiento</p>
                    <p className="text-xs text-text-light">Cercano y claro</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={SITE_CONFIG.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-300 px-4 py-2 text-sm border-2 border-primary text-primary hover:bg-primary hover:text-white"
                >
                  <InstagramIcon size={16} />
                  Instagram
                </a>
                <a
                  href={SITE_CONFIG.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-300 px-4 py-2 text-sm border-2 border-primary text-primary hover:bg-primary hover:text-white"
                >
                  <YoutubeIcon size={16} />
                  YouTube
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
