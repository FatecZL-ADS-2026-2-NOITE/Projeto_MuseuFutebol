"use client"


import { getAssetPath } from "@/lib/asset"
import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion } from "framer-motion"
import { X, Star, Trophy, Flag, Users } from "lucide-react"
import { selecaoTimeline, type Marco } from "@/lib/museu-data"
import { FotoAdaptavel } from "@/components/foto-adaptavel"

const rotulos: Record<Marco["tipo"], string> = {
  mundial: "Campeã do mundo",
  titulo: "Título",
  marco: "Marco",
  feminino: "Futebol feminino",
}

function Marcador({ tipo }: { tipo: Marco["tipo"] }) {
  if (tipo === "mundial")
    return (
      <span className="flex size-10 items-center justify-center rounded-full bg-[#f5c400] text-black shadow-[0_0_0_6px_rgba(245,196,0,0.18)]">
        <Star size={18} fill="currentColor" />
      </span>
    )
  if (tipo === "titulo")
    return (
      <span className="flex size-8 items-center justify-center rounded-full bg-[#0b5d2a] text-white ring-4 ring-[#0b5d2a]/30">
        <Trophy size={14} />
      </span>
    )
  if (tipo === "feminino")
    return (
      <span className="flex size-8 items-center justify-center rounded-full bg-white text-black ring-4 ring-white/15">
        <Users size={14} />
      </span>
    )
  return (
    <span className="flex size-7 items-center justify-center rounded-full border border-white/40 bg-[#111] text-white/80">
      <Flag size={12} />
    </span>
  )
}

// Fileira de 5 estrelinhas: as acesas mostram em qual título o escudo ganhou a estrela
function Estrelinhas({ n }: { n: number }) {
  return (
    <div className="mt-3 flex gap-1" aria-label={`${n} de 5 estrelas`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={16} className={i <= n ? "text-[#f5c400]" : "text-white/20"} fill={i <= n ? "currentColor" : "none"} />
      ))}
    </div>
  )
}

const legenda = [
  { tipo: "mundial" as const, texto: "Copa do Mundo" },
  { tipo: "titulo" as const, texto: "Outros títulos" },
  { tipo: "marco" as const, texto: "Marcos" },
  { tipo: "feminino" as const, texto: "Futebol feminino" },
]

export function LinhaDoTempoDialog({ aberto, onClose }: { aberto: boolean; onClose: () => void }) {
  const [montado, setMontado] = useState(false)
  const fecharRef = useRef<HTMLButtonElement>(null)

  useEffect(() => setMontado(true), [])

  useEffect(() => {
    if (!aberto) return
    const antes = document.body.style.overflow
    document.body.style.overflow = "hidden"
    fecharRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = antes
      window.removeEventListener("keydown", onKey)
    }
  }, [aberto, onClose])

  if (!montado) return null

  return createPortal(
    <AnimatePresence>
      {aberto && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col bg-[#0b0b0b]/95 backdrop-blur-xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label="Linha do tempo da Seleção Brasileira"
        >
          <header className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 md:px-10">
            <div>
              <p className="text-[0.7rem] uppercase tracking-[0.25em] text-white/50">Seleção Brasileira</p>
              <h3 className="font-display text-2xl md:text-3xl">Linha do tempo</h3>
            </div>
            <button
              ref={fecharRef}
              type="button"
              onClick={onClose}
              aria-label="Fechar linha do tempo"
              className="flex size-11 items-center justify-center rounded-full border border-white/25 bg-white/5 transition hover:bg-white/15"
            >
              <X size={20} />
            </button>
          </header>

          <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-24 md:px-10">
            <div className="mx-auto max-w-3xl">
              <ul className="flex flex-wrap gap-x-5 gap-y-2 py-6 text-xs text-white/60">
                {legenda.map((l) => (
                  <li key={l.tipo} className="flex items-center gap-2">
                    <span className="scale-[0.6]"><Marcador tipo={l.tipo} /></span> {l.texto}
                  </li>
                ))}
              </ul>

              <ol className="relative space-y-8">
                <span aria-hidden className="absolute bottom-0 left-5 top-0 w-px -translate-x-1/2 bg-gradient-to-b from-[#f5c400]/60 via-[#0b5d2a] to-transparent" />

                {/* Começo da linha: o escudo da Seleção */}
                <li className="relative pl-14">
                  <span className="absolute left-5 top-6 z-10 -translate-x-1/2">
                    <span className="flex size-10 items-center justify-center rounded-full bg-white text-black shadow-[0_0_0_6px_rgba(255,255,255,0.12)]">
                      <Flag size={16} />
                    </span>
                  </span>
                  <article className="flex flex-col items-center gap-6 rounded-2xl border border-white/10 bg-white/5 p-6 text-center sm:flex-row sm:text-left">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={getAssetPath("/museu/escudo/completo.png")} alt="Escudo da CBF com cinco estrelas" className="h-48 w-auto drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]" draggable={false} />
                    <div>
                      <p className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-white/50">Ponto de partida</p>
                      <h4 className="mt-2 font-display text-3xl">O escudo da Seleção</h4>
                      <p className="mt-2 leading-relaxed text-white/70">
                        O escudo da CBF carrega cinco estrelas, uma para cada Copa do Mundo conquistada. Siga a linha do tempo e veja em que
                        momento cada estrela foi conquistada.
                      </p>
                    </div>
                  </article>
                </li>

                {selecaoTimeline.map((m) => {
                  const mundial = m.tipo === "mundial"
                  return (
                    <motion.li
                      key={m.ano + m.titulo}
                      className="relative pl-14"
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
                    >
                      <span className="absolute left-5 top-6 z-10 -translate-x-1/2"><Marcador tipo={m.tipo} /></span>
                      <article className={`rounded-2xl border p-6 ${mundial ? "border-[#f5c400]/40 bg-[#f5c400]/[0.06]" : "border-white/10 bg-white/5"}`}>
                        <p className={`font-display text-4xl md:text-5xl ${mundial ? "text-[#f5c400]" : "text-white"}`}>{m.ano}</p>
                        <p className={`mt-2 text-[0.7rem] font-medium uppercase tracking-[0.2em] ${mundial ? "text-[#f5c400]/80" : "text-white/50"}`}>{rotulos[m.tipo]}</p>
                        <h4 className="mt-2 text-xl font-medium md:text-2xl">{m.titulo}</h4>
                        <p className="mt-2 leading-relaxed text-white/70">{m.texto}</p>
                        {m.estrelas && <Estrelinhas n={m.estrelas} />}
                        {m.image && <FotoAdaptavel src={m.image} alt={`${m.titulo}, ${m.ano}`} className="mt-5" />}
                      </article>
                    </motion.li>
                  )
                })}
              </ol>

              <p className="mt-12 text-xs text-white/40">Resumo para fins de apresentação. Confira datas e resultados em fontes oficiais antes de publicar.</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
