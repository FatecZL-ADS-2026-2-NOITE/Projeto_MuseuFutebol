// Logo do Museu do Futebol redesenhado em SVG (nítido em qualquer tamanho).
// Usa `currentColor`: a cor vem da classe de texto de quem usa (ex.: text-white).
// Geometria baseada no logo enviado: moldura de gol + pequena área + nome em 3 linhas.
export function Logo({ className = "" }: { className?: string }) {
  const fonte = { fontFamily: "var(--font-logo), 'Orbitron', ui-sans-serif, system-ui, sans-serif", fontWeight: 700 } as const
  return (
    <svg viewBox="0 0 900 178" role="img" aria-label="Museu do Futebol" className={className} fill="currentColor">
      {/* trave e travessão */}
      <rect x="0" y="0" width="560" height="28" />
      <rect x="0" y="0" width="28" height="178" />
      <rect x="532" y="0" width="28" height="178" />
      {/* pequena área */}
      <rect x="165" y="105" width="232" height="11" />
      <rect x="165" y="105" width="11" height="73" />
      <rect x="386" y="105" width="11" height="73" />
      {/* nome */}
      <text x="603" y="67" fontSize="54" textLength="244" lengthAdjust="spacingAndGlyphs" style={fonte}>MUSEU</text>
      <text x="603" y="122" fontSize="54" textLength="87" lengthAdjust="spacingAndGlyphs" style={fonte}>DO</text>
      <text x="603" y="178" fontSize="54" textLength="297" lengthAdjust="spacingAndGlyphs" style={fonte}>FUTEBOL</text>
    </svg>
  )
}
