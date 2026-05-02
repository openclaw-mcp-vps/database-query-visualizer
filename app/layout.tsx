import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Database Query Visualizer — Visual SQL Query Builder',
  description: 'Drag-and-drop interface to build complex SQL queries with live preview and execution plan visualization. Built for development teams with junior developers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0e1b96d0-a25f-4ec3-859f-611a65517bb9"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
