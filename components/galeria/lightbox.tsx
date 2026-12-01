"use client"


import { getAssetPath } from "@/lib/asset"
import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { motion, AnimatePresence } from "framer-motion"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import type { Foto } from "@/lib/museu-data"

interface Props {
  fotos: Foto[]
  index: number
  open: boolean
  onClose: () => void
  onChange: (index: number) => void
}

// Foto ampliada inteira (object-contain), com setas, Esc para fechar e deslizar no celular
export function Lightbox({ fotos, index, open, onClose, onChange }: Props) {
  const [montado, setMontado] = useState(false)
  const fecharRef = useRef<HTMLButtonElement>(null)
  const toqueX = useRef<number | null>(null)
  const foto = fotos[index]

  useEffect(() => setMontado(true), [])

  const anterior = () => onChange(Math.max(0, index - 1))
  const proxima = () => onChange(Math.min(fotos.length - 1, index + 1))

  useEffect(() => {
    if (!open) return
    const overflowAntes = document.body.style.overflow
    document.body.style.overflow = "hidden" // trava a rolagem da página por baixo
    fecharRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      else if (e.key === "ArrowRight") { e.preventDefault(); onChange(Math.min(fotos.length - 1, index + 1)) }
      else if (e.key === "ArrowLeft") { e.preventDefault(); onChange(Math.max(0, index - 1)) }
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = overflowAntes
      window.removeEventListener("keydown", onKey)
    }
  }, [open, index, fotos.length, onClose, onChange])

  if (!montado) return null

  return createPortal(
    <AnimatePresence>
      {open && foto && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label={`Foto ampliada: ${foto.titulo}`}
          onClick={onClose}
          onTouchStart={(e) => { toqueX.current = e.touches[0].clientX }}
          onTouchEnd={(e) => {
            if (toqueX.current === null) return
            const dx = e.changedTouches[0].clientX - toqueX.current
            toqueX.current = null
            if (dx < -50) proxima()
            else if (dx > 50) anterior()
          }}
        >
          <button
            ref={fecharRef}
            type="button"
            onClick={(e) => { e.stopPropagation(); onClose() }}
            aria-label="Fechar"
            className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition hover:bg-white/15 md:right-6 md:top-6"
          >
            <X size={22} />
          </button>

          <span className="absolute left-5 top-6 text-sm text-white/60 md:left-8">
            {String(index + 1).padStart(2, "0")} / {String(fotos.length).padStart(2, "0")}
          </span>

          {index > 0 && (
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); anterior() }}
              aria-label="Foto anterior"
              className="absolute left-2 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition hover:bg-white/15 md:left-6"
            >
              <ChevronLeft size={22} />
            </button>
          )}
          {index < fotos.length - 1 && (
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); proxima() }}
              aria-label="Próxima foto"
              className="absolute right-2 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition hover:bg-white/15 md:right-6"
            >
              <ChevronRight size={22} />
            </button>
          )}

          <motion.figure
            key={foto.id}
            className="flex max-h-[100svh] max-w-full flex-col items-center px-4 py-16 md:px-20"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={getAssetPath(foto.image)}
              alt={foto.titulo}
              className="max-h-[75svh] max-w-full rounded-lg object-contain shadow-2xl"
              draggable={false}
            />
            <figcaption className="mt-4 text-center">
              <p className="font-mono text-xs uppercase tracking-widest text-white/60">{foto.legenda}</p>
              <p className="font-display text-xl text-white md:text-2xl">{foto.titulo}</p>
              <p className="mt-1 text-xs text-white/50">Foto: {foto.credito}</p>
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
