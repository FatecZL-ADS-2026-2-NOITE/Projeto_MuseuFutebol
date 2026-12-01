import { Header } from "@/components/header"
import { HeroSection } from "@/components/sections/hero-section"
import { SobreSection } from "@/components/sections/sobre-section"
import { ExperienciasSection } from "@/components/sections/experiencias-section"
import { SelecaoSection } from "@/components/sections/selecao-section"
import { TimesSection } from "@/components/sections/times-section"
import { GaleriaSection } from "@/components/sections/galeria-section"
import { CalendarioSection } from "@/components/sections/calendario-section"
import { VisiteSection } from "@/components/sections/visite-section"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <SobreSection />
      <ExperienciasSection />
      <SelecaoSection />
      <TimesSection />
      <GaleriaSection />
      <CalendarioSection />
      <VisiteSection />
    </main>
  )
}
