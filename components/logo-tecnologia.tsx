"use client"

import { useEffect, useRef, useState } from "react"
import { getAssetPath } from "@/lib/asset"

// Mostra o logo de uma tecnologia. Tenta, nesta ordem:
// 1) o logo online (Simple Icons), 2) um arquivo seu em public/museu/tecnologias/<slug>.svg,
// 3) uma bolinha com a inicial do nome, se nenhum dos dois carregar.
export function LogoTecnologia({ nome, slug, cor, arquivo, tamanho = "size-10" }: { nome: string; slug: string; cor?: string; arquivo?: string; tamanho?: string }) {
  const [fonte, setFonte] = useState(0)
  const ref = useRef<HTMLImageElement>(null)
  // se houver `arquivo` (logo que você mesmo colocou em public/), ele tem prioridade e não depende da internet
  const fontes = arquivo ? [getAssetPath(arquivo)] : [`https://cdn.simpleicons.org/${slug}${cor ? `/${cor}` : ""}`, getAssetPath(`/museu/tecnologias/${slug}.svg`)]

  // se a imagem falhou antes do React "acordar", o evento onError se perde: conferimos aqui
  useEffect(() => {
    const img = ref.current
    if (img && img.complete && img.naturalWidth === 0) setFonte((f) => f + 1)
  }, [fonte])

  if (fonte >= fontes.length) {
    return <span className={`flex ${tamanho} shrink-0 items-center justify-center rounded-xl bg-white/10 font-display text-2xl text-[#f5c400]`}>{nome[0]}</span>
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img ref={ref} key={fonte} src={fontes[fonte]} alt="" onError={() => setFonte((f) => f + 1)} className={`${tamanho} shrink-0 object-contain`} />
  )
}
