import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ClearNotes - Your meetings, cleared.',
  description: 'AI meeting notetaker that joins calls, transcribes, and emails action items. A calm system for meeting clarity.',
  keywords: ['AI meeting notes', 'meeting transcription', 'action items', 'calm productivity', 'meeting assistant'],
  authors: [{ name: 'ClearNotes' }],
  openGraph: {
    title: 'ClearNotes - Your meetings, cleared.',
    description: 'AI-powered meeting notes that join your calls automatically and deliver clear action items via email.',
    type: 'website',
    url: 'https://clearnotes.ai',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ClearNotes - Your meetings, cleared.',
    description: 'AI-powered meeting notes that join your calls automatically and deliver clear action items via email.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-soft-white text-gray-900 antialiased">
        {children}
      </body>
    </html>
  )
}
