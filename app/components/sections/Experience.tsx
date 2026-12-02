'use client'

import { useReducedMotion, motion } from 'framer-motion'
import { experience } from '@/app/lib/data'

export function Experience() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="experience" className="py-24 px-6 bg-(--surface)/40">
      <div className="max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-widest uppercase text-violet-500 mb-3"
        >
          Experience
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="text-3xl sm:text-4xl font-bold text-(--fg) tracking-tight mb-14"
        >
          Where I've worked.
        </motion.h2>

        <div className="relative">
          {/* Vertical timeline line */}
          <div
            className="absolute left-3.5 top-2 bottom-2 w-px bg-(--border) hidden md:block"
            aria-hidden="true"
          />

          <div className="space-y-10">
            {experience.map((entry, i) => (
              <motion.div
                key={entry.id}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: -20 }
                }
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={
                  shouldReduceMotion
                    ? undefined
                    : {
                        duration: 0.5,
                        ease: 'easeOut' as const,
                        delay: i * 0.12,
                      }
                }
                className="md:pl-10 relative"
              >
                {/* Timeline dot */}
                <div
                  className={`absolute left-0 top-1.5 w-7 h-7 rounded-full border-2 items-center justify-center hidden md:flex flex-shrink-0 ${
                    entry.current
                      ? 'border-violet-500 bg-violet-900/40'
                      : 'border-(--border) bg-(--bg)'
                  }`}
                  aria-hidden="true"
                >
                  {entry.current && (
                    <span className="w-2 h-2 rounded-full bg-violet-500" />
                  )}
                </div>

                {/* Card */}
                <div className="p-6 rounded-2xl bg-(--surface) border border-(--border)">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="font-semibold text-(--fg)">{entry.role}</h3>
                      <p className="text-sm text-violet-400 font-medium">
                        {entry.company}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 text-xs font-medium rounded-full flex-shrink-0 ${
                        entry.current
                          ? 'bg-violet-900/40 text-violet-300 border border-violet-700/40'
                          : 'bg-(--surface-hover) text-(--muted) border border-(--border)'
                      }`}
                    >
                      {entry.period}
                    </span>
                  </div>

                  <ul className="space-y-2.5" role="list">
                    {entry.bullets.map((bullet, j) => (
                      <li
                        key={j}
                        className="flex gap-3 text-sm text-(--muted) leading-relaxed"
                      >
                        <span
                          className="mt-1.5 w-1 h-1 rounded-full bg-violet-500 flex-shrink-0"
                          aria-hidden="true"
                        />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
