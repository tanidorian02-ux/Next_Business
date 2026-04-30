export type Language = 'nl' | 'en'
export type ChatMode = 'vocal' | 'chat'

export interface NavCard {
  pagina: string
  titel: string
  volgende_stap: string
}

export type Message =
  | { role: 'user'; text: string }
  | { role: 'bot'; text: string }
  | { role: 'bot'; card: NavCard; text: string }
