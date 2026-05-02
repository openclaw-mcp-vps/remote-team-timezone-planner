import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Remote Team Timezone Planner — Find Optimal Meeting Times',
  description: 'Input team member locations and get the best meeting times considering work hours, holidays, and DST changes. Built for remote team leads and project managers.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b629c164-5c2f-4c69-b753-a8ae9ad931e2"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
