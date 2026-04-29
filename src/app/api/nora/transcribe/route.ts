import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const key = process.env.ELEVENLABS_API_KEY
  if (!key) {
    return NextResponse.json({ error: 'ElevenLabs API key niet geconfigureerd' }, { status: 500 })
  }

  const formData = await req.formData()
  const audio    = formData.get('audio') as Blob | null
  const lang     = (formData.get('lang') as string | null) ?? 'nl-BE'

  if (!audio) {
    return NextResponse.json({ error: 'Geen audio ontvangen' }, { status: 400 })
  }

  // ElevenLabs Scribe uses ISO 639-1 codes ("nl", "en"), strip the region part
  const langCode = lang.split('-')[0]

  const body = new FormData()
  body.append('file', audio, 'audio.webm')
  body.append('model_id', 'scribe_v1')
  body.append('language_code', langCode)

  const res = await fetch('https://api.elevenlabs.io/v1/speech-to-text', {
    method: 'POST',
    headers: { 'xi-api-key': key },
    body,
  })

  if (!res.ok) {
    const err = await res.text()
    return NextResponse.json({ error: err }, { status: 502 })
  }

  const data       = await res.json()
  const transcript = (data.text as string) ?? ''
  return NextResponse.json({ transcript })
}
