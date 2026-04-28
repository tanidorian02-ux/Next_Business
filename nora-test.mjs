/**
 * Nora DD2 — Test automatique 25 questions NL
 * Lance : node nora-test.mjs
 * Prérequis : site DD2 en dev sur localhost:5000
 */

const BASE = 'http://localhost:5000'

// ── 25 questions NL ───────────────────────────────────────────────────────────
const QUESTIONS = [
  // Identité & contact
  { cat: 'Identité',    q: 'Wat is DD2 precies?' },
  { cat: 'Contact',     q: 'Hoe kan ik DD2 contacteren?' },
  { cat: 'Contact',     q: 'Wat is het telefoonnummer van DD2?' },
  { cat: 'Contact',     q: 'Wanneer is DD2 bereikbaar?' },
  { cat: 'Locatie',     q: 'Waar is DD2 gevestigd?' },

  // DD2 Connect
  { cat: 'Connect',     q: 'Wat is DD2 Connect?' },
  { cat: 'Connect',     q: 'Hoeveel kost het DD2 Connect partnerschap per jaar?' },
  { cat: 'Connect',     q: 'Wat zijn de voordelen van DD2 Connect?' },
  { cat: 'Connect',     q: 'Hoeveel evenementen zijn inbegrepen in het partnerschap?' },
  { cat: 'Connect',     q: 'Hoe schrijf ik me in als DD2 Connect partner?' },

  // DD2 Venue
  { cat: 'Venue',       q: 'Ik wil een evenement organiseren bij DD2, hoe doe ik dat?' },
  { cat: 'Venue',       q: 'Hoeveel personen passen er in de Main Room?' },
  { cat: 'Venue',       q: 'Welke zalen of ruimtes zijn beschikbaar bij DD2?' },
  { cat: 'Venue',       q: 'Kan ik een privé dining organiseren bij DD2?' },
  { cat: 'Venue',       q: 'Is catering inbegrepen bij de zaalverhuur?' },
  { cat: 'Venue',       q: 'Is er parkeergelegenheid bij DD2?' },
  { cat: 'Venue',       q: 'Is er gratis wifi bij DD2?' },

  // DD2 Media
  { cat: 'Media',       q: 'Wat doet DD2 Media?' },
  { cat: 'Media',       q: 'Kan DD2 een promotievideo voor mijn bedrijf maken?' },
  { cat: 'Media',       q: 'Maakt DD2 ook websites?' },

  // Evenementen
  { cat: 'Events',      q: 'Welke evenementen staan er binnenkort op het programma bij DD2?' },
  { cat: 'Events',      q: 'Wat is het DD2 Café?' },
  { cat: 'Events',      q: 'Wat is DD2 On Tour?' },

  // Partners
  { cat: 'Partners',    q: 'Welke sectoren zijn vertegenwoordigd bij de DD2 partners?' },
  { cat: 'Partners',    q: 'Hoeveel partners heeft DD2 Connect?' },
]

// ── TTS analyser ──────────────────────────────────────────────────────────────
// Mirrors nettoyerTTS from src/lib/nora/tts-processing.ts (keep in sync)

const CIJFER = { '0':'nul','1':'één','2':'twee','3':'drie','4':'vier','5':'vijf','6':'zes','7':'zeven','8':'acht','9':'negen' }
function lireGroupe(g) { return g.split('').map(c => CIJFER[c] ?? c).join('-') }
function formatTelefoonnummer(num) {
  const n = num.replace(/^\+32[\s./]?/, '0')
  return n.split(/[\s./]+/).filter(Boolean).map(lireGroupe).join(', ')
}

function dutchGetal(n) {
  if (n === 0) return 'nul'
  const ENKELS = ['','één','twee','drie','vier','vijf','zes','zeven','acht','negen',
    'tien','elf','twaalf','dertien','veertien','vijftien','zestien','zeventien','achttien','negentien']
  const TIENTALLEN = ['','','twintig','dertig','veertig','vijftig','zestig','zeventig','tachtig','negentig']
  let result = '', rem = n
  if (rem >= 1000) { const th = Math.floor(rem/1000); result += (th===1?'één':dutchGetal(th))+'duizend'; rem%=1000; if(rem>0&&rem<100) result+='en' }
  if (rem >= 100)  { const h = Math.floor(rem/100);   result += (h===1?'honderd':dutchGetal(h)+'honderd'); rem%=100 }
  if (rem >= 20)   { const t=Math.floor(rem/10),o=rem%10; result += o>0?ENKELS[o]+'en'+TIENTALLEN[t]:TIENTALLEN[t] }
  else if (rem > 0) result += ENKELS[rem]
  return result
}
function bedragNaarWoorden(match) {
  const raw = match.replace('€','').trim()
  const norm = raw.replace(/\.(?=\d{3})/g,'').replace(',','.')
  const amount = parseFloat(norm)
  if (isNaN(amount) || amount > 99999) return match
  const euros = Math.floor(amount), cents = Math.round((amount-euros)*100)
  const w = dutchGetal(euros)
  return cents===0 ? `${w} euro` : `${w} euro en ${dutchGetal(cents)} cent`
}

