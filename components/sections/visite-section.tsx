"use client"

import { MapPin, Clock, Ticket, Phone } from "lucide-react"
import { museu } from "@/lib/museu-data"
import { useT } from "@/lib/i18n"

export function VisiteSection() {
  const t = useT()
  const itens = [
    { Icon: MapPin, titulo: t("vis.endereco"), texto: museu.endereco },
    { Icon: Clock, titulo: t("vis.horario"), texto: t("vis.horarioTxt") },
    { Icon: Ticket, titulo: t("vis.ingressos"), texto: t("vis.ingressosTxt", { inteira: museu.inteira, meia: museu.meia, gratis: t("vis.gratis") }) },
    { Icon: Phone, titulo: t("vis.contato"), texto: museu.telefone },
  ]
  return (
    <section id="visite" className="bg-[#0b5d2a] px-6 py-24 text-white md:px-12 lg:px-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-display mb-12 text-4xl tracking-tight md:text-6xl">{t("vis.titulo")}</h2>
        <div className="grid gap-8 sm:grid-cols-2">
          {itens.map(({ Icon, titulo, texto }) => (
            <div key={titulo} className="flex gap-4">
              <Icon className="mt-1 shrink-0 text-[#f5c400]" size={22} />
              <div>
                <h3 className="font-medium">{titulo}</h3>
                <p className="text-white/80">{texto}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-4">
          <a href={museu.ingressos} target="_blank" rel="noreferrer" className="rounded-full bg-[#f5c400] px-6 py-3 text-sm font-medium text-black hover:opacity-90">{t("vis.comprar")}</a>
          <a href={museu.mapa} target="_blank" rel="noreferrer" className="rounded-full border border-white/40 px-6 py-3 text-sm hover:bg-white/10">{t("vis.chegar")}</a>
        </div>
        <p className="mt-16 text-xs text-white/50">{t("vis.aviso")}</p>
      </div>
    </section>
  )
}
