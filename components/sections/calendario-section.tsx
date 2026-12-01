"use client"

import { useEffect, useMemo, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { eventos } from "@/lib/museu-data"

const SEMANA = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"]
const pad = (n: number) => String(n).padStart(2, "0")
const chave = (ano: number, mes: number, dia: number) => `${ano}-${pad(mes + 1)}-${pad(dia)}` // mes: 0 a 11
const paraData = (iso: string) => {
  const [a, m, d] = iso.split("-").map(Number)
  return new Date(a, m - 1, d) // data local, sem deslocamento de fuso
}
const capitalizar = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)
const fmtMes = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" })
const fmtDia = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long" })

export function CalendarioSection() {
  const primeiro = paraData(eventos[0]?.data ?? chave(2026, 10, 1))
  const [mes, setMes] = useState({ ano: primeiro.getFullYear(), mes: primeiro.getMonth() })
  const [hoje, setHoje] = useState<string | null>(null)
  const [selecionado, setSelecionado] = useState<string | null>(null)

  // a data de hoje só é lida no navegador (evita diferença entre servidor e cliente)
  useEffect(() => {
    const h = new Date()
    setHoje(chave(h.getFullYear(), h.getMonth(), h.getDate()))
    setMes({ ano: h.getFullYear(), mes: h.getMonth() })
  }, [])

  const porDia = useMemo(() => {
    const mapa = new Map<string, typeof eventos>()
    for (const e of eventos) mapa.set(e.data, [...(mapa.get(e.data) ?? []), e])
    return mapa
  }, [])

  const prefixo = `${mes.ano}-${pad(mes.mes + 1)}`
  const doMes = eventos.filter((e) => e.data.startsWith(prefixo)).sort((a, b) => a.data.localeCompare(b.data))
  const lista = selecionado ? doMes.filter((e) => e.data === selecionado) : doMes

  const diasNoMes = new Date(mes.ano, mes.mes + 1, 0).getDate()
  const vazios = new Date(mes.ano, mes.mes, 1).getDay()
  const tituloMes = capitalizar(fmtMes.format(new Date(mes.ano, mes.mes, 1)))

  const mudarMes = (delta: number) => {
    const d = new Date(mes.ano, mes.mes + delta, 1)
    setMes({ ano: d.getFullYear(), mes: d.getMonth() })
    setSelecionado(null)
  }

  return (
    <section id="calendario" className="px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto max-w-5xl">
        <p className="mb-3 text-sm uppercase tracking-widest text-muted-foreground">Programação</p>
        <h2 className="font-display text-4xl tracking-tight md:text-6xl">Calendário de eventos</h2>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">
          Escolha um dia para ver a programação. Os dias com marcação têm atividade.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,430px)_1fr]">
          {/* Calendário */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-md md:p-6">
            <div className="mb-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() => mudarMes(-1)}
                aria-label="Mês anterior"
                className="flex size-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:bg-white/10"
              >
                <ChevronLeft size={18} />
              </button>
              <h3 className="font-display text-xl md:text-2xl" aria-live="polite">{tituloMes}</h3>
              <button
                type="button"
                onClick={() => mudarMes(1)}
                aria-label="Próximo mês"
                className="flex size-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:bg-white/10"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="grid grid-cols-7 text-center text-xs uppercase tracking-wider text-muted-foreground">
              {SEMANA.map((d) => (
                <span key={d} className="py-2">{d}</span>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-y-1 text-center">
              {Array.from({ length: vazios }).map((_, i) => (
                <span key={`v${i}`} />
              ))}
              {Array.from({ length: diasNoMes }, (_, i) => i + 1).map((dia) => {
                const iso = chave(mes.ano, mes.mes, dia)
                const temEvento = porDia.has(iso)
                const ehHoje = hoje === iso
                const ativo = selecionado === iso
                const base = "relative mx-auto flex size-10 flex-col items-center justify-center rounded-full text-sm md:size-11"
                if (!temEvento) {
                  return (
                    <span key={dia} className={`${base} ${ehHoje ? "ring-1 ring-white/50" : ""} text-white/55`}>
                      {dia}
                    </span>
                  )
                }
                return (
                  <button
                    key={dia}
                    type="button"
                    onClick={() => setSelecionado(ativo ? null : iso)}
                    aria-pressed={ativo}
                    aria-label={`${fmtDia.format(paraData(iso))}, com atividade`}
                    className={`${base} font-semibold transition ${ativo ? "bg-[#f5c400] text-black" : "text-white hover:bg-white/10"} ${ehHoje && !ativo ? "ring-1 ring-white/60" : ""}`}
                  >
                    {dia}
                    <span className={`absolute bottom-1.5 size-1.5 rounded-full ${ativo ? "bg-black" : "bg-[#f5c400]"}`} />
                  </button>
                )
              })}
            </div>
          </div>

          {/* Lista de eventos */}
          <div aria-live="polite">
            <div className="flex items-end justify-between gap-4 border-b border-white/15 pb-3">
              <h3 className="font-display text-2xl md:text-3xl">
                {selecionado ? capitalizar(fmtDia.format(paraData(selecionado))) : `Eventos de ${tituloMes.charAt(0).toLowerCase()}${tituloMes.slice(1)}`}
              </h3>
              {selecionado && (
                <button type="button" onClick={() => setSelecionado(null)} className="shrink-0 text-sm text-[#f5c400] hover:underline">
                  Ver o mês todo
                </button>
              )}
            </div>

            {lista.length === 0 ? (
              <p className="py-8 text-muted-foreground">Nenhuma atividade programada para este período.</p>
            ) : (
              <ul className="divide-y divide-white/10">
                {lista.map((e) => (
                  <li key={e.data + e.titulo} className="py-5">
                    <p className="text-sm font-medium text-[#f5c400]">{fmtDia.format(paraData(e.data))}, às {e.hora}</p>
                    <h4 className="mt-1 text-lg font-medium">{e.titulo}</h4>
                    <p className="mt-1 text-muted-foreground">{e.texto}</p>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-4 text-xs text-white/40">Programação de exemplo. Confirme as atividades no site oficial do museu.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
