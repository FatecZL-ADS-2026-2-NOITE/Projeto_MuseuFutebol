// ⚠️ Conteúdo central do site. Para trocar as fotos, basta mudar os caminhos "src"/"image"
// e soltar o arquivo em public/museu/. Os créditos ("reprodução") são provisórios: troque pelos reais.
// Dados marcados com [CONFERIR] vêm de pesquisa em notícias: confirme no site oficial antes de entregar.

export const museu = {
  nome: "Museu do Futebol",
  endereco: "Praça Charles Miller, s/n — Pacaembu, São Paulo – SP",
  horario: "Terça a domingo, das 9h às 18h (entrada até 17h)", // [CONFERIR]
  inteira: "R$ 24",
  meia: "R$ 12",
  gratuidade: "Terças-feiras (com ingresso retirado antes) e crianças até 7 anos", // [CONFERIR]
  telefone: "(11) 3664-3848",
  site: "https://museudofutebol.org.br/",
  ingressos: "https://bileto.sympla.com.br/event/96110/d/430990/s/2779381", // compra de ingressos (Sympla)
  mapa: "https://www.google.com/maps/search/?api=1&query=Museu+do+Futebol+Pacaembu",
}

export const heroImagens = {
  principal: { src: "/museu/fachada.jpg", alt: "Fachada do Estádio do Pacaembu, onde fica o Museu do Futebol" },
}

// "pos" = ponto de foco da foto quando ela é cortada (painel fechado); "retrato" = foto vertical (aberta, aparece inteira)
export const experiencias = [
  { id: 0, icon: "DoorOpen", titulo: "Pé na Bola e Grande Área", texto: "A visita começa com a voz do Pelé dando boas-vindas e centenas de objetos que mostram o futebol no dia a dia do Brasil.", image: "/museu/entrada.jpg", pos: "50% 50%", retrato: false },
  { id: 1, icon: "Trophy", titulo: "Pelé e Garrincha", texto: "A era de ouro: as conquistas de 1958, 1962 e 1970 e a dupla que nunca perdeu jogando junta pela Seleção.", image: "/museu/selecao-1962-garrincha.jpg", pos: "50% 22%", retrato: true },
  { id: 2, icon: "Users", titulo: "Futebol feminino", texto: "A história das mulheres no esporte, inclusive o período em que a prática foi proibida por lei (1941–1979).", image: "/museu/selecao-2007-marta.jpg", pos: "62% 45%", retrato: false },
  { id: 3, icon: "Globe", titulo: "Copas do Mundo", texto: "Todas as edições, masculinas e femininas, ligadas a música, cinema, política e comportamento de cada época.", image: "/museu/sala-copas-do-mundo.jpg", pos: "50% 50%", retrato: false },
  { id: 4, icon: "Gamepad2", titulo: "Jogo de Corpo", texto: "Hora de entrar em campo: bata um pênalti contra o goleiro virtual, com radar de velocidade, e jogue futebol de botão.", image: "/museu/sala-jogo-de-corpo.jpg", pos: "55% 50%", retrato: false },
] as const

