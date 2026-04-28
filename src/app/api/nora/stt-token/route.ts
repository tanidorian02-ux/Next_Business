import { NextResponse } from 'next/server'

export async function GET() {
  const key    = process.env.AZURE_SPEECH_KEY
  const region = process.env.AZURE_SPEECH_REGION

  if (!key || !region) {
    return NextResponse.json({ error: 'Azure Speech non configuré' }, { status: 500 })
  }

  const res = await fetch(
    `https://${region}.api.cognitive.microsoft.com/sts/v1.0/issueToken`,
    { method: 'POST', headers: { 'Ocp-Apim-Subscription-Key': key } },
  )

  if (!res.ok) {
    return NextResponse.json({ error: 'Échec récupération token Azure' }, { status: 502 })
  }

  const token = await res.text()
  return NextResponse.json({ token, region })
}
