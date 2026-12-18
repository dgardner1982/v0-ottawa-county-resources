import { generateText } from 'ai'
import { NextResponse } from 'next/server'
import { z } from 'zod'

const messageSchema = z.object({
  role: z.enum(['user', 'assistant']),
  content: z.string().trim().min(1).max(500),
})

const requestSchema = z.object({ messages: z.array(messageSchema).min(1).max(8) })

const guidePages = [
  { label: 'Housing resources', href: '/?category=Housing#resources', summary: 'Housing assistance, shelter, homelessness support, rent help, affordable housing, and recovery housing in Ottawa County.', aliases: ['housing', 'shelter', 'homeless', 'homelessness', 'rent help', 'rental assistance', 'eviction', 'affordable housing', 'housing assistance', 'place to stay', 'emergency shelter', 'home'] },
  { label: 'Resource directory', href: '/#resources', summary: 'Search the full directory by keyword or browse categories including mental health, substance recovery, food, housing, health care, dental, domestic violence, employment, transportation, financial resources, naloxone, and more.' },
  { label: 'Medication-assisted treatment resources', href: '/mat-resources', summary: 'Information about medication-assisted treatment and providers.' },
  { label: 'Support groups', href: '/support-groups', summary: 'Community support group information.' },
  { label: 'Education and substance information', href: '/education', summary: 'Educational content about substances and substance use.' },
  { label: 'Naloxone locations', href: '/naloxone-locations', summary: 'Find locations that provide naloxone.' },
  { label: 'Domestic violence resources', href: '/domestic-violence-resources', summary: 'Support and services for domestic violence.' },
  { label: 'Double Up Food Bucks', href: '/double-up-food-bucks', summary: 'Information about the Double Up Food Bucks program.' },
  { label: 'Events calendar', href: '/calendar', summary: 'Community events and calendar submissions.' },
  { label: 'Get involved', href: '/get-involved', summary: 'Ways to participate in prevention and recovery efforts.' },
  { label: 'Medical disclaimer', href: '/medical-disclaimer', summary: 'Limits and intended use of the site’s health information.' },
]

const recoveryTopicLinks = [
  { label: 'Substance Recovery resources', href: '/?category=Substance%20Recovery#resources' },
  { label: 'Recovery support groups', href: '/support-groups' },
  { label: 'Medication-assisted treatment resources', href: '/mat-resources' },
  { label: 'Substance education and harm reduction', href: '/education' },
  { label: 'Recovery Alliance', href: '/get-involved/recovery-alliance' },
  { label: 'Recovery and wellness events', href: '/calendar' },
  { label: 'Recovery housing resources', href: '/?category=Housing#resources' },
]

const harmReductionTopicLinks = [
  { label: 'Harm Reduction resources', href: '/?category=Harm%20Reduction#resources' },
  { label: 'Harm reduction education', href: '/education' },
  { label: 'Naloxone locations', href: '/naloxone-locations' },
  { label: 'Substance Recovery resources', href: '/?category=Substance%20Recovery#resources' },
]

