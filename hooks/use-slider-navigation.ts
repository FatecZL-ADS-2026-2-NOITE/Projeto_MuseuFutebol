"use client"

import { useState, useCallback, useEffect } from "react"

interface UseSliderNavigationProps {
  totalSlides: number
  enableKeyboard?: boolean
}

interface UseSliderNavigationReturn {
  currentIndex: number
  goToNext: () => void
  goToPrev: () => void
  goToSlide: (index: number) => void
  goToFirst: () => void
  goToLast: () => void
}

export function useSliderNavigation({
  totalSlides,
  enableKeyboard = true,
}: UseSliderNavigationProps): UseSliderNavigationReturn {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => Math.min(prev + 1, totalSlides - 1))
  }, [totalSlides])

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0))
  }, [])

  const goToSlide = useCallback(
    (index: number) => {
      setCurrentIndex(Math.max(0, Math.min(index, totalSlides - 1)))
    },
    [totalSlides],
  )

  const goToFirst = useCallback(() => {
    setCurrentIndex(0)
  }, [])

  const goToLast = useCallback(() => {
    setCurrentIndex(totalSlides - 1)
  }, [totalSlides])

  useEffect(() => {
    if (!enableKeyboard) return

    const handleKeyDown = (e: KeyboardEvent) => {
      // não interfere em campos de texto nem em atalhos (Ctrl/Alt/Cmd + seta = voltar/avançar página)
      const el = e.target as HTMLElement | null
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return
      if (e.ctrlKey || e.metaKey || e.altKey) return

      switch (e.key) {
        case "ArrowRight":
          e.preventDefault()
          goToNext()
          break
        case "ArrowLeft":
          e.preventDefault()
          goToPrev()
          break
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [enableKeyboard, goToNext, goToPrev])

  return {
    currentIndex,
    goToNext,
    goToPrev,
    goToSlide,
    goToFirst,
    goToLast,
  }
}
