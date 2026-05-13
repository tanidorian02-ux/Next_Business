import { useRef, useState } from 'react'
import type { Message, Language, NavCard } from '@/lib/nora/types'
import { WELCOME, FALLBACK_REPLY, MAX_HISTORY, MEMORY_HISTORY_LIMIT, type Turn } from '@/lib/nora/chatbot.constants'

const RE_ACCENTS   = /[̀-ͯ]/g
const RE_PUNCT     = /[^\w\s]/g
const RE_STOPWORDS = /\b(je|me|ma|mon|mes|un|une|des|le|la|les|de|du|en|et|ou|est|pour|comment|puis|veux|voudrais|peux|peut|bien|alors|donc|svp|sil vous plait)\b/g
const RE_SPACES    = /\s+/g

interface UseChatSessionParams {
  langue:                Language
  isProcessingRef:       React.MutableRefObject<boolean>
  isListeningRef:        React.MutableRefObject<boolean>
  userMicOnRef:          React.MutableRefObject<boolean>
  audioRef:              React.MutableRefObject<HTMLAudioElement | null>
  speakRaw:              (text: string, lang: Language, onReady?: (durationMs: number) => void) => Promise<void>
  stopAudio:             () => void
  startTypewriter:       (text: string, durationMs?: number) => void
  stopTypewriter:        () => void
  finalizeTypewriter:    () => string
  pauseRecognition:      () => void
  resumeRecognitionOnly: () => void
  voiceEnabled:          boolean
}

