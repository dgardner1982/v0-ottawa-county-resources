'use client';

import { BackToEducationButton } from '@/components/back-to-education-button';
import { CrisisStrip } from '@/components/crisis-strip';
import { DetailHero } from '@/components/detail-hero';
import { Footer } from '@/components/footer';

type OpioidKind = 'hydrocodone' | 'hydromorphone' | 'codeine' | 'tramadol' | 'oxymorphone' | 'morphine';

const guides = {
  hydrocodone: {
    title: 'Hydrocodone',
    subtitle: '(Vicodin / Norco / Lortab)',
    intro: 'A semi-synthetic opioid used for moderate-to-severe pain, with serious respiratory, counterfeit-pill, and acetaminophen toxicity risks.',
    classification: 'Semi-synthetic morphinan opioid and Schedule II narcotic analgesic. It is a full mu-opioid receptor agonist that reduces pain signaling and can suppress respiratory drive in the brainstem.',
    context: 'Prescribed for acute or chronic pain and sometimes cough suppression. Combination tablets commonly pair hydrocodone with 325 mg of acetaminophen; unregulated pills may contain fentanyl or nitazene analogues.',
    effects: [['Therapeutic / low', 'Pain relief, mild relaxation, somnolence, constricted pupils, dry mouth, and a mild blood-pressure decrease.'], ['High / non-prescribed', 'Euphoria, mental clouding, nodding, pinpoint pupils, nausea, itching, urinary retention, and slowed bowel motility.'], ['Severe toxicity', 'Unresponsiveness, respiratory arrest, agonal breathing, cold clammy skin, and profound cyanosis.']],
    risks: [['Rapid tolerance and dependence', 'Abrupt cessation can cause intense aches, sweating, nausea, diarrhea, insomnia, and dysphoria.'], ['Acetaminophen liver injury', 'Taking multiple combination pills can exceed 4 grams of acetaminophen in 24 hours and cause acute liver failure.'], ['Endocrine and pain changes', 'Long-term use may suppress sex hormones, reduce bone density, and paradoxically heighten pain sensitivity.'], ['Counterfeit-pill hazard', 'Street tablets marked to resemble Vicodin or Norco may contain illicit fentanyl, nitazenes, or unknown binders.']],
    interactions: 'Combining hydrocodone with benzodiazepines, alcohol, gabapentin, or pregabalin can multiply sedation and respiratory depression.',
  },
  hydromorphone: {
    title: 'Hydromorphone',
    subtitle: '(Dilaudid)',
    intro: 'A high-potency Schedule II opioid with a fast onset, rapid dependence risk, and severe respiratory-depression potential.',
    classification: 'A semi-synthetic hydrogenated ketone analog of morphine and potent full mu-opioid receptor agonist. It is approximately four to seven times more potent than morphine orally and up to ten times more potent parenterally.',
    context: 'Used in hospitals and outpatient care for severe surgical, burn, oncology, or breakthrough pain. Tablets, liquids, extended-release capsules, and injectable forms exist; counterfeit pills may contain metonitazene or protonitazene.',
    effects: [['Therapeutic / low', 'Rapid analgesia, physical calming, mild somnolence, constricted pupils, mild hypotension, and dry mouth.'], ['High / non-prescribed', 'An intense rush, heavy sedation, mental clouding, pinpoint pupils, nausea, itching, constipation, and urinary hesitancy.'], ['Severe toxicity', 'Stupor, loss of consciousness, respiratory arrest, cyanosis, limp muscles, and hypothermia.']],
    risks: [['Rapid high-threshold dependence', 'Dependence can develop quickly, with severe withdrawal often beginning within 12 to 24 hours after cessation.'], ['Brain oxygen injury', 'A non-fatal overdose can cause hypoxic-anoxic encephalopathy, memory loss, tremors, and executive dysfunction.'], ['Injection-related hazards', 'Crushed tablets can introduce insoluble binders, increasing risks of pulmonary talcosis, endocarditis, and thrombosis.'], ['Gastrointestinal dysmotility', 'Severe inhibition of peristalsis can cause painful fecal impaction and bowel perforation.']],
    interactions: 'Benzodiazepines, alcohol, xylazine, and medetomidine can intensify respiratory suppression, hypotension, bradycardia, and deep sedation.',
  },
  codeine: {
    title: 'Codeine', subtitle: '(Tylenol with Codeine)',
    intro: 'A weak opioid prodrug whose effects vary widely with CYP2D6 metabolism and whose combination products can create additional overdose risks.',
    classification: 'A naturally occurring phenanthrene alkaloid and opioid analgesic/antitussive. About 5% to 10% may be converted by CYP2D6 into morphine; poor and ultra-rapid metabolizers can experience very different effects.',
    context: 'Used for selected pain and cough indications, including acetaminophen combinations and promethazine/codeine syrup. Counterfeit syrup and tablets may contain fentanyl or nitazene analogues.',
    effects: [['Therapeutic / low', 'Mild analgesia, reduced coughing, relaxation, drowsiness, constricted pupils, dry mouth, and constipation.'], ['High / non-prescribed', 'Euphoria, lethargy, slowed reactions, itching, nausea, slurred speech, and heavy sedation.'], ['Severe toxicity', 'Stupor, respiratory arrest, agonal breathing, cyanosis, severe hypotension, or coma.']],
    risks: [['Variable metabolism', 'CYP2D6 differences can produce little effect or unexpectedly high morphine exposure and respiratory depression.'], ['Dependence and withdrawal', 'Repeated use can cause tolerance, body aches, sweating, runny nose, diarrhea, insomnia, and intense cravings after stopping.'], ['Promethazine and dental harm', 'Sedating syrup combinations can add anticholinergic toxicity, urinary retention, cognitive effects, dry mouth, and tooth decay.'], ['Acetaminophen liver injury', 'High intake of combination tablets can produce toxic NAPQI accumulation and acute liver failure.']],
    interactions: 'Alcohol, benzodiazepines, other opioids, sedating antihistamines, and sleep aids can compound sedation and respiratory depression.',
  },
  tramadol: {
    title: 'Tramadol', subtitle: '(Ultram)',
    intro: 'An atypical Schedule IV opioid that combines weak opioid activity with serotonin and norepinephrine reuptake inhibition, creating seizure and serotonin-syndrome risks.',
    classification: 'A synthetic centrally acting analgesic. CYP2D6 converts some tramadol to the more potent M1 opioid metabolite, while the parent drug also affects serotonin and norepinephrine signaling and can lower the seizure threshold.',
    context: 'Approved for moderate to moderately severe pain in immediate- and extended-release forms and in acetaminophen combinations. High-dose tablets are also trafficked illicitly in some regions.',
    effects: [['Therapeutic / low', 'Analgesia, mild calming or alertness, dizziness, nausea, sweating, and dry mouth.'], ['High / misuse', 'Euphoria, agitation, tremor, confusion, anxiety, tachycardia, hypertension, and sweating.'], ['Severe toxicity', 'Seizures, delirium, hallucinations, serotonin syndrome, respiratory depression, or cardiovascular collapse.']],
    risks: [['Dual withdrawal syndrome', 'Stopping after sustained use can cause opioid withdrawal alongside brain zaps, panic, depression, paresthesias, and suicidal thoughts.'], ['Seizure risk', 'Long-term exposure and high doses can lower the seizure threshold and lead to unprovoked seizures.'], ['Serotonin toxicity', 'Excess serotonin signaling can cause hyperthermia, clonus, agitation, autonomic instability, and death.'], ['Metabolic effects', 'Chronic use has been associated with hypoglycemia and adrenal insufficiency.']],
    interactions: 'SSRIs, SNRIs, MAOIs, TCAs, bupropion, stimulants, antipsychotics, alcohol, and benzodiazepines can make toxicity more likely.',
  },
  oxymorphone: {
    title: 'Oxymorphone', subtitle: '(Opana)',
    intro: 'A potent Schedule II opioid with rapid central nervous system penetration and a narrow safety margin, especially when extended-release products are misused.',
    classification: 'A semi-synthetic morphinan and potent full mu-opioid receptor agonist. It is much more potent than oral morphine and can produce rapid analgesia, euphoria, and respiratory depression.',
    context: 'Used for severe pain in immediate- and extended-release forms. Crushing or injecting tablets has caused serious vascular and renal injuries; high-fat meals can also increase exposure.',
    effects: [['Therapeutic / low', 'Powerful analgesia, physical relaxation, drowsiness, constricted pupils, dry mouth, and lower blood pressure.'], ['High / non-prescribed', 'Euphoric rush, nodding, mental clouding, itching, nausea, constipation, and severe sedation.'], ['Severe toxicity', 'Unarousable coma, respiratory arrest, agonal breathing, cyanosis, hypothermia, or shock.']],
    risks: [['Rapid dependence', 'Daily use can quickly produce tolerance and severe withdrawal when stopped abruptly.'], ['Injection-related vascular injury', 'Crushed tablets can cause microvascular thrombosis, anemia, low platelets, kidney failure, and dialysis-requiring injury.'], ['Hypoxic brain damage', 'A non-fatal overdose can leave lasting memory, speech, and executive-function impairment.'], ['Endocrine and bone effects', 'Long-term opioid exposure can suppress sex hormones, reduce muscle mass, and contribute to osteoporosis.']],
    interactions: 'Benzodiazepines, alcohol, gabapentinoids, muscle relaxants, and other sedatives can eliminate the margin for safe breathing.',
  },
  morphine: {
    title: 'Morphine', subtitle: '(MS Contin, Kadian)',
    intro: 'The clinical reference opioid: a full mu-opioid agonist with powerful analgesic effects and serious respiratory, gastrointestinal, and dependence risks.',
    classification: 'A naturally occurring phenanthrene alkaloid and Schedule II narcotic analgesic. Its metabolites include M3G, which can contribute to neurotoxicity, and M6G, a potent opioid metabolite that can accumulate with renal impairment.',
    context: 'Used for moderate to severe pain, acute pulmonary edema, and selected cardiac pain. It is available in oral, extended-release, injectable, and epidural formulations and may be diverted from clinical settings.',
    effects: [['Therapeutic / low', 'Analgesia, calm, mild sedation, constricted pupils, dry mouth, lower blood pressure, and constipation.'], ['High / misuse', 'Euphoria, heavy somnolence, mental clouding, itching, nausea, slurred speech, and pinpoint pupils.'], ['Severe toxicity', 'Coma, severe respiratory depression, agonal breathing, cyanosis, cold clammy skin, or death.']],
    risks: [['Profound dependence', 'Abrupt cessation can cause severe aches, vomiting, diarrhea, sweating, piloerection, muscle jerks, and insomnia.'], ['Metabolite neurotoxicity', 'M3G accumulation can worsen pain and cause allodynia, myoclonus, agitation, or seizures, especially with kidney disease.'], ['Narcotic bowel syndrome', 'Persistent gastrointestinal slowing can cause impaction, ulceration, and bowel perforation.'], ['Hormonal suppression', 'Long-term exposure may cause hypogonadism, amenorrhea, sexual dysfunction, fatigue, and osteopenia.']],
    interactions: 'Benzodiazepines, alcohol, gabapentinoids, sedating antihistamines, barbiturates, and other central depressants amplify respiratory depression.',
  },
} as const;

