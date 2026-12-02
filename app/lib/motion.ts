import type { Variants } from 'framer-motion'

/**
 * Returns a standard fade-up variant object compatible with Framer Motion's
 * strict `Variants` type. The `ease` value must be a valid `Easing` literal.
 */
export function fadeUpVariants(opts?: {
  hidden?: { opacity?: number; y?: number }
  delay?: number
  duration?: number
  reduced?: boolean
}): Variants {
  const { hidden, delay = 0, duration = 0.5, reduced = false } = opts ?? {}

  if (reduced) {
    return {
      hidden: { opacity: 1, y: 0 },
      visible: { opacity: 1, y: 0 },
    }
  }

  return {
    hidden: {
      opacity: hidden?.opacity ?? 0,
      y: hidden?.y ?? 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration,
        ease: 'easeOut' as const,
        delay,
      },
    },
  }
}

export function staggerContainerVariants(opts?: {
  stagger?: number
  delayChildren?: number
}): Variants {
  const { stagger = 0.08, delayChildren = 0 } = opts ?? {}
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  }
}

export function staggerItemVariants(opts?: {
  duration?: number
  reduced?: boolean
}): Variants {
  const { duration = 0.4, reduced = false } = opts ?? {}
  if (reduced) {
    return {
      hidden: { opacity: 1, y: 0 },
      visible: { opacity: 1, y: 0 },
    }
  }
  return {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration, ease: 'easeOut' as const },
    },
  }
}
