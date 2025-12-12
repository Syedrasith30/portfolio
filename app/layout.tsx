import type React from "react"
import type { Metadata } from "next"
import { Inter, Roboto_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PageTransition } from "@/components/page-transition"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const robotoMono = Roboto_Mono({ subsets: ["latin"], variable: "--font-roboto-mono" })

export const metadata: Metadata = {
  title: "Syed Rasith A M | Full Stack Developer",
  description:
    "Portfolio of Syed Rasith A M - Aspiring Full Stack Developer skilled in Java, Python, and modern web technologies.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${robotoMono.variable} dark`}>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <Navbar />
        <PageTransition>
          <main className="flex-1 pt-16">{children}</main>
        </PageTransition>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
