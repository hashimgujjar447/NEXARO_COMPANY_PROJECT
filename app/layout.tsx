import './globals.css'
import type { ReactNode } from 'react'
import TopBar from '../components/TopBar'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export const metadata = {
  title: 'Nexaro — Next‑Gen Tech Solutions',
  description: 'Professional, Innovative, Trustworthy, Modern — Nexaro builds web apps, custom software, and UI/UX.',
}

export default function RootLayout({ children }: { children: ReactNode }){
  return (
    <html lang="en" className="overflow-x-hidden">
      <body className="bg-secondary text-white overflow-x-hidden">
        <TopBar />
        <Navbar />
        <main className="overflow-x-hidden">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
