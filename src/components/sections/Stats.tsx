"use client";

import { STATS } from "@/lib/constants";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function Stats() {
  return (
    <section id="numeros" className="py-16 md:py-20 bg-gradient-to-r from-primary via-primary-dark to-primary relative overflow-hidden">
      <h2 className="sr-only">Números que respaldan nuestro trabajo</h2>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(6,182,212,0.1),_transparent_70%)]" />
      <div className="absolute top-10 left-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-60 h-60 bg-secondary/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat, index) => (
            <ScrollReveal key={stat.label} delay={index * 0.15}>
              {stat.suffix === "★" ? (
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-accent">
                    {"★★★★★"}
                  </div>
                  <div className="mt-2 text-sm md:text-base text-text-light font-medium">
                    {stat.label}
                  </div>
                </div>
              ) : (
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                />
              )}
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
