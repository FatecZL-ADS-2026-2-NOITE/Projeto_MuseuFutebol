// Prefixo do site quando ele fica numa subpasta (GitHub Pages: /Projeto_MuseuFutebol).
// - Em produção (npm run build / GitHub Actions): usa o prefixo.
// - No seu PC (npm run dev): fica vazio e tudo continua funcionando em localhost:3000.
// Se quiser mudar, defina NEXT_PUBLIC_BASE_PATH (ex.: NEXT_PUBLIC_BASE_PATH="/outro-nome").
// Importante: deve ser IGUAL ao `basePath` do next.config.mjs.
const BASE = (process.env.NEXT_PUBLIC_BASE_PATH ?? (process.env.NODE_ENV === "production" ? "/Projeto_MuseuFutebol" : "")).replace(/\/$/, "")

/** Coloca o prefixo do site num caminho de public/. Use em TODA imagem local: getAssetPath("/museu/fachada.jpg"). */
export function getAssetPath(path: string): string {
  if (!path || !BASE) return path
  if (/^([a-z]+:)?\/\//i.test(path) || path.startsWith("data:") || path.startsWith("blob:")) return path // link externo
  if (path === BASE || path.startsWith(`${BASE}/`)) return path // já tem prefixo
  return `${BASE}${path.startsWith("/") ? "" : "/"}${path}`
}
