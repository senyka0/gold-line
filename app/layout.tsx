import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Suspense } from 'react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { AnalyticsWrapper } from '@/components/analytics-wrapper'
import './globals.css'

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' })

export const metadata: Metadata = {
  title: {
    default: 'Gold Line Barbershop | Premium Miami Barber',
    template: '%s | Gold Line Barbershop',
  },
  description:
    'Luxury barbershop in Miami specializing in fades, beard trims, and classic men\'s haircuts.',
  keywords: [
    'Miami barbershop',
    'Brickell barber',
    'fade haircut Miami',
    'beard trim Miami',
    'premium barbershop',
    'Gold Line Barbershop',
  ],
  metadataBase: new URL('https://goldlinebarber.com'),
  openGraph: {
    title: 'Gold Line Barbershop | Premium Miami Barber',
    description:
      'Luxury barbershop in Miami specializing in fades, beard trims, and classic men\'s haircuts.',
    url: 'https://goldlinebarber.com',
    siteName: 'Gold Line Barbershop',
    locale: 'en_US',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#0f0f0f',
  width: 'device-width',
  initialScale: 1,
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BarberShop",
  name: "Gold Line Barbershop",
  description:
    "Luxury barbershop in Miami specializing in fades, beard trims, and classic men's haircuts.",
  url: "https://goldlinebarber.com",
  telephone: "+13055550198",
  email: "booking@goldlinebarber.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1450 Brickell Ave",
    addressLocality: "Miami",
    addressRegion: "FL",
    postalCode: "33131",
    addressCountry: "US",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "10:00",
      closes: "18:00",
    },
  ],
  priceRange: "$$",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    reviewCount: "500",
  },
  sameAs: ["https://instagram.com/goldlinebarber"],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <Suspense fallback={null}>
          <AnalyticsWrapper />
        </Suspense>
      </body>
    </html>
  )
}
