'use client'

import { useReducedMotion, motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { Palette, Code2, Wrench } from 'lucide-react'
import { skillCategories } from '@/app/lib/data'

const categoryIcons: Record<string, React.ReactNode> = {
  design: <Palette size={18} />,
  frontend: <Code2 size={18} />,
  tools: <Wrench size={18} />,
}

const categoryColors: Record<string, string> = {
  design: 'text-pink-400',
  frontend: 'text-violet-400',
  tools: 'text-cyan-400',
}

export function Skills() {
  const shouldReduceMotion = useReducedMotion()

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: shouldReduceMotion ? 0 : 0.06 },
    },
  }

  const chipVariants: Variants = shouldReduceMotion
    ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
    : {
        hidden: { opacity: 0, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.4, ease: 'easeOut' as const },
        },
      }

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-widest uppercase text-violet-500 mb-3"
        >
          Skills
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="text-3xl sm:text-4xl font-bold text-(--fg) tracking-tight mb-14"
        >
          What I work with.
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 0.5, delay: catIndex * 0.1 }
              }
            >
              {/* Category header */}
              <div className="flex items-center gap-2 mb-5">
                <span className={categoryColors[category.id]}>
                  {categoryIcons[category.id]}
                </span>
                <h3 className="text-sm font-semibold text-(--fg) uppercase tracking-wider">
                  {category.label}
                </h3>
              </div>

              {/* Chips */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                className="flex flex-wrap gap-2"
              >
                {category.skills.map((skill) => (
                  <motion.span
                    key={skill.name}
                    variants={chipVariants}
                    className="px-3 py-1.5 text-sm rounded-full bg-(--surface) border border-(--border) text-(--muted) hover:text-(--fg) hover:border-violet-500/50 transition-colors duration-150 cursor-default"
                  >
                    {skill.name}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
