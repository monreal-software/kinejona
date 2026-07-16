"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeader from "@/components/ui/SectionHeader";
import StarRating from "@/components/ui/StarRating";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 8000);
    return () => clearInterval(timer);
  }, [next]);

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 200 : -200,
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({
      x: dir > 0 ? -200 : 200,
      opacity: 0,
    }),
  };

  const testimonial = TESTIMONIALS[current];

  return (
    <section id="testimonios" className="py-20 md:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            title="Lo que dicen mis pacientes"
            subtitle="La satisfacción de mis pacientes es mi mayor motivación."
          />
        </ScrollReveal>

        <div className="relative max-w-3xl mx-auto">
          {/* Navigation arrows */}
          <button
            onClick={prev}
            className="absolute -left-4 md:-left-16 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-muted-dark/50 flex items-center justify-center hover:bg-accent hover:text-white transition-all"
            aria-label="Testimonio anterior"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            className="absolute -right-4 md:-right-16 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-muted-dark/50 flex items-center justify-center hover:bg-accent hover:text-white transition-all"
            aria-label="Siguiente testimonio"
          >
            <ChevronRight size={20} />
          </button>

          {/* Testimonial card */}
          <div className="relative overflow-hidden rounded-2xl bg-white border border-muted-dark/50 shadow-lg p-8 md:p-12 min-h-[280px]">
            <div aria-live="polite" aria-atomic="true">
            <Quote
              size={48}
              className="absolute top-6 right-6 text-accent/10"
            />

            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="flex flex-col items-center text-center"
              >
                {testimonial.avatar ? (
                  <Image
                    src={testimonial.avatar}
                    alt={`Foto de perfil de ${testimonial.name}`}
                    width={64}
                    height={64}
                    sizes="64px"
                    className="w-16 h-16 rounded-full object-cover border-2 border-accent/20 mb-4"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-xl mb-4">
                    {testimonial.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </div>
                )}
                <StarRating rating={testimonial.rating} className="mb-4" />
                <p className="text-text leading-relaxed text-base md:text-lg italic max-w-xl">
                  &ldquo;{testimonial.comment}&rdquo;
                </p>
                <p className="mt-6 font-semibold text-primary">
                  {testimonial.name}
                </p>
              </motion.div>
            </AnimatePresence>
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {TESTIMONIALS.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > current ? 1 : -1);
                  setCurrent(index);
                }}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  index === current
                    ? "bg-accent w-8"
                    : "bg-muted-dark hover:bg-accent/50"
                }`}
                aria-label={`Ir al testimonio ${index + 1}`}
              />
            ))}
          </div>

          {/* Google reviews link */}
          <div className="text-center mt-6">
            <a
              href="https://www.google.com/search?q=Kinesiologo+Jonathan+Molina+Opiniones"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-accent hover:text-accent-dark transition-colors"
            >
              Ver todas las reseñas en Google →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
