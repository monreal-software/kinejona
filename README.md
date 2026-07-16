# KineJona

Landing page para **Jonathan Molina Núñez**, kinesiólogo deportivo en Rancagua, Chile.

🌐 **Producción:** https://jonathanmolinakinesiologo.cl

## Stack

- **Next.js 16** (App Router) + **React 19**
- **Tailwind CSS v4** (config CSS-first)
- **Framer Motion** — animaciones de entrada, carousel, accordion
- **TypeScript** estricto
- **Lucide React** — íconos
- **Formspree** — formulario de contacto

## Inicio rápido

```bash
# Instalar dependencias
npm install

# Desarrollo local
npm run dev

# Build de producción
npm run build

# Servir build
npm start
```

Abre http://localhost:3000 en tu navegador.

## Variables de entorno

Crea un archivo `.env.local` en la raíz:

```env
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=tu_key
NEXT_PUBLIC_EMAILJS_SERVICE_ID=tu_service
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=tu_template
```

> Las credenciales de EmailJS son legacy. El formulario usa Formspree.

## Estructura del proyecto

```
src/
  app/              — Layout, page, metadata, SEO
  components/
    layout/         — Navbar, Footer
    sections/       — Hero, Services, About, Testimonials, FAQ, Contact, etc.
    ui/             — Button, Card, ScrollReveal, SectionHeader, etc.
  lib/
    constants.ts    — Todos los datos del sitio
    utils.ts        — cn() helper
```

## Comandos

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Desarrollo local |
| `npm run build` | Build de producción |
| `npm run lint` | ESLint |
| `npm run test` | Vitest (watch) |
| `npm run test:run` | Vitest (una vez) |

## Deployment

Proyecto desplegado en **Vercel**. Para desplegar:

1. Conectar el repositorio a Vercel
2. Configurar variables de entorno en el dashboard de Vercel
3. Deploy automático en cada push a `main`

## License

MIT
