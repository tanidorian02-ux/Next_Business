function lireGroupe(g: string): string {
  const CIJFER: Record<string, string> = {
    '0': 'nul', '1': 'één', '2': 'twee', '3': 'drie', '4': 'vier',
    '5': 'vijf', '6': 'zes', '7': 'zeven', '8': 'acht', '9': 'negen',
  }
  return g.split('').map(c => CIJFER[c] ?? c).join('-')
}

function formatTelefoonnummer(num: string): string {
  // +32 496 73 21 95 → normalise to 0496 73 21 95 before spelling digits
  const normalise = num.replace(/^\+32[\s./]?/, '0')
  const groupes   = normalise.split(/[\s./]+/).filter(Boolean)
  return groupes.map(lireGroupe).join(', ')
}

function dutchGetal(n: number): string {
  if (n === 0) return 'nul'
  const ENKELS = ['', 'één', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven', 'acht', 'negen',
    'tien', 'elf', 'twaalf', 'dertien', 'veertien', 'vijftien', 'zestien', 'zeventien', 'achttien', 'negentien']
  const TIENTALLEN = ['', '', 'twintig', 'dertig', 'veertig', 'vijftig', 'zestig', 'zeventig', 'tachtig', 'negentig']
  let result = ''
  let rem = n
  if (rem >= 1000) {
    const th = Math.floor(rem / 1000)
    result += (th === 1 ? 'één' : dutchGetal(th)) + 'duizend'
    rem %= 1000
    if (rem > 0 && rem < 100) result += 'en'
  }
  if (rem >= 100) {
    const h = Math.floor(rem / 100)
    result += (h === 1 ? 'honderd' : dutchGetal(h) + 'honderd')
    rem %= 100
  }
  if (rem >= 20) {
    const t = Math.floor(rem / 10)
    const o = rem % 10
    result += o > 0 ? ENKELS[o] + 'en' + TIENTALLEN[t] : TIENTALLEN[t]
  } else if (rem > 0) {
    result += ENKELS[rem]
  }
  return result
}

function bedragNaarWoorden(match: string): string {
  // Belgian format: €4.000,00 — dot = thousands sep, comma = decimal sep
  const raw = match.replace('€', '').trim()
  const normalised = raw.replace(/\.(?=\d{3})/g, '').replace(',', '.')
  const amount = parseFloat(normalised)
  if (isNaN(amount) || amount > 99999) return match
  const euros = Math.floor(amount)
  const cents = Math.round((amount - euros) * 100)
  const w = dutchGetal(euros)
  return cents === 0 ? `${w} euro` : `${w} euro en ${dutchGetal(cents)} cent`
}

export function nettoyerTTS(texte: string): string {
  return texte
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/^#{1,3}\s+/gm, '')
    .replace(/^[-•–]\s+/gm, '')
    .replace(/`[^`]+`/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/€\d[\d.,]*/g, m => bedragNaarWoorden(m))
    .replace(/\b([\w-]+)\.(be|com|org|net|eu)\b/gi, '$1 punt $2')
    // Match +32 496 73 21 95 (no leading 0 after country code) and 0496 73 21 95
    .replace(/\+32[\s./]?\d{3}(?:[\s./]\d{2}){3}|\b0\d{1,3}(?:[\s./]\d{2,3}){2,4}/g, m => formatTelefoonnummer(m))
    .replace(/\s+/g, ' ')
    .trim()
}

// No-op for non-French languages — kept for API compatibility with speak/route.ts
export function belgiciserNombres(texte: string): string {
  return texte
}

export function decoupeEnPhrases(texte: string): string[] {
  return texte
    .split(/(?<=[.!?])\s+(?=[A-ZÀ-ÙÂÊÎÔÛÄËÏÖÜa-z])|(?<=;)\s+/)
    .map(s => s.trim())
    .filter(s => s.length > 0)
}