export interface Foto { id: number; titulo: string; legenda: string; credito: string; image: string }
export const fotos: Foto[] = [
  { id: 1, titulo: "Estádio do Pacaembu", legenda: "O museu fica no avesso das arquibancadas", credito: "reprodução", image: "/museu/fachada.jpg" },
  { id: 2, titulo: "Hall de entrada", legenda: "Onde a visita começa", credito: "reprodução", image: "/museu/entrada.jpg" },
  { id: 3, titulo: "Grande Área", legenda: "O futebol no cotidiano brasileiro", credito: "reprodução", image: "/museu/grande-area.jpg" },
  { id: 4, titulo: "Anjos Barrocos", legenda: "Os ídolos em câmera lenta, em telas suspensas", credito: "reprodução", image: "/museu/sala-anjos-barrocos.jpg" },
  { id: 5, titulo: "Sala dos Gols e Sala do Rádio", legenda: "Os gols e as vozes que marcaram época", credito: "reprodução", image: "/museu/sala-gols-e-radio.jpg" },
  { id: 6, titulo: "Exaltação", legenda: "A vibração das torcidas nas arquibancadas", credito: "reprodução", image: "/museu/sala-exaltacao.jpg" },
  { id: 7, titulo: "Origens", legenda: "Como o futebol chegou ao Brasil", credito: "reprodução", image: "/museu/sala-origens.jpg" },
  { id: 8, titulo: "Corredor das Copas", legenda: "Todas as edições, de 1930 aos dias de hoje", credito: "reprodução", image: "/museu/sala-copas-do-mundo.jpg" },
  { id: 9, titulo: "Taça e ídolos", legenda: "Craques que marcaram época", credito: "reprodução", image: "/museu/taca-e-idolos.jpg" },
  { id: 10, titulo: "Dança do Futebol", legenda: "Drible, ginga e samba", credito: "reprodução", image: "/museu/sala-danca-do-futebol.jpg" },
  { id: 11, titulo: "Jogo de Corpo", legenda: "Chute a Gol: bata um pênalti e meça a velocidade", credito: "reprodução", image: "/museu/sala-jogo-de-corpo.jpg" },
  { id: 12, titulo: "Futebol de botão", legenda: "Jogos para toda a família", credito: "reprodução", image: "/museu/jogo-de-corpo.jpg" },
  { id: 13, titulo: "Bandeiras", legenda: "Cores de clubes de todo o país", credito: "reprodução", image: "/museu/bandeiras.jpg" },
  { id: 14, titulo: "Centro de Referência", legenda: "A primeira biblioteca pública dedicada ao futebol", credito: "reprodução", image: "/museu/sala-biblioteca.jpg" },
  { id: 15, titulo: "Museu para todos", legenda: "Piso tátil, maquetes, audioguias e Libras", credito: "reprodução", image: "/museu/sala-acessibilidade.jpg" },
]

// ⚠️ Programação de EXEMPLO. Troque pelos eventos reais (data no formato AAAA-MM-DD).
export interface Evento { data: string; hora: string; titulo: string; texto: string }
export const eventos: Evento[] = [
  { data: "2026-11-07", hora: "10h", titulo: "Visita guiada para famílias", texto: "Percurso comentado pelas exposições, com atividades para crianças." },
  { data: "2026-11-14", hora: "15h", titulo: "Roda de conversa: futebol e memória", texto: "Conversa com pesquisadores e torcedores sobre a história do esporte." },
  { data: "2026-11-21", hora: "14h", titulo: "Oficina de fotografia no estádio", texto: "Aprenda a registrar a arquitetura e a emoção do futebol." },
  { data: "2026-11-28", hora: "18h", titulo: "Noite de clássicos", texto: "Sessão de vídeos com grandes jogos da história." },
  { data: "2026-12-05", hora: "10h", titulo: "Visita mediada para escolas", texto: "Roteiro educativo pelas salas do museu, com mediação da equipe." },
  { data: "2026-12-12", hora: "16h", titulo: "Lançamento de livro no auditório", texto: "Bate-papo com autores sobre futebol, cultura e identidade brasileira." },
  { data: "2026-12-19", hora: "14h", titulo: "Abertura de exposição temporária", texto: "Uma nova mostra sobre a história do futebol chega ao museu." },
]