function simulateTTS(text) {
  return text
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/^#{1,3}\s+/gm, '')
    .replace(/^[-•–]\s+/gm, '')
    .replace(/`[^`]+`/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/€\d[\d.,]*/g, m => bedragNaarWoorden(m))
    .replace(/\b([\w-]+)\.(be|com|org|net|eu)\b/gi, '$1 punt $2')
    .replace(/\+32[\s./]?\d{3}(?:[\s./]\d{2}){3}|\b0\d{1,3}(?:[\s./]\d{2,3}){2,4}/g, m => formatTelefoonnummer(m))
    .replace(/\s+/g, ' ')
    .trim()
}

// Détection de patterns problématiques
function detectIssues(original, ttsText, responseTime) {
  const issues = []

  // Numéros de téléphone encore présents après conversion TTS (régression)
  const phoneResiduel = ttsText.match(/\+32[\s\d]{8,}|\b0\d{3}[\s./]\d{2}[\s./]\d{2}/g)
  if (phoneResiduel) issues.push(`📞 Numéro non converti en TTS : ${phoneResiduel.join(', ')}`)

  // URLs résiduelles
  const urlMatch = ttsText.match(/https?:\/\/\S+/gi)
  if (urlMatch) issues.push(`🔗 URL non traitée : ${urlMatch.join(', ')}`)

  // Prix / montants avec chiffres
  const amounts = ttsText.match(/€[\d.,]+|[\d.,]+\s*euro/gi)
  if (amounts) issues.push(`💶 Montant à vérifier TTS : ${amounts.join(', ')}`)

  // Réponse trop longue (>4 phrases = risque de coupure ElevenLabs)
  const sentences = ttsText.split(/[.!?]+/).filter(s => s.trim().length > 10)
  if (sentences.length > 4) issues.push(`⚠️  Réponse longue (${sentences.length} phrases) — chunking ElevenLabs`)

  // Latence
  if (responseTime > 4000) issues.push(`🐢 Latence élevée : ${responseTime}ms`)

  // Mélange de langues (français détecté dans réponse NL)
  const frWords = ['vous', 'notre', "c'est", 'pour', 'nous', 'mais', 'votre']
  const frFound = frWords.filter(w => new RegExp(`\\b${w}\\b`, 'i').test(ttsText))
  if (frFound.length >= 2) issues.push(`🇫🇷 Mélange de langue détecté : "${frFound.join(', ')}"`)

  // Sigles/abréviations difficiles à prononcer
  const abbrev = ttsText.match(/\b[A-Z]{2,5}\b/g)
  if (abbrev && abbrev.length > 3) issues.push(`🔤 Sigles à vérifier : ${[...new Set(abbrev)].join(', ')}`)

  // Très courte réponse (Nora n'a peut-être pas compris)
  if (ttsText.length < 40) issues.push(`🔇 Réponse très courte (${ttsText.length} chars) — vérifier la compréhension`)

  return issues
}

// ── Couleurs terminal ─────────────────────────────────────────────────────────
const C = {
  reset:  '\x1b[0m',
  bold:   '\x1b[1m',
  gold:   '\x1b[33m',
  green:  '\x1b[32m',
  red:    '\x1b[31m',
  cyan:   '\x1b[36m',
  gray:   '\x1b[90m',
  white:  '\x1b[97m',
  yellow: '\x1b[93m',
  magenta:'\x1b[35m',
}

function hr(char = '─', len = 72) { return C.gray + char.repeat(len) + C.reset }

// ── Main ──────────────────────────────────────────────────────────────────────
async function sendQuestion(question, langue = 'nl') {
  const start = Date.now()
  try {
    const res = await fetch(`${BASE}/api/nora/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: question, langue, history: [], stream: false }),
    })
    const elapsed = Date.now() - start
    if (!res.ok) {
      const err = await res.text()
      return { ok: false, error: `HTTP ${res.status}: ${err}`, elapsed }
    }
    const data = await res.json()
    return { ok: true, reply: data.reply ?? '', elapsed, usage: data.usage }
  } catch (e) {
    return { ok: false, error: String(e), elapsed: Date.now() - start }
  }
}

