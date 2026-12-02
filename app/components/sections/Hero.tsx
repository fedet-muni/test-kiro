'use client'

import { useReducedMotion, motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { profile } from '@/app/lib/data'

const headline = 'I design & build interfaces people love to use.'
const words = headline.split(' ')

export function Hero() {
  const shouldReduceMotion = useReducedMotion()

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.07,
        delayChildren: 0.1,
      },
    },
  }

  const wordVariants: Variants = shouldReduceMotion
    ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
    : {
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: 'easeOut' as const },
        },
      }

  const fadeUp = (delay = 0): Variants =>
    shouldReduceMotion
      ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
      : {
          hidden: { opacity: 0, y: 16 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: 'easeOut' as const, delay },
          },
        }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden"
    >
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(var(--fg) 1px, transparent 1px), linear-gradient(90deg, var(--fg) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
        aria-hidden="true"
      />

      {/* Radial accent glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full blur-3xl opacity-20 dark:opacity-15 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, #7c3aed, transparent 70%)' }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Eyebrow */}
        <motion.p
          variants={fadeUp()}
          initial="hidden"
          animate="visible"
          className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-(--surface) border border-(--border) text-(--muted)"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-violet-500 motion-safe:animate-pulse" />
          {profile.location}
        </motion.p>

        {/* Headline */}
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-(--fg) leading-tight mb-6"
          aria-label={headline}
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              variants={wordVariants}
              className="inline-block mr-[0.25em] last:mr-0"
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeUp(shouldReduceMotion ? 0 : 0.7)}
          initial="hidden"
          animate="visible"
          className="text-lg text-(--muted) max-w-xl mx-auto mb-10 leading-relaxed"
        >
          {profile.title} · 4 years bridging UX research and frontend
          engineering — from wireframe to production.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeUp(shouldReduceMotion ? 0 : 0.85)}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-medium text-sm transition-colors duration-200 shadow-lg shadow-violet-900/30"
          >
            View my work
            <ArrowRight size={16} />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-(--surface) hover:bg-(--surface-hover) border border-(--border) text-(--fg) font-medium text-sm transition-colors duration-200"
          >
            Get in touch
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        variants={fadeUp(shouldReduceMotion ? 0 : 1.1)}
        initial="hidden"
        animate="visible"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-(--muted)"
        aria-hidden="true"
      >
        <span className="text-xs tracking-widest uppercase opacity-60">Scroll</span>
        <ArrowDown size={16} className="motion-safe:animate-bounce" strokeWidth={1.5} />
      </motion.div>
    </section>
  )
}