export function useChatSession({
  langue,
  isProcessingRef,
  isListeningRef,
  userMicOnRef,
  audioRef,
  speakRaw,
  stopAudio,
  startTypewriter,
  stopTypewriter,
  finalizeTypewriter,
  pauseRecognition,
  resumeRecognitionOnly,
  voiceEnabled,
}: UseChatSessionParams) {
  const [messages, setMessages]   = useState<Message[]>([{ role: 'bot', text: WELCOME.nl }])
  const [isPending, setIsPending] = useState(false)
  const historyRef = useRef<Turn[]>([])
  const cacheRef   = useRef<Map<string, string>>(new Map())

  function addBotMessage(text: string) {
    setMessages(prev => [...prev, { role: 'bot', text }])
  }

  // Updates the last bot message in-place (used for streaming tokens).
  function updateLastBotMessage(text: string) {
    setMessages(prev => {
      const updated = [...prev]
      for (let i = updated.length - 1; i >= 0; i--) {
        if (updated[i].role === 'bot') {
          updated[i] = { role: 'bot', text }
          return updated
        }
      }
      return prev
    })
  }

  function resetMessages(lang: Language) {
    setMessages([{ role: 'bot', text: WELCOME[lang] }])
  }

  function resetSession() {
    historyRef.current = []
    cacheRef.current.clear()
  }

  function normalizeForCache(text: string): string {
    return text
      .toLowerCase()
      .normalize('NFD').replace(RE_ACCENTS, '')
      .replace(RE_PUNCT, ' ')
      .replace(RE_STOPWORDS, ' ')
      .replace(RE_SPACES, ' ')
      .trim()
  }

  function buildContextSummary(history: Turn[]): string | null {
    const older = history.slice(0, Math.max(0, history.length - MAX_HISTORY))
    if (!older.length) return null

    const userTexts = older
      .filter(turn => turn.role === 'user')
      .map(turn => turn.content.toLowerCase())

    const topics = new Set<string>()
    for (const text of userTexts) {
      if (/(partner|connect|lid|membership)/i.test(text)) topics.add('interesse in NEXUS Connect of partner worden')
      if (/(zaal|venue|reserver|huur|event|evenement|personen)/i.test(text)) topics.add('zaalverhuur of event organiseren')
      if (/(media|video|foto|branding|webdesign|starbizz)/i.test(text)) topics.add('NEXUS Media diensten')
      if (/(kalender|agenda|aankomende|event)/i.test(text)) topics.add('events of kalender')
      if (/(contact|esther|telefoon|mail)/i.test(text)) topics.add('contact met Esther')
    }

    const lastOlderQuestion = [...older]
      .reverse()
      .find(turn => turn.role === 'user')
      ?.content
      .replace(/\s+/g, ' ')
      .slice(0, 220)

    const parts = [
      topics.size ? `Eerdere relevante intenties: ${Array.from(topics).join(', ')}.` : null,
      lastOlderQuestion ? `Laatste oudere vraag: "${lastOlderQuestion}".` : null,
    ].filter(Boolean)

    return parts.length ? parts.join(' ') : null
  }

  async function sendMessage(text: string) {
    if (!text.trim()) return

    if (isProcessingRef.current) {
      if (!audioRef.current) return
      stopAudio()
      isProcessingRef.current = false
    }

    if (audioRef.current) stopAudio()
    else stopTypewriter()

    if (isListeningRef.current) pauseRecognition()

    isProcessingRef.current = true

    // ── Cache hit ─────────────────────────────────────────────────────────────
    const cacheKey = `${langue}:${normalizeForCache(text)}`
    const cached   = cacheRef.current.get(cacheKey)
    if (cached) {
      setMessages(prev => [...prev, { role: 'user', text }, { role: 'bot', text: '' }])
      if (voiceEnabled) {
        startTypewriter(cached)
        speakRaw(cached, langue, durationMs => startTypewriter(cached, durationMs))
          .then(() => {
            const full = finalizeTypewriter()
            if (full) commitLastBotMessage(full)
            isProcessingRef.current = false
            if (userMicOnRef.current) resumeRecognitionOnly()
          })
      } else {
        commitLastBotMessage(cached)
        isProcessingRef.current = false
      }
      return
    }

    // ── Streaming ─────────────────────────────────────────────────────────────
    setMessages(prev => [...prev, { role: 'user', text }])
    setIsPending(true)

    const prevHistory = historyRef.current
    const contextSummary = buildContextSummary(prevHistory)
    const recentHistory = prevHistory.slice(-MAX_HISTORY)
    historyRef.current = [...prevHistory, { role: 'user' as const, content: text }].slice(-MEMORY_HISTORY_LIMIT)

    try {
      const res = await fetch('/api/nora/chat', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ message: text, langue, history: recentHistory, contextSummary, stream: true }),
      })

      if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`)

      const reader  = res.body.getReader()
      const decoder = new TextDecoder()
      let sseBuffer   = ''
      let accumulated = ''
      let botAdded    = false
      let isStatusMsg = false
      let finished    = false
      let cardAdded   = false

      outer: while (true) {
        const { done, value } = await reader.read()
        if (done) break

        sseBuffer += decoder.decode(value, { stream: true })
        const chunks = sseBuffer.split('\n\n')
        sseBuffer = chunks.pop() ?? ''

        for (const chunk of chunks) {
          const line = chunk.trim()
          if (!line.startsWith('data: ')) continue
          let event: { t: string; c?: string; message?: string; pagina?: string; titel?: string; volgende_stap?: string }
          try { event = JSON.parse(line.slice(6)) } catch { continue }

          if (event.t === 'card' && event.pagina && event.titel && event.volgende_stap && !cardAdded) {
            const card: NavCard = { pagina: event.pagina, titel: event.titel, volgende_stap: event.volgende_stap }
            if (isStatusMsg) {
              // Replace the interim status bubble with the card.
              setMessages(prev => {
                const updated = [...prev]
                for (let i = updated.length - 1; i >= 0; i--) {
                  if (updated[i].role === 'bot') { updated[i] = { role: 'bot', card, text: '' }; break }
                }
                return updated
              })
              isStatusMsg = false
            } else {
              setMessages(prev => [...prev, { role: 'bot', card, text: '' }])
              setIsPending(false)
            }
            cardAdded = true
            botAdded  = true

          } else if (event.t === 'status' && event.c) {
            // Tool call in progress — show interim status message.
            if (!botAdded) {
              setMessages(prev => [...prev, { role: 'bot', text: event.c! }])
              setIsPending(false)
              botAdded    = true
              isStatusMsg = true
            }

          } else if (event.t === 'tok' && event.c) {
            if (isStatusMsg) {
              accumulated = event.c
              isStatusMsg = false
            } else {
              accumulated += event.c
            }
            if (!botAdded) {
              setMessages(prev => [...prev, { role: 'bot', text: accumulated }])
              setIsPending(false)
              botAdded = true
            } else if (cardAdded && accumulated === event.c) {
              // First token after card — open a new text bubble instead of overwriting the card.
              setMessages(prev => [...prev, { role: 'bot', text: accumulated }])
            } else {
              updateLastBotMessage(accumulated)
            }

          } else if (event.t === 'done') {
            finished = true
            const reply = accumulated

            historyRef.current = [...historyRef.current, { role: 'assistant' as const, content: reply }].slice(-MEMORY_HISTORY_LIMIT)
            if (cacheRef.current.size >= 30) cacheRef.current.delete(cacheRef.current.keys().next().value!)
            cacheRef.current.set(cacheKey, reply)

            if (voiceEnabled) {
              // Text already displayed; start TTS without restarting typewriter.
              speakRaw(reply, langue)
                .then(() => {
                  isProcessingRef.current = false
                  if (userMicOnRef.current) resumeRecognitionOnly()
                })
            } else {
              isProcessingRef.current = false
            }
            break outer

          } else if (event.t === 'error') {
            const errMsg = event.message ?? FALLBACK_REPLY[langue]
            if (!botAdded) {
              addBotMessage(errMsg)
              setIsPending(false)
            } else {
              updateLastBotMessage(errMsg)
            }
            historyRef.current  = prevHistory
            isProcessingRef.current = false
            break outer
          }
        }
      }

      // Guard: stream closed without 'done' but we have partial text.
      if (!finished && accumulated) {
        historyRef.current = [...historyRef.current, { role: 'assistant' as const, content: accumulated }].slice(-MEMORY_HISTORY_LIMIT)
        cacheRef.current.set(cacheKey, accumulated)
        if (voiceEnabled) {
          speakRaw(accumulated, langue)
            .then(() => {
              isProcessingRef.current = false
              if (userMicOnRef.current) resumeRecognitionOnly()
            })
        } else {
          isProcessingRef.current = false
        }
      } else if (!finished && !accumulated) {
        historyRef.current = prevHistory
        if (!botAdded) {
          addBotMessage(FALLBACK_REPLY[langue])
          setIsPending(false)
        }
        isProcessingRef.current = false
      }

    } catch {
      historyRef.current = prevHistory
      addBotMessage(FALLBACK_REPLY[langue])
      setIsPending(false)
      isProcessingRef.current = false
    }
  }

  // Replaces the last empty bot message with its finalized text.
  function commitLastBotMessage(full: string) {
    setMessages(prev => {
      const updated = [...prev]
      for (let i = updated.length - 1; i >= 0; i--) {
        if (updated[i].role === 'bot' && !updated[i].text) {
          updated[i] = { role: 'bot', text: full }
          break
        }
      }
      return updated
    })
  }

  return {
    messages,
    setMessages,
    isPending,
    sendMessage,
    addBotMessage,
    resetMessages,
    resetSession,
  }
}
