"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";
import Button from "@/components/ui/Button";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg shadow-primary/5"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#inicio"
            className="flex items-center gap-2 group"
            aria-label="Ir al inicio"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-accent/20 group-hover:shadow-accent/40 transition-shadow">
              JM
            </div>
            <div className="hidden sm:block">
              <p className={`text-sm font-bold leading-tight ${scrolled ? "text-primary" : "text-white"}`}>
                Jonathan Molina
              </p>
              <p className={`text-[11px] font-medium ${scrolled ? "text-accent" : "text-white/80"}`}>
                Kinesiólogo Deportivo
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-3 py-2 text-sm font-medium transition-colors rounded-lg ${scrolled ? "text-text-light hover:text-accent hover:bg-accent/5" : "text-white/80 hover:text-white"}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Button
              variant="accent"
              size="sm"
              className="hidden sm:inline-flex"
              onClick={() =>
                window.open(
                  `https://wa.me/${SITE_CONFIG.whatsapp}`,
                  "_blank",
                  "noopener,noreferrer"
                )
              }
            >
              <Phone size={16} />
              Agendar Hora
            </Button>

            <button
              className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={isOpen}
            >
              {isOpen ? (
                <X size={24} className={scrolled ? "text-primary" : "text-white"} />
              ) : (
                <Menu size={24} className={scrolled ? "text-primary" : "text-white"} />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-t border-muted-dark/50 shadow-xl"
          >
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block px-4 py-3 text-sm font-medium text-text hover:text-accent hover:bg-accent/5 rounded-lg transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2">
                <Button
                  variant="accent"
                  size="md"
                  className="w-full"
                  onClick={() => {
                    window.open(
                      `https://wa.me/${SITE_CONFIG.whatsapp}`,
                      "_blank",
                      "noopener,noreferrer"
                    );
                    setIsOpen(false);
                  }}
                >
                  <Phone size={16} />
                  Agendar Hora por WhatsApp
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
