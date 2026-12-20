"use client";

import Link from "next/link";
import { SERVICES } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";

export default function Services() {
  return (
    <section id="servicios" className="py-20 md:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            title="Servicios"
            subtitle="Tratamientos de kinesiología en Rancagua, en box y a domicilio, adaptados a tu objetivo y condición."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => {
            const content = (
              <Card className="h-full group">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center mb-5 shadow-lg shadow-primary/10 group-hover:shadow-primary/20 transition-shadow">
                  <service.icon size={26} className="text-white" />
                </div>
                <h3 className="text-lg font-bold text-primary mb-2">{service.title}</h3>
                <p className="text-text-light text-sm leading-relaxed">{service.description}</p>
                {service.href ? (
                  <p className="mt-4 text-sm font-semibold text-accent">Ver tratamiento →</p>
                ) : null}
              </Card>
            );

            return (
              <ScrollReveal key={service.title} delay={index * 0.08}>
                {service.href ? (
                  <Link href={service.href} className="block h-full" aria-label={`Ver ${service.title}`}>
                    {content}
                  </Link>
                ) : (
                  content
                )}
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
