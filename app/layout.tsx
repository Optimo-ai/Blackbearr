import type { Metadata, Viewport } from 'next'
import { Geist, DM_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
})

const dmMono = DM_Mono({
  weight: '300',
  subsets: ['latin'],
  variable: '--font-dm-mono',
})

export const metadata: Metadata = {
  title: 'Blackbear | IDWK — Love, Ego & Confessions',
  description: 'A soundtrack for overthinking at 2AM — silence louder than words, love fading into echoes.',
  openGraph: {
    title: 'Blackbear | IDWK — Love, Ego & Confessions',
    description: 'A soundtrack for overthinking at 2AM — silence louder than words, love fading into echoes.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blackbear | IDWK — Love, Ego & Confessions',
    description: 'A soundtrack for overthinking at 2AM — silence louder than words, love fading into echoes.',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} ${dmMono.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
