'use client'

import { useReducedMotion, motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { GithubIcon } from '@/app/components/ui/BrandIcons'
import { projects } from '@/app/lib/data'
import type { Project } from '@/app/lib/types'

function FeaturedProject({
  project,
  reverse,
}: {
  project: Project
  reverse?: boolean
}) {
  const shouldReduceMotion = useReducedMotion()

  const fadeIn: Variants = shouldReduceMotion
    ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
    : {
        hidden: { opacity: 0, y: 32 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: 'easeOut' as const },
        },
      }

  return (
    <motion.article
      variants={fadeIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className={`grid md:grid-cols-2 gap-8 items-center ${
        reverse ? 'md:[&>*:first-child]:order-2' : ''
      }`}
    >
      {/* Image placeholder */}
      <div
        className="relative h-64 md:h-80 rounded-2xl overflow-hidden border border-(--border) shadow-xl"
        aria-hidden="true"
      >
        <div className="absolute inset-0" style={{ background: project.color }} />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-white/20 text-7xl font-black select-none tracking-tighter">
            {project.title}
          </span>
        </div>
      </div>

      {/* Text */}
      <div>
        <p className="text-xs font-semibold tracking-widest uppercase text-violet-500 mb-2">
          Featured Project
        </p>
        <h3 className="text-2xl font-bold text-(--fg) mb-2">{project.title}</h3>
        <p className="text-sm text-violet-400 font-medium mb-4">{project.tagline}</p>

        <div className="p-4 rounded-xl bg-(--surface) border border-(--border) mb-5">
          <p className="text-sm text-(--muted) leading-relaxed">{project.description}</p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-xs font-medium rounded-full bg-violet-950/40 dark:bg-violet-900/20 text-violet-400 border border-violet-800/30"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} on GitHub`}
              className="flex items-center gap-1.5 text-sm text-(--muted) hover:text-(--fg) transition-colors duration-150"
            >
              <GithubIcon size={16} />
              <span>Code</span>
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.title} live site`}
              className="flex items-center gap-1.5 text-sm text-(--muted) hover:text-(--fg) transition-colors duration-150"
            >
              <ExternalLink size={16} />
              <span>Live</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

function ProjectCard({
  project,
  delay,
}: {
  project: Project
  delay: number
}) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.article
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={
        shouldReduceMotion
          ? undefined
          : { duration: 0.5, ease: 'easeOut' as const, delay }
      }
      whileHover={shouldReduceMotion ? {} : { y: -4 }}
      className="group relative p-6 rounded-2xl bg-(--surface) border border-(--border) hover:border-violet-500/40 hover:shadow-lg hover:shadow-violet-900/10 transition-all duration-300 cursor-default"
    >
      {/* Top color bar on hover */}
      <div
        className="absolute top-0 inset-x-0 h-0.5 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: project.color }}
        aria-hidden="true"
      />

      <div
        className="w-10 h-10 rounded-xl mb-4 flex-shrink-0"
        style={{ background: project.color }}
        aria-hidden="true"
      />

      <h3 className="text-lg font-semibold text-(--fg) mb-1">{project.title}</h3>
      <p className="text-sm text-violet-400 font-medium mb-3">{project.tagline}</p>
      <p className="text-sm text-(--muted) leading-relaxed mb-5 line-clamp-3">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 text-xs font-medium rounded-full bg-(--surface-hover) text-(--muted)"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex gap-4">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} on GitHub`}
            className="text-(--muted) hover:text-(--fg) transition-colors duration-150"
          >
            <GithubIcon size={18} />
          </a>
        )}
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${project.title} live site`}
            className="text-(--muted) hover:text-(--fg) transition-colors duration-150"
          >
            <ExternalLink size={18} />
          </a>
        )}
      </div>
    </motion.article>
  )
}

export function Projects() {
  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => !p.featured)

  return (
    <section id="projects" className="py-24 px-6 bg-(--surface)/40">
      <div className="max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-widest uppercase text-violet-500 mb-3"
        >
          Work
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="text-3xl sm:text-4xl font-bold text-(--fg) tracking-tight mb-16"
        >
          Selected projects.
        </motion.h2>

        {/* Featured */}
        <div className="space-y-20 mb-16">
          {featured.map((project, i) => (
            <FeaturedProject
              key={project.id}
              project={project}
              reverse={i % 2 !== 0}
            />
          ))}
        </div>

        {/* Grid */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-sm font-medium text-(--muted) mb-6 uppercase tracking-widest"
        >
          Other work
        </motion.p>
        <div className="grid sm:grid-cols-2 gap-5">
          {others.map((project, i) => (
            <ProjectCard key={project.id} project={project} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  )
}
