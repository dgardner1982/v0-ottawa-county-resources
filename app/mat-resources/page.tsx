import Link from 'next/link';
import { Phone, MapPin, Globe, Clock, Pill, Stethoscope, Users, ShieldCheck } from 'lucide-react';
import { Footer } from '@/components/footer';
import { CrisisStrip } from '@/components/crisis-strip';
import { DetailHero } from '@/components/detail-hero';

interface MATProvider {
  name: string;
  address: string;
  phone: string;
  website: string;
  hours: string;
  info: string;
}

const MAT_PROVIDERS: MATProvider[] = [
  {
    name: "Western Michigan Comprehensive Treatment Center",
    address: "3584 Fairlanes Ave SW STE 2, Grandville, MI 49418",
    phone: "(616) 797-2124",
    website: "ctcprograms.com",
    hours: "Mon–Fri 6:00 AM – 11:30 AM, Sat 6:30 AM – 9:30 AM",
    info: "Major provider of outpatient medication-assisted treatment for adults struggling with opioid use disorder. Offers methadone, Suboxone, and buprenorphine.",
  },
  {
    name: "Eastside Outpatient Services",
    address: "445 E Sherman Blvd, Muskegon, MI 49444",
    phone: "(231) 739-4359",
    website: "eastsidesac.com",
    hours: "Mon–Fri 6:30 AM – 11:00 AM, Sat 8:00 AM – 10:00 AM",
    info: "Located just north of Ottawa County, provides liquid methadone treatment coupled with counseling and rehabilitative services in a safe environment.",
  },
  {
    name: "Cherry Health – Muskegon Recovery Center",
    address: "1611 Oak Ave, Muskegon, MI 49442",
    phone: "(231) 767-1921",
    website: "cherryhealth.org",
    hours: "Mon–Fri 6:15 AM – 2:00 PM, Sat 6:30 AM – 10:30 AM",
    info: "Offers comprehensive MAT services including methadone and buprenorphine, integrated with individual and group therapy sessions.",
  },
  {
    name: "Holland Hospital Behavioral Health, Outpatient",
    address: "854 Washington Ave STE 330, Holland, MI 49423",
    phone: "(616) 355-3926",
    website: "hollandhospital.org",
    hours: "Mon–Thu 7:30 AM – 9:00 PM, Fri 7:30 AM – 5:00 PM",
    info: "Hospital-based outpatient behavioral health program offering buprenorphine and naltrexone alongside intensive outpatient services.",
  },
  {
    name: "Reach for Recovery",
    address: "483 Century Ln, Holland, MI 49423",
    phone: "(616) 396-5284",
    website: "reachforrecovery.org",
    hours: "Mon–Fri 8:00 AM – 5:00 PM",
    info: "Formerly known as OAR, provides outpatient and residential medication-assisted services tailored for both men and women in the Holland area.",
  },
  {
    name: "Pine Rest Holland Clinic",
    address: "926 S. Washington #210, Holland, MI 49423",
    phone: "(616) 820-3780",
    website: "pinerest.org",
    hours: "M-Th 8:30 AM – 8:00 PM, Fri 8:30 AM – 3:00 PM",
    info: "Comprehensive mental health and substance recovery services including medication-assisted treatment with psychiatric support.",
  }
];

