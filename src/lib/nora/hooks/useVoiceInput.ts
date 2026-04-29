import { useRef, useState } from 'react'
import type { Language } from '@/lib/nora/types'
import {
  LANG_SPEECH,
  CONFIDENCE_THRESHOLD,
  RMS_THRESHOLD,
  BARGE_IN_MIN_FRAMES,
  SUSTAINED_VAD_FRAMES,
  FILLER_RE,
  MIN_WORDS,
  SILENCE_TIMEOUT,
  correctSTT,
} from '@/lib/nora/chatbot.constants'

type SttProvider = 'webspeech' | 'azure' | 'elevenlabs'

const STT_PROVIDER: SttProvider =
  (process.env.NEXT_PUBLIC_STT_PROVIDER as SttProvider | undefined) ?? 'webspeech'

interface UseVoiceInputParams {
  langueRef:            React.MutableRefObject<Language>
  isSpeakingRef:        React.MutableRefObject<boolean>
  isProcessingRef:      React.MutableRefObject<boolean>
  audioRef:             React.MutableRefObject<HTMLAudioElement | null>
  analyserRef:          React.MutableRefObject<AnalyserNode | null>
  baselineEchoRmsRef:   React.MutableRefObject<number>
  bargeInMutedRef:      React.MutableRefObject<boolean>
  bargeInFrameCountRef: React.MutableRefObject<number>
  stopAudio:            () => void
  onTranscript:         (text: string) => void
  onError:              (msg: string) => void
}

