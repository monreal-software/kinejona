"use client";

import { BENEFITS } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeader from "@/components/ui/SectionHeader";

export default function HowCanIHelp() {
  return (
    <section id="como-puedo-ayudarte" className="py-20 md:py-28 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            title="¿Cómo puedo ayudarte?"
            subtitle="No importa si es un dolor que te ha acompañado por años o una lesión reciente. Estoy aquí para ayudarte a recuperar tu movimiento y tu calidad de vida."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS.map((benefit, index) => (
            <ScrollReveal key={benefit.title} delay={index * 0.1}>
              <div className="group relative h-full rounded-2xl bg-white p-6 md:p-8 border border-muted-dark/50 transition-all duration-300 hover:shadow-xl hover:shadow-accent/5 hover:-translate-y-1 hover:border-accent/30">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/10 to-secondary/10 flex items-center justify-center mb-4 group-hover:from-accent/20 group-hover:to-secondary/20 transition-colors">
                  <benefit.icon
                    size={24}
                    className="text-accent group-hover:text-accent-dark transition-colors"
                  />
                </div>
                <h3 className="text-lg font-bold text-primary mb-2">
                  {benefit.title}
                </h3>
                <p className="text-text-light leading-relaxed text-sm md:text-base">
                  {benefit.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
