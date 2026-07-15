"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, MessageCircle, ChevronDown } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-dark to-primary" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(6,182,212,0.15),_transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(34,197,94,0.1),_transparent_60%)]" />

      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      {/* Geometric patterns */}
      <div className="absolute top-1/4 right-1/4 w-2 h-2 bg-accent/40 rounded-full" />
      <div className="absolute top-1/3 right-1/3 w-1.5 h-1.5 bg-secondary/30 rounded-full" />
      <div className="absolute bottom-1/3 left-1/4 w-2.5 h-2.5 bg-accent/30 rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 md:pt-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-white/90 mb-6">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                Disponibilidad inmediata
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight"
            >
              {SITE_CONFIG.name.split(" ").slice(0, 2).join(" ")}
              <span className="block text-accent mt-1">
                {SITE_CONFIG.name.split(" ").slice(2).join(" ")}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-4 text-xl md:text-2xl text-white/80 font-light"
            >
              {SITE_CONFIG.role} en{" "}
              <span className="text-secondary font-medium">Rancagua</span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-6 text-lg text-white/70 max-w-lg leading-relaxed"
            >
              {SITE_CONFIG.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-8 flex flex-col sm:flex-row gap-4"
            >
              <Button
                variant="accent"
                size="lg"
                onClick={() =>
                  window.open(
                    `https://wa.me/${SITE_CONFIG.whatsapp}`,
                    "_blank"
                  )
                }
              >
                <Phone size={20} />
                Agendar Hora
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() =>
                  window.open(
                    `https://wa.me/${SITE_CONFIG.whatsapp}?text=Hola%20Jonathan%2C%20me%20gustaría%20agendar%20una%20hora`,
                    "_blank"
                  )
                }
              >
                <MessageCircle size={20} />
                WhatsApp
              </Button>
            </motion.div>
          </div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-accent/20 to-secondary/20 rounded-3xl blur-2xl" />
              <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl shadow-black/20 border border-white/10">
                <Image
                  src="/imagenes/KineJona1.jpg"
                  alt="Kinesiólogo realizando tratamiento de rehabilitación en su consulta"
                  fill
                  priority
                  sizes="(max-width: 1024px) 0px, 600px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                    <p className="text-white font-semibold">
                      Atención personalizada 100%
                    </p>
                    <p className="text-white/70 text-sm">
                      Sector Cinemark, Rancagua
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#como-puedo-ayudarte"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 hover:text-white transition-colors"
        aria-label="Descubrir más"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown size={28} />
        </motion.div>
      </motion.a>
    </section>
  );
}
