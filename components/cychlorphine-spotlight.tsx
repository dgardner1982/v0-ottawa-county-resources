import Image from 'next/image';
import Link from 'next/link';
import { HeartPulse, SearchX, Zap } from 'lucide-react';

const marketForms = [
  'Pure, as a white powder',
  'Mixed with other drugs like fentanyl and cocaine',
  'Pressed into counterfeit prescription pills',
];

const keyFacts = [
  { icon: Zap, title: 'Highly potent', text: 'More potent than fentanyl.' },
  { icon: SearchX, title: 'Hard to detect', text: 'Standard fentanyl test strips will not detect cychlorphine.' },
  { icon: HeartPulse, title: 'Overdose reversal', text: 'Overdoses may require multiple doses of naloxone (Narcan).' },
];

const emergencySteps = ['Call 911 immediately', 'Administer naloxone right away', 'Be prepared to give multiple doses'];

export function CychlorphineSpotlight({ id, showGuideLink = false }: { id?: string; showGuideLink?: boolean }) {
  return (
    <section id={id} aria-labelledby="cychlorphine-spotlight-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-900/5 bg-white shadow-xl shadow-slate-900/5">
      <div aria-hidden="true" className="h-1.5 bg-gradient-to-r from-teal-400 via-sun-soft to-sun-bright" />
      <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
        <figure className="self-start">
          <a
            href="/images/cychlorphine-infographic.png"
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600"
          >
            <Image
              src="/images/cychlorphine-infographic.png"
              alt="Cychlorphine infographic. Cychlorphine is a highly potent and potentially deadly synthetic opioid that appears pure, mixed with fentanyl and cocaine, or pressed into counterfeit pills. It is more potent than fentanyl, standard fentanyl test strips will not detect it, and overdoses may require multiple doses of naloxone. It has no medical use. In an emergency: call 911, give naloxone right away, and be prepared to give multiple doses."
              width={814}
              height={769}
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="h-auto w-full rounded-2xl ring-1 ring-slate-900/10 transition hover:ring-teal-600/50"
            />
            <span className="sr-only">Open the infographic full size in a new tab</span>
          </a>
          <figcaption className="mt-3 text-xs leading-5 text-slate-600">Public safety infographic summarizing the facts below. Select the image to view it full size.</figcaption>
        </figure>

        <div>
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.2em] text-orange-700">Emerging threat</p>
          <h2 id="cychlorphine-spotlight-title" className="text-balance font-display text-3xl font-extrabold tracking-tight text-lake-950 sm:text-4xl">What is cychlorphine?</h2>
          <p className="mt-4 text-pretty text-base leading-8 text-slate-700">
            Cychlorphine is a highly potent and potentially deadly synthetic opioid. It has no medical use.
          </p>

          <h3 className="mt-6 font-display text-lg font-extrabold text-lake-950">How it appears on the illicit market</h3>
          <ul className="mt-3 space-y-2 text-slate-700">
            {marketForms.map((form) => (
              <li key={form} className="flex gap-3 leading-7">
                <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-sun-bright" />
                {form}
              </li>
            ))}
          </ul>

          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {keyFacts.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-900/5">
                <Icon aria-hidden="true" className="h-6 w-6 text-orange-700" />
                <h3 className="mt-3 font-display text-base font-extrabold text-lake-950">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-700">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative overflow-hidden bg-lake-950 p-7 text-white sm:p-10">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(26rem_12rem_at_100%_0%,rgba(255,122,69,0.30),transparent_70%)]" />
        <div className="relative">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-sun-soft">Emergency response</p>
          <ol className="mt-4 grid gap-4 sm:grid-cols-3">
            {emergencySteps.map((step, index) => (
              <li key={step} className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sun-bright font-display text-base font-extrabold text-lake-950">{index + 1}</span>
                <span className="font-bold leading-6">{step}</span>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="tel:911" className="inline-flex min-h-11 items-center rounded-full bg-white px-5 font-bold text-lake-950 underline underline-offset-4 transition hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Call 911 for an emergency</a>
            <Link href="/naloxone-locations" className="inline-flex min-h-11 items-center rounded-full bg-white/10 px-5 font-bold text-white underline underline-offset-4 ring-1 ring-white/25 transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Find naloxone</Link>
            {showGuideLink ? (
              <Link href="/drug/cychlorphine" className="inline-flex min-h-11 items-center rounded-full bg-sun-bright px-5 font-bold text-lake-950 transition hover:bg-sun-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Read the full cychlorphine guide</Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
