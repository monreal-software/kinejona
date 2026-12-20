"use client";

import { MapPin, Phone, Heart, Mail } from "lucide-react";
import { InstagramIcon, YoutubeIcon } from "@/components/ui/SocialIcons";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center text-white font-bold text-lg">
                JM
              </div>
              <div>
                <p className="font-bold leading-tight">Jonathan Molina</p>
                <p className="text-xs text-accent">Kinesiólogo Deportivo</p>
              </div>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              Kinesiólogo deportivo en Rancagua. Atención personalizada en box y a domicilio en Rancagua y alrededores.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Navegación</h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-white/70 hover:text-accent transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Contacto</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-accent mt-0.5 shrink-0" />
                <span className="text-sm text-white/70">{SITE_CONFIG.fullAddress}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-accent shrink-0" />
                <a href={`tel:${SITE_CONFIG.phone}`} className="text-sm text-white/70 hover:text-accent transition-colors">
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-accent shrink-0" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="text-sm text-white/70 hover:text-accent transition-colors">
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Sígueme</h3>
            <div className="flex gap-3">
              <a
                href={SITE_CONFIG.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-red-500 transition-colors"
                aria-label="YouTube"
              >
                <YoutubeIcon size={18} />
              </a>
              <a
                href={SITE_CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-gradient-to-tr hover:from-yellow-500 hover:via-pink-500 hover:to-purple-500 transition-all"
                aria-label="Instagram"
              >
                <InstagramIcon size={18} />
              </a>
            </div>
            <p className="mt-4 text-xs text-white/50">{SITE_CONFIG.schedule}</p>
            <p className="mt-2 text-xs text-white/50">Domicilios: {SITE_CONFIG.serviceAreas.join(", ")}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-white/50">
            &copy; {currentYear} {SITE_CONFIG.name}. Todos los derechos reservados.
          </p>
          <p className="text-xs text-white/50 flex items-center gap-1">
            Hecho con <Heart size={12} className="text-red-400 fill-red-400" /> para la salud de la Región de O&apos;Higgins.
          </p>
        </div>
      </div>
    </footer>
  );
}