const resourceCategories = [
  { label: 'Mental Health', href: '/?category=Mental%20Health#resources', aliases: ['mental health', 'behavioral health', 'counseling', 'therapy', 'psychiatric', 'emotional support', 'anxiety', 'depression', 'health'] },
  { label: 'Housing', href: '/?category=Housing#resources', aliases: ['housing', 'shelter', 'homeless', 'homelessness', 'rent help', 'rental assistance', 'eviction', 'affordable housing', 'housing assistance', 'place to stay'] },
  { label: 'Health Care', href: '/?category=Health%20Care#resources', aliases: ['health care', 'healthcare', 'medical care', 'doctor', 'clinic', 'medical services', 'health'] },
  { label: 'Dental', href: '/?category=Dental#resources', aliases: ['dental', 'dentist', 'teeth'] },
  { label: 'Food', href: '/?category=Food#resources', aliases: ['food', 'food assistance', 'food pantry', 'food bank', 'food banks', 'groceries', 'meal', 'eat', 'hungry', 'hunger', 'need food'] },
  { label: 'Substance Recovery', href: '/?category=Substance%20Recovery#resources', aliases: ['substance recovery', 'addiction recovery', 'recovery support', 'substance use treatment'] },
  { label: 'Medicated Assisted Treatment', href: '/?category=Medicated%20Assisted%20Treatment#resources', aliases: ['medication assisted treatment', 'medicated assisted treatment', 'mat', 'suboxone treatment', 'methadone treatment'] },
  { label: 'Overdose Prevention/Free Naloxone(Narcan)', href: '/?category=Overdose%20Prevention%2FFree%20Naloxone%28Narcan%29#resources', aliases: ['naloxone', 'narcan', 'overdose prevention', 'overdose reversal'] },
  { label: 'Harm Reduction', href: '/?category=Harm%20Reduction#resources', aliases: ['harm reduction', 'safer use', 'needle exchange', 'syringe services'] },
  { label: 'Domestic Violence', href: '/?category=Domestic%20Violence#resources', aliases: ['domestic violence', 'abuse', 'safety from partner', 'intimate partner violence'] },
  { label: 'Employment', href: '/?category=Employment#resources', aliases: ['employment', 'job', 'jobs', 'work'] },
  { label: 'Legal', href: '/?category=Legal#resources', aliases: ['legal', 'lawyer', 'legal aid'] },
  { label: 'Clothing and Furniture', href: '/?category=Clothing%20and%20Furniture#resources', aliases: ['clothing', 'furniture'] },
  { label: 'Government Services', href: '/?category=Government%20Services#resources', aliases: ['government services', 'public benefits', 'social services'] },
  { label: 'Parenting/Youth', href: '/?category=Parenting%2FYouth#resources', aliases: ['parenting', 'youth', 'teen', 'children'] },
  { label: 'Prenatal/Maternal', href: '/?category=Prenatal%2FMaternal#resources', aliases: ['prenatal', 'maternal', 'pregnancy', 'pregnant'] },
  { label: 'Seniors', href: '/?category=Seniors#resources', aliases: ['senior', 'seniors', 'older adult', 'elderly'] },
]

const substanceSlugs = [
  '2c-b', '7-hydroxymitragynine', 'adderall', 'alcohol', 'alkyl-nitrites', 'alprazolam',
  '1-4-butanediol', 'anabolic-steroids', 'baclofen', 'barbiturates', 'bromazolam', 'carfentanil', 'carisoprodol', 'clonazepam', 'clonazolam', 'cocaine',
  'codeine', 'crack-cocaine', 'cyclobenzaprine', 'cyclorphine', 'dexmethylphenidate', 'dextromethorphan', 'diazepam', 'diphenhydramine', 'dmt',
  'duster', 'eszopiclone', 'etizolam', 'fentanyl', 'flualprazolam', 'flubromazepam', 'gabapentin', 'gbl', 'ghb', 'hemp-derived-cannabinoids', 'heroin', 'hydrocodone',
  'hydromorphone', 'kava', 'ketamine', 'kratom', 'lsd', 'mdma', 'medetomidine', 'meperidine',
  'mescaline', 'methadone', 'methamphetamine', 'modafinil', 'morphine', 'nicotine', 'nitazine',
  'nitrous-oxide', 'oxycodone', 'oxymorphone', 'parafluorofentanyl', 'pcp', 'phenibut', 'pregabalin',
  'psilocybin', 'ritalin', 'salvia', 'solvents-aerosols', 'suboxone', 'synthetic-cannabinoids',
  '5-meo-dmt', 'amanita-muscaria', 'ayahuasca', 'blue-lotus', 'caffeine', 'datura', 'ephedrine', 'ibogaine', 'kanna', 'khat', 'loperamide', 'mda', 'mgm-15', 'nbome', 'phentermine', 'promethazine', 'propylhexedrine', 'sarms',
  'synthetic-cathinones', 'tapentadol', 'thc', 'tianeptine', 'tramadol', 'vyvanse', 'xylazine', 'zaleplon', 'zolpidem',
]

