"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeader from "@/components/ui/SectionHeader";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 md:py-28 bg-surface">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            title="Preguntas Frecuentes"
            subtitle="Resolvemos las dudas más comunes sobre kinesiología y atención en Rancagua."
          />
        </ScrollReveal>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, index) => (
            <ScrollReveal key={item.question} delay={index * 0.05}>
              <div className="rounded-xl border border-muted-dark/50 bg-white overflow-hidden transition-all hover:border-accent/30">
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="w-full flex items-center gap-3 p-5 text-left cursor-pointer"
                  aria-expanded={openIndex === index}
                >
                  <HelpCircle
                    size={20}
                    className="text-accent shrink-0"
                  />
                  <span className="flex-1 font-semibold text-primary text-sm md:text-base">
                    {item.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown size={18} className="text-text-light" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-5 pb-5 pl-12">
                        <p className="text-text-light text-sm md:text-base leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
