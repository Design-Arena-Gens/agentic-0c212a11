import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Agent TikTok - Poursuites Policières',
  description: 'Agent automatique pour poster des vidéos de poursuites policières sur TikTok',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
