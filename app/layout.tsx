import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL('https://iamashhad.vercel.app'),
  title: 'Ashhad Ahmed Siddiqi | Full Stack Software Engineer | Application Support & Production Operations',
  description: 'Full Stack Software Engineer who builds and supports production applications: Linux servers, Docker, Nginx, log analysis, API debugging, SQL and CI/CD on AWS and GCP.',
  keywords: ['Ashhad Ahmed Siddiqi', 'Full Stack Developer', 'Software Engineer', 'React Native', 'Next.js', 'NestJS', 'Application Support', 'Production Support', 'Linux', 'SQL', 'Karachi'],
  authors: [{ name: 'Ashhad Ahmed Siddiqi' }],
  openGraph: {
    title: 'Ashhad Ahmed Siddiqi | Full Stack Software Engineer | Application Support & Production Operations',
    description: 'Web, mobile and AI projects, production support experience and CV.',
    url: 'https://iamashhad.vercel.app',
    siteName: 'Ashhad Ahmed Siddiqi',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Ashhad Ahmed Siddiqi, Full Stack Software Engineer' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ashhad Ahmed Siddiqi | Full Stack Software Engineer | Application Support & Production Operations',
    description: 'Web, mobile and AI projects, experience and CV.',
    images: ['/og-image.jpg'],
  },
  icons: {
    icon: '/apple-icon.png',
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