const substanceNames: Record<string, string> = {
  '2c-b': '2C-B', '7-hydroxymitragynine': '7-Hydroxymitragynine', dmt: 'DMT', ghb: 'GHB',
  lsd: 'LSD', mdma: 'MDMA', pcp: 'PCP', thc: 'THC', gbl: 'GBL', '1-4-butanediol': '1,4-Butanediol',
  '5-meo-dmt': '5-MeO-DMT', mda: 'MDA', 'mgm-15': 'MGM-15', nbome: 'NBOMe', sarms: 'SARMs', ephedrine: 'Ephedrine and Pseudoephedrine',
}

const substanceAliases: Record<string, string[]> = {
  '2c-b': ['2cb'],
  '7-hydroxymitragynine': ['7-oh', '7 oh'],
  alcohol: ['drinking', 'beer', 'wine'],
  alprazolam: ['xanax'],
  'anabolic-steroids': ['steroids', 'anabolic steroids'],
  carisoprodol: ['soma'],
  clonazepam: ['klonopin', 'k-pin', 'k-pins'],
  cyclobenzaprine: ['flexeril', 'amrix', 'flexies'],
  diazepam: ['valium', 'blues'],
  lorazepam: ['ativan'],
  etizolam: ['etilaam', 'sedekopan'],
  clonazolam: ['c-lam'],
  flubromazepam: ['f-pam'],
  gbl: ['gamma-butyrolactone', 'gamma butyrolactone'],
  '1-4-butanediol': ['1,4-butanediol', 'butanediol', '1,4-bdo', 'bdo'],
  eszopiclone: ['lunesta'],
  zaleplon: ['sonata'],
  loperamide: ['imodium', 'poor mans methadone'],
  promethazine: ['phenergan', 'lean', 'purple drank', 'sizzurp'],
  sarms: ['ostarine', 'mk-2866', 'ligandrol', 'lgd-4033', 'rad-140', 'testolone', 'andarine', 'selective androgen receptor modulators'],
  nbome: ['25i-nbome', '25c-nbome', 'n-bomb', 'nbomb'],
  'mgm-15': ['mgm15', 'dihydro-7-hydroxymitragynine'],
  'blue-lotus': ['nymphaea caerulea', 'blue lily'],
  kanna: ['sceletium', 'sceletium tortuosum', 'zembrin'],
  'amanita-muscaria': ['fly agaric', 'amanita'],
  '5-meo-dmt': ['5meo', '5-meo', 'toad', 'bufo'],
  datura: ['jimsonweed', 'angels trumpet', 'brugmansia', 'devils trumpet'],
  propylhexedrine: ['benzedrex'],
  ephedrine: ['pseudoephedrine', 'sudafed', 'bronkaid', 'primatene'],
  phentermine: ['adipex', 'adipex-p', 'lomaira'],
  mda: ['sally', 'sass'],
  khat: ['qat', 'catha edulis'],
  caffeine: ['energy drink', 'energy drinks', 'pre workout'],
  baclofen: ['lioresal', 'gablofen'],
  diphenhydramine: ['benadryl', 'dph', 'unisom', 'zzzquil'],
  cocaine: ['coke'],
  'crack-cocaine': ['crack'],
  dmt: ['dimethyltryptamine'],
  'hemp-derived-cannabinoids': ['delta 8', 'delta-8', 'delta 10', 'delta-10'],
  ketamine: ['special k'],
  lsd: ['acid'],
  mdma: ['molly', 'ecstasy'],
  methamphetamine: ['meth', 'crystal meth', 'ice'],
  'nitrous-oxide': ['whippets', 'laughing gas', 'nitrous'],
  pcp: ['angel dust'],
  psilocybin: ['magic mushrooms', 'shrooms'],
  'solvents-aerosols': ['inhalants', 'huffing', 'aerosols', 'solvents'],
  'synthetic-cannabinoids': ['synthetic cannabis', 'synthetic marijuana', 'synthetic weed', 'spice', 'k2'],
  thc: ['cannabis', 'marijuana', 'weed', 'pot', 'tetrahydrocannabinol'],
}

