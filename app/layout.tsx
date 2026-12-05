import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '../contexts/ThemeContext'

export const metadata: Metadata = {
  metadataBase: new URL('https://nitinfolio.site'),
  title: 'Nitin Sharma, Senior Software Developer',
  description: 'Senior Software Developer specializing in Web3, React, Next.js, and full-stack development. Currently a Senior Software Engineer at Couchbase, previously at Spheron, with expertise in blockchain and modern web technologies.',
  keywords: ['Web3', 'React', 'Next.js', 'TypeScript', 'Blockchain', 'Full-stack Developer', 'Couchbase', 'Spheron'],
  authors: [{ name: 'Nitin Sharma' }],
  creator: 'Nitin Sharma',
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    title: 'Nitin Sharma, Senior Software Developer',
    description: 'Senior Software Developer specializing in Web3, React, Next.js, and full-stack development.',
    url: 'https://nitinfolio.site',
    siteName: 'Nitin Sharma Portfolio',
    type: 'website',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Nitin Sharma, Senior Software Engineer at Couchbase and founding engineer at Spheron Network',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og.png'],
    title: 'Nitin Sharma, Senior Software Developer',
    description: 'Senior Software Developer specializing in Web3, React, Next.js, and full-stack development.',
  },
}

// Light is the default. A visitor who turned dark mode on gets it before first paint, so the page never flashes.
// The key is new: the old site saved 'theme' = 'dark' for every first visit, which was never a real choice.
const modeScript = `try{if(localStorage.getItem('color-mode')==='dark')document.documentElement.dataset.mode='dark'}catch(e){}`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: modeScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Radio+Canada+Big:wght@400;700&family=Radio+Canada:wght@400;500&display=swap"
        />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
