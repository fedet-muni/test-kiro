'use client'

import { useState } from 'react'
import { useReducedMotion, motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { Copy, Check } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/app/components/ui/BrandIcons'
import { profile } from '@/app/lib/data'

export function Contact() {
  const shouldReduceMotion = useReducedMotion()
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // clipboard not available — silent fail
    }
  }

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
    <section id="contact" className="py-24 px-6">
      <div className="max-w-2xl mx-auto text-center">
        {/* Section label */}
        <motion.p
          variants={fadeUp()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-xs font-semibold tracking-widest uppercase text-violet-500 mb-3"
        >
          Contact
        </motion.p>

        <motion.h2
          variants={fadeUp(0.07)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-bold text-(--fg) tracking-tight mb-4"
        >
          Let's work together.
        </motion.h2>

        <motion.p
          variants={fadeUp(0.14)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-(--muted) leading-relaxed mb-10 max-w-md mx-auto"
        >
          I'm open to new opportunities, freelance projects, and interesting
          conversations. If you have a project in mind, let's talk.
        </motion.p>

        {/* Email copy button */}
        <motion.div
          variants={fadeUp(0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-8"
        >
          <button
            onClick={handleCopy}
            aria-label={copied ? 'Email copied!' : `Copy ${profile.email} to clipboard`}
            className="group inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-(--surface) border border-(--border) hover:border-violet-500/40 hover:shadow-lg hover:shadow-violet-900/10 transition-all duration-300 cursor-pointer"
          >
            <span className="text-lg font-medium text-(--fg)">{profile.email}</span>
            <span
              className={`flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-200 ${
                copied
                  ? 'bg-green-500/20 text-green-400'
                  : 'bg-(--surface-hover) text-(--muted) group-hover:text-(--fg)'
              }`}
            >
              {copied ? (
                <Check size={15} strokeWidth={2.5} />
              ) : (
                <Copy size={15} />
              )}
            </span>
          </button>
          <p
            className={`mt-2 text-xs transition-all duration-300 ${
              copied ? 'text-green-400 opacity-100' : 'opacity-0'
            }`}
            aria-live="polite"
            aria-atomic="true"
          >
            Copied to clipboard!
          </p>
        </motion.div>

        {/* Social links */}
        <motion.div
          variants={fadeUp(0.27)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex justify-center gap-4"
        >
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Alex Mercer on GitHub"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-(--surface) border border-(--border) text-(--muted) hover:text-(--fg) hover:border-violet-500/40 transition-all duration-200 text-sm font-medium"
          >
            <GithubIcon size={16} />
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Alex Mercer on LinkedIn"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-(--surface) border border-(--border) text-(--muted) hover:text-(--fg) hover:border-violet-500/40 transition-all duration-200 text-sm font-medium"
          >
            <LinkedinIcon size={16} />
            LinkedIn
          </a>
        </motion.div>
      </div>
    </section>
  )
}
