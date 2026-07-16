<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# KineJona — Guía del proyecto

Landing page estática para **Jonathan Molina Núñez**, kinesiólogo deportivo en Rancagua, Chile.
Producción: https://jonathanmolinakinesiologo.cl

## Stack

- **Next.js 16** (App Router) + **React 19**
- **Tailwind CSS v4** (config CSS-first en `globals.css`, NO hay `tailwind.config.js/ts`)
- **Framer Motion** para animaciones (scroll reveal, carousel, accordion)
- **TypeScript** estricto
- **Lucide React** para íconos
- **clsx** via `cn()` helper para combinar clases
- **Vitest** + **@testing-library/react** para tests
- **Formspree** para formulario de contacto

## Estructura

```
src/
  app/
    layout.tsx          — Root layout: fonts, metadata, JSON-LD schema, skip-to-content
    page.tsx            — Home page: compone todas las secciones con dynamic imports
    globals.css         — Tailwind v4 @theme inline + custom scrollbar + focus styles
    icon.tsx            — Favicon dinámico (ImageResponse, "JM")
    opengraph-image.tsx — OG image dinámica
    robots.ts           — SEO robots.txt
    sitemap.ts          — SEO sitemap.xml
  components/
    layout/
      Navbar.tsx        — Navbar fija, scroll-aware, mobile hamburger
      Footer.tsx        — Footer 4 columnas: brand, nav, contacto, social
    sections/
      Hero.tsx          — Hero fullscreen con CTAs a WhatsApp
      HowCanIHelp.tsx   — Grid de beneficios (5 cards)
      Stats.tsx         — Contadores animados (4 stats)
      Services.tsx      — Grid de servicios (9 cards)
      About.tsx         — Bio + links sociales
      Testimonials.tsx  — Carousel con auto-play (6 testimonios reales)
      FAQ.tsx           — Accordion FAQ (6 items)
      Video.tsx         — Thumbnail con link a YouTube
      Location.tsx      — Google Maps embed + info
      Contact.tsx       — Formulario Formspree + info de contacto
    ui/
      Button.tsx        — Botón polimórfico con variant/size, forwardRef
      Card.tsx          — Wrapper de card con hover opcional
      ScrollReveal.tsx  — Framer Motion scroll-triggered fade-in
      SectionHeader.tsx — h2 + subtítulo + divisor gradiente
      StarRating.tsx    — Display de rating 1-5 estrellas
      AnimatedCounter.tsx — Animación de números con IntersectionObserver
      SocialIcons.tsx   — SVGs custom de Instagram/LinkedIn/YouTube
  lib/
    constants.ts        — TODOS los datos: SITE_CONFIG, NAV_LINKS, SERVICES, BENEFITS, TESTIMONIALS, STATS, FAQ_ITEMS
    utils.ts            — cn() helper (clsx wrapper)
  test/
    setup.ts            — Setup de Vitest + jest-dom
```

## Convenciones

- **Todos los componentes de sección son `"use client"`** — necesitan Framer Motion para animaciones
- **Datos centralizados en `constants.ts`** — NUNCA hardcodear contenido en componentes
- **`page.tsx` usa `next/dynamic`** para lazy-load de secciones excepto: Navbar, Footer, Hero
- **Botones CTA** apuntan a WhatsApp: `https://wa.me/{whatsapp_number}`
- **`cn()`** para combinar clases condicionalmente
- **`ScrollReveal`** wrapper para animaciones de entrada en todas las secciones
- **SEO completo**: metadata export, JSON-LD MedicalBusiness schema, sitemap, robots, OG image dinámica
- **`@/*` path alias** para imports absolutos (`@/components/*`, `@/lib/*`)

## Comandos

```bash
npm run dev       # Desarrollo local
npm run build     # Build de producción
npm start         # Servir build de producción
npm run lint      # ESLint (flat config, eslint-config-next)
npm run test      # Vitest (watch mode)
npm run test:run  # Vitest (una vez)
```

## Variables de entorno

El archivo `.env.local` contiene:
- `NEXT_PUBLIC_EMAILJS_*` — credenciales (legacy, no se usa actualmente)

El formulario de contacto usa **Formspree** con endpoint hardcoded en el componente.

## Restricciones

- **NO modificar `layout.tsx`** sin razón — contiene metadata SEO, JSON-LD schema, y fonts
- **NO mover imports de `page.tsx`** sin mantener el pattern de dynamic imports
- **NO eliminar `ScrollReveal`** de secciones — rompe animaciones de entrada
- **NO agregar `"use server"`** a componentes de UI — todos son client components
- Al modificar `constants.ts`, mantener las interfaces TypeScript existentes

## Next.js 16

⚠️ Esta versión tiene breaking changes. Lee `node_modules/next/dist/docs/` antes de escribir código nuevo de Next.js.
