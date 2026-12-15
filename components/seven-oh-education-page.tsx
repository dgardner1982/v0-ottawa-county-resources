'use client';

import { BackToEducationButton } from '@/components/back-to-education-button';
import { CrisisStrip } from '@/components/crisis-strip';
import { DetailHero } from '@/components/detail-hero';
import { Footer } from '@/components/footer';

const effects = [
  ['Low to moderate', 'Mild euphoria, perceived energy at first onset, followed by calming or analgesia.', 'Reduced pain sensation, mild pupillary constriction, dry mouth, and reduced gastrointestinal motility.'],
  ['Moderate to high', 'Pronounced sedation, heavy limbs, and slowed mental processing or “nodding.”', 'Nausea, vomiting, dizziness, lightheadedness, facial itching, and a blunted cough reflex.'],
  ['Severe toxicity', 'Stupor, disorientation, and inability to stay awake.', 'Pronounced respiratory depression, bradycardia, and severe vomiting with aspiration risk.'],
] as const;

const consequences = [
  ['Rapid physical dependence', 'Daily consumption can rapidly down-regulate and desensitize opioid receptors, creating tolerance and withdrawal when use is reduced or stopped.'],
  ['Overdose risk', 'Concentrated isolated 7-OH can produce high serum concentrations quickly, increasing the risk of respiratory depression, aspiration, and loss of consciousness.'],
  ['Gastrointestinal effects', 'Opioid activity may reduce gastrointestinal motility, contributing to constipation, nausea, and abdominal discomfort.'],
  ['Uncertain product risk', 'Products sold as herbal or dietary supplements may vary in dose, purity, and labeling, making the actual exposure difficult to determine.'],
] as const;

function Heading({ eyebrow, children, inverted = false }: { eyebrow: string; children: React.ReactNode; inverted?: boolean }) {
  return <div className="mb-7"><p className={`mb-2 text-xs font-extrabold uppercase tracking-[0.2em] ${inverted ? 'text-sun-soft' : 'text-teal-700'}`}>{eyebrow}</p><h2 className={`text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl ${inverted ? 'text-white' : 'text-lake-950'}`}>{children}</h2></div>;
}