function normalizeSearchText(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ')
}

function editDistance(left: string, right: string) {
  const row = Array.from({ length: right.length + 1 }, (_, index) => index)
  for (let i = 1; i <= left.length; i++) {
    let diagonal = row[0]
    row[0] = i
    for (let j = 1; j <= right.length; j++) {
      const above = row[j]
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, diagonal + (left[i - 1] === right[j - 1] ? 0 : 1))
      diagonal = above
    }
  }
  return row[right.length]
}

function tokenMatches(queryToken: string, aliasToken: string) {
  if (queryToken === aliasToken || queryToken.includes(aliasToken) || aliasToken.includes(queryToken)) return true
  if (queryToken.length < 4 || aliasToken.length < 4) return false
  return editDistance(queryToken, aliasToken) <= (Math.max(queryToken.length, aliasToken.length) > 7 ? 2 : 1)
}

const substancePages = substanceSlugs.map((slug) => {
  const name = substanceNames[slug] ?? slug.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
  return {
    label: `${name} education page`,
    href: `/drug/${slug}`,
    aliases: [name, slug.replace(/-/g, ' '), ...(substanceAliases[slug] ?? [])],
  }
})

function matchesReorderedAlias(query: string, alias: string) {
  const queryTokens = normalizeSearchText(query).split(' ')
  const aliasTokens = normalizeSearchText(alias).split(' ')
  return aliasTokens.every((aliasToken) => queryTokens.some((queryToken) =>
    queryToken === aliasToken || (queryToken.length >= 4 && aliasToken.length >= 4 && tokenMatches(queryToken, aliasToken))
  ))
}

function matchesTopic(query: string, aliases: string[]) {
  const normalizedQuery = normalizeSearchText(query)
  return aliases.some((alias) => {
    const normalizedAlias = normalizeSearchText(alias)
    return ` ${normalizedQuery} `.includes(` ${normalizedAlias} `) || matchesReorderedAlias(normalizedQuery, normalizedAlias)
  })
}

function findCategoryMatches(query: string) {
  const matches = resourceCategories.flatMap((category) => {
    const matchingAliases = category.aliases
      .filter((alias) => matchesTopic(query, [alias]))
      .map(normalizeSearchText)
    const score = matchingAliases.reduce((longest, alias) => Math.max(longest, alias.length), 0)
    return score ? [{ category, score }] : []
  }).sort((a, b) => b.score - a.score)

  if (!matches.length) return []
  const bestScore = matches[0].score
  return matches.filter(({ score }) => score === bestScore).slice(0, 3).map(({ category }) => ({ label: category.label, href: category.href }))
}

function findRelevantLinks(query: string) {
  const normalizedQuery = normalizeSearchText(query)
  const categoryMatches = findCategoryMatches(query)
  if (categoryMatches.length) return categoryMatches

  const paddedQuery = ` ${normalizedQuery} `
  const substanceMatches = substancePages.map((page) => {
    const score = page.aliases
      .map((alias) => normalizeSearchText(alias))
      .filter((alias) => paddedQuery.includes(` ${alias} `))
      .reduce((longest, alias) => Math.max(longest, alias.length), 0)
    return { page, score }
  }).filter(({ score }) => score > 0)

  if (substanceMatches.length) {
    const highestScore = Math.max(...substanceMatches.map(({ score }) => score))
    return substanceMatches
      .filter(({ score }) => score === highestScore)
      .map(({ page }) => ({ label: page.label, href: page.href }))
      .slice(0, 3)
  }

  const stopWords = new Set(['about', 'can', 'do', 'find', 'for', 'get', 'help', 'how', 'i', 'is', 'me', 'need', 'please', 'site', 'the', 'there', 'to', 'what', 'where', 'with', 'you'])
  const words = (normalizedQuery.match(/[a-z0-9]+/g) ?? []).filter((word) => word.length > 2 && !stopWords.has(word))
  const matched = guidePages.map((page) => {
    const aliases = [...((page as { aliases?: string[] }).aliases ?? []), page.label, page.summary, page.href]
      .map(normalizeSearchText)
    const aliasTokens = aliases.flatMap((alias) => alias.split(' ')).filter((token) => token.length > 2)
    const exactPhrase = aliases.some((alias) => alias.length > 3 && normalizedQuery.includes(alias))
    const score = words.reduce((total, word) => total + (aliasTokens.some((token) => tokenMatches(word, token)) ? 1 : 0), 0)
    return { page, score: score + (exactPhrase ? 3 : 0) }
  }).filter(({ score }) => score > 0).sort((a, b) => b.score - a.score).slice(0, 3)

  return (matched.length ? matched : [{ page: guidePages[1], score: 0 }]).map(({ page }) => ({ label: page.label, href: page.href }))
}

