"use client";

import { useState } from "react";
import { Phone, MessageCircle, MapPin, Send, Loader2, Mail } from "lucide-react";
import { InstagramIcon, YoutubeIcon } from "@/components/ui/SocialIcons";
import { SITE_CONFIG } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xjgngeda";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setError(null);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: JSON.stringify({
          nombre: formData.get("name"),
          telefono: formData.get("phone"),
          motivo: formData.get("reason"),
        }),
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) throw new Error("Error al enviar");

      setSubmitted(true);
      form.reset();
      setTimeout(() => setSubmitted(false), 5000);
    } catch {
      setError("Hubo un error al enviar. Intenta nuevamente o contáctame por WhatsApp.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contacto" className="py-20 md:py-28 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            title="Contacto"
            subtitle="¿Tienes alguna consulta? Escríbeme y te responderé a la brevedad."
          />
        </ScrollReveal>

        <div className="grid lg:grid-cols-[2fr_3fr] gap-8 items-start">
          <ScrollReveal direction="left">
            <div className="space-y-6">
              <div className="space-y-4">
                <a href={`tel:${SITE_CONFIG.phone}`} className="flex items-center gap-3 p-4 rounded-xl bg-white border border-muted-dark/50 hover:border-accent/30 hover:shadow-lg transition-all">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Phone size={18} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-text-light">Teléfono</p>
                    <p className="text-sm font-semibold text-primary">{SITE_CONFIG.phoneDisplay}</p>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(SITE_CONFIG.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-xl bg-white border border-muted-dark/50 hover:border-green-400/30 hover:shadow-lg transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center group-hover:bg-green-500 transition-colors">
                    <MessageCircle size={18} className="text-green-500 group-hover:text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-text-light">WhatsApp</p>
                    <p className="text-sm font-semibold text-primary">Enviar mensaje</p>
                  </div>
                </a>

                <a href={`mailto:${SITE_CONFIG.email}`} className="flex items-center gap-3 p-4 rounded-xl bg-white border border-muted-dark/50 hover:border-accent/30 hover:shadow-lg transition-all">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Mail size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-text-light">Correo</p>
                    <p className="text-sm font-semibold text-primary">{SITE_CONFIG.email}</p>
                  </div>
                </a>

                <div className="flex items-center gap-3 p-4 rounded-xl bg-white border border-muted-dark/50">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <MapPin size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-text-light">Ubicación</p>
                    <p className="text-sm font-semibold text-primary">{SITE_CONFIG.fullAddress}</p>
                  </div>
                </div>
              </div>

              <p className="text-sm text-text-light">
                <span className="font-medium text-text-dark">Cobertura a domicilio:</span> {SITE_CONFIG.serviceAreas.join(", ")}.
              </p>

              <div>
                <p className="text-sm font-medium text-text-light mb-3">Sígueme en redes sociales</p>
                <div className="flex gap-3">
                  <a
                    href={SITE_CONFIG.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-white border border-muted-dark/50 flex items-center justify-center hover:bg-red-500 hover:border-red-500 hover:text-white transition-all"
                    aria-label="YouTube"
                  >
                    <YoutubeIcon size={18} />
                  </a>
                  <a
                    href={SITE_CONFIG.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-white border border-muted-dark/50 flex items-center justify-center hover:bg-gradient-to-tr hover:from-yellow-500 hover:via-pink-500 hover:to-purple-500 hover:border-transparent hover:text-white transition-all"
                    aria-label="Instagram"
                  >
                    <InstagramIcon size={18} />
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl p-6 md:p-8 border border-muted-dark/50 shadow-lg space-y-5"
            >
              <input type="hidden" name="_subject" value="Nueva consulta desde la web" />
              <h3 className="text-lg font-bold text-primary">Envíame tu consulta</h3>

              <div>
                <label htmlFor="name" className="block text-sm font-medium text-text-dark mb-1.5">Nombre</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="Tu nombre completo"
                  className="w-full px-4 py-3 rounded-xl border border-muted-dark bg-muted/50 text-text placeholder:text-text-light/60 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-text-dark mb-1.5">Teléfono</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  placeholder="+56 9 1234 5678"
                  className="w-full px-4 py-3 rounded-xl border border-muted-dark bg-muted/50 text-text placeholder:text-text-light/60 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label htmlFor="reason" className="block text-sm font-medium text-text-dark mb-1.5">Motivo de consulta</label>
                <textarea
                  id="reason"
                  name="reason"
                  rows={4}
                  required
                  placeholder="Cuéntame brevemente tu consulta..."
                  className="w-full px-4 py-3 rounded-xl border border-muted-dark bg-muted/50 text-text placeholder:text-text-light/60 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all resize-none"
                />
              </div>

              <Button type="submit" variant="accent" size="lg" className="w-full" disabled={submitted || sending}>
                {sending ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Enviando...
                  </>
                ) : submitted ? (
                  "¡Mensaje enviado!"
                ) : (
                  <>
                    <Send size={18} />
                    Enviar consulta
                  </>
                )}
              </Button>

              {error && <p className="text-sm text-red-500 text-center">{error}</p>}
              <p className="text-xs text-text-light text-center">
                Al enviar este formulario aceptas ser contactado para responder tu consulta. No compartas datos clínicos sensibles.
              </p>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
