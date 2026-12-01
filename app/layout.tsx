import React from "react"
import type { Metadata } from "next"
import { Inter, Archivo_Black, Orbitron } from "next/font/google"
import "./globals.css"
import { LangProvider } from "@/lib/i18n"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const display = Archivo_Black({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-display-face" })
const logoFont = Orbitron({ subsets: ["latin"], variable: "--font-logo", weight: ["700"] })

export const metadata: Metadata = {
  title: "Museu do Futebol | Pacaembu, São Paulo",
  description: "Conheça o Museu do Futebol: experiências, galeria de fotos e informações para planejar sua visita.",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className="dark">
      <body className={`${inter.variable} ${display.variable} ${logoFont.variable} font-sans antialiased`}>
        <LangProvider>
          <div aria-hidden className="site-bg" />
          {children}
        </LangProvider>
      </body>
    </html>
  )
}
