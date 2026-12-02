import type { Profile, Project, SkillCategory, ExperienceEntry } from './types'

export const profile: Profile = {
  name: 'Alex Mercer',
  title: 'Frontend Developer & UX Designer',
  bio: [
    "I'm a frontend developer and UX designer with 4 years of experience building digital products that feel as good as they look. I work at the intersection of engineering and design — from early wireframes to shipped code.",
    "My background in both disciplines means I can spot friction in a user flow before it becomes a support ticket, and translate a design system into clean, accessible components. I care a lot about performance, accessibility, and the kind of details users never consciously notice — but always feel.",
    "When I'm not building, I'm probably hiking or obsessing over typography.",
  ],
  location: 'Remote — Buenos Aires, AR',
  email: 'alex@alexmercer.dev',
  github: 'https://github.com/alexmercer',
  linkedin: 'https://linkedin.com/in/alexmercer',
  topSkills: ['React', 'Next.js', 'TypeScript', 'Figma', 'Tailwind CSS', 'Framer Motion'],
}

export const projects: Project[] = [
  {
    id: 'paletto',
    title: 'Paletto',
    tagline: 'Design token manager for Figma teams.',
    description:
      'A Figma plugin that lets design teams export their token library directly to CSS custom properties and Tailwind config — with one click. Paletto keeps tokens in sync between design and code, eliminating the manual copy-paste handoff that breaks every sprint. Built with the Figma Plugin API, Next.js for the companion web app, and TypeScript throughout.',
    tags: ['Next.js', 'TypeScript', 'Figma Plugin API', 'Tailwind CSS'],
    github: 'https://github.com/alexmercer/paletto',
    live: 'https://paletto.app',
    featured: true,
    color: 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)',
  },
  {
    id: 'trailmap',
    title: 'TrailMap',
    tagline: 'Discover hiking routes with offline support.',
    description:
      'A hiking route discovery app that lets users filter trails by difficulty, elevation gain, and distance. Routes are cached via service workers so the map works offline — critical when you have no signal mid-trail. Built with React, Leaflet.js for the map layer, and a lightweight Node/Express API serving GeoJSON data.',
    tags: ['React', 'Leaflet.js', 'Node.js', 'Service Workers', 'Express'],
    github: 'https://github.com/alexmercer/trailmap',
    live: 'https://trailmap.vercel.app',
    featured: true,
    color: 'linear-gradient(135deg, #059669 0%, #0891b2 100%)',
  },
  {
    id: 'reflow',
    title: 'Reflow',
    tagline: 'Design system for a fintech startup.',
    description:
      'A freelance project: a full component library and design system for a B2B fintech startup. Built on Radix UI primitives with Tailwind, documented in Storybook, and fully WCAG 2.1 AA compliant. Reduced the team\'s design-to-development handoff time significantly.',
    tags: ['Radix UI', 'Tailwind CSS', 'Storybook', 'TypeScript', 'WCAG 2.1'],
    github: 'https://github.com/alexmercer/reflow',
    featured: false,
    color: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
  },
  {
    id: 'budgetly',
    title: 'Budgetly',
    tagline: 'Personal finance tracker with weekly digests.',
    description:
      'My first full-stack solo project. A personal finance tracker that categorizes spending and sends a weekly email digest. I built V1 in Vue, hit SSR limitations, and rewrote it in Next.js — a painful but worthwhile lesson. Stack: Next.js App Router, Prisma, PostgreSQL, Resend API.',
    tags: ['Next.js', 'Prisma', 'PostgreSQL', 'Resend', 'TypeScript'],
    github: 'https://github.com/alexmercer/budgetly',
    featured: false,
    color: 'linear-gradient(135deg, #0ea5e9 0%, #8b5cf6 100%)',
  },
]

export const skillCategories: SkillCategory[] = [
  {
    id: 'design',
    label: 'Design',
    skills: [
      { name: 'Figma' },
      { name: 'User Research' },
      { name: 'Wireframing' },
      { name: 'Prototyping' },
      { name: 'Design Systems' },
      { name: 'WCAG 2.1' },
      { name: 'FigJam' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    skills: [
      { name: 'React' },
      { name: 'Next.js' },
      { name: 'TypeScript' },
      { name: 'Tailwind CSS' },
      { name: 'Framer Motion' },
      { name: 'Radix UI' },
      { name: 'CSS Modules' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & More',
    skills: [
      { name: 'Git' },
      { name: 'Storybook' },
      { name: 'Vercel' },
      { name: 'Node.js' },
      { name: 'Vitest' },
      { name: 'Prisma' },
      { name: 'REST APIs' },
    ],
  },
]

export const experience: ExperienceEntry[] = [
  {
    id: 'luminary',
    company: 'Luminary Digital',
    role: 'Frontend Developer & Designer',
    period: '2023 — Present',
    current: true,
    bullets: [
      'Lead UI implementation across 3 client products, owning both design and frontend delivery end-to-end.',
      "Built and maintains the team's shared Figma component library, keeping design and code tokens in sync via a custom export script.",
      'Mentored one junior developer, running weekly code reviews and pair programming sessions focused on component architecture.',
    ],
  },
  {
    id: 'clearpath',
    company: 'Clearpath SaaS',
    role: 'UI/UX Designer',
    period: '2022 — 2023',
    current: false,
    bullets: [
      "Redesigned the product's onboarding flow from scratch — reduced time-to-first-value from 14 minutes to 6 minutes based on session recordings.",
      'Collaborated directly with 2 engineers on design handoff via Storybook, replacing ad-hoc Figma comments with live component documentation.',
      'Established a consistent icon and illustration system adopted across the entire product.',
    ],
  },
  {
    id: 'freelance',
    company: 'Freelance',
    role: 'Junior Frontend Developer',
    period: '2021 — 2022',
    current: false,
    bullets: [
      'Built marketing sites and e-commerce storefronts for 8 small businesses using React, Next.js, and Shopify.',
      'Transitioned into UX work after completing a Google UX Design Certificate, starting to offer design + development packages.',
      'Developed a reusable component starter kit that cut setup time on new client projects by roughly 40%.',
    ],
  },
]