type GuideLink = { label: string; href: string }
type GuideReply = { answer: string; links: GuideLink[] }

const categoryDescriptions: Record<string, string> = {
  'Mental Health': 'counseling, therapy, psychiatric care, crisis support, stress, anxiety, depression, grief, trauma',
  Housing: 'shelter, homelessness, rent or utility help, eviction or being kicked out, affordable or recovery housing, nowhere to sleep',
  'Health Care': 'doctors, clinics, primary care, insurance, medical services, checkups, sick or injured',
  Dental: 'dentists, tooth pain, dental clinics, dentures',
  Food: 'food pantries, meals, groceries, hunger, SNAP or food assistance, feeding a family',
  'Substance Recovery': 'treatment programs, rehab, detox, sober living, quitting alcohol or drugs, supporting a loved one in recovery',
  'Medicated Assisted Treatment': 'suboxone, methadone, vivitrol, medication to treat opioid or alcohol use',
  'Overdose Prevention/Free Naloxone(Narcan)': 'free Narcan, overdose reversal kits, how to prevent overdose',
  'Harm Reduction': 'safer use supplies, syringe services, fentanyl test strips, staying safer if someone is still using',
  'Domestic Violence': 'abuse, an unsafe partner or home, safety planning, shelters for survivors, protection orders',
  Employment: 'finding a job, resume help, job training, work after incarceration, unemployment',
  Legal: 'lawyers, legal aid, court, records, expungement, custody, tenant rights',
  'Clothing and Furniture': 'free or low-cost clothes, furniture, household items, diapers',
  'Government Services': 'public benefits, Medicaid, ID or documents, social services, assistance applications',
  'Parenting/Youth': 'parenting support, child care, teens, kids, school-age programs, family help',
  'Prenatal/Maternal': 'pregnancy, prenatal care, new moms, postpartum, WIC',
  Seniors: 'older adults, elder care, aging, senior programs',
}

const extraPages = [
  { label: 'Recovery Alliance', href: '/get-involved/recovery-alliance', summary: 'Local recovery community group and how to join or volunteer.' },
]

const destinations = [
  ...guidePages.map(({ label, href, summary }) => ({ label, href, description: summary })),
  ...extraPages.map(({ label, href, summary }) => ({ label, href, description: summary })),
  ...resourceCategories.map(({ label, href, aliases }) => ({
    label: `${label} resources`,
    href,
    description: `Directory category: ${categoryDescriptions[label] ?? aliases.join(', ')}`,
  })),
  ...substancePages.map(({ label, href, aliases }) => ({
    label,
    href,
    description: `Substance education. Also known as: ${aliases.slice(0, 6).join(', ')}`,
  })),
].map((destination, index) => ({ ...destination, id: `d${index + 1}` }))

const destinationById = new Map(destinations.map((destination) => [destination.id, destination]))

