"use client"

import { useState } from "react"
import Image from "next/image"
import { getAssetPath } from "@/lib/asset"
import { useLang, useT } from "@/lib/i18n"
import { conteudoI18n } from "@/lib/i18n-conteudo"
import { DoorOpen, Trophy, Users, Globe, Gamepad2, type LucideIcon } from "lucide-react"
import { experiencias } from "@/lib/museu-data"

const icons: Record<string, LucideIcon> = { DoorOpen, Trophy, Users, Globe, Gamepad2 }

export function ExperienciasSection() {
  const [ativo, setAtivo] = useState(0)
  const { lang } = useLang()
  const t = useT()
  const lista = experiencias.map((e, i) => ({ ...e, ...(lang !== "pt" ? conteudoI18n[lang].experiencias[i] : {}) }))

  return (
    <section id="experiencias" className="px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto max-w-5xl">
        <p className="mb-3 text-sm uppercase tracking-widest text-muted-foreground">{t("exp.kicker")}</p>
        <h2 className="font-display mb-10 text-4xl tracking-tight md:text-6xl">{t("exp.titulo")}</h2>

        <div className="flex h-[560px] flex-col gap-2 md:h-[460px] md:flex-row">
          {lista.map((e) => {
            const Icon = icons[e.icon]
            const on = ativo === e.id
            return (
              <button
                key={e.id}
                type="button"
                aria-expanded={on}
                onClick={() => setAtivo(e.id)}
                className={`relative min-h-[56px] basis-0 overflow-hidden rounded-3xl text-left transition-[flex-grow] duration-500 ease-[cubic-bezier(0.05,0.61,0.41,0.95)] md:min-w-[64px] ${on ? "grow-[8]" : "grow"}`}
              >
                {/* Foto cortada com foco no assunto (painel fechado e fotos horizontais) */}
                <Image
                  src={getAssetPath(e.image)}
                  alt={e.titulo}
                  fill
                  sizes="(min-width: 768px) 60vw, 100vw"
                  className={`object-cover transition-opacity duration-500 ${on && e.retrato ? "opacity-0" : "opacity-100"}`}
                  style={{ objectPosition: e.pos }}
                />
                {/* Fotos verticais, com o painel aberto: aparecem INTEIRAS, sobre a própria foto desfocada */}
                {e.retrato && (
                  <>
                    <div
                      aria-hidden
                      className={`absolute inset-0 scale-125 bg-cover bg-center blur-2xl transition-opacity duration-500 ${on ? "opacity-60" : "opacity-0"}`}
                      style={{ backgroundImage: `url(${getAssetPath(e.image)})` }}
                    />
                    <Image
                      src={getAssetPath(e.image)}
                      alt=""
                      fill
                      sizes="60vw"
                      aria-hidden
                      className={`object-contain p-3 transition-opacity duration-500 md:py-4 ${on ? "opacity-100" : "opacity-0"}`}
                    />
                  </>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-3 flex items-center gap-3 md:bottom-5 md:left-5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-[#0b5d2a]">
                    <Icon size={18} />
                  </span>
                  <span className={`text-white transition-all duration-500 ${on ? "translate-x-0 opacity-100" : "pointer-events-none -translate-x-3 opacity-0"}`}>
                    <span className="block font-medium">{e.titulo}</span>
                    <span className="block max-w-xs text-sm text-white/80">{e.texto}</span>
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
