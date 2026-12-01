// Conteúdo da página "O Projeto" (/projeto). Para mudar textos, nomes ou funções de cada integrante, edite aqui.

export const equipe = [
  {
    nome: "Miguel",
    papel: "Coordenação e desenvolvimento",
    feitos: ["Estrutura do projeto e montagem das seções", "Seções Experiências e Galeria", "Integração das partes e versionamento no Git"],
  },
  {
    nome: "João",
    papel: "Seleção Brasileira",
    feitos: ["Pesquisa e textos da linha do tempo", "Conteúdo das cinco Copas do Mundo", "Escudo que ganha uma estrela por título", "Organização do quadro Kanban e da divisão de tarefas"],
  },
  {
    nome: "Felipe",
    papel: "Clubes e calendário",
    feitos: ["Dados e títulos dos 12 times", "Escudos e janela de detalhes de cada clube", "Calendário de eventos e programação", "Kanban (acompanhamento das entregas) e documentação do projeto"],
  },
  {
    nome: "Gabriel",
    papel: "Conteúdo e imagens",
    feitos: ["Pesquisa das informações do museu", "Busca das fotos e dos créditos", "Revisão dos textos e da seção Visite", "Documentação e organização dos materiais do grupo"],
  },
]

export const etapas = [
  { titulo: "Sorteio e troca", texto: "Nosso grupo foi sorteado com um museu que não nos empolgava tanto. Por isso, trocamos com outro grupo e ficamos com o Museu do Futebol, um tema que combinava mais com a gente." },
  { titulo: "Visita e entrevistas", texto: "Fomos até o museu, no Estádio do Pacaembu, e visitamos as exposições para entender como é a experiência por dentro. Conversamos com o pessoal do museu e com pessoas que já tinham visitado. Com isso, entendemos o que os visitantes esperam e qual é a necessidade de um site novo para o museu." },
  { titulo: "Pesquisa das informações", texto: "Pesquisamos endereço, horários, ingressos e exposições. O que veio de notícias, e não do site oficial, ficou marcado para conferência até ser confirmado." },
  { titulo: "Organização do grupo", texto: "Dividimos as tarefas em um quadro Kanban, com colunas como a fazer, fazendo e feito, para todos saberem o andamento. Também mantivemos a documentação do projeto organizada ao longo do trabalho." },
  { titulo: "Componentes interativos", texto: "Adicionamos um slider de painéis que se expandem, para as experiências, e uma galeria de fotos que se arrasta e muda a cor do fundo conforme a imagem. Foi preciso ajustá-los para funcionar no Next.js." },
  { titulo: "Conteúdo próprio", texto: "Criamos as seções da Seleção, com um escudo que ganha estrelas e uma linha do tempo, dos Clubes, com 12 cards e uma janela de detalhes, do Calendário e da visita." },
  { titulo: "Fotos e escudos", texto: "Reunimos fotos do museu e de acervo com crédito, e tratamos os escudos dos clubes para ficarem com fundo transparente e aparecerem bem em qualquer card." },
  { titulo: "Versionamento e testes", texto: "Guardamos o código no Git e no GitHub, para ter o histórico de cada mudança e para todos do grupo trabalharem na mesma versão, e fomos testando o resultado no navegador." },
]

// slug = nome do logo em simpleicons.org; cor opcional (logos pretos ficam brancos no fundo escuro)
export const tecnologias: { nome: string; slug: string; cor?: string; arquivo?: string; uso: string }[] = [
  { nome: "TypeScript", slug: "typescript", uso: "Linguagem principal. É JavaScript com tipos, que ajudam a achar erros antes de rodar." },
  { nome: "React", slug: "react", uso: "Monta a tela com componentes, pedaços reutilizáveis como um card ou uma seção." },
  { nome: "Next.js", slug: "nextdotjs", cor: "white", uso: "Framework em cima do React: servidor de desenvolvimento, páginas, imagens e a montagem final do site." },
  { nome: "Tailwind CSS", slug: "tailwindcss", uso: "Estilo do site, escrito por classes direto nos elementos, como cores, espaçamentos e bordas." },
  { nome: "shadcn/ui", slug: "shadcnui", cor: "white", uso: "Componentes prontos e acessíveis, como as janelas que abrem ao clicar nos times." },
  { nome: "Framer Motion", slug: "framer", cor: "white", uso: "Animações da galeria, das janelas e das transições entre conteúdos." },
  { nome: "Lucide", slug: "lucide", cor: "white", uso: "Biblioteca dos ícones usados nos botões e nas informações de visita." },
  { nome: "Git e GitHub", slug: "git", uso: "Histórico das mudanças e cópia online do projeto, compartilhada pelo grupo." },
  { nome: "VS Code", slug: "visualstudiocode", arquivo: "/museu/tecnologias/vscode.png", uso: "Editor em que o código foi escrito e testado." },
  { nome: "Claude (Anthropic)", slug: "claude", uso: "Assistente de IA que nos ajudou a escrever e organizar parte do código, e a pesquisar informações." },
]

export const pastas = [
  { caminho: "app/page.tsx", desc: "monta a página inicial, empilhando as seções" },
  { caminho: "app/projeto/", desc: "esta página que você está lendo" },
  { caminho: "components/sections/", desc: "um arquivo para cada seção do site" },
  { caminho: "components/ui/", desc: "componentes prontos do shadcn/ui" },
  { caminho: "lib/", desc: "os conteúdos: textos, horários, times, linha do tempo" },
  { caminho: "public/museu/", desc: "fotos e escudos usados no site" },
]

export const creditos = [
  "Informações sobre horários, ingressos e exposições vêm do site oficial do museu e de matérias de imprensa. Confirme sempre no site oficial antes de planejar a visita.",
  "Os escudos pertencem aos respectivos clubes, e as fotos pertencem aos seus autores ou instituições, com crédito quando conhecido.",
  "Este é um projeto acadêmico, sem vínculo oficial com o Museu do Futebol.",
]
