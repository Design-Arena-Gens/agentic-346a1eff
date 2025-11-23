import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'POD Design Ideas Generator',
  description: 'High-demand, low-competition design ideas for print-on-demand',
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
