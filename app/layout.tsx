import type { Metadata } from 'next'
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  weight: ['300', '400', '500', '600', '700'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono-code',
  weight: ['400', '500', '600'],
})

export const metadata: Metadata = {
  title: 'Rupangkan Mazumdar — Portfolio',
  description: 'Software engineer at IIT Guwahati. I like building apps and websites that are fun to use and useful in real life.',
  keywords: ['Rupangkan Mazumdar', 'IIT Guwahati', 'Software Engineer', 'Portfolio'],
  openGraph: {
    title: 'Rupangkan Mazumdar',
    description: 'Apps and websites that are fun to use and useful in real life.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
