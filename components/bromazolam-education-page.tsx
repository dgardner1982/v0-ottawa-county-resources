'use client';

import { BackToEducationButton } from '@/components/back-to-education-button';
import { CrisisStrip } from '@/components/crisis-strip';
import { DetailHero } from '@/components/detail-hero';
import { Footer } from '@/components/footer';

const effects = [
  ['Low to moderate', 'Pronounced sedation, severe anxiolysis, emotional flatlining, and reduced vigilance.', 'Motor clumsiness, relaxed musculature, mild hypotension, and slowed reaction speeds.'],
  ['Moderate to high', 'Severe anterograde amnesia, blackouts, cognitive incoherence, and extreme disinhibition.', 'Slurred speech, pronounced ataxia, heavy eyelid droop, and heavy somnolence.'],
  ['Severe toxicity', 'Stupor, inability to respond to tactile stimulation, and coma.', 'Severe respiratory depression, profound hypothermia, and pulmonary aspiration.'],
] as const;

const risks = [
  ['Rapid physical dependence', 'High potency and a long, delayed sedative effect can drive tolerance and dependence quickly.'],
  ['Dangerous withdrawal', 'Abrupt cessation may cause rebound anxiety, insomnia, autonomic instability, delirium, prolonged seizures, and death. Medical supervision is essential.'],
  ['Memory and judgment impairment', 'Blackouts, amnesia, disinhibition, and impaired coordination can lead to injuries and unsafe decisions.'],
  ['Unregulated supply', 'Counterfeit pills and liquid products may contain unpredictable doses or multiple sedatives.'],
] as const;

function Heading({ eyebrow, children, inverted = false }: { eyebrow: string; children: React.ReactNode; inverted?: boolean }) {
  return <div className="mb-7"><p className={`mb-2 text-xs font-extrabold uppercase tracking-[0.2em] ${inverted ? 'text-sun-soft' : 'text-teal-700'}`}>{eyebrow}</p><h2 className={`text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl ${inverted ? 'text-white' : 'text-lake-950'}`}>{children}</h2></div>;
}

export function BromazolamEducationPage() {
  return <div className="min-h-screen text-slate-950">
    <CrisisStrip />
    <DetailHero eyebrow="Substance education guide" title={<>Bromazolam</>} description="A potent designer benzodiazepine found in counterfeit pills and unregulated products, with prolonged sedation and serious respiratory-depression risks." backHref="/education" backLabel="Back to education guides" />
    <main className="mx-auto max-w-7xl space-y-8 px-5 py-12 sm:px-8 lg:py-16">
      <section className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr]"><article className="rounded-3xl border border-slate-900/5 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-10"><Heading eyebrow="Classification">How bromazolam works</Heading><div className="space-y-5 text-base leading-7 text-slate-700"><p>Bromazolam is a novel synthetic triazolobenzodiazepine and central nervous system depressant. It is the bromo-substituted analog of alprazolam and is not approved for medical use by the U.S. Food and Drug Administration.</p><p>It acts as a high-potency positive allosteric modulator at GABA-A receptor complexes, enhancing inhibitory chloride-channel conductance and broadly depressing neural transmission across cortical and subcortical pathways.</p><p>Bromazolam is strongly lipophilic and has a significantly extended elimination half-life compared with pharmaceutical alprazolam. This can result in prolonged sedation and delayed emergence from peak intoxication.</p></div></article><aside className="rounded-3xl bg-lake-950 p-7 text-white shadow-xl shadow-slate-900/10 sm:p-10"><p className="text-xs font-extrabold uppercase tracking-[0.2em] text-sun-soft">Counterfeit-pill warning</p><h2 className="mt-4 text-3xl font-bold">A “XANAX” stamp may contain bromazolam</h2><p className="mt-5 leading-7 text-teal-50/80">Bromazolam is frequently pressed into counterfeit alprazolam 2 mg tablets, sold in liquid droppers, or included in unregulated multi-substance blends. It is also found with synthetic opioids such as fentanyl, protonitazene, or metonitazene in products sometimes called “benzo-dope.”</p></aside></section>
      <section className="rounded-3xl border border-slate-900/5 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-10"><Heading eyebrow="Acute effects">Effects by exposure level</Heading><div className="grid gap-4 md:grid-cols-3">{effects.map(([level, cognitive, physical]) => <article key={level} className="rounded-2xl bg-lake-950 p-6 text-white shadow-lg shadow-slate-900/10"><p className="text-xs font-extrabold uppercase tracking-[0.16em] text-sun-soft">{level}</p><p className="mt-4 leading-7 text-slate-200">{cognitive}</p><p className="mt-4 border-t border-white/15 pt-4 leading-7 text-teal-50/80">{physical}</p></article>)}</div></section>
      <section className="grid gap-8 lg:grid-cols-2"><article className="rounded-3xl border border-red-200 bg-red-50 p-7 shadow-xl shadow-slate-900/5 sm:p-10"><Heading eyebrow="Medical emergency">Recognizing severe toxicity</Heading><p className="leading-7 text-slate-700">Stupor, inability to respond, slow or shallow breathing, profound hypothermia, and pulmonary aspiration are emergency signs. Never leave an unresponsive person alone.</p><div className="mt-6 rounded-2xl bg-sun-bright p-5 font-bold leading-6 text-white">Call 911 immediately. Give naloxone if an opioid may be involved, maintain an open airway, and place the person in the recovery position while waiting for help.</div></article><article className="rounded-3xl bg-lake-950 p-7 text-white shadow-xl shadow-slate-900/10 sm:p-10"><Heading eyebrow="Polydrug danger" inverted>Benzo-dope is especially unpredictable</Heading><p className="leading-7 text-teal-50/80">Combining bromazolam with fentanyl or other opioids can produce synergistic respiratory depression. Alcohol, gabapentinoids, and other sedatives can further increase coma, aspiration, and death risk.</p></article></section>
      <section className="rounded-3xl border border-slate-900/5 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-10"><Heading eyebrow="Long-term consequences">Risks of repeated exposure</Heading><div className="grid gap-4 md:grid-cols-2">{risks.map(([title, description]) => <article key={title} className="rounded-2xl bg-teal-50 ring-1 ring-teal-100 p-6"><h3 className="text-xl font-extrabold text-lake-950">{title}</h3><p className="mt-3 leading-7 text-slate-700">{description}</p></article>)}</div></section>
      <section className="rounded-3xl bg-gradient-to-br from-lake-950 to-lake-800 p-7 text-white shadow-xl shadow-slate-900/10 sm:p-10"><Heading eyebrow="Verified resources" inverted>Need help?</Heading><div className="grid gap-5 md:grid-cols-2"><div><h3 className="text-xl font-bold">Emergency help</h3><p className="mt-2 leading-7 text-teal-50/80">For slow breathing, loss of consciousness, seizures, or suspected counterfeit-pill exposure, call 911 immediately and administer naloxone if available.</p></div><div><h3 className="text-xl font-bold">Recovery support</h3><p className="mt-2 leading-7 text-teal-50/80">Call 2-1-1 for local resources. Do not stop regular benzodiazepine use abruptly; withdrawal can be life-threatening and needs medical supervision.</p></div></div></section>
    <div className="flex justify-center pt-4"><BackToEducationButton variant="light" /></div>
</main><Footer />
  </div>;
}

export default BromazolamEducationPage;
