import type { Language } from '@/lib/nora/types'

export const WELCOME: Record<Language, string> = {
  nl: "Goeiedag! Ik ben Nora, de digitale assistente van DD2 Business Group. Hoe kan ik u helpen?",
  en: "Hello! I'm Nora, the digital assistant of DD2 Business Group. How can I help you today?",
}

export const SUGGESTIONS: Record<Language, Array<{ label: string; question: string }>> = {
  nl: [
    { label: "Partner worden",    question: "Ik wil DD2 Connect partner worden. Wat is de volgende stap?" },
    { label: "Zaal huren",        question: "Ik wil een zaal huren of een bedrijfsevent organiseren bij DD2. Wat moet ik doen?" },
    { label: "Aankomende events", question: "Welke evenementen staan er binnenkort op het programma bij DD2 en waar vind ik de kalender?" },
    { label: "DD2 Media",         question: "Welke diensten biedt DD2 Media aan en op welke pagina vind ik meer info?" },
  ],
  en: [
    { label: "Become a partner", question: "I want to become a DD2 Connect partner. What is the next step?" },
    { label: "Rent a venue",     question: "I want to rent a venue or organise a business event at DD2. What should I do?" },
    { label: "Upcoming events",  question: "What events are coming up at DD2 and where can I find the calendar?" },
    { label: "DD2 Media",        question: "What services does DD2 Media offer and where can I find more information?" },
  ],
}

export const LANG_SPEECH: Record<Language, string> = { nl: 'nl-BE', en: 'en-US' }

export const STATUS_TOOL: Record<Language, string> = {
  nl: 'Ik verwerk uw aanvraag...',
  en: 'Processing your request...',
}

export const CONFIDENCE_THRESHOLD = 0.30
export const MAX_HISTORY          = 6
export const MEMORY_HISTORY_LIMIT = 14

export const FALLBACK_REPLY: Record<Language, string> = {
  nl: "Excuseer, ik heb u niet helemaal goed begrepen. Kunt u uw vraag iets anders formuleren? Voor concrete DD2-vragen kan ik u ook naar Esther of de juiste pagina begeleiden.",
  en: "Sorry, I did not fully understand that. Could you rephrase your question? For specific DD2 questions, I can also guide you to Esther or the right page.",
}

export const SILENCE_TIMEOUT = 2500
export const RMS_THRESHOLD   = 0.12
export const MIN_WORDS        = 3
export const FILLER_RE        = /^(euh+|ah+|mmm+|hm+|ja+|nee+|okay|ok)\s*[,;.!?]*$/i

export const BARGE_IN_MUTE_MS       = 700
export const BARGE_IN_BOOST         = 2.0
export const BARGE_IN_MAX_THRESHOLD = 0.28
export const BARGE_IN_MIN_FRAMES    = 20
export const SUSTAINED_VAD_FRAMES   = 10

export const STT_CORRECTIONS: Array<[RegExp, string]> = [
  [/\bdd\s*2\b/gi,          'DD2'],
  [/\besther\b/gi,          'Esther'],
  [/\blommel\b/gi,          'Lommel'],
  [/\bveneu\b/gi,           'venue'],
  [/\bconnect\b/gi,         'Connect'],
  [/\bmedia\b/gi,           'Media'],
  [/\bstarbiz+\b/gi,        'STARBIZZ'],
]

export function correctSTT(text: string): string {
  let result = text
  for (const [pattern, replacement] of STT_CORRECTIONS) {
    result = result.replace(pattern, replacement)
  }
  return result
}

export type Turn = { role: 'user' | 'assistant'; content: string }
