import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Manrope, Inter } from 'next/font/google'
import './globals.css'

const manrope = Manrope({
  variable: '--font-manrope',
  subsets: ['latin'],
  display: 'swap',
})
const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

const siteUrl = 'https://happydent-clinic.example.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'HAPPY DENT – Family Dental Clinic | Sribhumi, Assam',
    template: '%s | HAPPY DENT',
  },
  description:
    'HAPPY DENT is a premium family dental clinic in Sribhumi, Assam offering root canals, dental implants, teeth whitening, braces and compassionate care. Rated 4.8/5 across 122 Google reviews.',
  keywords: [
    'dental clinic Sribhumi',
    'family dentist Assam',
    'root canal treatment',
    'dental implants',
    'teeth whitening',
    'HAPPY DENT',
  ],
  authors: [{ name: 'HAPPY DENT – Family Dental Clinic' }],
  generator: 'v0.app',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'HAPPY DENT – Family Dental Clinic',
    title: 'HAPPY DENT – Family Dental Clinic',
    description:
      'Trusted family dental care in Sribhumi with experienced doctors, advanced technology, and compassionate treatment. Rated 4.8/5 on Google.',
    images: [
      {
        url: '/images/hero-patient.webp',
        width: 1200,
        height: 630,
        alt: 'A smiling patient at HAPPY DENT Family Dental Clinic',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HAPPY DENT – Family Dental Clinic',
    description:
      'Trusted family dental care in Sribhumi. Rated 4.8/5 across 122 Google reviews.',
    images: ['/images/hero-patient.webp'],
  },
}

export const viewport: Viewport = {
  themeColor: '#0f766e',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
