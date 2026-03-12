import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ankit Singh — CCM Engineer & Full-Stack Developer',
  description:
    'Portfolio of Ankit Singh — Junior CCM Engineer, 3x Quadient Certified, Full-Stack Developer, AI/ML enthusiast based in Lucknow, India.',
  openGraph: {
    title: 'Ankit Singh — CCM Engineer & Full-Stack Developer',
    description: 'Enterprise CCM · Quadient Inspire · AI/ML · React · Python',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&family=JetBrains+Mono:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
