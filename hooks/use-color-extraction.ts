"use client"

import { useState, useEffect } from "react"
import { extractColors } from "@/lib/color-extractor"
import { DEFAULT_COLORS } from "@/lib/constants"
import type { Foto } from "@/lib/museu-data"

export function useColorExtraction(fotos: Foto[]): Record<number, string[]> {
  const [colors, setColors] = useState<Record<number, string[]>>({})

  useEffect(() => {
    fotos.forEach((foto) => {
      extractColors(foto.image).then((extractedColors) => {
        setColors((prev) => ({ ...prev, [foto.id]: extractedColors }))
      })
    })
  }, [fotos])

  return colors
}

export function useCurrentColors(colors: Record<number, string[]>, fotoId: number | undefined): string[] {
  return colors[fotoId ?? -1] || [...DEFAULT_COLORS]
}