// Linha do tempo da Seleção Brasileira (masculina, com marcos do futebol feminino).
// tipo: "mundial" = título de Copa do Mundo | "titulo" = outros títulos | "marco" = fatos marcantes | "feminino"
export interface Marco { ano: string; titulo: string; texto: string; tipo: "mundial" | "titulo" | "marco" | "feminino"; image?: string; estrelas?: number }
export const selecaoNumeros = [
  { valor: "5", rotulo: "Copas do Mundo" },
  { valor: "9", rotulo: "Copas América" },
  { valor: "4", rotulo: "Copas das Confederações" },
  { valor: "2", rotulo: "ouros olímpicos" },
]
export const selecaoTimeline: Marco[] = [
  { ano: "1919", tipo: "titulo", titulo: "Primeiro título oficial", texto: "No Campeonato Sul-Americano, disputado no Rio de Janeiro, o Brasil vence o Uruguai na decisão, com gol de Friedenreich, e conquista seu primeiro troféu.", image: "/museu/selecao-1919-friedenreich.jpg" },
  { ano: "1930", tipo: "marco", titulo: "Estreia em Copas", texto: "O Brasil joga a primeira Copa do Mundo, no Uruguai, e se despede ainda na fase de grupos." },
  { ano: "1938", tipo: "marco", titulo: "Leônidas, o Diamante Negro", texto: "Terceiro lugar na França, com Leônidas da Silva como artilheiro do torneio e o futebol brasileiro ganhando o mundo.", image: "/museu/selecao-1938-leonidas.jpg" },
  { ano: "1941–1979", tipo: "feminino", titulo: "Mulheres proibidas de jogar", texto: "Uma lei de 1941 impediu as mulheres de praticar futebol no Brasil. A proibição só terminou em 1979, e a história delas no esporte foi apagada por décadas.", image: "/museu/futebol-feminino.jpg" },
  { ano: "1950", tipo: "marco", titulo: "O Maracanazo", texto: "Em casa, o Brasil perde a decisão para o Uruguai por 2 a 1, no Maracanã. A derrota marca a memória do país e vira ponto de partida para a virada dos anos seguintes.", image: "/museu/selecao-1950-maracana.jpg" },
  { ano: "1958", tipo: "mundial", estrelas: 1, titulo: "Campeão do mundo pela primeira vez", texto: "Na Suécia, o Brasil vence a anfitriã por 5 a 2 na final. Um garoto de 17 anos, Pelé, se apresenta ao mundo ao lado de Garrincha.", image: "/museu/selecao-1958.jpg" },
  { ano: "1962", tipo: "mundial", estrelas: 2, titulo: "Bicampeão mundial", texto: "No Chile, com Pelé machucado, Garrincha assume o time. O Brasil vence a Tchecoslováquia por 3 a 1 na final.", image: "/museu/selecao-1962-garrincha.jpg" },
  { ano: "1970", tipo: "mundial", estrelas: 3, titulo: "Tricampeão e dono da taça Jules Rimet", texto: "No México, o Brasil vence a Itália por 4 a 1 e fica com a taça definitivamente. O time de 1970 é lembrado como um dos maiores de todos os tempos.", image: "/museu/pele-1970.jpg" },
  { ano: "1994", tipo: "mundial", estrelas: 4, titulo: "Tetracampeão", texto: "Nos Estados Unidos, depois de 24 anos de espera, o Brasil empata em 0 a 0 com a Itália e vence nos pênaltis, na primeira final de Copa decidida assim.", image: "/museu/selecao-1994-romario.jpg" },
  { ano: "1997", tipo: "titulo", titulo: "Dobradinha continental", texto: "No mesmo ano, o Brasil conquista a Copa América, na Bolívia, e a Copa das Confederações, na Arábia Saudita." },
  { ano: "1999", tipo: "feminino", titulo: "Terceiro lugar no Mundial feminino", texto: "Nos Estados Unidos, a seleção feminina chega às semifinais e termina em terceiro, sua melhor campanha até então." },
  { ano: "2002", tipo: "mundial", estrelas: 5, titulo: "Pentacampeão", texto: "Na Coreia do Sul e no Japão, o Brasil vence os sete jogos e bate a Alemanha por 2 a 0 na final. Ronaldo é o artilheiro, com 8 gols, e Cafu levanta a taça.", image: "/museu/copa-2002.jpg" },
  { ano: "2004 · 2008", tipo: "feminino", titulo: "Pratas olímpicas", texto: "A seleção feminina chega à final dos Jogos Olímpicos de Atenas e de Pequim e conquista duas medalhas de prata." },
  { ano: "2005 · 2009 · 2013", tipo: "titulo", titulo: "Três Copas das Confederações", texto: "O Brasil volta a ser campeão da Copa das Confederações em 2005, 2009 e 2013. A última foi em casa, com 3 a 0 sobre a Espanha no Maracanã." },
  { ano: "2007", tipo: "feminino", titulo: "Vice-campeã mundial", texto: "Na China, a seleção feminina chega à final da Copa do Mundo, com Marta eleita a melhor jogadora e a artilheira do torneio.", image: "/museu/selecao-2007-marta.jpg" },
  { ano: "2014", tipo: "marco", titulo: "Copa em casa", texto: "Sede da Copa, o Brasil vive a dolorosa semifinal contra a Alemanha, derrota por 7 a 1 no Mineirão, e termina em quarto lugar." },
  { ano: "2016", tipo: "titulo", titulo: "Primeiro ouro olímpico", texto: "No Maracanã, o Brasil bate a Alemanha nos pênaltis e conquista o ouro inédito no futebol masculino, com Neymar cobrando a penalidade decisiva.", image: "/museu/selecao-2016-ouro.jpg" },
  { ano: "2019", tipo: "titulo", titulo: "Copa América em casa", texto: "No Maracanã, o Brasil vence o Peru por 3 a 1 e conquista a Copa América pela nona vez." },
  { ano: "2021", tipo: "titulo", titulo: "Bicampeão olímpico", texto: "Nos Jogos de Tóquio, disputados em 2021, o Brasil vence a Espanha por 2 a 1 na prorrogação e repete o ouro." },
  { ano: "2026", tipo: "marco", titulo: "Copa nos Estados Unidos, Canadá e México", texto: "Comandado por Carlo Ancelotti, o Brasil é eliminado nas oitavas de final pela Noruega, por 2 a 1, em Nova Jersey. É a pior campanha em Copas desde 1990." },
]

