import { GithubIcon, LinkedinIcon } from '@/app/components/ui/BrandIcons'
import { profile } from '@/app/lib/data'

export function Footer() {
  return (
    <footer className="border-t border-(--border) py-10 px-6 bg-(--surface)/40">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
        {/* Copyright */}
        <p className="text-sm text-(--muted)">
          © 2026 {profile.name}. Designed & built with Next.js and Tailwind CSS.
        </p>

        {/* Social links */}
        <div className="flex gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-(--muted) hover:text-(--fg) transition-colors duration-150"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-(--muted) hover:text-(--fg) transition-colors duration-150"
          >
            <LinkedinIcon size={18} />
          </a>
        </div>
      </div>
    </footer>
  )
}
