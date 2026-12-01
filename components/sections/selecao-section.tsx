"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { History, Star } from "lucide-react"
import { selecaoTimeline, selecaoNumeros, titulosMundiais } from "@/lib/museu-data"
import { EscudoEvolucao } from "@/components/selecao/escudo-evolucao"
import { LinhaDoTempoDialog } from "@/components/selecao/linha-do-tempo-dialog"

export function SelecaoSection() {
  const [estrelas, setEstrelas] = useState(0) // 0 a 5
  const [aberta, setAberta] = useState(false)
  const escudoRef = useRef<HTMLDivElement>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  const iniciou = useRef(false)

  const limparTimers = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  // Ao chegar na seção, as estrelas acendem uma a uma
  useEffect(() => {
    const el = escudoRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || iniciou.current) return
        iniciou.current = true
        for (let n = 1; n <= 5; n++) timers.current.push(setTimeout(() => setEstrelas(n), 500 + n * 650))
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      limparTimers()
    }
  }, [])

  const escolher = (n: number) => {
    limparTimers()
    iniciou.current = true
    setEstrelas(n)
  }

  const titulo = estrelas > 0 ? titulosMundiais[estrelas - 1] : null

  return (
    <section id="selecao" className="px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto max-w-5xl">
        <p className="mb-3 text-sm uppercase tracking-widest text-muted-foreground">Seleção Brasileira</p>
        <h2 className="font-display text-4xl tracking-tight md:text-6xl">Uma história de títulos</h2>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Da primeira taça, em 1919, às cinco estrelas no escudo: conquistas, viradas e também as derrotas que ajudaram a
          formar a memória do futebol brasileiro.
        </p>

        {/* Escudo que ganha uma estrela a cada Copa do Mundo */}
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-16">
          <div ref={escudoRef} className="mx-auto w-56 sm:w-64 md:w-72">
            <EscudoEvolucao estrelas={estrelas} />
          </div>

          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-white/50">Uma estrela por Copa do Mundo</p>
            <div role="group" aria-label="Escolha uma Copa" className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => escolher(0)}
                aria-pressed={estrelas === 0}
                className={`rounded-full border px-4 py-2 text-sm transition ${estrelas === 0 ? "border-[#f5c400] bg-[#f5c400] text-black" : "border-white/20 text-white/70 hover:bg-white/10"}`}
              >
                Antes de 1958
              </button>
              {titulosMundiais.map((t, i) => (
                <button
                  key={t.ano}
                  type="button"
                  onClick={() => escolher(i + 1)}
                  aria-pressed={estrelas === i + 1}
                  className={`flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm transition ${estrelas === i + 1 ? "border-[#f5c400] bg-[#f5c400] text-black" : "border-white/20 text-white/70 hover:bg-white/10"}`}
                >
                  <Star size={13} fill="currentColor" /> {t.ano}
                </button>
              ))}
            </div>

            <div className="mt-6 min-h-[17rem] rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md md:p-8" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div
                  key={estrelas}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  {titulo ? (
                    <>
                      <p className="text-xs uppercase tracking-[0.2em] text-[#f5c400]/80">{estrelas}ª estrela · Copa de {titulo.ano}</p>
                      <h3 className="mt-1 font-display text-4xl md:text-5xl">{titulo.sede}</h3>
                      <p className="mt-2 text-lg font-medium text-[#f5c400]">{titulo.final}</p>
                      <p className="mt-3 leading-relaxed text-white/75">{titulo.destaque}</p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {titulo.craques.map((c) => (
                          <li key={c} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm">{c}</li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <>
                      <p className="text-xs uppercase tracking-[0.2em] text-white/50">Antes da primeira estrela</p>
                      <h3 className="mt-1 font-display text-4xl md:text-5xl">Um sonho ainda sem taça</h3>
                      <p className="mt-3 leading-relaxed text-white/75">
                        Até 1958 o Brasil nunca havia sido campeão do mundo. As melhores campanhas foram o terceiro lugar, em 1938, e o
                        vice-campeonato, em 1950, em casa. Clique nos anos para acender cada estrela do escudo.
                      </p>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-6 border-y border-white/10 py-8 md:grid-cols-4">
          {selecaoNumeros.map((n) => (
            <div key={n.rotulo}>
              <dt className="font-display text-5xl text-[#f5c400] md:text-6xl">{n.valor}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{n.rotulo}</dd>
            </div>
          ))}
        </dl>

        {/* Botão que abre a linha do tempo completa */}
        <div className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => setAberta(true)}
            className="flex items-center gap-2.5 rounded-full bg-[#f5c400] px-7 py-4 font-medium text-black transition hover:scale-[1.03] hover:opacity-90"
          >
            <History size={20} /> Ver a linha do tempo completa
          </button>
          <p className="text-sm text-muted-foreground">{selecaoTimeline.length} marcos, de 1919 a 2026, com fotos e curiosidades.</p>
        </div>
      </div>

      <LinhaDoTempoDialog aberto={aberta} onClose={() => setAberta(false)} />
    </section>
  )
}
