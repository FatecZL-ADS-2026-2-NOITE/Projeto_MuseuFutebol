<div align="center">

# ⚽ Museu do Futebol · Site 2.0

**Conheça o museu antes mesmo de chegar ao Pacaembu.**

![Next.js](https://img.shields.io/badge/Next.js_16-171717?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-0b5d2a?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-0b5d2a?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-f5c400?style=for-the-badge&logo=tailwindcss&logoColor=black)

[Site publicado](https://fateczl-ads-2026-2-noite.github.io/Projeto_MuseuFutebol/) · [Kanban](https://github.com/orgs/FatecZL-ADS-2026-2-NOITE/projects/1) · [Documento](#)

Projeto Integrador · FATEC Zona Leste · ADS Noite 2026/2<br>
Grupo **ARACHNIX** · Orientador: Prof. Rodrigo dos Santos Faustino

</div>

---

## 🎯 O projeto

Nova versão do site do [Museu do Futebol](https://museudofutebol.org.br/), no Estádio do Pacaembu, em São Paulo.

> **Como tornar o site do museu mais organizado, intuitivo, responsivo e atrativo, facilitando o acesso às informações e despertando o interesse de novos visitantes?**

<sub>Projeto acadêmico, sem vínculo oficial com o museu. Confirme horários, valores e eventos no site oficial.</sub>

## 🚀 Como rodar

Precisa do [Node.js](https://nodejs.org/) 20 ou mais novo.

```bash
git clone https://github.com/FatecZL-ADS-2026-2-NOITE/Projeto_MuseuFutebol.git
cd Projeto_MuseuFutebol
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). Para gerar a versão de produção, use `npm run build`.

### Publicação

A cada push na branch `main`, o GitHub Actions monta o site e publica no **GitHub Pages** (workflow em `.github/workflows/nextjs.yml`).

## ✨ O que o site tem

| | |
|---|---|
| 🚪 **Tela inicial** | Foto da fachada com efeito de "entrar no museu" ao rolar e faixa animada com as 15 salas |
| 🏟️ **Experiências** | Cinco painéis que se expandem, com as atrações do museu |
| ⭐ **Seleção Brasileira** | Escudo que ganha uma estrela a cada Copa do Mundo e linha do tempo com os marcos |
| 🔎 **Clubes** | 12 cards com escudo e janela de detalhe: títulos, marcos e ídolos |
| 📷 **Galeria** | Slider de fotos que se arrasta, fundo que muda com a imagem e visualização ampliada |
| 📅 **Calendário** | Eventos do museu consultados por mês e por dia |
| 📍 **Planeje sua visita** | Endereço, horário, ingressos e contato, com links para comprar ingresso e ver o mapa |
| 🧭 **O Projeto** (`/projeto`) | Equipe, etapas do trabalho, tecnologias, estrutura do código e créditos |

## 🗣️ Cliente e entrevista

O cliente é **real**: o Museu do Futebol. Em **08/11/2026**, o grupo fez uma entrevista presencial com uma funcionária do museu (que preferiu não se identificar), com oito perguntas abertas, anotadas à mão e resumidas.

<details>
<summary><b>Ver requisitos e onde cada um aparece no site</b></summary>

<br>

| ID | Requisito | Onde |
|---|---|---|
| RF01 | Exibir horário, endereço e ingressos | Planeje sua visita (`visite-section.tsx`) |
| RF02 | Buscar itens do acervo | Galeria (`galeria-section.tsx`) |
| RF03 | Filtrar e abrir detalhes | Calendário e janelas de clubes e fotos |
| RF04 | Exibir fotos e vídeos | Galeria e visualização ampliada |
| RF05 | Conteúdo histórico e linha do tempo | Seleção Brasileira (`selecao-section.tsx`) |
| RF06 | Apresentar exposições | Experiências (`experiencias-section.tsx`) |
| RNF01 | Responsividade | Layout em Tailwind CSS e menu móvel (`header.tsx`) |
| RNF02 | Usabilidade e acessibilidade | Navegação por seções, `alt` nas imagens e atributos ARIA |
| RNF03 | Dados em arrays, sem backend | Arquivos de `lib/` |
| RNF04 | Console sem erros | Teste nas ferramentas do navegador |

Prioridades e critérios de aceite estão na seção 5 do documento.

</details>

## 🧱 Como o projeto é feito

O conteúdo fica separado do visual: os textos e dados vivem em `lib/`, e as seções só leem esses arquivos e desenham a tela.

```text
.
├── app/                    Páginas: início (page.tsx) e /projeto
├── components/
│   ├── sections/           Uma seção do site por arquivo
│   ├── galeria/            Slider, cards e ampliação das fotos
│   ├── selecao/            Escudo e linha do tempo
│   ├── times/              Janela de detalhe dos clubes
│   └── ui/                 Componentes prontos (shadcn/ui)
├── lib/                    Dados e textos do site
├── public/museu/           Fotos e escudos
└── .github/workflows/      Publicação no GitHub Pages
```

<details>
<summary><b>Dados do site (pasta lib/)</b></summary>

<br>

| Arquivo | O que guarda |
|---|---|
| `museu-data.ts` | `museu`, `experiencias`, `fotos`, `eventos`, `selecaoTimeline`, `titulosMundiais` e `salas` |
| `times-data.ts` | `times`: títulos, marcos, ídolos, cores e foto de cada clube |
| `projeto-data.ts` | Equipe, etapas, tecnologias e créditos da página `/projeto` |

</details>

<details>
<summary><b>Adicionar um evento sem mexer em mais nada</b></summary>

<br>

Cole um objeto no fim do array `eventos`, em `lib/museu-data.ts`. Ele aparece no calendário sozinho.

```ts
{ data: "2026-12-26", hora: "15h", titulo: "Novo evento", texto: "Descrição do evento." },
```

Para um clube novo, adicione um objeto em `times` (`lib/times-data.ts`) e coloque o escudo em `public/museu/escudos/<slug>.png`.

</details>

## 🛠️ Tecnologias

| | |
|---|---|
| **Next.js 16 e React 19** | Páginas e componentes |
| **TypeScript** | Linguagem principal |
| **Tailwind CSS 4** | Estilo por classes |
| **shadcn/ui** | Janelas e componentes acessíveis |
| **Framer Motion** | Animações |
| **Lucide** | Ícones |
| **Git e GitHub** | Versionamento, Kanban e publicação |

## 👥 Equipe

| Integrante | Foco | O que fez |
|---|---|---|
| **Miguel Willians** | Coordenação e desenvolvimento | Estrutura do projeto, Experiências e Galeria, integração das partes e Git |
| **João Santana** | Seleção Brasileira | Linha do tempo, conteúdo das cinco Copas, escudo com estrelas e organização do Kanban |
| **Felipe Araújo** | Clubes e calendário | Dados dos 12 times, escudos, janela de detalhe, calendário e documentação |
| **Gabriel Oliveira da Silva** | Conteúdo e imagens | Pesquisa das informações do museu, fotos e créditos, revisão dos textos e seção Visite |

## 🤖 Uso de IA

O **Claude** (Anthropic) ajudou a escrever e organizar parte do código e a pesquisar informações, e o **ChatGPT** (OpenAI) ajudou na documentação e na análise de requisitos. O grupo definiu a proposta, fez a entrevista e revisou tudo. Detalhes na seção 12 do documento.

## 📌 Avisos

- As informações do museu vêm do site oficial e de matérias de imprensa. Itens marcados com `[CONFERIR]` em `lib/museu-data.ts` precisam de confirmação.
- A programação de eventos é de exemplo.
- Os escudos pertencem aos respectivos clubes e as fotos aos seus autores, com crédito quando conhecido. Os créditos "reprodução" são provisórios.
- Títulos dos clubes contabilizados até novembro de 2026; o Brasileirão segue a contagem da CBF.

<div align="center">
<sub>FATEC Zona Leste · Análise e Desenvolvimento de Sistemas · 2026</sub>
</div>
