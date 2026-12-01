"use client"

import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { FotoAdaptavel } from "@/components/foto-adaptavel"
import { AnimatePresence, motion } from "framer-motion"
import { X, ChevronLeft, ChevronRight, MapPin, Calendar, Landmark } from "lucide-react"
import Image from "next/image"
import { escudoDe, type Time } from "@/lib/times-data"

interface Props {
  times: Time[]
  indice: number | null
  onClose: () => void
  onChange: (indice: number) => void
}

function Estatistica({ valor, rotulo }: { valor: number; rotulo: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <p className="font-display text-4xl text-[#f5c400]">{valor}</p>
      <p className="mt-1 text-xs text-white/60">{rotulo}</p>
    </div>
  )
}

// Painel lateral com a história do clube
export function TimeDialog({ times, indice, onClose, onChange }: Props) {
  const [montado, setMontado] = useState(false)
  const fecharRef = useRef<HTMLButtonElement>(null)
  const rolagemRef = useRef<HTMLDivElement>(null)
  const aberto = indice !== null
  const t = indice !== null ? times[indice] : null

  useEffect(() => setMontado(true), [])

  // volta ao topo do painel ao trocar de clube
  useEffect(() => {
    rolagemRef.current?.scrollTo({ top: 0 })
  }, [indice])

  useEffect(() => {
    if (!aberto) return
    const antes = document.body.style.overflow
    document.body.style.overflow = "hidden"
    fecharRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      else if (e.key === "ArrowRight" && indice !== null) onChange(Math.min(times.length - 1, indice + 1))
      else if (e.key === "ArrowLeft" && indice !== null) onChange(Math.max(0, indice - 1))
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = antes
      window.removeEventListener("keydown", onKey)
    }
  }, [aberto, indice, times.length, onClose, onChange])

  if (!montado) return null

  return createPortal(
    <AnimatePresence>
      {aberto && t && indice !== null && (
        <motion.div
          className="fixed inset-0 z-[100] flex justify-end bg-black/70 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={`História do ${t.nome}`}
            className="flex h-full w-full flex-col bg-[#0f0f0f] text-white shadow-2xl sm:max-w-xl md:max-w-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div ref={rolagemRef} className="flex-1 overflow-y-auto overscroll-contain">
              {/* Cabeçalho com as cores do clube */}
              <header className="relative overflow-hidden px-6 pb-8 pt-20 md:px-10" style={{ background: `linear-gradient(150deg, ${t.cores[0]}, ${t.cores[1]})` }}>
                <span aria-hidden className="pointer-events-none absolute -right-4 top-2 select-none font-display text-[7rem] leading-none text-white/15">
                  {t.sigla}
                </span>
                <span className="relative mb-5 flex size-20 items-center justify-center rounded-2xl bg-white p-2 shadow-lg shadow-black/30">
                  <Image src={escudoDe(t)} alt={`Escudo do ${t.nome}`} width={80} height={80} className="h-full w-full object-contain" />
                </span>
                <p className="relative text-xs uppercase tracking-[0.25em] text-white/70">{t.apelido}</p>
                <h3 key={t.slug} className="relative mt-2 font-display text-5xl md:text-6xl">{t.nome}</h3>
                <ul className="relative mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/80">
                  <li className="flex items-center gap-1.5"><Calendar size={14} /> Fundado em {t.fundacao}</li>
                  <li className="flex items-center gap-1.5"><MapPin size={14} /> {t.cidade}</li>
                  <li className="flex items-center gap-1.5"><Landmark size={14} /> {t.estadio}</li>
                </ul>
              </header>

              <div className="space-y-10 px-6 py-8 md:px-10">
                <p className="text-lg leading-relaxed text-white/85">{t.resumo}</p>

                {t.image && <FotoAdaptavel src={t.image.src} alt={t.image.alt} legenda={t.image.legenda} />}

                <section>
                  <h4 className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-white/50">Títulos</h4>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {t.brasileirao > 0 && <Estatistica valor={t.brasileirao} rotulo={t.brasileirao === 1 ? "Campeonato Brasileiro" : "Campeonatos Brasileiros"} />}
                    {t.copaBrasil > 0 && <Estatistica valor={t.copaBrasil} rotulo={t.copaBrasil === 1 ? "Copa do Brasil" : "Copas do Brasil"} />}
                    {t.libertadores > 0 && <Estatistica valor={t.libertadores} rotulo={t.libertadores === 1 ? "Libertadores" : "Libertadores"} />}
                    {t.mundial > 0 && <Estatistica valor={t.mundial} rotulo={t.mundial === 1 ? "Mundial" : "Mundiais"} />}
                  </div>
                </section>

                <section>
                  <h4 className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-white/50">Marcos da história</h4>
                  <ol className="relative space-y-5 border-l border-white/15 pl-6">
                    {t.marcos.map((m) => (
                      <li key={m.ano + m.texto} className="relative">
                        <span aria-hidden className="absolute -left-[1.85rem] top-1.5 size-2.5 rounded-full bg-[#f5c400]" />
                        <p className="font-display text-xl text-[#f5c400]">{m.ano}</p>
                        <p className="mt-0.5 leading-relaxed text-white/80">{m.texto}</p>
                      </li>
                    ))}
                  </ol>
                </section>

                <section>
                  <h4 className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-white/50">Ídolos</h4>
                  <ul className="flex flex-wrap gap-2">
                    {t.idolos.map((n) => (
                      <li key={n} className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm">{n}</li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>

            {/* Barra fixa: fechar e navegar entre clubes */}
            <button
              ref={fecharRef}
              type="button"
              onClick={onClose}
              aria-label="Fechar"
              className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              <X size={20} />
            </button>
            <footer className="flex items-center justify-between border-t border-white/10 bg-[#0f0f0f] px-4 py-3 md:px-8">
              <button
                type="button"
                disabled={indice === 0}
                onClick={() => onChange(indice - 1)}
                className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-white/80 transition hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent"
              >
                <ChevronLeft size={18} /> {indice > 0 ? times[indice - 1].nome : "Anterior"}
              </button>
              <span className="text-xs text-white/40">{indice + 1} / {times.length}</span>
              <button
                type="button"
                disabled={indice === times.length - 1}
                onClick={() => onChange(indice + 1)}
                className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-white/80 transition hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent"
              >
                {indice < times.length - 1 ? times[indice + 1].nome : "Próximo"} <ChevronRight size={18} />
              </button>
            </footer>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
