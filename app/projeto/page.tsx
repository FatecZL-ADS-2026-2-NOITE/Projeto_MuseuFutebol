import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Header } from "@/components/header"
import { LogoTecnologia } from "@/components/logo-tecnologia"
import { equipe, etapas, tecnologias, pastas, creditos } from "@/lib/projeto-data"

export const metadata: Metadata = {
  title: "O Projeto | Museu do Futebol",
  description: "Como nosso grupo construiu o site do Museu do Futebol: equipe, etapas e tecnologias.",
}

const cartao = "rounded-2xl border border-white/10 bg-white/5 p-6"
const titulo = "font-display text-3xl tracking-tight md:text-5xl"

export default function ProjetoPage() {
  return (
    <main className="min-h-screen">
      <Header />

      <div className="mx-auto max-w-5xl px-6 pb-24 pt-36 md:px-12">
        {/* Abertura */}
        <p className="mb-3 text-sm uppercase tracking-widest text-[#f5c400]">Bastidores</p>
        <h1 className="font-display text-5xl tracking-tight md:text-7xl">Como construímos este site</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Este site é um projeto de faculdade: criar uma página para o Museu do Futebol, no Pacaembu, com fotos e interações
          para quem quer conhecer o museu antes da visita. Aqui você vê quem fez, como fizemos e com quais ferramentas.
        </p>

        {/* Equipe */}
        <section className="mt-24">
          <h2 className={titulo}>A equipe</h2>
          <p className="mt-3 text-muted-foreground">Quatro pessoas, cada uma com uma parte do desenvolvimento.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {equipe.map((p) => (
              <article key={p.nome} className={`${cartao} transition duration-300 hover:-translate-y-1 hover:border-[#f5c400]/40 hover:bg-white/10`}>
                <div className="flex items-center gap-4">
                  <span className="flex size-12 items-center justify-center rounded-full bg-[#f5c400] font-display text-xl text-black">{p.nome[0]}</span>
                  <div>
                    <h3 className="text-xl font-medium">{p.nome}</h3>
                    <p className="text-sm text-[#f5c400]">{p.papel}</p>
                  </div>
                </div>
                <ul className="mt-5 space-y-2 text-sm leading-relaxed text-white/75">
                  {p.feitos.map((f) => (
                    <li key={f} className="flex gap-2"><span className="text-[#f5c400]">•</span>{f}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Etapas */}
        <section className="mt-24">
          <h2 className={titulo}>Como fizemos</h2>
          <ol className="mt-8 space-y-4">
            {etapas.map((e, i) => (
              <li key={e.titulo} className={`${cartao} flex gap-5`}>
                <span className="font-display text-4xl text-[#f5c400]">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-lg font-medium">{e.titulo}</h3>
                  <p className="mt-1 leading-relaxed text-white/70">{e.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Tecnologias */}
        <section className="mt-24">
          <h2 className={titulo}>O que usamos</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tecnologias.map((t) => (
              <div
                key={t.nome}
                className={`${cartao} group flex flex-col items-center text-center transition duration-300 hover:-translate-y-1 hover:scale-[1.04] hover:border-[#f5c400]/50 hover:bg-white/10`}
              >
                <div className="transition-transform duration-300 group-hover:scale-125">
                  <LogoTecnologia nome={t.nome} slug={t.slug} cor={t.cor} arquivo={t.arquivo} tamanho="size-16" />
                </div>
                <h3 className="mt-5 font-medium text-[#f5c400]">{t.nome}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{t.uso}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Estrutura */}
        <section className="mt-24">
          <h2 className={titulo}>Como o código está organizado</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            O conteúdo fica separado do visual: os textos e os dados ficam em arquivos próprios, e as seções só os leem e desenham na tela.
          </p>
          <dl className={`${cartao} mt-8 space-y-3 font-mono text-sm`}>
            {pastas.map((p) => (
              <div key={p.caminho} className="flex flex-col gap-1 sm:flex-row sm:gap-4">
                <dt className="min-w-56 text-[#f5c400]">{p.caminho}</dt>
                <dd className="text-white/70">{p.desc}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Créditos */}
        <section className="mt-24">
          <h2 className={titulo}>Fontes e créditos</h2>
          <ul className="mt-6 space-y-3 text-muted-foreground">
            {creditos.map((c) => (
              <li key={c} className="flex gap-3 leading-relaxed"><span className="text-[#f5c400]">•</span>{c}</li>
            ))}
          </ul>
        </section>

        <Link href="/" className="mt-16 inline-flex items-center gap-2 rounded-full bg-[#f5c400] px-7 py-4 font-medium text-black transition hover:scale-[1.03] hover:opacity-90">
          <ArrowLeft size={18} /> Voltar ao site
        </Link>
      </div>
    </main>
  )
}
