'use client'

import { useReducedMotion, motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { profile } from '@/app/lib/data'

export function About() {
  const shouldReduceMotion = useReducedMotion()

  const fadeUp = (delay = 0): Variants =>
    shouldReduceMotion
      ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
      : {
          hidden: { opacity: 0, y: 24 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.55, ease: 'easeOut' as const, delay },
          },
        }

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section label */}
        <motion.p
          variants={fadeUp()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="text-xs font-semibold tracking-widest uppercase text-violet-500 mb-3"
        >
          About
        </motion.p>

        <div className="grid md:grid-cols-[1fr_280px] gap-14 items-start">
          {/* Text column */}
          <div>
            <motion.h2
              variants={fadeUp(0.05)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="text-3xl sm:text-4xl font-bold text-(--fg) tracking-tight mb-8"
            >
              A developer who thinks like a designer.
            </motion.h2>

            <div className="space-y-4">
              {profile.bio.map((paragraph, i) => (
                <motion.p
                  key={i}
                  variants={fadeUp(0.1 + i * 0.08)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-80px' }}
                  className="text-(--muted) leading-relaxed"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Top skill chips */}
            <motion.div
              variants={fadeUp(0.35)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="mt-8 flex flex-wrap gap-2"
            >
              {profile.topSkills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 text-xs font-medium rounded-full bg-(--surface) border border-(--border) text-(--fg)"
                >
                  {skill}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Avatar column */}
          <motion.div
            variants={fadeUp(0.15)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="flex justify-center md:justify-end"
          >
            <div className="relative w-56 h-56">
              {/* Decorative ring */}
              <div
                className="absolute inset-0 rounded-2xl border-2 border-violet-500/30 rotate-6"
                aria-hidden="true"
              />
              {/* Avatar */}
              <div
                className="relative w-full h-full rounded-2xl flex items-center justify-center select-none overflow-hidden"
                style={{
                  background:
                    'linear-gradient(135deg, #7c3aed 0%, #4f46e5 60%, #0ea5e9 100%)',
                }}
              >
                <span className="text-6xl font-bold text-white/90 tracking-tight">AM</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
