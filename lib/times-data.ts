import { getAssetPath } from "./asset"
// Principais times do Brasil. Títulos contabilizados até novembro de 2026 (conferir antes de publicar:
// competições em andamento podem alterar os números). Brasileirão pela contagem da CBF (inclui Taça Brasil e Robertão).
// Para trocar/adicionar foto de um clube: preencha `image` com um arquivo em public/museu/.

export interface Time {
  slug: string
  nome: string
  sigla: string // monograma de fundo do card (o escudo vem de public/museu/escudos/<slug>.png)
  apelido: string
  cidade: string
  fundacao: string
  estadio: string
  cores: [string, string] // degradê do card
  resumo: string
  brasileirao: number
  copaBrasil: number
  libertadores: number
  mundial: number
  marcos: { ano: string; texto: string }[]
  idolos: string[]
  image?: { src: string; alt: string; pos?: string; legenda?: string }
}

// Caminho do escudo: public/museu/escudos/<slug>.png
export const escudoDe = (t: Time) => getAssetPath(`/museu/escudos/${t.slug}.png`)

export const times: Time[] = [
  {
    slug: "flamengo", nome: "Flamengo", sigla: "FLA", apelido: "Mengão · Rubro-Negro", cidade: "Rio de Janeiro (RJ)", fundacao: "15/11/1895", estadio: "Maracanã",
    cores: ["#b3001b", "#1a0a0c"],
    resumo: "Nascido como clube de remo em 1895, o Flamengo ganhou o futebol em 1911 e se tornou a maior torcida do país. Da geração de Zico, campeã da Libertadores e do Mundial em 1981, aos títulos continentais de 2019, 2022 e 2025, o rubro-negro carioca é presença constante no topo.",
    brasileirao: 10, copaBrasil: 5, libertadores: 4, mundial: 1,
    marcos: [
      { ano: "1895", texto: "Fundado como clube de regatas, na zona sul do Rio." },
      { ano: "1911", texto: "O futebol chega ao clube, com jogadores vindos do Fluminense: nasce o Fla-Flu." },
      { ano: "1981", texto: "Com Zico, vence a Libertadores e o Mundial, batendo o Liverpool por 3 a 0 em Tóquio." },
      { ano: "2019", texto: "Campeão da Libertadores em Lima, com dois gols nos minutos finais contra o River Plate, e do Brasileirão." },
      { ano: "2025", texto: "Conquista a quarta Libertadores e se torna o primeiro brasileiro tetracampeão do torneio." },
      { ano: "2026", texto: "Conquista o décimo Campeonato Brasileiro." },
    ],
    idolos: ["Zico", "Júnior", "Leandro", "Adílio", "Gabigol", "Arrascaeta"],
    image: { src: "/museu/time-flamengo.jpg", alt: "Maracanã lotado em jogo do Flamengo", legenda: "Maracanã, Rio de Janeiro" },
  },
  {
    slug: "corinthians", nome: "Corinthians", sigla: "COR", apelido: "Timão · Coringão", cidade: "São Paulo (SP)", fundacao: "01/09/1910", estadio: "Neo Química Arena",
    cores: ["#111111", "#5a5a5a"],
    resumo: "Fundado em 1910 por operários do Bom Retiro, o Corinthians nasceu como o time do povo de São Paulo. Marcou época com a Democracia Corinthiana, no início dos anos 1980, e viveu o auge em 2012, com a Libertadores e o Mundial de Clubes.",
    brasileirao: 7, copaBrasil: 4, libertadores: 1, mundial: 2,
    marcos: [
      { ano: "1910", texto: "Fundado por trabalhadores no bairro do Bom Retiro, em São Paulo." },
      { ano: "1982", texto: "A Democracia Corinthiana, com Sócrates, Casagrande e companhia, une futebol e participação política." },
      { ano: "1990", texto: "Primeiro título brasileiro." },
      { ano: "2000", texto: "Campeão do primeiro Mundial de Clubes da FIFA, disputado no Brasil." },
      { ano: "2012", texto: "Vence a Libertadores de forma invicta e o Mundial, com gol de Guerrero sobre o Chelsea." },
      { ano: "2025", texto: "Conquista a quarta Copa do Brasil, diante do Vasco, no Maracanã." },
    ],
    idolos: ["Sócrates", "Rivellino", "Casagrande", "Marcelinho Carioca", "Ronaldo", "Cássio"],
    image: { src: "/museu/socrates.jpg", alt: "Sócrates comemorando com o punho erguido, com a camisa do Corinthians", pos: "50% 20%", legenda: "Sócrates, ídolo da Democracia Corinthiana" },
  },
  {
    slug: "palmeiras", nome: "Palmeiras", sigla: "PAL", apelido: "Verdão", cidade: "São Paulo (SP)", fundacao: "26/08/1914", estadio: "Allianz Parque",
    cores: ["#006b3c", "#06231a"],
    resumo: "Criado em 1914 como Palestra Italia por imigrantes italianos, adotou o nome Palmeiras em 1942. É o maior campeão brasileiro, com 12 títulos, e vive uma das fases mais vencedoras de sua história, com as Libertadores de 2020 e 2021.",
    brasileirao: 12, copaBrasil: 4, libertadores: 3, mundial: 0,
    marcos: [
      { ano: "1914", texto: "Fundado como Palestra Italia, por imigrantes italianos." },
      { ano: "1942", texto: "Muda o nome para Palmeiras, em plena Segunda Guerra Mundial." },
      { ano: "1960", texto: "Primeiro título nacional. Nas décadas seguintes, a 'Academia' ganha mais cinco." },
      { ano: "1999", texto: "Conquista a primeira Libertadores, nos pênaltis." },
      { ano: "2020", texto: "Campeão da Libertadores, e de novo em 2021, sobre o Flamengo, em Montevidéu." },
      { ano: "2023", texto: "Chega ao décimo segundo Campeonato Brasileiro, o recorde da competição." },
    ],
    idolos: ["Ademir da Guia", "Marcos", "Evair", "Dudu", "Gustavo Gómez"],
    image: { src: "/museu/time-palmeiras.jpg", alt: "Allianz Parque com a torcida do Palmeiras", legenda: "Allianz Parque, São Paulo" },
  },
  {
    slug: "sao-paulo", nome: "São Paulo", sigla: "SPFC", apelido: "Tricolor", cidade: "São Paulo (SP)", fundacao: "25/01/1930", estadio: "Morumbi",
    cores: ["#c8102e", "#14090b"],
    resumo: "Fundado em 1930, o São Paulo construiu sua grandeza nos anos 1990, com Telê Santana: bicampeão da Libertadores e do Mundial em 1992 e 1993. Foi também tricampeão brasileiro seguido, de 2006 a 2008, e levou a Copa do Brasil de 2023.",
    brasileirao: 6, copaBrasil: 1, libertadores: 3, mundial: 3,
    marcos: [
      { ano: "1930", texto: "Fundado como São Paulo Futebol Clube." },
      { ano: "1960", texto: "Inauguração do Estádio do Morumbi." },
      { ano: "1977", texto: "Primeiro título brasileiro." },
      { ano: "1992–93", texto: "Bicampeão da Libertadores e do Mundial, com Telê Santana, Raí e Müller." },
      { ano: "2005", texto: "Terceira Libertadores e terceiro Mundial, sobre o Liverpool." },
      { ano: "2006–08", texto: "Tricampeão brasileiro consecutivo." },
      { ano: "2023", texto: "Conquista a primeira Copa do Brasil." },
    ],
    idolos: ["Leônidas da Silva", "Raí", "Rogério Ceni", "Müller", "Cafu"],
    image: { src: "/museu/time-sao-paulo.jpg", alt: "Vista aérea do estádio do Morumbi", legenda: "Morumbi, São Paulo" },
  },
  {
    slug: "santos", nome: "Santos", sigla: "SAN", apelido: "Peixe", cidade: "Santos (SP)", fundacao: "14/04/1912", estadio: "Vila Belmiro",
    cores: ["#1f1f1f", "#6b6b6b"],
    resumo: "Fundado em 1912, o Santos é o clube de Pelé. Nos anos 1960, o Santos de Pelé foi bicampeão da Libertadores e do Mundial, e a Vila Belmiro virou palco de uma das equipes mais admiradas da história. Revelou depois os 'Meninos da Vila', como Robinho e Neymar.",
    brasileirao: 8, copaBrasil: 1, libertadores: 3, mundial: 2,
    marcos: [
      { ano: "1912", texto: "Fundado na cidade de Santos, no litoral paulista." },
      { ano: "1956", texto: "Pelé, ainda adolescente, chega ao clube." },
      { ano: "1962–63", texto: "Bicampeão da Libertadores e do Mundial, sobre Benfica e Milan." },
      { ano: "1969", texto: "Pelé faz seu milésimo gol, no Maracanã." },
      { ano: "2002 e 2004", texto: "Títulos brasileiros com os Meninos da Vila." },
      { ano: "2011", texto: "Terceira Libertadores, com Neymar em campo." },
    ],
    idolos: ["Pelé", "Pepe", "Coutinho", "Zito", "Robinho", "Neymar"],
    image: { src: "/museu/pele-bicicleta.jpg", alt: "Pelé em uma bicicleta, em foto histórica em preto e branco", pos: "50% 30%", legenda: "Pelé, o maior ídolo da história do clube" },
  },
  {
    slug: "vasco", nome: "Vasco da Gama", sigla: "VAS", apelido: "Gigante da Colina", cidade: "Rio de Janeiro (RJ)", fundacao: "21/08/1898", estadio: "São Januário",
    cores: ["#111111", "#4d4d4d"],
    resumo: "Fundado em 1898 por remadores, o Vasco ficou na história por abrir espaço a jogadores negros, mestiços e operários em um futebol ainda elitizado. Em 1924, recusou-se a excluir parte do elenco para disputar a liga, episódio conhecido como Resposta Histórica.",
    brasileirao: 4, copaBrasil: 1, libertadores: 1, mundial: 0,
    marcos: [
      { ano: "1898", texto: "Fundado como clube de regatas, em homenagem aos 400 anos da chegada de Vasco da Gama à Índia." },
      { ano: "1923", texto: "Campeão carioca com um time de negros, mestiços e operários." },
      { ano: "1924", texto: "A Resposta Histórica: o clube se recusa a afastar jogadores para entrar na liga." },
      { ano: "1927", texto: "Inauguração do estádio de São Januário." },
      { ano: "1948", texto: "Campeão Sul-Americano de Clubes, com o Expresso da Vitória." },
      { ano: "1998", texto: "Conquista a Libertadores." },
    ],
    idolos: ["Barbosa", "Ademir de Menezes", "Roberto Dinamite", "Romário", "Juninho Pernambucano"],
    image: { src: "/museu/time-vasco.jpg", alt: "Vista aérea do estádio de São Januário", legenda: "São Januário, Rio de Janeiro" },
  },
  {
    slug: "fluminense", nome: "Fluminense", sigla: "FLU", apelido: "Tricolor das Laranjeiras", cidade: "Rio de Janeiro (RJ)", fundacao: "21/07/1902", estadio: "Maracanã",
    cores: ["#8a0f2b", "#0b4a2f"],
    resumo: "Fundado em 1902 por Oscar Cox, o Fluminense foi o primeiro campeão carioca, em 1906, e é um dos clubes pioneiros do futebol no Rio. Ganhou a Libertadores pela primeira vez em 2023, no Maracanã, diante do Boca Juniors.",
    brasileirao: 4, copaBrasil: 1, libertadores: 1, mundial: 0,
    marcos: [
      { ano: "1902", texto: "Fundado por Oscar Cox, no Rio de Janeiro." },
      { ano: "1906", texto: "Primeiro campeão do Campeonato Carioca." },
      { ano: "1984", texto: "Campeão brasileiro." },
      { ano: "2010 e 2012", texto: "Dois títulos brasileiros, liderados por Fred." },
      { ano: "2023", texto: "Campeão da Libertadores na prorrogação contra o Boca Juniors, no Maracanã." },
    ],
    idolos: ["Castilho", "Didi", "Rivellino", "Fred", "Thiago Silva"],
    image: { src: "/museu/time-fluminense.jpg", alt: "Vista aérea do estádio das Laranjeiras", legenda: "Estádio das Laranjeiras, casa histórica do clube" },
  },
  {
    slug: "botafogo", nome: "Botafogo", sigla: "BOT", apelido: "Glorioso · Estrela Solitária", cidade: "Rio de Janeiro (RJ)", fundacao: "12/08/1904", estadio: "Nilton Santos",
    cores: ["#0e0e0e", "#4f4f4f"],
    resumo: "Formado em 1942 pela fusão do Botafogo Football Club (1904) com o Club de Regatas Botafogo, o alvinegro teve Garrincha, Nilton Santos e Didi, base da Seleção bicampeã mundial. Em 2024, conquistou a Libertadores e o Brasileirão.",
    brasileirao: 3, copaBrasil: 0, libertadores: 1, mundial: 0,
    marcos: [
      { ano: "1904", texto: "Fundado o Botafogo Football Club." },
      { ano: "1942", texto: "Fusão com o Club de Regatas Botafogo: nasce o Botafogo de Futebol e Regatas." },
      { ano: "1950–60", texto: "Garrincha, Nilton Santos e Didi brilham no clube e na Seleção." },
      { ano: "1968", texto: "Campeão da Taça Brasil." },
      { ano: "1995", texto: "Campeão brasileiro." },
      { ano: "2024", texto: "Campeão da Libertadores e do Brasileirão no mesmo ano." },
    ],
    idolos: ["Garrincha", "Nilton Santos", "Didi", "Jairzinho", "Gérson", "Túlio Maravilha"],
    image: { src: "/museu/time-botafogo.jpg", alt: "Estádio Nilton Santos visto de dentro", legenda: "Estádio Nilton Santos, Rio de Janeiro" },
  },
  {
    slug: "gremio", nome: "Grêmio", sigla: "GRE", apelido: "Imortal Tricolor", cidade: "Porto Alegre (RS)", fundacao: "15/09/1903", estadio: "Arena do Grêmio",
    cores: ["#0a7fc1", "#07141c"],
    resumo: "Fundado em 1903, em Porto Alegre, o Grêmio é conhecido como Imortal Tricolor. Foi campeão da Libertadores e do Mundial em 1983, com gols de Renato Gaúcho em Tóquio, e voltou a vencer a América em 1995 e 2017.",
    brasileirao: 2, copaBrasil: 5, libertadores: 3, mundial: 1,
    marcos: [
      { ano: "1903", texto: "Fundado em Porto Alegre." },
      { ano: "1981", texto: "Primeiro título brasileiro." },
      { ano: "1983", texto: "Campeão da Libertadores e do Mundial, vencendo o Hamburgo por 2 a 1." },
      { ano: "1989", texto: "Primeiro campeão da história da Copa do Brasil." },
      { ano: "1995", texto: "Segunda Libertadores." },
      { ano: "2017", texto: "Terceira Libertadores, sobre o Lanús." },
    ],
    idolos: ["Renato Gaúcho", "Everaldo", "Alcindo", "Paulo Nunes", "Ronaldinho Gaúcho", "Luan"],
    image: { src: "/museu/time-gremio.jpg", alt: "Vista aérea da Arena do Grêmio", legenda: "Arena do Grêmio, Porto Alegre" },
  },
  {
    slug: "internacional", nome: "Internacional", sigla: "INT", apelido: "Colorado", cidade: "Porto Alegre (RS)", fundacao: "04/04/1909", estadio: "Beira-Rio",
    cores: ["#d4141c", "#1b0809"],
    resumo: "Fundado em 1909 pelos irmãos Poppe, o Inter nasceu aberto a todos, sem restrição de origem ou classe. Tem o Brasileirão de 1979, conquistado sem nenhuma derrota, e o Mundial de Clubes de 2006, vencido sobre o Barcelona.",
    brasileirao: 3, copaBrasil: 1, libertadores: 2, mundial: 1,
    marcos: [
      { ano: "1909", texto: "Fundado pelos irmãos Poppe, em Porto Alegre." },
      { ano: "1969", texto: "Inauguração do estádio Beira-Rio." },
      { ano: "1975–76", texto: "Bicampeão brasileiro, com Falcão e Figueroa." },
      { ano: "1979", texto: "Campeão brasileiro invicto." },
      { ano: "2006", texto: "Campeão da Libertadores e do Mundial, sobre o Barcelona." },
      { ano: "2010", texto: "Segunda Libertadores." },
    ],
    idolos: ["Falcão", "Elías Figueroa", "Valdomiro", "Fernandão", "D'Alessandro"],
    image: { src: "/museu/time-internacional.jpg", alt: "Estádio Beira-Rio lotado, visto de dentro", legenda: "Beira-Rio, Porto Alegre" },
  },
  {
    slug: "cruzeiro", nome: "Cruzeiro", sigla: "CRU", apelido: "Raposa", cidade: "Belo Horizonte (MG)", fundacao: "02/01/1921", estadio: "Mineirão",
    cores: ["#1c4fb3", "#071a40"],
    resumo: "Fundado em 1921 como Palestra Itália, o clube mineiro virou Cruzeiro em 1942. É o maior campeão da Copa do Brasil, com seis títulos, e tem na vitória sobre o Santos de Pelé na Taça Brasil de 1966 um de seus momentos mais marcantes.",
    brasileirao: 4, copaBrasil: 6, libertadores: 2, mundial: 0,
    marcos: [
      { ano: "1921", texto: "Fundado como Palestra Itália, pela comunidade italiana de Belo Horizonte." },
      { ano: "1942", texto: "Adota o nome Cruzeiro." },
      { ano: "1966", texto: "Campeão da Taça Brasil, goleando o Santos de Pelé por 6 a 2 no Mineirão." },
      { ano: "1976", texto: "Primeira Libertadores." },
      { ano: "1997", texto: "Segunda Libertadores." },
      { ano: "2003", texto: "Tríplice coroa: Brasileirão, Copa do Brasil e Campeonato Mineiro." },
      { ano: "2017–18", texto: "Bicampeão da Copa do Brasil, chegando ao sexto título." },
    ],
    idolos: ["Tostão", "Dirceu Lopes", "Raul Plassmann", "Nelinho", "Alex"],
    image: { src: "/museu/time-cruzeiro.jpg", alt: "Vista aérea do Mineirão", legenda: "Mineirão, Belo Horizonte" },
  },
  {
    slug: "atletico-mg", nome: "Atlético Mineiro", sigla: "CAM", apelido: "Galo", cidade: "Belo Horizonte (MG)", fundacao: "25/03/1908", estadio: "Arena MRV",
    cores: ["#121212", "#444444"],
    resumo: "Fundado em 1908 por jovens estudantes, o Atlético chegou ao topo da América em 2013, com Ronaldinho Gaúcho e a Libertadores decidida nos pênaltis. Em 2021, levou o Brasileirão e a Copa do Brasil no mesmo ano.",
    brasileirao: 3, copaBrasil: 2, libertadores: 1, mundial: 0,
    marcos: [
      { ano: "1908", texto: "Fundado por estudantes, em Belo Horizonte." },
      { ano: "1937", texto: "Campeão do Torneio dos Campeões, hoje reconhecido pela CBF como o primeiro título nacional." },
      { ano: "1971", texto: "Primeiro Campeonato Brasileiro da era CBF." },
      { ano: "2013", texto: "Campeão da Libertadores, nos pênaltis contra o Olimpia." },
      { ano: "2014", texto: "Campeão da Copa do Brasil." },
      { ano: "2021", texto: "Campeão brasileiro e da Copa do Brasil." },
      { ano: "2023", texto: "Inauguração da Arena MRV." },
    ],
    idolos: ["Reinaldo", "Toninho Cerezo", "Éder Aleixo", "Victor", "Ronaldinho Gaúcho", "Hulk"],
    image: { src: "/museu/time-atletico-mg.jpg", alt: "Vista aérea da Arena MRV", legenda: "Arena MRV, Belo Horizonte" },
  },
]
