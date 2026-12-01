import { getAssetPath } from "@/lib/asset"
// Mostra a foto inteira, sem cortar, seja paisagem ou retrato.
// O espaço que sobra é preenchido com a própria foto desfocada. Legenda opcional.
export function FotoAdaptavel({ src, alt, legenda, className = "" }: { src: string; alt: string; legenda?: string; className?: string }) {
  return (
    <figure className={className}>
      <div className="relative overflow-hidden rounded-xl bg-black/40">
        <div aria-hidden className="absolute inset-0 scale-125 bg-cover bg-center opacity-60 blur-2xl" style={{ backgroundImage: `url(${getAssetPath(src)})` }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={getAssetPath(src)} alt={alt} loading="lazy" draggable={false} className="relative mx-auto block h-auto max-h-[26rem] w-auto max-w-full" />
      </div>
      {legenda && <figcaption className="mt-2 text-xs text-white/50">{legenda}</figcaption>}
    </figure>
  )
}
