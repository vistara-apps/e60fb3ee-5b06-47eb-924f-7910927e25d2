import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'SoundScribe Health - Your AI Health Companion',
  description: 'Understand, Remember, Act on your health journey with AI-powered visit summaries and personalized action plans.',
  keywords: ['health', 'AI', 'medical', 'doctor visits', 'health tracking', 'Base', 'MiniApp'],
  authors: [{ name: 'SoundScribe Health Team' }],
  creator: 'SoundScribe Health',
  publisher: 'SoundScribe Health',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://soundscribe-health.vercel.app'),
  openGraph: {
    title: 'SoundScribe Health - Your AI Health Companion',
    description: 'Understand, Remember, Act on your health journey with AI-powered visit summaries and personalized action plans.',
    url: 'https://soundscribe-health.vercel.app',
    siteName: 'SoundScribe Health',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'SoundScribe Health - Your AI Health Companion',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SoundScribe Health - Your AI Health Companion',
    description: 'Understand, Remember, Act on your health journey with AI-powered visit summaries and personalized action plans.',
    images: ['/og-image.png'],
    creator: '@soundscribehealth',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <meta name="theme-color" content="#3b82f6" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        
        {/* Base MiniApp specific meta tags */}
        <meta property="fc:frame" content="vNext" />
        <meta property="fc:frame:image" content="/frame-image.png" />
        <meta property="fc:frame:button:1" content="Upload Audio" />
        <meta property="fc:frame:button:1:action" content="post" />
        <meta property="fc:frame:button:1:target" content="/api/frame/upload" />
        <meta property="fc:frame:button:2" content="View Summaries" />
        <meta property="fc:frame:button:2:action" content="post" />
        <meta property="fc:frame:button:2:target" content="/api/frame/summaries" />
        <meta property="fc:frame:button:3" content="Action Plan" />
        <meta property="fc:frame:button:3:action" content="post" />
        <meta property="fc:frame:button:3:target" content="/api/frame/actions" />
      </head>
      <body className={inter.className} suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
