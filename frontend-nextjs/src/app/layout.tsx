import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Navbar from './components/Navbar'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Data Breach Monitor',
  description: 'Security dashboard with login/register and monitoring.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-white dark:bg-[#1e1e1e] text-gray-900 dark:text-white`}>
        <Navbar />
        <main className="px-6 py-10">{children}</main>
      </body>
    </html>
  )
}