const MEDICATION_GROUPS = [
  {
    title: 'Opioid use disorder (OUD)',
    medications: [
      {
        name: 'Buprenorphine',
        brands: 'Suboxone, Subutex, Sublocade',
        what: 'A partial opioid agonist.',
        does: 'Activates opioid receptors enough to relieve cravings and withdrawal symptoms. Its ceiling effect means higher doses do not increase euphoria or respiratory depression. Suboxone also includes naloxone to discourage injection.',
        use: 'Prescribed by certified healthcare providers in office-based settings or clinics, or administered as a monthly extended-release injection.',
      },
      {
        name: 'Methadone',
        brands: '',
        what: 'A long-acting full opioid agonist.',
        does: 'Fully binds to opioid receptors, eliminating cravings and withdrawal for 24 to 36 hours. Its slow action provides stability without the rapid spikes that trigger a high.',
        use: 'Highly regulated and dispensed daily through federally certified Opioid Treatment Programs.',
      },
      {
        name: 'Naltrexone',
        brands: 'Vivitrol, Revia',
        what: 'A full opioid antagonist.',
        does: 'Blocks opioid receptors, so using opioids while taking it does not produce euphoric effects or pain relief.',
        use: 'Used for relapse prevention after a complete detox period, typically 7 to 14 days opioid-free. It is commonly administered as a monthly intramuscular injection.',
      },
    ],
  },
  {
    title: 'Alcohol use disorder (AUD)',
    medications: [
      {
        name: 'Naltrexone',
        brands: 'Vivitrol, Revia',
        what: 'An opioid and endorphin receptor antagonist.',
        does: 'Blocks the pleasurable buzz and euphoric reward of drinking. This dulls cravings and reduces the likelihood of heavy drinking episodes.',
        use: 'Available as a daily oral pill or a monthly extended-release intramuscular injection. It can be initiated while someone is still drinking or after detox.',
      },
      {
        name: 'Acamprosate',
        brands: 'Campral',
        what: 'A neurochemical stabilizer.',
        does: 'Rebalances glutamate and GABA activity disrupted by chronic alcohol use. It relieves protracted withdrawal symptoms like restlessness, anxiety, and sleep disturbances to help prevent relapse.',
        use: 'Taken orally three times daily. It is started after detoxification and is intended for individuals aiming for total abstinence.',
      },
      {
        name: 'Disulfiram',
        brands: 'Antabuse',
        what: 'An alcohol metabolism inhibitor.',
        does: 'Blocks the enzyme that breaks down acetaldehyde. Consuming alcohol causes rapid, unpleasant reactions such as flushing, nausea, headache, and palpitations.',
        use: 'Taken as a daily oral pill. It functions as a psychological deterrent for individuals committed to abstinence and requires medical supervision.',
      },
    ],
  },
];

const PILLARS = [
  { icon: Pill, title: 'Methadone', text: 'A synthetic opioid that prevents withdrawal and reduces cravings' },
  { icon: ShieldCheck, title: 'Buprenorphine (Suboxone)', text: "A partial opioid agonist that's safer and has lower overdose risk" },
  { icon: Stethoscope, title: 'Naltrexone', text: 'An opioid antagonist that blocks the effects of opioids' },
  { icon: Users, title: 'Counseling & support', text: 'Behavioral therapy and peer support are essential components' },
];

const STEPS = [
  ['Contact a provider', 'Call any of the MAT providers listed above to learn about their programs'],
  ['Initial assessment', "You'll undergo an evaluation to determine the best treatment plan"],
  ['Medication selection', 'Discuss with your provider which medication is right for you'],
  ['Begin treatment', 'Start your medication and attend counseling sessions regularly'],
  ['Ongoing support', 'Continue with therapy and support groups for best outcomes'],
];

const BENEFITS = [
  'Reduces cravings and withdrawal symptoms',
  'Decreases illicit drug use',
  'Improves retention in treatment',
  'Reduces risk of overdose',
  'Improves employment and social outcomes',
  'Safe and effective when used as prescribed',
  'Allows for stable, productive life',
];

