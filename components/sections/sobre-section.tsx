"use client"

import { useT } from "@/lib/i18n"

export function SobreSection() {
  const t = useT()
  const numeros = [
    { valor: "2008", rotulo: t("sobre.n1") },
    { valor: t("sobre.n2v"), rotulo: t("sobre.n2") },
    { valor: "15", rotulo: t("sobre.n3") },
  ]
  return (
    <section id="sobre" className="px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
        <div>
          <p className="mb-3 text-sm uppercase tracking-widest text-muted-foreground">{t("sobre.kicker")}</p>
          <h2 className="font-display text-4xl tracking-tight md:text-6xl">{t("sobre.titulo")}</h2>
        </div>
        <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
          <p>{t("sobre.p1")}</p>
          <p>{t("sobre.p2")}</p>
        </div>
      </div>
      <dl className="mx-auto mt-16 grid max-w-5xl gap-8 border-t border-border pt-10 sm:grid-cols-3">
        {numeros.map((n) => (
          <div key={n.rotulo}>
            <dt className="font-display text-5xl text-[#0b5d2a] dark:text-[#f5c400]">{n.valor}</dt>
            <dd className="mt-1 text-sm text-muted-foreground">{n.rotulo}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
