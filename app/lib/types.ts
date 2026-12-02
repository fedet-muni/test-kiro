export interface Project {
  id: string
  title: string
  tagline: string
  description: string
  tags: string[]
  github?: string
  live?: string
  featured: boolean
  color: string // gradient CSS value for placeholder image
}

export interface Skill {
  name: string
  icon?: string
}

export interface SkillCategory {
  id: string
  label: string
  skills: Skill[]
}

export interface ExperienceEntry {
  id: string
  company: string
  role: string
  period: string
  current: boolean
  bullets: string[]
}

export interface Profile {
  name: string
  title: string
  bio: string[]
  location: string
  email: string
  github: string
  linkedin: string
  topSkills: string[]
}
