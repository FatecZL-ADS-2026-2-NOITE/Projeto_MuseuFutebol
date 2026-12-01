"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import { times, escudoDe, type Time } from "@/lib/times-data"
import { TimeDialog } from "@/components/times/time-dialog"

// Resumo de até 3 conquistas para o card
function destaques(t: Time) {
  const itens: string[] = []
  if (t.brasileirao) itens.push(`${t.brasileirao} ${t.brasileirao === 1 ? "Brasileirão" : "Brasileirões"}`)
  if (t.libertadores) itens.push(`${t.libertadores} ${t.libertadores === 1 ? "Libertadores" : "Libertadores"}`)
  if (t.copaBrasil) itens.push(`${t.copaBrasil} ${t.copaBrasil === 1 ? "Copa do Brasil" : "Copas do Brasil"}`)
  if (t.mundial) itens.push(`${t.mundial} ${t.mundial === 1 ? "Mundial" : "Mundiais"}`)
  return itens.slice(0, 3)
}

export function TimesSection() {
  const [aberto, setAberto] = useState<number | null>(null)

  return (
    <section id="times" className="px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-sm uppercase tracking-widest text-muted-foreground">Clubes</p>
        <h2 className="font-display text-4xl tracking-tight md:text-6xl">Os grandes do futebol brasileiro</h2>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Doze clubes que ajudaram a escrever a história do esporte no país. Clique em um deles para conhecer sua trajetória,
          seus títulos e seus momentos mais marcantes.
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {times.map((t, i) => (
            <motion.button
              key={t.slug}
              type="button"
              onClick={() => setAberto(i)}
              aria-label={`Abrir a história do ${t.nome}`}
              className="group relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 p-5 text-left text-white transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c400]"
              style={{ background: `linear-gradient(150deg, ${t.cores[0]}, ${t.cores[1]})` }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.07, ease: [0.32, 0.72, 0, 1] }}
            >
              <span aria-hidden className="pointer-events-none absolute -right-3 -top-4 select-none font-display text-[5rem] leading-none text-white/15 transition-transform duration-500 group-hover:scale-110">
                {t.sigla}
              </span>
              <div className="relative my-3 flex-1">
                <Image
                  src={escudoDe(t)}
                  alt={`Escudo do ${t.nome}`}
                  fill
                  sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 90vw"
                  className="object-contain p-1 drop-shadow-2xl transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <span className="absolute right-5 top-5 flex size-9 items-center justify-center rounded-full border border-white/25 bg-black/20 backdrop-blur-sm transition group-hover:bg-white group-hover:text-black">
                <ArrowUpRight size={16} />
              </span>

              <div className="relative">
                <p className="text-[0.65rem] uppercase tracking-[0.2em] text-white/70">{t.apelido}</p>
                <h3 className="mt-1 font-display text-3xl leading-tight">{t.nome}</h3>
                <p className="mt-1 text-xs text-white/70">Desde {t.fundacao.slice(-4)} · {t.cidade}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {destaques(t).map((d) => (
                    <li key={d} className="rounded-full border border-white/25 bg-black/25 px-2.5 py-1 text-[0.7rem] backdrop-blur-sm">
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.button>
          ))}
        </div>

        <p className="mt-10 text-xs text-white/40">
          Títulos contabilizados até novembro de 2026; competições em andamento podem mudar os números. Brasileirão pela contagem da CBF.
        </p>
      </div>

      <TimeDialog times={times} indice={aberto} onClose={() => setAberto(null)} onChange={setAberto} />
    </section>
  )
}
