import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Providers } from './components/providers'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Alex Mercer — Frontend Developer & UX Designer',
  description:
    'Portfolio of Alex Mercer, a Frontend Developer and UX Designer based in Buenos Aires. Specializing in React, Next.js, and product design.',
  keywords: ['Frontend Developer', 'UX Designer', 'React', 'Next.js', 'Buenos Aires'],
  authors: [{ name: 'Alex Mercer' }],
  openGraph: {
    title: 'Alex Mercer — Frontend Developer & UX Designer',
    description: 'Building interfaces people love to use.',
    type: 'website',
  },
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
