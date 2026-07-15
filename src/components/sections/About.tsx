"use client";

import Image from "next/image";
import { Award, BookOpen, Heart } from "lucide-react";
import {
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
} from "@/components/ui/SocialIcons";
import { SITE_CONFIG } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";

export default function About() {
  return (
    <section id="sobre-mi" className="py-20 md:py-28 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <ScrollReveal direction="left">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-accent/10 to-secondary/10 rounded-3xl blur-xl" />
              <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-xl border border-muted-dark/50">
                <Image
                  src="/imagenes/KineJona2.jpg"
                  alt="Jonathan Molina Núñez, kinesiólogo deportivo, en su consulta de Rancagua"
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />
              </div>
            </div>
          </ScrollReveal>

          {/* Content */}
          <ScrollReveal direction="right">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary tracking-tight">
                Sobre Jonathan Molina
              </h2>
              <div className="mt-4 w-20 h-1 bg-gradient-to-r from-accent to-secondary rounded-full" />

              <div className="mt-8 space-y-4 text-text-light leading-relaxed">
                <p>
                  Hola, soy <strong className="text-text-dark">Jonathan Molina</strong>, kinesiólogo deportivo con
                  sede en el sector Cinemark de Rancagua. Mi pasión es ayudar a las personas a recuperar su
                  movimiento, superar lesiones y volver a disfrutar de una vida activa.
                </p>
                <p>
                  Creo firmemente en la <strong className="text-text-dark">atención personalizada al 100%</strong>. Cada
                  paciente es único, y por eso diseño tratamientos a medida, con un enfoque cercano, humano y
                  basado en evidencia científica.
                </p>
                <p>
                  Ya sea que necesites rehabilitarte de una cirugía, tratar un dolor crónico o recuperarte de una
                  lesión deportiva, estoy aquí para acompañarte en cada paso de tu recuperación.
                </p>
              </div>

              {/* Key points */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-white border border-muted-dark/50">
                  <Award size={20} className="text-accent shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-primary">Formación</p>
                    <p className="text-xs text-text-light">Universidad</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-white border border-muted-dark/50">
                  <BookOpen size={20} className="text-accent shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-primary">Especialización</p>
                    <p className="text-xs text-text-light">Deportiva</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-white border border-muted-dark/50">
                  <Heart size={20} className="text-accent shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-primary">Enfoque</p>
                    <p className="text-xs text-text-light">Integral</p>
                  </div>
                </div>
              </div>

              {/* Social links */}
              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.open(SITE_CONFIG.linkedin, "_blank")}
                >
                  <LinkedinIcon size={16} />
                  LinkedIn
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.open(SITE_CONFIG.instagram, "_blank")}
                >
                  <InstagramIcon size={16} />
                  Instagram
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.open(SITE_CONFIG.youtube, "_blank")}
                >
                  <YoutubeIcon size={16} />
                  YouTube
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
