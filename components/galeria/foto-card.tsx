"use client"

import { motion } from "framer-motion"
import { getAssetPath } from "@/lib/asset"
import { useState } from "react"
import { Maximize2 } from "lucide-react"
import type { Foto } from "@/lib/museu-data"

interface Props { foto: Foto; isActive: boolean; dragOffset: number; index: number; currentIndex: number; onSelect: (e: React.MouseEvent) => void }

export function FotoCard({ foto, isActive, dragOffset, index, currentIndex, onSelect }: Props) {
  const [hover, setHover] = useState(false)
  const distance = index - currentIndex

  return (
    <motion.div
      className={`relative flex-shrink-0 ${isActive ? "cursor-zoom-in" : "cursor-pointer"}`}
      onClick={onSelect}
      animate={{ scale: isActive ? 1 : 0.85, opacity: isActive ? 1 : 0.5, rotateY: distance * 5 }}
      transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
      style={{ x: dragOffset * (0.1 * (distance + 1)) }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <motion.div
        className="relative overflow-hidden rounded-2xl"
        animate={{ y: hover && isActive ? -10 : 0, boxShadow: hover && isActive ? "0 40px 80px -20px rgba(0,0,0,0.8)" : "0 20px 40px -10px rgba(0,0,0,0.5)" }}
        transition={{ duration: 0.3 }}
      >
        <div className="absolute inset-0 rounded-2xl border border-white/10 bg-white/5" />
        <div className="relative h-[400px] w-[300px] p-3 md:h-[500px] md:w-[500px]">
          <motion.img
            src={getAssetPath(foto.image)}
            alt={foto.titulo}
            className="h-full w-full rounded-xl object-cover"
            animate={{ scale: hover && isActive ? 1.05 : 1 }}
            transition={{ duration: 0.4 }}
            draggable={false}
          />
          <button
            type="button"
            aria-label={`Ampliar foto: ${foto.titulo}`}
            tabIndex={isActive ? 0 : -1}
            onClick={(e) => { e.stopPropagation(); onSelect(e) }}
            className={`absolute right-6 top-6 z-10 flex size-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition hover:bg-black/70 ${isActive ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            <Maximize2 size={16} />
          </button>
          <div className="absolute inset-x-3 bottom-3 h-1/3 rounded-b-xl bg-gradient-to-t from-black/80 to-transparent" style={{ opacity: isActive ? 1 : 0 }} />
          <motion.div className="absolute inset-x-3 bottom-3 select-none p-5" animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }} transition={{ duration: 0.4 }}>
            <p className="font-mono text-xs uppercase tracking-widest text-white/60">{foto.legenda}</p>
            <h3 className="font-display text-2xl text-white md:text-3xl">{foto.titulo}</h3>
            <p className="mt-1 text-xs text-white/50">Foto: {foto.credito}</p>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}