async function main() {
  console.clear()
  console.log(hr('═'))
  console.log(`${C.bold}${C.gold}  NORA DD2 — Test automatique 25 questions NL${C.reset}`)
  console.log(`${C.gray}  Endpoint : ${BASE}/api/nora/chat${C.reset}`)
  console.log(`${C.gray}  ${new Date().toLocaleString('nl-BE')}${C.reset}`)
  console.log(hr('═'))
  console.log()

  const results = []
  let passCount = 0
  let warnCount = 0
  let failCount = 0

  for (let i = 0; i < QUESTIONS.length; i++) {
    const { cat, q } = QUESTIONS[i]
    const num = String(i + 1).padStart(2, '0')

    process.stdout.write(`${C.gray}[${num}/25]${C.reset} ${C.cyan}${cat.padEnd(10)}${C.reset} ${q.slice(0, 55)}...`)

    const result = await sendQuestion(q)

    if (!result.ok) {
      console.log(` ${C.red}✗ FAIL${C.reset}`)
      console.log(`  ${C.red}→ ${result.error}${C.reset}`)
      failCount++
      results.push({ ...QUESTIONS[i], ...result, issues: [], ttsText: '' })
      continue
    }

    const ttsText = simulateTTS(result.reply)
    const issues  = detectIssues(result.reply, ttsText, result.elapsed)

    if (issues.length === 0) {
      console.log(` ${C.green}✓ OK${C.reset} ${C.gray}(${result.elapsed}ms)${C.reset}`)
      passCount++
    } else {
      console.log(` ${C.yellow}⚠ WARN${C.reset} ${C.gray}(${result.elapsed}ms, ${issues.length} issues)${C.reset}`)
      warnCount++
    }

    // Afficher la réponse et les issues
    const lines = result.reply.match(/.{1,90}/g) ?? [result.reply]
    lines.forEach((l, li) => {
      const prefix = li === 0 ? `  ${C.gold}Réponse :${C.reset} ` : '            '
      console.log(`${prefix}${C.white}${l}${C.reset}`)
    })

    if (issues.length > 0) {
      issues.forEach(issue => console.log(`  ${C.yellow}${issue}${C.reset}`))
    }

    // TTS preview si différent
    if (ttsText !== result.reply.replace(/\s+/g, ' ').trim()) {
      const diff = ttsText.slice(0, 120)
      console.log(`  ${C.magenta}TTS→ ${diff}${ttsText.length > 120 ? '...' : ''}${C.reset}`)
    }

    console.log()
    results.push({ ...QUESTIONS[i], ...result, issues, ttsText })

    // Petit délai pour ne pas saturer l'API
    await new Promise(r => setTimeout(r, 300))
  }

  // ── Rapport final ─────────────────────────────────────────────────────────
  console.log(hr('═'))
  console.log(`${C.bold}${C.gold}  RAPPORT FINAL${C.reset}`)
  console.log(hr('─'))

  const times = results.filter(r => r.ok).map(r => r.elapsed)
  const avgMs = Math.round(times.reduce((a, b) => a + b, 0) / times.length)
  const maxMs = Math.max(...times)
  const minMs = Math.min(...times)

  console.log(`  ${C.green}✓ OK    :${C.reset} ${passCount}`)
  console.log(`  ${C.yellow}⚠ WARN  :${C.reset} ${warnCount}`)
  console.log(`  ${C.red}✗ FAIL  :${C.reset} ${failCount}`)
  console.log()
  console.log(`  ${C.cyan}Latence moyenne :${C.reset} ${avgMs}ms   min: ${minMs}ms   max: ${maxMs}ms`)
  console.log()

  // Récap des issues par catégorie
  const allIssues = results.flatMap(r => r.issues.map(iss => ({ cat: r.cat, q: r.q, iss })))
  if (allIssues.length > 0) {
    console.log(`${C.bold}  Issues détectées :${C.reset}`)
    allIssues.forEach(({ cat, q, iss }) => {
      console.log(`  ${C.gray}[${cat}]${C.reset} ${q.slice(0, 45).padEnd(45)} ${C.yellow}${iss}${C.reset}`)
    })
  } else {
    console.log(`  ${C.green}${C.bold}Aucune issue détectée — Nora est prête !${C.reset}`)
  }

  // Questions avec réponses courtes / hors sujet
  const short = results.filter(r => r.ok && r.reply.length < 80)
  if (short.length > 0) {
    console.log()
    console.log(`${C.bold}  Réponses courtes à vérifier :${C.reset}`)
    short.forEach(r => console.log(`  ${C.gray}→${C.reset} "${r.q}" ${C.gray}(${r.reply.length} chars)${C.reset}`))
  }

  // Top 3 questions les plus lentes
  const slow = [...results].filter(r => r.ok).sort((a, b) => b.elapsed - a.elapsed).slice(0, 3)
  console.log()
  console.log(`${C.bold}  Top 3 questions les plus lentes :${C.reset}`)
  slow.forEach(r => console.log(`  ${C.gray}${r.elapsed}ms${C.reset} → "${r.q.slice(0, 60)}"`))

  console.log()
  console.log(hr('═'))
  console.log()
}

main().catch(e => {
  console.error('Erreur fatale:', e)
  process.exit(1)
})