export function useVoiceInput({
  langueRef,
  isSpeakingRef,
  isProcessingRef,
  audioRef,
  analyserRef,
  baselineEchoRmsRef,
  bargeInMutedRef,
  bargeInFrameCountRef,
  stopAudio,
  onTranscript,
  onError,
}: UseVoiceInputParams) {
  const [isListening, setIsListening] = useState(false)
  const [vadActive, setVadActive]     = useState(false)
  const [interimText, setInterimText] = useState('')
  const [micLevel, setMicLevel]       = useState(0)
  const [sttUnavailable, setSttUnavailable] = useState(false)

  const isListeningRef       = useRef(false)
  const vadActiveRef         = useRef(false)
  const consecutiveSttErrors = useRef(0)
  const audioCtxRef       = useRef<AudioContext | null>(null)
  const streamRef         = useRef<MediaStream | null>(null)
  const rmsRafRef         = useRef<number | null>(null)
  const silenceTimerRef   = useRef<ReturnType<typeof setTimeout> | null>(null)
  const accTranscriptRef  = useRef('')
  const recognitionRef    = useRef<any>(null)
  const userMicOnRef      = useRef(false)
  const calibratedRmsRef  = useRef(RMS_THRESHOLD)
  // Azure / Google
  const azureRecogRef     = useRef<any>(null)
  const mediaRecorderRef  = useRef<MediaRecorder | null>(null)
  const mediaChunksRef    = useRef<BlobPart[]>([])
  // Interim-only WebSpeech instance (runs alongside ElevenLabs for visual feedback)
  const interimRecogRef   = useRef<any>(null)

  function micErrorMessage(type: 'unsupported' | 'permission' | 'lost' | 'azure'): string {
    const lang = langueRef.current
    if (type === 'unsupported') {
      return lang === 'nl'
        ? 'Spraakherkenning wordt niet ondersteund door uw browser. U kunt Nora wel verder gebruiken in tekstmodus.'
        : 'Voice recognition is not supported by your browser. You can continue using Nora in text mode.'
    }
    if (type === 'permission') {
      return lang === 'nl'
        ? 'Ik krijg geen toegang tot uw microfoon. Controleer de browsertoestemming of gebruik tekstmodus.'
        : 'I cannot access your microphone. Please check browser permissions or use text mode.'
    }
    if (type === 'lost') {
      return lang === 'nl'
        ? 'De microfoontoegang is onderbroken. U kunt verdergaan in tekstmodus.'
        : 'Microphone access was interrupted. You can continue in text mode.'
    }
    return lang === 'nl'
      ? 'De spraakdienst is tijdelijk niet beschikbaar. U kunt verdergaan in tekstmodus.'
      : 'The speech service is temporarily unavailable. You can continue in text mode.'
  }

  function setListening(val: boolean) {
    isListeningRef.current = val
    setIsListening(val)
  }

  function clearAccumulatedSpeech() {
    accTranscriptRef.current = ''
    if (silenceTimerRef.current) {
      clearTimeout(silenceTimerRef.current)
      silenceTimerRef.current = null
    }
  }

  // ── Google: send recorded audio to server ──────────────────────────────
  async function transcribeGoogleAudio() {
    if (isSpeakingRef.current) { mediaChunksRef.current = []; return }

    const chunks = [...mediaChunksRef.current]
    mediaChunksRef.current = []
    if (chunks.length === 0) return

    const blob = new Blob(chunks, { type: 'audio/webm' })
    const fd   = new FormData()
    fd.append('audio', blob)
    fd.append('lang', LANG_SPEECH[langueRef.current])

    try {
      const res        = await fetch('/api/nora/transcribe', { method: 'POST', body: fd })
      const { transcript } = await res.json() as { transcript?: string }
      const corrected  = correctSTT(transcript?.trim() ?? '')
      if (!corrected) return
      if (FILLER_RE.test(corrected)) return
      const words = corrected.split(/\s+/).filter(Boolean).length
      if (words < MIN_WORDS && corrected.length < 12) return
      onTranscript(corrected)
    } catch { /* network error — silently drop */ }
  }

  function armSilenceTimer() {
    if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current)

    const timeout = STT_PROVIDER === 'elevenlabs' ? 2200 : SILENCE_TIMEOUT
    silenceTimerRef.current = setTimeout(() => {
      silenceTimerRef.current = null

      // ElevenLabs uses batch transcription: fire-and-forget the async call
      if (STT_PROVIDER === 'elevenlabs') {
        transcribeGoogleAudio()
        return
      }

      // webspeech + azure accumulate text in accTranscriptRef
      const text = accTranscriptRef.current.trim()
      accTranscriptRef.current = ''
      setInterimText('')

      if (!text) return
      if (FILLER_RE.test(text)) return
      const wordCount = text.split(/\s+/).filter(Boolean).length
      if (wordCount < MIN_WORDS && text.length < 12) return

      if (isProcessingRef.current) {
        accTranscriptRef.current = text
        silenceTimerRef.current = setTimeout(() => {
          silenceTimerRef.current = null
          const pending = accTranscriptRef.current.trim()
          if (!pending) return
          if (!isProcessingRef.current) {
            accTranscriptRef.current = ''
            setInterimText('')
            onTranscript(pending)
          } else {
            accTranscriptRef.current = pending
            armSilenceTimer()
          }
        }, 600)
        return
      }

      onTranscript(text)
    }, timeout)
  }

  // ── VAD (shared across all providers) ─────────────────────────────────
  function startRmsAnalysis(stream: MediaStream) {
    const AudioCtx = (window.AudioContext || (window as any).webkitAudioContext) as typeof AudioContext
    const ctx      = new AudioCtx()
    const source   = ctx.createMediaStreamSource(stream)
    const analyser = ctx.createAnalyser()
    analyser.fftSize               = 256
    analyser.smoothingTimeConstant = 0.8

    // High-pass filter: cuts low-frequency vibrations (footsteps, table taps < 200Hz)
    // while preserving speech (fundamental starts at ~85Hz but harmonics from 200Hz+).
    const highpass = ctx.createBiquadFilter()
    highpass.type            = 'highpass'
    highpass.frequency.value = 200
    highpass.Q.value         = 0.7
    source.connect(highpass)
    highpass.connect(analyser)

    audioCtxRef.current = ctx
    analyserRef.current = analyser

    calibratedRmsRef.current = RMS_THRESHOLD

    const data = new Uint8Array(analyser.frequencyBinCount)

    let calibDone = false
    const ambientSamples: number[] = []
    const calibDeadline = performance.now() + 1000

    function tick() {
      if (!analyserRef.current) return
      analyserRef.current.getByteTimeDomainData(data)

      let sum = 0
      for (let i = 0; i < data.length; i++) {
        const v = (data[i] - 128) / 128
        sum += v * v
      }
      const rms = Math.sqrt(sum / data.length)
      setMicLevel(prev => {
        const next = Math.min(1, rms / Math.max(calibratedRmsRef.current, 0.05))
        return Math.abs(prev - next) > 0.05 ? next : prev
      })

      if (!calibDone) {
        if (performance.now() < calibDeadline) {
          ambientSamples.push(rms)
        } else if (ambientSamples.length > 0) {
          const mean = ambientSamples.reduce((a, b) => a + b, 0) / ambientSamples.length
          calibratedRmsRef.current = Math.max(0.08, Math.min(0.20, mean * 2.5))
          calibDone = true
        }
      }

      const dynamicThreshold = (audioRef.current && baselineEchoRmsRef.current > 0)
        ? baselineEchoRmsRef.current
        : calibratedRmsRef.current

      const active = rms > dynamicThreshold

      if (active !== vadActiveRef.current) {
        vadActiveRef.current = active
        setVadActive(active)

        if (STT_PROVIDER === 'elevenlabs') {
          if (!active && mediaChunksRef.current.length > 0) {
            // Voice stopped → start the end-of-utterance countdown
            armSilenceTimer()
          } else if (active && silenceTimerRef.current) {
            // Voice resumed (hesitation) → cancel the countdown, keep listening
            clearTimeout(silenceTimerRef.current)
            silenceTimerRef.current = null
          }
        }
      }

      if (active && !bargeInMutedRef.current) {
        bargeInFrameCountRef.current++

        if (bargeInFrameCountRef.current >= SUSTAINED_VAD_FRAMES &&
            silenceTimerRef.current && accTranscriptRef.current.trim()) {
          clearTimeout(silenceTimerRef.current)
          silenceTimerRef.current = null
          armSilenceTimer()
        }

        if (bargeInFrameCountRef.current >= BARGE_IN_MIN_FRAMES && audioRef.current) {
          stopAudio()
        }
      } else {
        bargeInFrameCountRef.current = 0
      }

      rmsRafRef.current = requestAnimationFrame(tick)
    }
    rmsRafRef.current = requestAnimationFrame(tick)
  }

  function stopRmsAnalysis() {
    if (rmsRafRef.current !== null) {
      cancelAnimationFrame(rmsRafRef.current)
      rmsRafRef.current = null
    }
    analyserRef.current = null
    audioCtxRef.current?.close().catch(() => {})
    audioCtxRef.current = null
    streamRef.current?.getTracks().forEach(t => t.stop())
    streamRef.current = null
    vadActiveRef.current = false
    setVadActive(false)
    setMicLevel(0)
  }

  // ── Web Speech engine ──────────────────────────────────────────────────
  function startWebSpeechEngine() {
    const SR = typeof window !== 'undefined'
      ? ((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition)
      : null
    if (!SR || !streamRef.current) return

    const recognition           = new SR()
    recognition.lang            = LANG_SPEECH[langueRef.current]
    recognition.continuous      = true
    recognition.interimResults  = true
    recognition.maxAlternatives = 1
    recognitionRef.current      = recognition

    recognition.onstart = () => setListening(true)

    recognition.onend = () => {
      if (!isListeningRef.current) {
        setListening(false)
        setInterimText('')
        return
      }
      // Restart regardless of isSpeaking/isProcessing state —
      // Chrome auto-cuts sessions every ~60s; missing a restart here
      // silently kills the mic until page refresh.
      if (consecutiveSttErrors.current >= 3) return // blocked — user must retry
      try { recognition.start() } catch {}
    }

    recognition.onerror = (e: any) => {
      if (
        e.error === 'not-allowed' ||
        e.error === 'service-not-allowed' ||
        e.error === 'audio-capture'
      ) {
        stopMic()
        onError(micErrorMessage('lost'))
      } else if (e.error === 'network' || e.error === 'service-not-available') {
        consecutiveSttErrors.current++
        console.warn('[Nora STT] error:', e.error, `(${consecutiveSttErrors.current}/3)`)
        if (consecutiveSttErrors.current >= 3) {
          setSttUnavailable(true)
          setListening(false)
          setInterimText('')
        }
      } else {
        // no-speech etc. — benign, reset error counter
        consecutiveSttErrors.current = 0
      }
    }

    recognition.onresult = (event: any) => {
      let interim  = ''
      let addedFinal = false

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const r = event.results[i]
        if (r.isFinal) {
          if (isSpeakingRef.current) continue
          const conf = r[0].confidence
          if (!conf || conf >= CONFIDENCE_THRESHOLD) {
            const corrected = correctSTT(r[0].transcript.trim())
            accTranscriptRef.current += (accTranscriptRef.current ? ' ' : '') + corrected
            addedFinal = true
          }
        } else {
          interim += r[0].transcript
        }
      }

      const preview = [accTranscriptRef.current, interim].filter(Boolean).join(' ')
      setInterimText(preview)

      if (addedFinal || (interim.trim() && bargeInFrameCountRef.current >= SUSTAINED_VAD_FRAMES)) {
        armSilenceTimer()
      }
    }

    try { recognition.start() } catch {}
  }

  // ── Azure engine ───────────────────────────────────────────────────────
  async function startAzureEngine() {
    try {
      const sdk = await import('microsoft-cognitiveservices-speech-sdk')
      const res = await fetch('/api/nora/stt-token')
      if (!res.ok) throw new Error('Token Azure indisponible')
      const { token, region } = await res.json() as { token: string; region: string }

      const speechConfig = sdk.SpeechConfig.fromAuthorizationToken(token, region)
      speechConfig.speechRecognitionLanguage = LANG_SPEECH[langueRef.current]

      const audioConfig  = sdk.AudioConfig.fromDefaultMicrophoneInput()
      const recognizer   = new sdk.SpeechRecognizer(speechConfig, audioConfig)
      azureRecogRef.current = recognizer

      recognizer.recognizing = (_s: any, e: any) => {
        const interim = e.result.text
        if (!interim) return
        const preview = [accTranscriptRef.current, interim].filter(Boolean).join(' ')
        setInterimText(preview)
        if (bargeInFrameCountRef.current >= SUSTAINED_VAD_FRAMES) {
          armSilenceTimer()
        }
      }

      recognizer.recognized = (_s: any, e: any) => {
        if (isSpeakingRef.current) return
        const { ResultReason } = sdk
        if (e.result.reason === ResultReason.RecognizedSpeech && e.result.text) {
          const corrected = correctSTT(e.result.text.trim())
          accTranscriptRef.current += (accTranscriptRef.current ? ' ' : '') + corrected
          armSilenceTimer()
        }
      }

      recognizer.startContinuousRecognitionAsync(
        () => setListening(true),
        () => { setListening(false); onError(micErrorMessage('azure')) },
      )
    } catch {
      onError(micErrorMessage('azure'))
    }
  }

  // ── Google engine (MediaRecorder → /api/transcribe via ElevenLabs) ───────
  function startGoogleEngine() {
    if (!streamRef.current) return

    const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
      ? 'audio/webm;codecs=opus'
      : 'audio/webm'

    const mr = new MediaRecorder(streamRef.current, { mimeType })
    mediaRecorderRef.current = mr
    mediaChunksRef.current   = []

    mr.ondataavailable = (e) => {
      if (e.data.size > 0) mediaChunksRef.current.push(e.data)
    }
    mr.start(100)
    setListening(true)

    // Run WebSpeech in parallel for interim text display only —
    // its results are never used for actual transcription (ElevenLabs handles that).
    startInterimOnlyRecognition()
  }

  // ── Interim-only WebSpeech (visual feedback alongside ElevenLabs) ─────────
  function startInterimOnlyRecognition() {
    const SR = typeof window !== 'undefined'
      ? ((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition)
      : null
    if (!SR) return

    const recog              = new SR()
    recog.lang               = LANG_SPEECH[langueRef.current]
    recog.continuous         = true
    recog.interimResults     = true
    recog.maxAlternatives    = 1
    interimRecogRef.current  = recog

    recog.onresult = (event: any) => {
      if (isSpeakingRef.current) return
      let interim = ''
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (!event.results[i].isFinal) interim += event.results[i][0].transcript
      }
      if (interim) setInterimText(interim)
    }

    recog.onend = () => {
      // Restart only if still recording — errors are silently tolerated
      if (isListeningRef.current && mediaRecorderRef.current) {
        try { recog.start() } catch {}
      }
    }

    // All errors are silently ignored — ElevenLabs is the source of truth
    recog.onerror = () => {}

    try { recog.start() } catch {}
  }

  // ── Unified engine dispatcher ──────────────────────────────────────────
  function startRecognitionEngine() {
    if (STT_PROVIDER === 'azure')  { startAzureEngine();     return }
    if (STT_PROVIDER === 'elevenlabs') { startGoogleEngine();    return }
    startWebSpeechEngine()
  }

  // ── Pause / resume (called while Camille speaks) ───────────────────────
  function stopInterimRecognition() {
    if (interimRecogRef.current) {
      interimRecogRef.current.onend = null
      interimRecogRef.current.onerror = null
      try { interimRecogRef.current.stop() } catch {}
      interimRecogRef.current = null
    }
  }

  function pauseRecognition() {
    if (STT_PROVIDER === 'azure' && azureRecogRef.current) {
      azureRecogRef.current.stopContinuousRecognitionAsync(
        () => { azureRecogRef.current = null },
        () => { azureRecogRef.current = null },
      )
    } else if (STT_PROVIDER === 'elevenlabs' && mediaRecorderRef.current) {
      try { mediaRecorderRef.current.stop() } catch {}
      mediaRecorderRef.current = null
      mediaChunksRef.current   = []
      stopInterimRecognition()
    } else if (recognitionRef.current) {
      recognitionRef.current.onend = null
      try { recognitionRef.current.stop() } catch {}
      recognitionRef.current = null
    }
    accTranscriptRef.current = ''
    setInterimText('')
    setListening(false)
  }

  function stopMic() {
    if (STT_PROVIDER === 'azure' && azureRecogRef.current) {
      azureRecogRef.current.stopContinuousRecognitionAsync(
        () => { azureRecogRef.current = null },
        () => { azureRecogRef.current = null },
      )
    } else if (STT_PROVIDER === 'elevenlabs' && mediaRecorderRef.current) {
      try { mediaRecorderRef.current.stop() } catch {}
      mediaRecorderRef.current = null
      mediaChunksRef.current   = []
      stopInterimRecognition()
    } else if (recognitionRef.current) {
      recognitionRef.current.onend = null
      try { recognitionRef.current.stop() } catch {}
      recognitionRef.current = null
    }
    stopRmsAnalysis()
    clearAccumulatedSpeech()
    consecutiveSttErrors.current = 0
    setSttUnavailable(false)
    userMicOnRef.current = false
    setListening(false)
    setInterimText('')
    setMicLevel(0)
  }

  function resumeRecognitionOnly() {
    if (!userMicOnRef.current || !streamRef.current || isProcessingRef.current) return
    accTranscriptRef.current = ''
    startRecognitionEngine()
  }

  async function handleMic() {
    if (isSpeakingRef.current) {
      stopAudio()
      isProcessingRef.current = false
      return
    }
    if (isListeningRef.current) { stopMic(); return }

    // Web Speech API availability check (only for webspeech provider)
    if (STT_PROVIDER === 'webspeech') {
      const SR = typeof window !== 'undefined'
        ? ((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition)
        : null
      if (!SR) {
        onError(micErrorMessage('unsupported'))
        return
      }
    }

    if (streamRef.current) stopRmsAnalysis()

    let stream: MediaStream
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        onError(micErrorMessage('unsupported'))
        return
      }
      stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false })
      streamRef.current = stream
    } catch {
      onError(micErrorMessage('permission'))
      return
    }

    userMicOnRef.current = true
    startRmsAnalysis(stream)
    startRecognitionEngine()
  }

  function cleanup() {
    if (STT_PROVIDER === 'azure') {
      azureRecogRef.current?.stopContinuousRecognitionAsync(() => {}, () => {})
      azureRecogRef.current = null
    } else if (STT_PROVIDER === 'elevenlabs') {
      try { mediaRecorderRef.current?.stop() } catch {}
      mediaRecorderRef.current = null
      stopInterimRecognition()
    } else {
      recognitionRef.current?.abort()
    }
    stopRmsAnalysis()
    clearAccumulatedSpeech()
  }

  return {
    isListening,
    isListeningRef,
    vadActive,
    micLevel,
    interimText,
    sttUnavailable,
    userMicOnRef,
    handleMic,
    stopMic,
    pauseRecognition,
    resumeRecognitionOnly,
    clearAccumulatedSpeech,
    stopRmsAnalysis,
    cleanup,
  }
}