export function SevenOhEducationPage() {
  return (
    <div className="min-h-screen text-slate-950">
      <CrisisStrip />
      <DetailHero eyebrow="Substance education guide" title={<>7-Hydroxymitragynine <span className="text-sun-soft">(7-OH)</span></>} description="A concentrated opioid alkaloid sold in products that may be marketed as “herbal” or “natural.”" backHref="/education" backLabel="Back to education guides" />
      <main className="mx-auto max-w-7xl space-y-8 px-5 py-12 sm:px-8 lg:py-16">
        <section className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr]"><article className="rounded-3xl border border-slate-900/5 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-10"><Heading eyebrow="Classification">What 7-OH is and how it works</Heading><div className="space-y-5 text-base leading-7 text-slate-700"><p>7-Hydroxymitragynine is an atypical terpenoid indole alkaloid and a semi-synthetic derivative of <em>Mitragyna speciosa</em>, commonly known as kratom.</p><p>Its primary neurochemical action is as a potent partial agonist at mu-opioid receptors. It has significantly higher intrinsic potency and affinity than the parent alkaloid mitragynine and also shows minor adrenergic and serotonergic activity.</p><p>Because isolated 7-OH bypasses the body’s natural, rate-limited conversion of mitragynine in the liver, high serum concentrations may be reached rapidly.</p></div></article><aside className="rounded-3xl bg-lake-950 p-7 text-white shadow-xl shadow-slate-900/10 sm:p-10"><p className="text-xs font-extrabold uppercase tracking-[0.2em] text-sun-soft">Potency context</p><h2 className="mt-4 text-3xl font-bold">Isolated doses are not whole-leaf kratom</h2><p className="mt-5 leading-7 text-teal-50/80">In whole-leaf kratom, 7-OH makes up less than 2% of total alkaloid content. Extracted or semi-synthesized products can deliver isolated doses from 7 mg to more than 30 mg per unit.</p></aside></section>
        <section className="rounded-3xl border border-slate-900/5 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-10"><Heading eyebrow="Commercial context">How products are sold</Heading><div className="grid gap-4 md:grid-cols-3"><article className="rounded-2xl bg-teal-50 ring-1 ring-teal-100 p-6"><h3 className="text-xl font-extrabold text-lake-950">Common forms</h3><p className="mt-3 leading-7 text-slate-700">Concentrated chewable tablets, sublingual drops, energy-style shots, and crystalline powders sold in smoke shops and online marketplaces.</p></article><article className="rounded-2xl bg-teal-50 ring-1 ring-teal-100 p-6"><h3 className="text-xl font-extrabold text-lake-950">Marketing language</h3><p className="mt-3 leading-7 text-slate-700">Labels may call it “herbal,” “natural botanical isolate,” or a “dietary supplement,” which can obscure its concentrated opioid pharmacology.</p></article><article className="rounded-2xl bg-teal-50 ring-1 ring-teal-100 p-6"><h3 className="text-xl font-extrabold text-lake-950">Metabolism</h3><p className="mt-3 leading-7 text-slate-700">The liver metabolizes 7-OH primarily through cytochrome P450 enzymes. Product strength and exposure can vary considerably.</p></article></div></section>
        <section className="rounded-3xl border border-slate-900/5 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-10"><Heading eyebrow="Acute effects">Short-term effects and toxicity</Heading><div className="grid gap-4 md:grid-cols-3">{effects.map(([level, cognitive, physical]) => <article key={level} className="rounded-2xl bg-lake-950 p-6 text-white shadow-lg shadow-slate-900/10"><p className="text-xs font-extrabold uppercase tracking-[0.16em] text-sun-soft">{level}</p><p className="mt-4 leading-7 text-slate-200">{cognitive}</p><p className="mt-4 border-t border-white/15 pt-4 leading-7 text-teal-50/80">{physical}</p></article>)}</div></section>
        <section className="grid gap-8 lg:grid-cols-2"><article className="rounded-3xl border border-red-200 bg-red-50 p-7 shadow-xl shadow-slate-900/5 sm:p-10"><Heading eyebrow="Medical emergency">Recognizing severe toxicity</Heading><p className="leading-7 text-slate-700">Stupor, inability to stay awake, pronounced respiratory depression, bradycardia, disorientation, or severe vomiting can signal a life-threatening opioid emergency.</p><div className="mt-6 rounded-2xl bg-sun-bright p-5 font-bold leading-6 text-white">Call 911 immediately. Do not leave an unconscious person alone or assume they can sleep it off. Place a person who is vomiting on their side and stay with them.</div></article><article className="rounded-3xl bg-lake-950 p-7 text-white shadow-xl shadow-slate-900/10 sm:p-10"><Heading eyebrow="Critical context" inverted>Concentrated does not mean safer</Heading><p className="leading-7 text-teal-50/80">A product’s “natural” or “herbal” label does not remove opioid risk. Isolated 7-OH can deliver a concentrated exposure quickly, and the actual dose may be difficult to confirm from packaging alone.</p></article></section>
        <section className="rounded-3xl border border-slate-900/5 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-10"><Heading eyebrow="Long-term consequences">Dependence and health effects</Heading><div className="grid gap-4 md:grid-cols-2">{consequences.map(([title, description]) => <article key={title} className="rounded-2xl bg-teal-50 ring-1 ring-teal-100 p-6"><h3 className="text-xl font-extrabold text-lake-950">{title}</h3><p className="mt-3 leading-7 text-slate-700">{description}</p></article>)}</div></section>
        <section className="rounded-3xl bg-gradient-to-br from-lake-950 to-lake-800 p-7 text-white shadow-xl shadow-slate-900/10 sm:p-10"><Heading eyebrow="Verified resources" inverted>Need help?</Heading><div className="grid gap-5 md:grid-cols-2"><div><h3 className="text-xl font-bold">SAMHSA National Helpline</h3><p className="mt-2 leading-7 text-teal-50/80">1-800-662-4357 · Free, confidential, 24/7 treatment referral and information.</p></div><div><h3 className="text-xl font-bold">Local emergency help</h3><p className="mt-2 leading-7 text-teal-50/80">For suspected poisoning, slowed breathing, or loss of consciousness, call 911 immediately.</p></div></div></section>
      <div className="flex justify-center pt-4"><BackToEducationButton variant="light" /></div>
</main><Footer />
    </div>
  );
}

export default SevenOhEducationPage;