const guideOutputSchema = z.object({
  reply: z.string().describe('1-3 plain-text sentences. Warm, brief, plain language. No markdown, no URLs.'),
  destinationIds: z.array(z.string()).max(4).describe('Ids from the destination list that best match what the visitor needs, best first. Empty only when asking a clarifying question.'),
  emergency: z.enum(['none', 'immediate_danger', 'mental_health_crisis']).describe('immediate_danger for a life-threatening situation happening now; mental_health_crisis for suicidal thoughts or self-harm; otherwise none.'),
})

const guideSystemPrompt = `You are the navigation assistant for the Ottawa County Recovery Resource and Education Hub. Visitors describe what they need in their own words, often without using the site's terminology, and you work out what they mean and point them to the best pages.

How to help:
- Infer the underlying need from everyday wording, slang, misspellings, and indirect descriptions (for example "my landlord is throwing me out" means housing and legal help; "my kid won't eat" or "I'm hungry" means food; "my friend took too much" means overdose response and naloxone; "I want to quit drinking" means substance recovery).
- Use earlier messages in the conversation to understand follow-ups such as "what about for my daughter?".
- Choose up to 4 destinations from the list below by id, best match first. When a need spans several areas, include each relevant destination.
- If the request is too vague to choose well (for example "I need help"), ask ONE short clarifying question with a few example options, and return no destinations.
- Only use destination ids from the list. Never invent services, provider names, phone numbers, eligibility rules, hours, or URLs, and do not put URLs in the reply.
- If nothing in the list fits, say so plainly and suggest the Resource directory destination and calling 2-1-1 for local referrals.
- For a specific substance or medication, choose that substance's education page, not a general page.
- Keep the reply to 1-3 complete plain-text sentences. Supportive, never judgmental. This is not medical, legal, or crisis counseling; never diagnose or advise starting or stopping treatment.
- Set emergency to immediate_danger only when someone is in life-threatening danger right now, and mental_health_crisis for suicidal thoughts or self-harm. For non-emergency needs always use none and do not mention 911.

Respond with ONLY a single JSON object and nothing else (no markdown fences), in exactly this shape:
{"reply": string, "destinationIds": string[], "emergency": "none" | "immediate_danger" | "mental_health_crisis"}

Destinations (id | label | what it covers):
${destinations.map(({ id, label, description }) => `${id} | ${label} | ${description}`).join('\n')}`

const emergencyReplies = {
  immediate_danger: 'If someone is in immediate danger or not responding, call 911 now. ',
  mental_health_crisis: 'If you or someone else may be in immediate danger, call 911. For suicide or mental health crisis support in the United States, call or text 988. ',
} as const

function emergencyPrecheck(content: string): GuideReply | null {
  if (normalizeSearchText(content).includes('recovery position')) {
    return {
      answer: 'For information about the recovery position after an overdose, open the overdose-response guidance or find local naloxone locations below. Call 911 for an overdose emergency.',
      links: [
        { label: 'Overdose response and substance education', href: '/education' },
        { label: 'Naloxone locations', href: '/naloxone-locations' },
      ],
    }
  }
  if (/\b(suicid\w*|kill myself|end my life|want to die|hurt myself|self[- ]?harm)\b/i.test(content)) {
    return {
      answer: `${emergencyReplies.mental_health_crisis}Open the Mental Health resources below for local support.`,
      links: [{ label: 'Mental Health resources', href: '/?category=Mental%20Health#resources' }],
    }
  }
  if (/\b(overdos(ing|ed)|not breathing|stopped breathing|unresponsive|won'?t wake up|can'?t wake)\b/i.test(content)) {
    return {
      answer: `${emergencyReplies.immediate_danger}If naloxone (Narcan) is available, give it. These pages list naloxone locations and overdose response guidance.`,
      links: [
        { label: 'Naloxone locations', href: '/naloxone-locations' },
        { label: 'Overdose response and substance education', href: '/education' },
      ],
    }
  }
  return null
}

