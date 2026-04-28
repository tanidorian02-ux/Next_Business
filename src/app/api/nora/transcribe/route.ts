import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const key = process.env.GOOGLE_SPEECH_KEY
  if (!key) {
    return NextResponse.json({ error: 'Google Speech non configuré' }, { status: 500 })
  }

  const formData = await req.formData()
  const audio    = formData.get('audio') as Blob | null
  const lang     = (formData.get('lang') as string | null) ?? 'nl-BE'

  if (!audio) {
    return NextResponse.json({ error: 'Aucun audio reçu' }, { status: 400 })
  }

  const arrayBuffer = await audio.arrayBuffer()
  const base64Audio = Buffer.from(arrayBuffer).toString('base64')

  const body = {
    config: {
      encoding: 'WEBM_OPUS',
      sampleRateHertz: 48000,
      languageCode: lang,
      model: 'latest_long',
      enableAutomaticPunctuation: true,
      useEnhanced: true,
    },
    audio: { content: base64Audio },
  }

  const res = await fetch(
    `https://speech.googleapis.com/v1/speech:recognize?key=${key}`,
    { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) },
  )

  if (!res.ok) {
    const err = await res.text()
    return NextResponse.json({ error: err }, { status: 502 })
  }

  const data       = await res.json()
  const transcript = (data.results?.[0]?.alternatives?.[0]?.transcript as string) ?? ''
  return NextResponse.json({ transcript })
}
