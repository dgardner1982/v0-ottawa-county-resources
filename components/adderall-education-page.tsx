'use client';

import { BackToEducationButton } from '@/components/back-to-education-button';
import { CrisisStrip } from '@/components/crisis-strip';
import { DetailHero } from '@/components/detail-hero';
import { Footer } from '@/components/footer';

const effects = [
  ['Therapeutic / low', 'Heightened focus, wakefulness, reduced fatigue, and task persistence.', 'Elevated heart rate, mild blood-pressure increase, appetite suppression, and dry mouth.'],
  ['High / non-prescribed', 'Hyperactivity, grandiosity, compulsive behavior, rapid speech, and irritability.', 'Tachycardia, palpitations, sweating, dilated pupils, and jaw clenching.'],
  ['Acute toxicity', 'Severe paranoia, agitation, hyper-reflexia, tactile hallucinations, and acute delirium.', 'Malignant hyperthermia, arrhythmias, hypertensive crisis, and seizures.'],
] as const;

const consequences = [
  ['Neurochemical depletion', 'Prolonged supratherapeutic exposure can downregulate dopamine receptors, causing anhedonia, lethargy, and depression after cessation.'],
  ['Stimulant psychosis', 'Prolonged sleep deprivation or heavy use can produce paranoia, hallucinations, disorganized thinking, and loss of contact with reality.'],
  ['Cardiovascular strain', 'Excess norepinephrine drives alpha- and beta-adrenergic stimulation, increasing heart rate, vasoconstriction, and cardiac workload.'],
  ['Counterfeit-pill hazard', 'Unverified pills sold as Adderall may contain methamphetamine, fentanyl, or nitazenes rather than amphetamine salts.'],
] as const;

function Heading({ eyebrow, children, inverted = false }: { eyebrow: string; children: React.ReactNode; inverted?: boolean }) {
  return <div className="mb-7"><p className={`mb-2 text-xs font-extrabold uppercase tracking-[0.2em] ${inverted ? 'text-sun-soft' : 'text-teal-700'}`}>{eyebrow}</p><h2 className={`text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl ${inverted ? 'text-white' : 'text-lake-950'}`}>{children}</h2></div>;
}

export function AdderallEducationPage() {
  return <div className="min-h-screen text-slate-950">
    <CrisisStrip />
    <DetailHero eyebrow="Substance education guide" title={<>Adderall <span className="text-sun-soft">(mixed amphetamine salts)</span></>} description="A prescription central nervous system stimulant with significant cardiovascular, psychiatric, and counterfeit-pill risks when misused." backHref="/education" backLabel="Back to education guides" />
    <main className="mx-auto max-w-7xl space-y-8 px-5 py-12 sm:px-8 lg:py-16">
      <section className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr]"><article className="rounded-3xl border border-slate-900/5 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-10"><Heading eyebrow="Classification">How Adderall works</Heading><div className="space-y-5 text-base leading-7 text-slate-700"><p>Adderall is a mixture of dextroamphetamine and amphetamine salts. It is a central nervous system stimulant approved as a Schedule II prescription medication for ADHD and narcolepsy.</p><p>It reverses dopamine and norepinephrine transporters, causing substantial monoamine efflux into the synaptic cleft. It also inhibits monoamine oxidase and alters vesicular storage through VMAT2.</p><p>Excess norepinephrine produces alpha- and beta-adrenergic stimulation, accelerating heart rate and causing peripheral vasoconstriction.</p></div></article><aside className="rounded-3xl bg-lake-950 p-7 text-white shadow-xl shadow-slate-900/10 sm:p-10"><p className="text-xs font-extrabold uppercase tracking-[0.2em] text-sun-soft">Counterfeit-pill warning</p><h2 className="mt-4 text-3xl font-bold">A pill’s appearance cannot confirm its contents</h2><p className="mt-5 leading-7 text-teal-50/80">Street or unverified web purchases sold as “Adderall 30mg” may be counterfeit and contain illicit methamphetamine, fentanyl, or nitazenes.</p></aside></section>
      <section className="rounded-3xl border border-slate-900/5 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-10"><Heading eyebrow="Acute effects">Effects by exposure level</Heading><div className="grid gap-4 md:grid-cols-3">{effects.map(([level, cognitive, physical]) => <article key={level} className="rounded-2xl bg-lake-950 p-6 text-white shadow-lg shadow-slate-900/10"><p className="text-xs font-extrabold uppercase tracking-[0.16em] text-sun-soft">{level}</p><p className="mt-4 leading-7 text-slate-200">{cognitive}</p><p className="mt-4 border-t border-white/15 pt-4 leading-7 text-teal-50/80">{physical}</p></article>)}</div></section>
      <section className="grid gap-8 lg:grid-cols-2"><article className="rounded-3xl border border-red-200 bg-red-50 p-7 shadow-xl shadow-slate-900/5 sm:p-10"><Heading eyebrow="Medical emergency">Recognizing acute toxicity</Heading><p className="leading-7 text-slate-700">Severe agitation, paranoia, hallucinations, hyperthermia, chest pain, arrhythmia, hypertensive crisis, or seizures require immediate medical help.</p><div className="mt-6 rounded-2xl bg-sun-bright p-5 font-bold leading-6 text-white">Call 911 immediately for suspected stimulant toxicity. Do not leave the person alone or attempt to restrain someone who is delirious.</div></article><article className="rounded-3xl bg-lake-950 p-7 text-white shadow-xl shadow-slate-900/10 sm:p-10"><Heading eyebrow="Clinical context" inverted>Medical use is not the same as misuse</Heading><p className="leading-7 text-teal-50/80">Prescribed treatment is individualized and monitored. Taking more than prescribed, combining stimulants, or using an unverified product can change the risk profile dramatically.</p></article></section>
      <section className="rounded-3xl border border-slate-900/5 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-10"><Heading eyebrow="Long-term consequences">Health effects of prolonged heavy use</Heading><div className="grid gap-4 md:grid-cols-2">{consequences.map(([title, description]) => <article key={title} className="rounded-2xl bg-teal-50 ring-1 ring-teal-100 p-6"><h3 className="text-xl font-extrabold text-lake-950">{title}</h3><p className="mt-3 leading-7 text-slate-700">{description}</p></article>)}</div></section>
      <section className="rounded-3xl bg-gradient-to-br from-lake-950 to-lake-800 p-7 text-white shadow-xl shadow-slate-900/10 sm:p-10"><Heading eyebrow="Verified resources" inverted>Need help?</Heading><div className="grid gap-5 md:grid-cols-2"><div><h3 className="text-xl font-bold">SAMHSA National Helpline</h3><p className="mt-2 leading-7 text-teal-50/80">1-800-662-4357 · Free, confidential, 24/7 treatment referral and information.</p></div><div><h3 className="text-xl font-bold">Emergency help</h3><p className="mt-2 leading-7 text-teal-50/80">For chest pain, seizures, severe agitation, overheating, or loss of consciousness, call 911 immediately.</p></div></div></section>
    <div className="flex justify-center pt-4"><BackToEducationButton variant="light" /></div>
</main><Footer />
  </div>;
}

export default AdderallEducationPage;
