'use client'

import { useEffect, useState } from 'react'
import { ThemeToggle } from '../ui/ThemeToggle'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 h-16 transition-all duration-300 ${
        scrolled
          ? 'bg-(--bg)/80 backdrop-blur-md border-b border-(--border)'
          : 'bg-transparent'
      }`}
    >
      <nav
        className="max-w-5xl mx-auto h-full px-6 flex items-center justify-between"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-2 group"
          aria-label="Alex Mercer — back to top"
        >
          <span className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center text-white text-sm font-bold tracking-tight select-none">
            AM
          </span>
          <span className="text-sm font-medium text-(--fg) hidden sm:block">
            Alex Mercer
          </span>
        </a>

        {/* Links */}
        <ul className="hidden md:flex items-center gap-1" role="list">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="px-3 py-1.5 text-sm text-(--muted) hover:text-(--fg) rounded-md hover:bg-(--surface-hover) transition-colors duration-150"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Theme toggle */}
        <ThemeToggle />
      </nav>
    </header>
  )
}
