"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { ui, type Chave } from "@/lib/i18n-textos"

export type Lang = "pt" | "es" | "en"
export const idiomas: { codigo: Lang; rotulo: string; nome: string }[] = [
  { codigo: "pt", rotulo: "PT", nome: "Português (Brasil)" },
  { codigo: "es", rotulo: "ES", nome: "Español" },
  { codigo: "en", rotulo: "EN", nome: "English" },
]

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "pt", setLang: () => {} })

// Guarda o idioma escolhido (no navegador) e avisa o resto do site.
export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("pt") // começa em português (igual no servidor e no navegador)

  useEffect(() => {
    try {
      const salvo = localStorage.getItem("idioma")
      if (salvo === "pt" || salvo === "es" || salvo === "en") setLangState(salvo)
    } catch {}
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang
  }, [lang])

  const setLang = (l: Lang) => {
    setLangState(l)
    try { localStorage.setItem("idioma", l) } catch {}
  }
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>
}

export const useLang = () => useContext(Ctx)

/** const t = useT(); t("nav.sobre")  -> texto no idioma escolhido (se faltar tradução, usa o português) */
export function useT() {
  const { lang } = useLang()
  return (chave: Chave, vars?: Record<string, string>) => {
    let s = ui[chave][lang] ?? ui[chave].pt
    if (vars) for (const k in vars) s = s.replace(`{${k}}`, vars[k])
    return s
  }
}
