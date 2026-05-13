'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import type { Language, ChatMode } from '@/lib/nora/types'
import { WELCOME, SUGGESTIONS } from '@/lib/nora/chatbot.constants'
import { useTypewriter }  from '@/lib/nora/hooks/useTypewriter'
import { useAudioPlayer } from '@/lib/nora/hooks/useAudioPlayer'
import { useVoiceInput }  from '@/lib/nora/hooks/useVoiceInput'
import { useChatSession } from '@/lib/nora/hooks/useChatSession'

// ── Icons ─────────────────────────────────────────────────────────────────────
const MicIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
    <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
    <line x1="12" y1="19" x2="12" y2="23"/>
    <line x1="8" y1="23" x2="16" y2="23"/>
  </svg>
)

const StopIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <rect x="4" y="4" width="16" height="16" rx="2"/>
  </svg>
)

const ChatIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
  </svg>
)

const SendIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13"/>
    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
  </svg>
)

const CloseIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
)

const UserIcon = ({ size = 10 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="white">
    <circle cx="12" cy="8" r="4"/>
    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
  </svg>
)

// ── Chat Panel ─────────────────────────────────────────────────────────────────
function NoraChatPanel({ onClose }: { onClose: () => void }) {
  const [langue, setLangue]         = useState<Language>('nl')
  const [mode, setMode]             = useState<ChatMode>('vocal')
  const [chatInput, setChatInput]   = useState('')
  const [welcomeReady, setWelcomeReady] = useState(false)

  const langueRef       = useRef<Language>('nl')
  const isProcessingRef = useRef(false)
  const analyserRef     = useRef<AnalyserNode | null>(null)

  useEffect(() => { langueRef.current = langue }, [langue])

  const sendMessageRef    = useRef<(text: string) => void>(() => {})
  const addBotMsgRef      = useRef<(msg: string) => void>(() => {})
  const clearAccSpeechRef = useRef<() => void>(() => {})

  const typewriter  = useTypewriter()
  const audioPlayer = useAudioPlayer({
    analyserRef,
    stopTypewriter: typewriter.stopTypewriter,
    onStop: () => clearAccSpeechRef.current(),
  })
  const voiceInput = useVoiceInput({
    langueRef,
    isSpeakingRef:        audioPlayer.isSpeakingRef,
    isProcessingRef,
    audioRef:             audioPlayer.audioRef,
    analyserRef,
    baselineEchoRmsRef:   audioPlayer.baselineEchoRmsRef,
    bargeInMutedRef:      audioPlayer.bargeInMutedRef,
    bargeInFrameCountRef: audioPlayer.bargeInFrameCountRef,
    stopAudio:            audioPlayer.stopAudio,
    onTranscript: (text) => sendMessageRef.current(text),
    onError:      (msg)  => {
      addBotMsgRef.current(msg)
      setMode('chat')
      setWelcomeReady(false)
    },
  })
  const chatSession = useChatSession({
    langue,
    isProcessingRef,
    isListeningRef:        voiceInput.isListeningRef,
    userMicOnRef:          voiceInput.userMicOnRef,
    audioRef:              audioPlayer.audioRef,
    speakRaw:              audioPlayer.speakRaw,
    stopAudio:             audioPlayer.stopAudio,
    startTypewriter:       typewriter.startTypewriter,
    stopTypewriter:        typewriter.stopTypewriter,
    finalizeTypewriter:    typewriter.finalizeTypewriter,
    pauseRecognition:      voiceInput.pauseRecognition,
    resumeRecognitionOnly: voiceInput.resumeRecognitionOnly,
    voiceEnabled:          mode === 'vocal',
  })

  sendMessageRef.current    = chatSession.sendMessage
  addBotMsgRef.current      = chatSession.addBotMessage
  clearAccSpeechRef.current = voiceInput.clearAccumulatedSpeech

  const transcriptRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (transcriptRef.current)
      transcriptRef.current.scrollTop = transcriptRef.current.scrollHeight
  }, [chatSession.messages, typewriter.typingDisplayed])

  const welcomePlayedRef = useRef(false)

  const playWelcome = useCallback(async (l: Language) => {
    if (welcomePlayedRef.current) return
    welcomePlayedRef.current = true
    await audioPlayer.speakRaw(WELCOME[l], l)
  }, [audioPlayer])

  useEffect(() => {
    const t = setTimeout(() => {
      if (welcomePlayedRef.current) return
      setWelcomeReady(true)
    }, 600)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    return () => {
      voiceInput.cleanup()
      typewriter.stopTypewriter()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function switchLangue(l: Language) {
    voiceInput.stopMic()
    audioPlayer.stopAudio()
    chatSession.resetSession()
    setLangue(l)
    chatSession.resetMessages(l)
    welcomePlayedRef.current = false
    setWelcomeReady(true)
  }

  function switchMode(nextMode: ChatMode) {
    setMode(nextMode)
    if (nextMode === 'chat') {
      voiceInput.stopMic()
      audioPlayer.stopAudio()
      welcomePlayedRef.current = true
      setWelcomeReady(false)
    }
  }

  function handleClose() {
    voiceInput.stopMic()
    audioPlayer.stopAudio()
    onClose()
  }

  function handleChatSend() {
    if (!chatInput.trim()) return
    chatSession.sendMessage(chatInput)
    setChatInput('')
  }

  const { isListening, vadActive, micLevel, interimText, sttUnavailable } = voiceInput
  const { isSpeaking }                          = audioPlayer
  const { messages, isPending }                 = chatSession
  const { typingDisplayed, isTyping }           = typewriter
  const isWaving = (isListening && vadActive) || isSpeaking

  const statusNL = isPending ? 'Ik denk na...' : isSpeaking ? 'Ik antwoord...' : isListening ? (vadActive ? 'Ik luister...' : 'Ik luister...') : 'Klaar'
  const statusEN = isPending ? 'Thinking...' : isSpeaking ? 'Answering...' : isListening ? (vadActive ? 'Listening...' : 'Listening...') : 'Ready'
  const status   = langue === 'nl' ? statusNL : statusEN

  return (
    <div className="flex flex-col h-full">
      {/* Panel header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#c9a84c]/20 flex-shrink-0">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div className="relative w-8 h-8 rounded-full bg-[#c9a84c] flex items-center justify-center flex-shrink-0">
            <span className="text-[#080808] font-bold text-sm" style={{ fontFamily: 'var(--font-display)' }}>N</span>
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#0a0a0a]" />
          </div>
          <div>
            <p className="text-white font-semibold text-sm leading-tight" style={{ fontFamily: 'var(--font-display)' }}>Nora</p>
            <p className="text-[#c9a84c]/70 text-[10px] leading-tight">NEXUS Business Group</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Lang switcher */}
          <div className="flex gap-1">
            {(['nl', 'en'] as Language[]).map(l => (
              <button
                key={l}
                onClick={() => switchLangue(l)}
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase transition-all ${
                  langue === l
                    ? 'bg-[#c9a84c] text-[#080808]'
                    : 'text-white/40 hover:text-white/70 border border-white/10 hover:border-white/25'
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          {/* Mode switcher */}
          <div className="flex bg-white/10 rounded-full p-0.5 gap-0.5">
            <button
              onClick={() => switchMode('vocal')}
              title={langue === 'nl' ? 'Spraak' : 'Voice'}
              className={`p-1.5 rounded-full transition-all ${mode === 'vocal' ? 'bg-[#c9a84c] text-[#080808]' : 'text-white/40 hover:text-white'}`}
            >
              <MicIcon size={11} />
            </button>
            <button
              onClick={() => switchMode('chat')}
              title={langue === 'nl' ? 'Tekst' : 'Text'}
              className={`p-1.5 rounded-full transition-all ${mode === 'chat' ? 'bg-[#c9a84c] text-[#080808]' : 'text-white/40 hover:text-white'}`}
            >
              <ChatIcon size={11} />
            </button>
          </div>
          {/* Close */}
          <button
            onClick={handleClose}
            className="p-1.5 text-white/40 hover:text-white rounded-full hover:bg-white/10 transition-all"
          >
            <CloseIcon size={16} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div
        ref={transcriptRef}
        className="flex-1 overflow-y-auto p-4 flex flex-col gap-2 scrollbar-thin"
        style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(201,168,76,0.2) transparent' }}
      >
        {messages.map((msg, i) => {
          if (msg.role === 'user') {
            return (
              <div key={i} className="flex gap-2 items-start justify-end">
                <div className="max-w-[80%] bg-[#c9a84c]/80 px-3.5 py-2.5 text-[13px] text-[#080808] font-medium leading-relaxed rounded-t-xl rounded-bl-xl">
                  {msg.text}
                </div>
                <div className="w-6 h-6 rounded-full bg-white/20 flex-shrink-0 flex items-center justify-center mt-0.5">
                  <UserIcon size={10} />
                </div>
              </div>
            )
          }

          const isLastBot   = i === messages.length - 1
          const isCardMsg   = 'card' in msg && msg.card

          if (isCardMsg) {
            return (
              <div key={i} className="flex gap-2.5 items-end">
                <div className="w-6 h-6 rounded-full bg-[#c9a84c] flex-shrink-0 flex items-center justify-center">
                  <span className="text-[#080808] font-bold text-[9px]" style={{ fontFamily: 'var(--font-display)' }}>N</span>
                </div>
                <a
                  href={msg.card.pagina}
                  className="block max-w-[80%] border border-[#c9a84c]/50 bg-[#151007] rounded-t-xl rounded-br-xl px-4 py-3 hover:border-[#c9a84c] hover:bg-[#1e1a08] transition-all group cursor-pointer no-underline"
                >
                  <p className="text-[9px] uppercase tracking-[0.14em] text-[#c9a84c]/55 font-medium">
                    {langue === 'nl' ? 'Aanbevolen pagina' : 'Recommended page'}
                  </p>
                  <p className="text-[#f3df9c] font-semibold text-[13px] mt-1 leading-tight">
                    {msg.card.titel}
                  </p>
                  <p className="text-white/45 text-[11px] mt-1.5 leading-snug font-light">
                    {msg.card.volgende_stap}
                  </p>
                  <p className="text-[#c9a84c] text-[11px] mt-2 font-medium group-hover:underline">
                    → {msg.card.pagina}
                  </p>
                </a>
              </div>
            )
          }

          const displayText = isLastBot && isTyping ? typingDisplayed : msg.text
          return (
            <div key={i} className="flex gap-2.5 items-end">
              <div className="w-6 h-6 rounded-full bg-[#c9a84c] flex-shrink-0 flex items-center justify-center">
                <span className="text-[#080808] font-bold text-[9px]" style={{ fontFamily: 'var(--font-display)' }}>N</span>
              </div>
              <div className="max-w-[80%] bg-[#151007] border border-[#c9a84c]/35 px-3.5 py-2.5 text-[13px] text-[#f3df9c] font-light leading-relaxed rounded-t-xl rounded-br-xl">
                {displayText}
                {isLastBot && isTyping && (
                  <span className="inline-block w-[2px] h-[1em] bg-[#c9a84c]/70 ml-[2px] align-middle animate-pulse" />
                )}
              </div>
            </div>
          )
        })}

        {isPending && (
          <div className="flex gap-2.5 items-end">
            <div className="w-6 h-6 rounded-full bg-[#c9a84c] flex-shrink-0 flex items-center justify-center">
              <span className="text-[#080808] font-bold text-[9px]" style={{ fontFamily: 'var(--font-display)' }}>N</span>
            </div>
            <div className="bg-[#151007] border border-[#c9a84c]/35 px-3.5 py-2.5 rounded-t-xl rounded-br-xl">
              <div className="flex gap-1 items-center">
                {[0, 0.2, 0.4].map(d => (
                  <span key={d} className="w-1.5 h-1.5 rounded-full bg-[#c9a84c]/60 animate-bounce" style={{ animationDelay: `${d}s` }} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Ghost bubble */}
      {interimText && (
        <div className="px-4 pb-1 flex-shrink-0">
          <div className="ml-auto max-w-[80%] bg-white/5 border border-white/8 px-3 py-1.5 rounded-lg text-[11px] text-white/35 italic font-light">
            {interimText}
            <span className="inline-block w-[2px] h-[0.9em] bg-white/25 ml-[2px] align-middle animate-pulse" />
          </div>
        </div>
      )}

      {/* Wave visualiser */}
      <div className={`flex items-end justify-center gap-[3px] h-6 px-4 flex-shrink-0 transition-opacity duration-300 ${isWaving ? 'opacity-100' : 'opacity-20'}`}>
        {[40, 70, 100, 80, 100, 70, 40].map((h, i) => (
          <div
            key={i}
            className={`w-[3px] bg-[#c9a84c] rounded-full transition-all ${isWaving ? 'nora-wave-animate' : ''}`}
            style={{ height: `${h}%`, animationDelay: `${i * 0.1}s` }}
          />
        ))}
      </div>

      {mode === 'vocal' && isListening && (
        <div className="px-4 pb-2 flex-shrink-0">
          <div className="flex items-center gap-2 rounded-full border border-[#c9a84c]/20 bg-[#151007]/70 px-3 py-2">
            <span className={`h-2 w-2 rounded-full ${vadActive ? 'bg-emerald-400' : 'bg-[#c9a84c]/45'}`} />
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-[#c9a84c] transition-[width] duration-100"
                style={{ width: `${Math.round(Math.min(1, micLevel) * 100)}%` }}
              />
            </div>
            <span className="text-[10px] font-medium uppercase tracking-wide text-[#c9a84c]/75">
              {vadActive ? (langue === 'nl' ? 'Stem gedetecteerd' : 'Voice detected') : (langue === 'nl' ? 'Micro actief' : 'Mic active')}
            </span>
          </div>
        </div>
      )}

      {/* STT unavailable warning */}
      {sttUnavailable && mode === 'vocal' && (
        <div className="mx-4 mb-2 flex items-center gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 flex-shrink-0">
          <span className="text-amber-400 text-[11px] flex-1">
            {langue === 'nl'
              ? 'Spraakdienst tijdelijk niet beschikbaar. Probeer opnieuw.'
              : 'Voice service temporarily unavailable. Please retry.'}
          </span>
          <button
            onClick={voiceInput.handleMic}
            className="text-[10px] font-bold uppercase tracking-wide text-amber-400 hover:text-amber-300 border border-amber-400/40 rounded px-2 py-0.5 transition-colors"
          >
            {langue === 'nl' ? 'Opnieuw' : 'Retry'}
          </button>
        </div>
      )}

      {/* Input bar */}
      <div className="border-t border-[#c9a84c]/15 px-4 py-3 flex items-center gap-2 flex-shrink-0 bg-[#0a0a0a]">
        <p className="text-[9px] tracking-[0.12em] uppercase text-[#c9a84c]/70 font-medium flex-shrink-0 hidden sm:block">{status}</p>

        {isSpeaking && (
          <button
            onClick={audioPlayer.stopAudio}
            className="inline-flex items-center gap-2 rounded-full border border-[#c9a84c]/55 bg-[#151007] px-3 py-2 text-[11px] font-semibold uppercase tracking-wide text-[#f3df9c] hover:bg-[#c9a84c] hover:text-[#080808] transition-all"
          >
            <StopIcon size={11} />
            {langue === 'nl' ? 'Stem stoppen' : 'Stop voice'}
          </button>
        )}

        {mode === 'vocal' && !isSpeaking && (
          <div className="flex items-center gap-2 flex-1 justify-end">
            {welcomeReady && !isSpeaking && !isListening && (
              <button
                onClick={() => { setWelcomeReady(false); playWelcome(langue).catch(() => {}) }}
                className="text-[10px] text-white/30 hover:text-white/60 transition-colors hidden sm:block"
              >
                {langue === 'nl' ? '↺ begroeting' : '↺ welcome'}
              </button>
            )}
            <button
              onClick={voiceInput.handleMic}
              disabled={isPending}
              className={`inline-flex items-center gap-2 text-[11px] font-semibold tracking-wide uppercase px-4 py-2 rounded-full transition-all disabled:opacity-40 ${
                isListening
                  ? 'bg-[#c9a84c] text-[#080808]'
                  : 'bg-[#c9a84c] text-[#080808] hover:bg-[#d4b055]'
              }`}
            >
              <MicIcon size={12} />
              {langue === 'nl'
                ? (isListening ? 'Luistert...' : 'Spreek')
                : (isListening ? 'Listening...' : 'Speak')
              }
            </button>
          </div>
        )}

        {mode === 'chat' && (
          <div className="flex flex-1 items-center gap-2">
            <textarea
              rows={1}
              value={chatInput}
              onChange={e => setChatInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleChatSend() } }}
              placeholder={langue === 'nl' ? 'Schrijf uw bericht...' : 'Type your message...'}
              className="flex-1 bg-[#f5e6ac] border border-[#c9a84c] rounded-full px-4 py-2 text-sm text-[#080808] placeholder-[#080808]/45 focus:outline-none focus:ring-2 focus:ring-[#c9a84c]/35 resize-none text-[13px] shadow-[0_0_18px_rgba(201,168,76,0.16)]"
            />
            <button
              onClick={handleChatSend}
              disabled={isPending || !chatInput.trim()}
              className="w-9 h-9 bg-[#c9a84c] text-[#080808] rounded-full flex-shrink-0 flex items-center justify-center hover:bg-[#d4b055] disabled:opacity-40 transition-colors"
            >
              <SendIcon size={13} />
            </button>
          </div>
        )}
      </div>

      {/* Suggestions */}
      <div className="px-4 pb-3 flex-shrink-0 border-t border-[#c9a84c]/10 pt-2 bg-[#0a0a0a]">
        <div className="grid grid-cols-2 gap-1.5">
          {SUGGESTIONS[langue].map(s => (
            <button
              key={s.label}
              onClick={() => chatSession.sendMessage(s.question)}
              disabled={isPending}
              className="text-left px-3 py-2 border border-[#c9a84c]/55 rounded-lg text-[11px] text-[#e5cf7a] font-medium hover:border-[#f5e6ac] hover:text-[#080808] hover:bg-[#c9a84c] transition-all disabled:opacity-55 disabled:cursor-wait leading-tight"
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Main Widget ────────────────────────────────────────────────────────────────
export default function NoraChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])
  if (!mounted) return null

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-[490] transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Slide-up panel */}
      <div
        className={`fixed bottom-0 left-1/2 -translate-x-1/2 z-[500] w-full max-w-md transition-transform duration-300 ease-out ${
          isOpen ? 'translate-y-0' : 'translate-y-full'
        }`}
        style={{ pointerEvents: isOpen ? 'auto' : 'none' }}
      >
        <div className="bg-[#0a0a0a] border-t border-x border-[#c9a84c]/25 rounded-t-2xl overflow-hidden shadow-2xl shadow-black/60 flex flex-col" style={{ height: 'clamp(480px, 72vh, 640px)' }}>
          {isOpen && <NoraChatPanel onClose={() => setIsOpen(false)} />}
        </div>
      </div>

      {/* Sticky bottom bar */}
      <div
        className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-[500] transition-all duration-300 ${
          isOpen ? 'opacity-0 pointer-events-none translate-y-4' : 'opacity-100 translate-y-0'
        }`}
      >
        <button
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-3 px-5 py-3 rounded-full bg-[#0d0d0d]/95 border border-[#c9a84c]/25 backdrop-blur-md shadow-lg shadow-black/40 hover:border-[#c9a84c]/50 hover:shadow-[0_0_24px_rgba(201,168,76,0.12)] transition-all duration-300 cursor-pointer"
        >
          {/* Pulse */}
          <span className="relative flex-shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-400 block" />
            <span className="absolute inset-0 w-2 h-2 rounded-full bg-emerald-400 animate-ping opacity-60" />
          </span>

          {/* Avatar */}
          <div className="w-7 h-7 rounded-full bg-[#c9a84c] flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
            <span className="text-[#080808] font-bold text-xs" style={{ fontFamily: 'var(--font-display)' }}>N</span>
          </div>

          {/* Text */}
          <div className="flex flex-col items-start leading-tight">
            <span className="text-white/90 text-[12px] font-medium whitespace-nowrap" style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.02em' }}>
              Stel een vraag aan <span className="text-[#c9a84c]">Nora</span>
            </span>
            <span className="text-white/35 text-[10px] whitespace-nowrap">uw digitale NEXUS-assistent</span>
          </div>

          {/* CTA */}
          <div className="ml-2 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#c9a84c] text-[#080808] text-[11px] font-bold tracking-wide uppercase group-hover:bg-[#d4b055] transition-colors flex-shrink-0" style={{ letterSpacing: '0.08em' }}>
            <MicIcon size={10} />
            <span>Chat</span>
          </div>
        </button>
      </div>

      <style>{`
        .nora-wave-animate {
          animation: nora-wave-pulse 0.8s ease-in-out infinite;
        }
        @keyframes nora-wave-pulse {
          0%, 100% { transform: scaleY(1); }
          50%       { transform: scaleY(0.35); }
        }
      `}</style>
    </>
  )
}
