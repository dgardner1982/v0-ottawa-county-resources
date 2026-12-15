'use client';

import { BackToEducationButton } from '@/components/back-to-education-button';
import { CrisisStrip } from '@/components/crisis-strip';
import { DetailHero } from '@/components/detail-hero';
import { Footer } from '@/components/footer';

const risks = [
  ['Rapid dependence', 'Nicotine activates reward pathways within seconds, reinforcing compulsive use and tolerance across combusted, vaped, and oral products.'],
  ['Cardiovascular strain', 'Adrenaline-driven vasoconstriction raises heart rate, vascular resistance, and blood pressure.'],
  ['Youth impact', 'High-potency disposable vapes and flavored pouches can establish physical dependence in adolescents who have never smoked.'],
  ['Product hazards', 'Unregulated cartridges may contain toxic thermal degradation products, unauthorized flavoring chemicals, or residual contaminants.'],
] as const;

function Heading({ eyebrow, children, inverted = false }: { eyebrow: string; children: React.ReactNode; inverted?: boolean }) {
  return <div className="mb-7"><p className={`mb-2 text-xs font-extrabold uppercase tracking-[0.2em] ${inverted ? 'text-sun-soft' : 'text-teal-700'}`}>{eyebrow}</p><h2 className={`text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl ${inverted ? 'text-white' : 'text-lake-950'}`}>{children}</h2></div>;
}

export function NicotineEducationPage() {
  return <div className="min-h-screen text-slate-950">
    <CrisisStrip />
    <DetailHero eyebrow="Substance education guide" title={<>Nicotine</>} description="A powerful stimulant found in combusted tobacco, vapes, oral pouches, smokeless tobacco, and nicotine-replacement products." backHref="/education" backLabel="Back to education guides" />
    <main className="mx-auto max-w-7xl space-y-8 px-5 py-12 sm:px-8 lg:py-16">
      <section className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr]"><article className="rounded-3xl border border-slate-900/5 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-10"><Heading eyebrow="Classification">How nicotine works</Heading><div className="space-y-5 text-base leading-7 text-slate-700"><p>Nicotine is a naturally occurring pyridine alkaloid, central nervous system stimulant, and autonomic ganglion agonist.</p><p>It binds presynaptic nicotinic acetylcholine receptors throughout the brain and peripheral nervous system, triggering dopamine release in the mesolimbic nucleus accumbens. It also releases norepinephrine, acetylcholine, glutamate, and beta-endorphin.</p><p>Activation of adrenal receptors releases epinephrine, causing vasoconstriction, increased vascular resistance, a faster heart rate, and an immediate blood-pressure spike.</p></div></article><aside className="rounded-3xl bg-lake-950 p-7 text-white shadow-xl shadow-slate-900/10 sm:p-10"><p className="text-xs font-extrabold uppercase tracking-[0.2em] text-sun-soft">Modern delivery systems</p><h2 className="mt-4 text-3xl font-bold">Nicotine salts absorb quickly</h2><p className="mt-5 leading-7 text-teal-50/80">Synthetic nicotine salts lower pH and reduce throat harshness, allowing high concentrations—up to 50 mg/mL—to be inhaled and reach the brain within seconds.</p></aside></section>
      <section className="rounded-3xl border border-slate-900/5 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-10"><Heading eyebrow="Products and context">Where nicotine is found</Heading><div className="grid gap-4 md:grid-cols-2"><article className="rounded-2xl bg-lake-950 p-6 text-white"><h3 className="text-xl font-bold">Commercial forms</h3><p className="mt-3 leading-7 text-teal-50/80">Cigarettes, cigars, disposable vapes, pods, oral pouches, smokeless dip, patches, gum, and lozenges.</p></article><article className="rounded-2xl bg-teal-50 ring-1 ring-teal-100 p-6"><h3 className="text-xl font-extrabold text-lake-950">Youth and adolescent impact</h3><p className="mt-3 leading-7 text-slate-700">Flavored synthetic pouches and modern disposable vaporizers are engineered for rapid absorption, which can drive dependence among youth who have never smoked tobacco.</p></article></div></section>
      <section className="grid gap-8 lg:grid-cols-2"><article className="rounded-3xl border border-red-200 bg-red-50 p-7 shadow-xl shadow-slate-900/5 sm:p-10"><Heading eyebrow="Medical emergency">Nicotine poisoning</Heading><p className="leading-7 text-slate-700">Heavy exposure can cause nausea, vomiting, dizziness, sweating, confusion, tremors, abnormal heart rhythms, seizures, and breathing problems. Call Poison Control or 911 for severe symptoms, especially after liquid exposure.</p><div className="mt-6 rounded-2xl bg-sun-bright p-5 font-bold leading-6 text-white">Keep e-liquids and nicotine products away from children and pets. Do not induce vomiting after an ingestion; contact Poison Control for instructions.</div></article><article className="rounded-3xl bg-lake-950 p-7 text-white shadow-xl shadow-slate-900/10 sm:p-10"><Heading eyebrow="Unregulated supply" inverted>Counterfeit and cartridge hazards</Heading><p className="leading-7 text-teal-50/80">Black-market vape cartridges may contain toxic thermal-degradation agents, unauthorized flavoring compounds such as diacetyl, and residual contaminants. Product labels cannot guarantee contents or dose.</p></article></section>
      <section className="rounded-3xl border border-slate-900/5 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-10"><Heading eyebrow="Long-term consequences">Risks of repeated exposure</Heading><div className="grid gap-4 md:grid-cols-2">{risks.map(([title, description]) => <article key={title} className="rounded-2xl bg-teal-50 ring-1 ring-teal-100 p-6"><h3 className="text-xl font-extrabold text-lake-950">{title}</h3><p className="mt-3 leading-7 text-slate-700">{description}</p></article>)}</div></section>
      <section className="rounded-3xl bg-gradient-to-br from-lake-950 to-lake-800 p-7 text-white shadow-xl shadow-slate-900/10 sm:p-10"><Heading eyebrow="Verified resources" inverted>Need help quitting?</Heading><div className="grid gap-5 md:grid-cols-2"><div><h3 className="text-xl font-bold">Nicotine replacement</h3><p className="mt-2 leading-7 text-teal-50/80">Patches, gum, and lozenges can help manage cravings. Talk with a clinician or pharmacist about the safest option for you.</p></div><div><h3 className="text-xl font-bold">Local support</h3><p className="mt-2 leading-7 text-teal-50/80">Call 2-1-1 for local recovery resources. Call 911 for severe poisoning, seizures, or breathing problems.</p></div></div></section>
    <div className="flex justify-center pt-4"><BackToEducationButton variant="light" /></div>
</main><Footer />
  </div>;
}

export default NicotineEducationPage;
