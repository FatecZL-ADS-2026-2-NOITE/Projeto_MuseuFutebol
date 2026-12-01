// Textos da interface em 3 idiomas. Para traduzir mais coisas: crie uma chave nova aqui
// e use  const t = useT();  t("chave")  no componente.
type Tr = { pt: string; es: string; en: string }

export const ui = {
  "idioma": { pt: "Idioma", es: "Idioma", en: "Language" },
  // menu
  "nav.sobre": { pt: "Sobre", es: "Acerca de", en: "About" },
  "nav.experiencias": { pt: "Experiências", es: "Experiencias", en: "Experiences" },
  "nav.selecao": { pt: "Seleção", es: "Selección", en: "National team" },
  "nav.times": { pt: "Times", es: "Clubes", en: "Clubs" },
  "nav.galeria": { pt: "Galeria", es: "Galería", en: "Gallery" },
  "nav.calendario": { pt: "Calendário", es: "Calendario", en: "Calendar" },
  "nav.visite": { pt: "Visite", es: "Visita", en: "Visit" },
  "nav.projeto": { pt: "O Projeto", es: "El Proyecto", en: "The Project" },
  "nav.ingressos": { pt: "Ingressos", es: "Entradas", en: "Tickets" },
  // abertura
  "hero.local": { pt: "Estádio do Pacaembu · São Paulo", es: "Estadio de Pacaembu · São Paulo", en: "Pacaembu Stadium · São Paulo" },
  "hero.t1": { pt: "Tecnologia, emoção e memória", es: "Tecnología, emoción y memoria", en: "Technology, emotion and memory" },
  "hero.t2": { pt: "para contar a história do futebol.", es: "para contar la historia del fútbol.", en: "to tell the story of football." },
  // sobre
  "sobre.kicker": { pt: "Sobre o museu", es: "Sobre el museo", en: "About the museum" },
  "sobre.titulo": { pt: "Mais do que um jogo", es: "Más que un juego", en: "More than a game" },
  "sobre.p1": {
    pt: "Instalado no avesso das arquibancadas do Estádio do Pacaembu, em São Paulo, o Museu do Futebol usa som, vídeo, narrações de rádio e jogos para contar a história do Brasil através da bola.",
    es: "Instalado bajo las gradas del Estadio de Pacaembu, en São Paulo, el Museu do Futebol usa sonido, video, narraciones de radio y juegos para contar la historia de Brasil a través del balón.",
    en: "Located beneath the stands of Pacaembu Stadium in São Paulo, the Museu do Futebol uses sound, video, radio commentary and games to tell the story of Brazil through the ball.",
  },
  "sobre.p2": {
    pt: "Inaugurado em 2008, o museu foi modernizado em 2024, com mais interatividade, acessibilidade e protagonismo para o futebol feminino, a diversidade e as pautas sociais do esporte.",
    es: "Inaugurado en 2008, el museo fue modernizado en 2024, con más interactividad, accesibilidad y protagonismo para el fútbol femenino, la diversidad y las causas sociales del deporte.",
    en: "Opened in 2008, the museum was modernized in 2024, with more interactivity, accessibility and a bigger role for women's football, diversity and the sport's social causes.",
  },
  "sobre.n1": { pt: "ano de inauguração", es: "año de inauguración", en: "year it opened" },
  "sobre.n2v": { pt: "6.900 m²", es: "6.900 m²", en: "6,900 m²" },
  "sobre.n2": { pt: "de área construída", es: "de área construida", en: "of built area" },
  "sobre.n3": { pt: "salas temáticas", es: "salas temáticas", en: "themed rooms" },
  // experiências
  "exp.kicker": { pt: "O que você encontra", es: "Lo que encontrarás", en: "What you'll find" },
  "exp.titulo": { pt: "Experiências", es: "Experiencias", en: "Experiences" },
  // visite
  "vis.titulo": { pt: "Planeje sua visita", es: "Planifica tu visita", en: "Plan your visit" },
  "vis.endereco": { pt: "Endereço", es: "Dirección", en: "Address" },
  "vis.horario": { pt: "Horário", es: "Horario", en: "Hours" },
  "vis.horarioTxt": {
    pt: "Terça a domingo, das 9h às 18h (entrada até 17h)",
    es: "Martes a domingo, de 9 h a 18 h (entrada hasta las 17 h)",
    en: "Tuesday to Sunday, 9 am to 6 pm (last entry at 5 pm)",
  },
  "vis.ingressos": { pt: "Ingressos", es: "Entradas", en: "Tickets" },
  "vis.ingressosTxt": {
    pt: "Inteira {inteira} · Meia {meia}. Gratuito: {gratis}.",
    es: "Entrada general {inteira} · Media entrada {meia}. Gratis: {gratis}.",
    en: "Full price {inteira} · Half price {meia}. Free: {gratis}.",
  },
  "vis.gratis": {
    pt: "terças-feiras (com ingresso retirado antes) e crianças até 7 anos",
    es: "los martes (con entrada retirada antes) y niños hasta 7 años",
    en: "Tuesdays (with a ticket collected beforehand) and children up to 7",
  },
  "vis.contato": { pt: "Contato", es: "Contacto", en: "Contact" },
  "vis.comprar": { pt: "Comprar ingresso", es: "Comprar entrada", en: "Buy tickets" },
  "vis.chegar": { pt: "Como chegar", es: "Cómo llegar", en: "Get directions" },
  "vis.aviso": {
    pt: "Projeto acadêmico, sem vínculo oficial com o Museu do Futebol. Confirme horários e valores no site oficial.",
    es: "Proyecto académico, sin vínculo oficial con el Museu do Futebol. Confirma horarios y precios en el sitio oficial.",
    en: "Academic project, with no official connection to the Museu do Futebol. Check hours and prices on the official website.",
  },
} satisfies Record<string, Tr>

export type Chave = keyof typeof ui