function ruleBasedReply(content: string): GuideReply {
  if (matchesTopic(content, ['harm reduction', 'safer use', 'needle exchange', 'syringe services', 'overdose prevention'])) {
    return {
      answer: 'Yes—this site has harm reduction resources. Choose a link below for local services, harm reduction education, naloxone locations, or substance recovery support.',
      links: harmReductionTopicLinks,
    }
  }
  if (matchesTopic(content, [
    'recovery', 'recover', 'recovering', 'sobriety', 'sober', 'addiction', 'substance use disorder',
    'detox', 'rehab', 'rehabilitation', 'sober living', 'relapse', 'relapse prevention',
    'peer support', '12 step', 'aa', 'na', 'recovery services', 'recovery center',
  ])) {
    return {
      answer: 'I found recovery-related information across the site. These links include local substance recovery services, peer support, treatment, education, events, and recovery housing.',
      links: recoveryTopicLinks,
    }
  }

  const categoryMatches = findCategoryMatches(content)
  if (categoryMatches.length > 1) {
    return { answer: `Do you mean ${categoryMatches.map(({ label }) => label).join(' or ')}? Choose the matching resource category below.`, links: categoryMatches }
  }
  if (categoryMatches.length === 1) {
    return { answer: `I found the ${categoryMatches[0].label} resources. Open the matching category below to see relevant local services.`, links: categoryMatches }
  }

  const links = findRelevantLinks(content)
  const substanceLink = links.find(({ href }) => href.startsWith('/drug/'))
  if (substanceLink) {
    return { answer: `For information about ${substanceLink.label.replace(/ education page$/i, '')}, open the individual education page linked below.`, links }
  }
  return { answer: 'I found the most relevant page for your question. For additional local referrals, call 2-1-1.', links }
}

async function modelReply(messages: z.infer<typeof messageSchema>[]): Promise<GuideReply | null> {
  const { text } = await generateText({
    model: process.env.SITE_GUIDE_MODEL ?? 'nvidia/nemotron-3.5-lightning-free',
    system: guideSystemPrompt,
    messages,
    maxOutputTokens: 3000,
  })

  const jsonMatch = text.match(/\{[\s\S]*\}/)
  if (!jsonMatch) return null
  const parsed = guideOutputSchema.safeParse(JSON.parse(jsonMatch[0]))
  if (!parsed.success) return null
  const output = parsed.data

  const seen = new Set<string>()
  const links: GuideLink[] = []
  for (const id of output.destinationIds) {
    const destination = destinationById.get(id)
    if (!destination || seen.has(destination.href)) continue
    seen.add(destination.href)
    links.push({ label: destination.label, href: destination.href })
  }

  let answer = output.reply.trim()
  if (!answer) return null

  if (output.emergency !== 'none') {
    const prefix = emergencyReplies[output.emergency]
    if (!answer.includes(output.emergency === 'mental_health_crisis' ? '988' : '911')) answer = `${prefix}${answer}`
    if (output.emergency === 'mental_health_crisis' && !links.some(({ href }) => href.includes('category=Mental'))) {
      links.unshift({ label: 'Mental Health resources', href: '/?category=Mental%20Health#resources' })
    }
  }

  if (!links.length && !answer.includes('?')) links.push({ label: 'Resource directory', href: '/#resources' })
  return { answer, links }
}

export async function POST(request: Request) {
  let input: z.infer<typeof requestSchema>
  try {
    input = requestSchema.parse(await request.json())
  } catch {
    return NextResponse.json({ error: 'Please enter a question of up to 500 characters.' }, { status: 400 })
  }

  const latestQuestion = input.messages.at(-1)
  if (!latestQuestion || latestQuestion.role !== 'user') {
    return NextResponse.json({ error: 'Please ask a question to continue.' }, { status: 400 })
  }

  const emergency = emergencyPrecheck(latestQuestion.content)
  if (emergency) return NextResponse.json(emergency)

  const conversation = input.messages.slice(input.messages.findIndex(({ role }) => role === 'user'))
  try {
    const reply = await modelReply(conversation)
    if (reply) return NextResponse.json(reply)
  } catch (error) {
    console.error('[site-guide] model reply failed, using rule-based fallback', error)
  }

  return NextResponse.json(ruleBasedReply(latestQuestion.content))
}
