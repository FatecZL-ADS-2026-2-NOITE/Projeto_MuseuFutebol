"use client"

import { Globe } from "lucide-react"
import { idiomas, useLang, useT } from "@/lib/i18n"

// Botões PT | ES | EN. `claro` = true quando o menu está sobre fundo claro/escuro sólido (já rolou a página).
export function SeletorIdioma({ claro = false }: { claro?: boolean }) {
  const { lang, setLang } = useLang()
  const t = useT()
  return (
    <div role="group" aria-label={t("idioma")} className={`flex items-center gap-0.5 rounded-full border p-0.5 text-xs ${claro ? "border-border" : "border-white/30"}`}>
      <Globe size={14} aria-hidden className={`mx-1.5 ${claro ? "text-muted-foreground" : "text-white/70"}`} />
      {idiomas.map((i) => (
        <button
          key={i.codigo}
          type="button"
          onClick={() => setLang(i.codigo)}
          title={i.nome}
          aria-pressed={lang === i.codigo}
          className={`rounded-full px-2 py-1 font-medium transition ${
            lang === i.codigo ? "bg-[#f5c400] text-black" : claro ? "text-muted-foreground hover:text-foreground" : "text-white/75 hover:text-white"
          }`}
        >
          {i.rotulo}
        </button>
      ))}
    </div>
  )
}
