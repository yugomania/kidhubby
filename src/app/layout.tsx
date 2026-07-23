import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'KidHubby — Curriculum-Aligned Kids Learning Platform',
  description:
    'Interactive lessons, practice activities, quizzes, and parent progress tracking for children in Nigeria and the UK.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="h-full antialiased font-sans">
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">{children}</body>
    </html>
  )
}