export function OpioidEducationPage({ kind }: { kind: OpioidKind }) {
  const guide = guides[kind];
  return <div className="min-h-screen text-slate-950">
    <CrisisStrip />
    <DetailHero eyebrow="Opioid education guide" title={<>{guide.title} <span className="text-sun-soft">{guide.subtitle}</span></>} description={guide.intro} backHref="/education" backLabel="Back to education guides" />
    <main className="mx-auto max-w-7xl space-y-8 px-5 py-12 sm:px-8 lg:py-16">
      <section className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr]"><article className="rounded-3xl border border-slate-900/5 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-10"><Heading eyebrow="Classification">How {guide.title.toLowerCase()} works</Heading><p className="leading-7 text-slate-700">{guide.classification}</p></article><aside className="rounded-3xl bg-lake-950 p-7 text-white shadow-xl shadow-slate-900/10 sm:p-10"><p className="text-xs font-extrabold uppercase tracking-[0.2em] text-sun-soft">Clinical and street context</p><h2 className="mt-4 text-3xl font-bold">Know what the product may contain</h2><p className="mt-5 leading-7 text-teal-50/80">{guide.context}</p></aside></section>
      <section className="rounded-3xl border border-slate-900/5 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-10"><Heading eyebrow="Acute effects">Effects by exposure level</Heading><div className="grid gap-4 md:grid-cols-3">{guide.effects.map(([level, description]) => <article key={level} className="rounded-2xl bg-lake-950 p-6 text-white shadow-lg shadow-slate-900/10"><p className="text-xs font-extrabold uppercase tracking-[0.16em] text-sun-soft">{level}</p><p className="mt-4 leading-7 text-slate-200">{description}</p></article>)}</div></section>
      <section className="grid gap-8 lg:grid-cols-2"><article className="rounded-3xl border border-red-200 bg-red-50 p-7 shadow-xl shadow-slate-900/5 sm:p-10"><Heading eyebrow="Medical emergency">Recognizing opioid overdose</Heading><p className="leading-7 text-slate-700">Pinpoint pupils, profound unresponsiveness, slow or absent breathing, gurgling, blue or gray skin, or limp extremities require immediate help.</p><div className="mt-6 rounded-2xl bg-sun-bright p-5 font-bold leading-6 text-white">Call 911. Give naloxone if available, repeat a dose in two to three minutes if normal breathing does not return, provide rescue breathing, and place the person in the recovery position once breathing is restored.</div></article><article className="rounded-3xl bg-lake-950 p-7 text-white shadow-xl shadow-slate-900/10 sm:p-10"><Heading eyebrow="Dangerous combinations" inverted>Polydrug interactions</Heading><p className="leading-7 text-teal-50/80">{guide.interactions}</p><p className="mt-5 leading-7 text-teal-50/80">Never mix opioids with other sedatives or use an unverified pill. Tell emergency responders what may have been taken.</p></article></section>
      <section className="rounded-3xl border border-slate-900/5 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-10"><Heading eyebrow="Long-term consequences">Health effects of prolonged heavy use</Heading><div className="grid gap-4 md:grid-cols-2">{guide.risks.map(([title, description]) => <article key={title} className="rounded-2xl bg-teal-50 ring-1 ring-teal-100 p-6"><h3 className="text-xl font-extrabold text-lake-950">{title}</h3><p className="mt-3 leading-7 text-slate-700">{description}</p></article>)}</div></section>
      <section className="rounded-3xl bg-gradient-to-br from-lake-950 to-lake-800 p-7 text-white shadow-xl shadow-slate-900/10 sm:p-10"><Heading eyebrow="Verified resources" inverted>Need help?</Heading><div className="grid gap-5 md:grid-cols-2"><div><h3 className="text-xl font-bold">SAMHSA National Helpline</h3><p className="mt-2 leading-7 text-teal-50/80">1-800-662-4357 · Free, confidential, 24/7 treatment referral and information.</p></div><div><h3 className="text-xl font-bold">Emergency help</h3><p className="mt-2 leading-7 text-teal-50/80">For slow or absent breathing, loss of consciousness, or suspected overdose, call 911 immediately and use naloxone if available.</p></div></div></section>
    <div className="flex justify-center pt-4"><BackToEducationButton variant="light" /></div>
</main><Footer />
  </div>;
}

function Heading({ eyebrow, children, inverted = false }: { eyebrow: string; children: React.ReactNode; inverted?: boolean }) { return <div className="mb-7"><p className={`mb-2 text-xs font-extrabold uppercase tracking-[0.2em] ${inverted ? 'text-sun-soft' : 'text-teal-700'}`}>{eyebrow}</p><h2 className={`text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl ${inverted ? 'text-white' : 'text-lake-950'}`}>{children}</h2></div>; }

export default OpioidEducationPage;
