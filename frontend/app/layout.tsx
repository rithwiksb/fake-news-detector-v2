import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Fake News Detector',
  description: 'AI-powered fake news detection system',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
