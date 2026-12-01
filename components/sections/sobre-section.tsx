const numeros = [
  { valor: "2008", rotulo: "ano de inauguração" },
  { valor: "6.900 m²", rotulo: "de área construída" },
  { valor: "15", rotulo: "salas temáticas" },
]

export function SobreSection() {
  return (
    <section id="sobre" className="px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
        <div>
          <p className="mb-3 text-sm uppercase tracking-widest text-muted-foreground">Sobre o museu</p>
          <h2 className="font-display text-4xl tracking-tight md:text-6xl">Mais do que um jogo</h2>
        </div>
        <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
          <p>
            Instalado no avesso das arquibancadas do Estádio do Pacaembu, em São Paulo, o Museu do Futebol usa som, vídeo,
            narrações de rádio e jogos para contar a história do Brasil através da bola.
          </p>
          <p>Inaugurado em 2008, o museu foi modernizado em 2024, com mais interatividade, acessibilidade e protagonismo para o futebol feminino, a diversidade e as pautas sociais do esporte.</p>
        </div>
      </div>
      <dl className="mx-auto mt-16 grid max-w-5xl gap-8 border-t border-border pt-10 sm:grid-cols-3">
        {numeros.map((n) => (
          <div key={n.rotulo}>
            <dt className="font-display text-5xl text-[#0b5d2a] dark:text-[#f5c400]">{n.valor}</dt>
            <dd className="mt-1 text-sm text-muted-foreground">{n.rotulo}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