// As cinco Copas do Mundo, uma estrela no escudo para cada uma
export const titulosMundiais = [
  { ano: "1958", sede: "Suécia", final: "Brasil 5 x 2 Suécia", destaque: "Aos 17 anos, Pelé se apresenta ao mundo ao lado de Garrincha: nasce a fama do futebol-arte brasileiro.", craques: ["Pelé", "Garrincha", "Didi", "Vavá"] },
  { ano: "1962", sede: "Chile", final: "Brasil 3 x 1 Tchecoslováquia", destaque: "Com Pelé machucado, Garrincha assume o protagonismo e leva o time ao bicampeonato.", craques: ["Garrincha", "Amarildo", "Didi", "Zito"] },
  { ano: "1970", sede: "México", final: "Brasil 4 x 1 Itália", destaque: "O time mais celebrado da história fica com a taça Jules Rimet para sempre.", craques: ["Pelé", "Jairzinho", "Tostão", "Gérson", "Rivellino", "Carlos Alberto Torres"] },
  { ano: "1994", sede: "Estados Unidos", final: "Brasil 0 x 0 Itália (3 x 2 nos pênaltis)", destaque: "Depois de 24 anos de espera, o tetra chega na primeira final de Copa decidida nos pênaltis.", craques: ["Romário", "Bebeto", "Taffarel", "Dunga", "Branco"] },
  { ano: "2002", sede: "Coreia do Sul e Japão", final: "Brasil 2 x 0 Alemanha", destaque: "Sete vitórias em sete jogos: Ronaldo faz 8 gols no torneio e Cafu levanta a taça.", craques: ["Ronaldo", "Rivaldo", "Ronaldinho Gaúcho", "Cafu", "Roberto Carlos"] },
]

// As 15 salas da exposição (faixa animada da tela inicial)
export const salas = [
  "Grande Área", "Pé na Bola", "Anjos Barrocos", "Sala dos Gols", "Sala do Rádio", "Exaltação", "Origens", "Heróis",
  "Rito de Passagem", "Copas do Mundo", "Pelé e Garrincha", "Números e Curiosidades", "Dança do Futebol", "Jogo de Corpo", "Pacaembu e Várzea",
]
