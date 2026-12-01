"use client"

import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FotoCard } from "./foto-card"
import { Lightbox } from "./lightbox"
import { fotos } from "@/lib/museu-data"
import { useSliderNavigation } from "@/hooks/use-slider-navigation"
import { useSliderDrag } from "@/hooks/use-slider-drag"
import { useSliderWheel } from "@/hooks/use-slider-wheel"
import { useColorExtraction, useCurrentColors } from "@/hooks/use-color-extraction"

export function GaleriaSlider() {
  const sliderRef = useRef<HTMLDivElement>(null)
  const rootRef = useRef<HTMLDivElement>(null)
  const [desktop, setDesktop] = useState(true)
  const [visivel, setVisivel] = useState(false)
  const [ampliada, setAmpliada] = useState(false)
  const inicioX = useRef(0) // onde o dedo/mouse começou, para separar clique de arrastar

  // as setas do teclado só controlam a galeria enquanto ela ocupa a maior parte da tela
  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setVisivel(entry.intersectionRatio >= 0.6), { threshold: [0, 0.6, 1] })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // evita usar `window` durante o render no servidor
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)")
    const update = () => setDesktop(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  const { currentIndex, goToNext, goToPrev, goToSlide } = useSliderNavigation({ totalSlides: fotos.length, enableKeyboard: visivel && !ampliada })
  const { isDragging, dragX, handleDragStart, handleDragMove, handleDragEnd } = useSliderDrag({ onSwipeLeft: goToNext, onSwipeRight: goToPrev })
  useSliderWheel({ sliderRef, onScrollLeft: goToNext, onScrollRight: goToPrev })

  const aoComecar = (e: React.MouseEvent | React.TouchEvent) => {
    inicioX.current = "touches" in e ? e.touches[0].clientX : e.clientX
    handleDragStart(e)
  }

  // clique (sem arrastar): na foto ativa amplia; em outra foto, vai até ela
  const aoClicarFoto = (i: number) => (e: React.MouseEvent) => {
    if (Math.abs(e.clientX - inicioX.current) > 6) return
    if (i === currentIndex) setAmpliada(true)
    else goToSlide(i)
  }

  const cores = useCurrentColors(useColorExtraction(fotos), fotos[currentIndex]?.id)
  const passo = desktop ? 564 : 332

  return (
    <div ref={rootRef} className="relative h-full w-full select-none overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0"
          style={{ background: `radial-gradient(ellipse at 30% 20%, ${cores[0]}66 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, ${cores[1]}66 0%, transparent 50%), linear-gradient(180deg,#0a0a0a,#111)` }}
        />
      </AnimatePresence>

      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between p-6 md:p-8">
        <h2 className="font-display text-3xl text-white/90 md:text-4xl">Galeria</h2>
        <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/60">
          {String(currentIndex + 1).padStart(2, "0")} / {String(fotos.length).padStart(2, "0")}
        </span>
      </header>

      <div
        ref={sliderRef}
        className="relative flex h-full w-full cursor-grab items-center active:cursor-grabbing"
        onMouseDown={aoComecar} onMouseMove={handleDragMove} onMouseUp={handleDragEnd} onMouseLeave={handleDragEnd}
        onTouchStart={aoComecar} onTouchMove={handleDragMove} onTouchEnd={handleDragEnd}
      >
        <motion.div
          className="flex items-center gap-8 px-[calc(50vw-150px)] md:gap-16 md:px-[calc(50vw-250px)]"
          animate={{ x: -currentIndex * passo + dragX }}
          transition={isDragging ? { duration: 0 } : { duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
        >
          {fotos.map((f, i) => (
            <FotoCard key={f.id} foto={f} isActive={i === currentIndex} dragOffset={dragX} index={i} currentIndex={currentIndex} onSelect={aoClicarFoto(i)} />
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-md">
        {fotos.map((f, i) => (
          <button key={f.id} onClick={() => goToSlide(i)} aria-label={`Ir para ${f.titulo}`} className="p-1">
            <motion.div className="h-2 rounded-full" animate={{ width: i === currentIndex ? 24 : 8, backgroundColor: i === currentIndex ? cores[0] || "#fff" : "rgba(255,255,255,0.3)" }} />
          </button>
        ))}
      </div>

      <Lightbox fotos={fotos} index={currentIndex} open={ampliada} onClose={() => setAmpliada(false)} onChange={goToSlide} />
    </div>
  )
}