export default function MATResourcesPage() {
  return (
    <>
      <CrisisStrip />
      <DetailHero
        eyebrow="Evidence-based recovery"
        title={
          <>
            Medication <span className="text-sun-soft">assisted</span> treatment
          </>
        }
        description="Medication-assisted treatment (MAT) combines FDA-approved medications with counseling and behavioral therapies to treat opioid and alcohol use disorders. It is one of the most effective evidence-based approaches available."
      >
        <a
          href="#providers"
          className="btn-sun"
        >
          Find a treatment provider
        </a>
        <Link
          href="/support-groups"
          className="inline-flex min-h-12 items-center rounded-full bg-white/10 px-6 font-bold text-white ring-1 ring-white/20 transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Support groups
        </Link>
      </DetailHero>

      <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
        <section aria-labelledby="what-is-mat" className="mb-16">
          <div className="mb-8 max-w-3xl">
            <h2 id="what-is-mat" className="font-display text-3xl font-extrabold tracking-tight text-lake-950 sm:text-4xl">
              What is medication assisted treatment?
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-700">
              MAT incorporates medications such as methadone, buprenorphine, and naltrexone alongside behavioral therapy and wraparound support services. By addressing both the physical and psychological dimensions of opioid and alcohol use disorders, MAT strengthens treatment retention and fosters sustained personal stability.
            </p>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-3xl border border-slate-900/5 bg-white p-6 shadow-lg shadow-slate-900/5">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-lake-900 text-white shadow-md shadow-teal-900/20">
                  <Icon aria-hidden="true" size={22} />
                </span>
                <h3 className="mt-4 font-display text-lg font-extrabold text-lake-950">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="mat-details-heading" className="mb-16 overflow-hidden rounded-[2rem] border border-slate-900/5 bg-white shadow-xl shadow-slate-900/5">
          <div className="relative overflow-hidden bg-lake-950 px-6 py-10 text-white sm:px-10">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(36rem_16rem_at_90%_0%,rgba(255,122,69,0.30),transparent_70%)]" />
            <div className="relative">
              <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.2em] text-sun-soft">Treatment and recovery options</p>
              <h2 id="mat-details-heading" className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Understanding MAT medications</h2>
              <p className="mt-4 max-w-4xl text-base leading-7 text-teal-50/80 sm:text-lg">
                MAT, increasingly referred to as MOUD (Medications for Opioid Use Disorder) or MAUD (Medications for Alcohol Use Disorder), combines FDA-approved medications with counseling, behavioral therapies, and social support services.
              </p>
            </div>
          </div>

          <div className="space-y-10 px-6 py-8 sm:px-10">
            <div className="rounded-2xl bg-teal-50 p-6 ring-1 ring-teal-200">
              <h3 className="font-display text-xl font-extrabold text-lake-950">How MAT supports recovery</h3>
              <p className="mt-3 leading-7 text-slate-700">
                Rather than substituting one drug for another, MAT helps normalize brain chemistry, blocks the euphoric effects of substances, relieves severe physiological cravings, and prevents withdrawal without inducing a high.
              </p>
            </div>

            {MEDICATION_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="mb-5 flex items-center gap-3 font-display text-2xl font-extrabold tracking-tight text-lake-950">
                  <span aria-hidden="true" className="h-6 w-1.5 rounded-full bg-gradient-to-b from-sun-bright to-sun-soft" />
                  {group.title}
                </h3>
                <div className="grid gap-5 lg:grid-cols-3">
                  {group.medications.map((med) => (
                    <article key={`${group.title}-${med.name}`} className="rounded-2xl border border-slate-900/5 bg-slate-50 p-6">
                      <h4 className="font-display text-xl font-extrabold text-lake-950">{med.name}</h4>
                      {med.brands && <p className="mt-1 text-sm font-bold text-teal-700">{med.brands}</p>}
                      <dl className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
                        <div><dt className="font-bold text-lake-950">What it is</dt><dd>{med.what}</dd></div>
                        <div><dt className="font-bold text-lake-950">What it does</dt><dd>{med.does}</dd></div>
                        <div><dt className="font-bold text-lake-950">Use</dt><dd>{med.use}</dd></div>
                      </dl>
                    </article>
                  ))}
                </div>
              </div>
            ))}

            <p className="rounded-2xl border border-sun-soft/50 bg-orange-50 p-5 text-sm leading-6 text-slate-800">
              <strong>Important:</strong> Treatment should be individualized with a qualified healthcare professional. Do not start, stop, or change medication without medical guidance.
            </p>
          </div>
        </section>

        <section id="providers" aria-labelledby="providers-heading" className="mb-16 scroll-mt-24">
          <h2 id="providers-heading" className="mb-8 font-display text-3xl font-extrabold tracking-tight text-lake-950 sm:text-4xl">
            Find a treatment provider
          </h2>
          <ul className="grid gap-5 lg:grid-cols-2">
            {MAT_PROVIDERS.map((provider) => (
              <li key={provider.name} className="relative flex flex-col overflow-hidden rounded-3xl border border-slate-900/5 bg-white shadow-lg shadow-slate-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-900/10">
                <span aria-hidden="true" className="h-1.5 bg-gradient-to-r from-teal-500 via-sun-soft to-sun-bright" />
                <div className="flex flex-1 flex-col gap-5 p-6 sm:p-7">
                  <div>
                    <h3 translate="no" className="notranslate font-display text-xl font-extrabold leading-snug tracking-tight text-lake-950">{provider.name}</h3>
                    <p className="mt-2 leading-7 text-slate-600">{provider.info}</p>
                  </div>
                  <dl className="space-y-4">
                    <div className="flex items-start gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-teal-100"><MapPin aria-hidden="true" size={18} /></span>
                      <div>
                        <dt className="text-sm font-bold text-lake-950">Address</dt>
                        <dd>
                          <a className="text-slate-700 underline decoration-slate-300 underline-offset-4 hover:text-teal-800" href={`https://maps.google.com/?q=${encodeURIComponent(provider.address)}`} target="_blank" rel="noopener noreferrer">{provider.address}</a>
                        </dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-teal-100"><Clock aria-hidden="true" size={18} /></span>
                      <div>
                        <dt className="text-sm font-bold text-lake-950">Hours</dt>
                        <dd className="text-slate-700">{provider.hours}</dd>
                      </div>
                    </div>
                  </dl>
                  <div className="mt-auto flex flex-wrap gap-3">
                    <a
                      href={`tel:${provider.phone.replace(/\D/g, '')}`}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-teal-700 px-5 font-bold text-white shadow-md shadow-teal-900/20 transition hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                    >
                      <Phone aria-hidden="true" size={16} /> {provider.phone}
                    </a>
                    <a
                      href={`https://${provider.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-teal-700/30 px-5 font-bold text-teal-800 transition hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                    >
                      <Globe aria-hidden="true" size={16} /> {provider.website}
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div className="mb-16 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <section aria-labelledby="getting-started" className="rounded-3xl border border-slate-900/5 bg-white p-8 shadow-lg shadow-slate-900/5">
            <h2 id="getting-started" className="font-display text-2xl font-extrabold tracking-tight text-lake-950">Getting started with MAT</h2>
            <p className="mt-3 leading-7 text-slate-600">If you or someone you know is struggling with opioid addiction, MAT can be an effective path to recovery:</p>
            <ol className="mt-6 space-y-5">
              {STEPS.map(([title, text], i) => (
                <li key={title} className="flex gap-4">
                  <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sun-bright to-sun font-display font-extrabold text-white">{i + 1}</span>
                  <p className="leading-7 text-slate-700"><strong className="text-lake-950">{title}:</strong> {text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="benefits" className="rounded-3xl border border-teal-200 bg-teal-50 p-8">
            <h2 id="benefits" className="font-display text-2xl font-extrabold tracking-tight text-lake-950">Benefits of MAT</h2>
            <ul className="mt-5 space-y-3 leading-7 text-slate-700">
              {BENEFITS.map((benefit) => (
                <li key={benefit} className="flex gap-3"><span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-teal-600" />{benefit}</li>
              ))}
            </ul>
          </section>
        </div>

        <section className="relative overflow-hidden rounded-[2rem] bg-lake-950 p-8 text-center text-white sm:p-12">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(40rem_16rem_at_50%_-20%,rgba(255,122,69,0.35),transparent_70%)]" />
          <div className="relative">
            <h2 className="font-display text-3xl font-extrabold tracking-tight">Need additional support?</h2>
            <p className="mx-auto mt-3 max-w-2xl text-lg leading-8 text-teal-50/80">
              MAT works best when combined with counseling, peer support, and other recovery services. Check out our other resources for comprehensive support.
            </p>
            <Link href="/" className="btn-sun mt-7 inline-flex">Browse all resources</Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
