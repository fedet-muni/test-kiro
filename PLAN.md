# Portfolio Plan — Alex Mercer, Frontend Developer & UX Designer

## Stack

- **Framework:** Next.js 14 (App Router)
- **Estilos:** Tailwind CSS v3
- **Animaciones:** Framer Motion
- **Temas:** next-themes (dark por defecto, toggle light/dark)
- **Iconos:** lucide-react
- **Lenguaje:** TypeScript

---

## Perfil Ficticio

| Campo | Detalle |
|---|---|
| Nombre | Alex Mercer |
| Título | Frontend Developer & UX Designer |
| Experiencia | 4 años |
| Ubicación | Remote — Buenos Aires, AR |
| Skills | React, Next.js, TypeScript, Tailwind, Figma, Framer Motion, Radix UI, Node.js |

### Proyectos

1. **Paletto** — Design token manager para equipos Figma → CSS/Tailwind
2. **TrailMap** — App de rutas de senderismo con filtros y offline caching
3. **Reflow** — Design system freelance para fintech (Radix UI + Storybook)
4. **Budgetly** — Tracker de finanzas personales full-stack

### Experiencia laboral

- **2023–hoy** | Frontend Dev & Designer @ Luminary Digital
- **2022–2023** | UI/UX Designer @ Clearpath SaaS
- **2021–2022** | Junior Developer Freelance

---

## Secciones del Portafolio

Nav → Hero → About → Projects → Skills → Experience → Contact → Footer

---

## Arquitectura de Carpetas

```
app/
  layout.tsx           ← ThemeProvider, fuentes, metadata
  page.tsx             ← Orquesta todas las secciones
  components/
    ui/                ← ThemeToggle, Button, Badge, SectionWrapper
    sections/          ← Nav, Hero, About, Projects, Skills, Experience, Contact, Footer
  lib/
    data.ts            ← Todos los datos ficticios centralizados
    types.ts           ← Interfaces TypeScript
  styles/
    globals.css        ← Reset, variables CSS, reduced-motion kill-switch
```

---

## Decisiones Técnicas

### Dark/Light theme
- `next-themes` con `attribute="class"` y `defaultTheme="dark"`
- `suppressHydrationWarning` en `<html>` para evitar mismatch de hidratación
- El componente `ThemeToggle` espera `mounted` antes de renderizar el ícono, evitando layout shift

### Animaciones y accesibilidad
- Framer Motion con `useReducedMotion()` como guard en cada componente animado
- CSS global kill-switch en `globals.css` para cubrir terceros que no usen Tailwind:
  ```css
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      transition-duration: 0.01ms !important;
    }
  }
  ```
- Variantes de Tailwind `motion-safe:` / `motion-reduce:` para clases inline
- Todas las animaciones usan `whileInView` + `viewport={{ once: true }}` — se disparan una sola vez al entrar en pantalla

### Componentes Server vs Client
- Server Components por defecto para secciones estáticas (About, Skills, Experience)
- `'use client'` solo donde hay animaciones (Framer Motion) o interactividad (ThemeToggle, Contact)

---

## Task Breakdown

### Task 1 — Scaffolding y configuración base
- Inicializar Next.js 14 con App Router, TypeScript, Tailwind CSS
- Configurar `tailwind.config.ts`: `darkMode: 'class'`, paleta personalizada, tipografía
- Crear `globals.css` con reduced-motion kill-switch y variables CSS base
- Instalar dependencias: `next-themes`, `framer-motion`, `lucide-react`
- Configurar `app/layout.tsx` con `suppressHydrationWarning`, fuentes via `next/font`, metadata

### Task 2 — Theme system y navegación
- Crear `Providers` wrapper client-side con `next-themes`
- Crear `ThemeToggle` con guard de `mounted`
- Crear `Nav`: logo/nombre, links con scroll suave, `ThemeToggle`
- Nav fijo con backdrop blur al hacer scroll

### Task 3 — Datos ficticios centralizados
- Crear `lib/data.ts` con perfil, proyectos, skills y experiencia de Alex Mercer
- Tipar todo con interfaces en `lib/types.ts`

### Task 4 — Sección Hero
- Headline con stagger animation (Framer Motion + `useReducedMotion`)
- Subtítulo, dos CTAs, indicador de scroll animado
- Fondo con gradiente sutil o grid pattern en CSS puro

### Task 5 — Sección About
- Layout dos columnas (desktop) / stack (móvil)
- Párrafo personal, chips de skills destacados, avatar geométrico en CSS
- Fade-in on scroll con `whileInView`

### Task 6 — Sección Projects
- 2 featured projects (layout alternado, estilo case study)
- Grid de 2 proyectos menores debajo
- Cards con hover state: subtle lift + border glow en dark mode
- Badges de tecnologías, links a GitHub/Live, stagger animation

### Task 7 — Sección Skills
- Skills agrupados por categoría: Design, Frontend, Tools
- Grid de chips con ícono y categoría (sin barras de progreso)
- Stagger animation al entrar en viewport

### Task 8 — Sección Experience
- Timeline vertical con línea decorativa
- Cada item: empresa, rol, fechas, 2–3 bullets
- Fade-in secuencial por item al scrollear

### Task 9 — Contact y Footer
- Email copiable al click con feedback visual ("¡Copiado!")
- Links a GitHub y LinkedIn con íconos
- Footer mínimo: copyright + links sociales

### Task 10 — Polish, responsividad y accesibilidad
- Auditoría responsive mobile-first en todas las secciones
- Scroll suave + `scroll-margin-top` para compensar nav fijo
- Focus styles visibles para navegación por teclado
- `aria-label` en botones icon-only
- Verificación de reduced-motion con devtools
- Ajustes finos de contraste, espaciado y tipografía en ambos temas
