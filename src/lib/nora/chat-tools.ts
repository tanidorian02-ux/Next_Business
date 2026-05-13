const JOURS_NL = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag']
const MAANDEN_NL = [
  'januari', 'februari', 'maart', 'april', 'mei', 'juni',
  'juli', 'augustus', 'september', 'oktober', 'november', 'december',
]

export const TOOLS = [
  {
    type: 'function',
    function: {
      name: 'simuler_contact_venue',
      description:
        'Simuleert een contactmoment voor zaalverhuur bij NEXUS. ' +
        'Roep deze tool op wanneer iemand een zaal wil reserveren of een evenement wil organiseren bij NEXUS. ' +
        'Stel 2 terugbelafspraken of reservatiemomenten voor met Esther.',
      parameters: {
        type: 'object',
        properties: {
          type_evenement: {
            type: 'string',
            description: "Type evenement (bv. 'netwerkevent', 'personeelsfeest', 'productlancering', 'vergadering')",
          },
          aantal_personen: {
            type: 'string',
            description: "Geschat aantal personen (bv. '50', '200', '800'). Facultatief.",
          },
        },
        required: ['type_evenement'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'simuler_interesse_dd2_connect',
      description:
        'Verwerkt een interesse-aanvraag voor het NEXUS Connect partnerschap. ' +
        'Roep op wanneer iemand lid wil worden van NEXUS Connect of meer info vraagt over het partnerschap. ' +
        'Geef de volgende stap: /info-partner bekijken, formulier invullen + terugbelafspraak.',
      parameters: {
        type: 'object',
        properties: {
          bedrijfsnaam: {
            type: 'string',
            description: "Naam van het bedrijf. Facultatief.",
          },
        },
        required: [],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'guider_demande_dd2',
      description:
        'Geeft de juiste NEXUS sitepagina en volgende stap voor veelvoorkomende bezoekersvragen. ' +
        'Gebruik voor partner worden, zaal huren, event organiseren, NEXUS Media, events, partners of contact met Esther.',
      parameters: {
        type: 'object',
        properties: {
          intentie: {
            type: 'string',
            enum: ['partner_worden', 'zaal_huren', 'event_organiseren', 'media', 'events', 'partners', 'contact', 'onbekend'],
            description: 'De belangrijkste intentie van de bezoeker.',
          },
        },
        required: ['intentie'],
      },
    },
  },
]

function getCreneaux(): { dag: string; datum: string; uur: string }[] {
  const UREN = [9, 10, 11, 14, 15, 16]
  const now = new Date()
  const creneaux: { dag: string; datum: string; uur: string }[] = []
  let offset = 1
  while (creneaux.length < 2 && offset <= 10) {
    const d = new Date(now)
    d.setDate(d.getDate() + offset)
    const dow = d.getDay()
    if (dow !== 0 && dow !== 6) {
      const uur = UREN[Math.floor(Math.random() * UREN.length)]
      creneaux.push({
        dag:   JOURS_NL[dow],
        datum: `${d.getDate()} ${MAANDEN_NL[d.getMonth()]} ${d.getFullYear()}`,
        uur:   `${uur}u00`,
      })
    }
    offset++
  }
  return creneaux
}

function executerContactVenue(args: { type_evenement: string; aantal_personen?: string }): string {
  return JSON.stringify({
    status: 'contactmoment_ingepland',
    type_evenement: args.type_evenement,
    aantal_personen: args.aantal_personen ?? 'niet opgegeven',
    contactpersoon: 'Esther',
    email: 'contact@nexus-partners.be',
    telefoon: '+32 496 73 21 95',
    pagina: '/nexus-venue',
    creneaux: getCreneaux(),
    boodschap: 'Esther neemt contact met u op om de details van uw evenement te bespreken. Meer info staat op /nexus-venue.',
  })
}

function executerInteresseNEXUSConnect(args: { bedrijfsnaam?: string }): string {
  return JSON.stringify({
    status: 'interesse_geregistreerd',
    bedrijfsnaam: args.bedrijfsnaam ?? 'niet opgegeven',
    pagina: '/info-partner',
    volgende_stap: 'Bekijk de pagina Partner worden via /info-partner en vul daarna het partnerformulier in.',
    terugbelafspraken: getCreneaux(),
    contactpersoon: 'Esther',
    email: 'contact@nexus-partners.be',
    telefoon: '+32 496 73 21 95',
    boodschap: 'Het NEXUS team neemt spoedig contact op na het invullen van het formulier.',
  })
}

function executerGids(args: { intentie?: string }): string {
  const gids: Record<string, { pagina: string; titel: string; volgende_stap: string; contact?: string }> = {
    partner_worden: {
      pagina: '/info-partner',
      titel: 'Partner worden',
      volgende_stap: 'Bekijk de partnerinformatie en vul daarna het formulier in. Esther kan u vervolgens verder begeleiden.',
      contact: 'contact@nexus-partners.be',
    },
    zaal_huren: {
      pagina: '/nexus-venue',
      titel: 'NEXUS Venue',
      volgende_stap: 'Bekijk de zalen en geef daarna het type event en het verwachte aantal personen door.',
      contact: 'contact@nexus-partners.be',
    },
    event_organiseren: {
      pagina: '/nexus-venue',
      titel: 'Event organiseren bij NEXUS',
      volgende_stap: 'Start bij NEXUS Venue en bespreek daarna datum, zaal, aantal personen en catering met Esther.',
      contact: 'contact@nexus-partners.be',
    },
    media: {
      pagina: '/nexus-media',
      titel: 'NEXUS Media',
      volgende_stap: 'Bekijk de media-diensten en neem contact op voor video, fotografie, branding, webdesign of eventproductie.',
      contact: 'contact@nexus-partners.be',
    },
    events: {
      pagina: '/kalender',
      titel: 'Kalender',
      volgende_stap: 'Bekijk de aankomende evenementen in de kalender.',
    },
    partners: {
      pagina: '/partners',
      titel: 'Partners',
      volgende_stap: 'Bekijk het partneroverzicht om de NEXUS community beter te leren kennen.',
    },
    contact: {
      pagina: '/contact',
      titel: 'Contact',
      volgende_stap: 'Neem contact op met Esther voor een concreet antwoord of afspraak.',
      contact: 'contact@nexus-partners.be | +32 496 73 21 95',
    },
    onbekend: {
      pagina: '/contact',
      titel: 'Contact',
      volgende_stap: 'Als Nora dit niet met zekerheid kan bevestigen, verwijst ze best door naar Esther.',
      contact: 'contact@nexus-partners.be',
    },
  }

  const key = args.intentie && gids[args.intentie] ? args.intentie : 'onbekend'
  return JSON.stringify({
    status: 'volgende_stap_gevonden',
    intentie: key,
    ...gids[key],
  })
}

export function executerOutil(nom: string, argumentsStr: string): string {
  try {
    const args = JSON.parse(argumentsStr)
    switch (nom) {
      case 'simuler_contact_venue':       return executerContactVenue(args)
      case 'simuler_interesse_dd2_connect': return executerInteresseNEXUSConnect(args)
      case 'guider_demande_dd2':          return executerGids(args)
      default: return JSON.stringify({ error: `Onbekende tool: ${nom}` })
    }
  } catch (err) {
    return JSON.stringify({ error: 'Uitvoerfout tool', detail: String(err) })
  }
}
