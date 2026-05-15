import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Contractor Invoice Classifier — Auto-categorize invoices for taxes',
  description: 'AI-powered invoice categorization for small business owners. Upload contractor invoices, get instant tax categories, export reports for your accountant.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="cc9a9f4a-8162-437f-93ac-6a6526f560ec"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
