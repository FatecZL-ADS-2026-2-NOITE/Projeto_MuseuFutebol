import { getAssetPath } from "@/lib/asset"
// Escudo da CBF em camadas: o escudo + 5 estrelas. `estrelas` = quantas estão acesas (uma por Copa do Mundo).
export function EscudoEvolucao({ estrelas, className = "" }: { estrelas: number; className?: string }) {
  return (
    <div className={`relative aspect-[374/534] ${className}`} role="img" aria-label={`Escudo da CBF com ${estrelas} ${estrelas === 1 ? "estrela" : "estrelas"}`}>
      {/* brilho atrás do escudo */}
      <div aria-hidden className="absolute inset-[-15%] rounded-full bg-[radial-gradient(circle,rgba(245,196,0,0.18),transparent_65%)]" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={getAssetPath("/museu/escudo/base.png")} alt="" draggable={false} className="absolute inset-0 h-full w-full" />
      {[1, 2, 3, 4, 5].map((n) => {
        const acesa = n <= estrelas
        return (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={n}
            src={getAssetPath(`/museu/escudo/estrela-${n}.png`)}
            alt=""
            draggable={false}
            className="absolute inset-0 h-full w-full transition-all duration-700 ease-out"
            style={{
              opacity: acesa ? 1 : 0.18,
              filter: acesa ? "drop-shadow(0 0 10px rgba(31,174,75,0.7))" : "grayscale(1) brightness(0.8)",
            }}
          />
        )
      })}
    </div>
  )
}
