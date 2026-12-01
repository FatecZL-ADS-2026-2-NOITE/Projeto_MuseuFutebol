// Traduções dos CONTEÚDOS (listas de dados). Cada lista segue a MESMA ORDEM de lib/museu-data.ts:
// se você adicionar um item novo lá, adicione a tradução dele aqui, na mesma posição.
// O que não tiver tradução aparece em português.
type Item = { titulo?: string; texto?: string }
export const conteudoI18n: Record<"es" | "en", { experiencias: Item[] }> = {
  es: {
    experiencias: [
      { titulo: "Pie en la Pelota y Gran Área", texto: "La visita empieza con la voz de Pelé dando la bienvenida y cientos de objetos que muestran el fútbol en el día a día de Brasil." },
      { titulo: "Pelé y Garrincha", texto: "La era dorada: los títulos de 1958, 1962 y 1970 y la dupla que nunca perdió jugando junta con la Selección." },
      { titulo: "Fútbol femenino", texto: "La historia de las mujeres en el deporte, incluido el período en que la práctica fue prohibida por ley (1941–1979)." },
      { titulo: "Copas del Mundo", texto: "Todas las ediciones, masculinas y femeninas, ligadas a la música, el cine, la política y el comportamiento de cada época." },
      { titulo: "Juego de Cuerpo", texto: "Hora de entrar a la cancha: patea un penal contra el arquero virtual, con radar de velocidad, y juega al fútbol de botones." },
    ],
  },
  en: {
    experiencias: [
      { titulo: "Pé na Bola and Grande Área", texto: "The visit begins with Pelé's voice welcoming you and hundreds of objects showing football in everyday Brazilian life." },
      { titulo: "Pelé and Garrincha", texto: "The golden age: the 1958, 1962 and 1970 titles and the duo that never lost playing together for the national team." },
      { titulo: "Women's football", texto: "The story of women in the sport, including the period when playing was banned by law (1941–1979)." },
      { titulo: "World Cups", texto: "Every edition, men's and women's, linked to the music, cinema, politics and behavior of each era." },
      { titulo: "Jogo de Corpo", texto: "Time to step onto the pitch: take a penalty against the virtual goalkeeper, with a speed radar, and play button football." },
    ],
  },
}
