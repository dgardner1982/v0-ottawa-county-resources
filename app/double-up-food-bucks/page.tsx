import Link from 'next/link';
import { CalendarDays, MapPin, Snowflake, Infinity as InfinityIcon, Hourglass } from 'lucide-react';
import { Footer } from '@/components/footer';
import { CrisisStrip } from '@/components/crisis-strip';
import { DetailHero } from '@/components/detail-hero';

const UPDATES = [
  {
    icon: InfinityIcon,
    title: 'Unlimited earn & spend',
    text: 'The previous $20 per day limit has been removed. You can now earn and spend an unlimited amount of Double Up Food Bucks on fresh or frozen fruits and vegetables when using your Bridge Card.',
  },
  {
    icon: Snowflake,
    title: 'Frozen produce included',
    text: 'You can now use Double Up Food Bucks for frozen fruits and vegetables, provided they have no added salt, sugar, or fats.',
  },
  {
    icon: Hourglass,
    title: 'Expiration rules',
    text: 'Any benefits earned in 2025 expired on April 1, 2026. Moving forward, benefits earned in 2026 are available for 90 days from the date they were earned.',
  },
];

const MARKETS = [
  { name: 'Holland Farmers Market', location: '150 W. 8th St, Holland', schedule: 'Wed & Sat, 8 AM – 2 PM (May–Oct)' },
  { name: 'Grand Haven Farmers Market', location: '300 N. Harbor Dr, Grand Haven', schedule: 'Wed & Sat, 8 AM – 1 PM (May–Oct)' },
  { name: 'Terra Square Farmers Market', location: '3380 Chicago Dr, Hudsonville', schedule: 'Wed, 9 AM – 1 PM (June–Sept)' },
  { name: 'Spring Lake Farm & Garden', location: '225 E. Exchange Ave, Spring Lake', schedule: 'Thu, 9 AM – 2 PM (June–Oct)' },
];

const STORES = [
  { name: 'Family Fare (Holland)', location: '1185 S. Washington Ave & 993 Butternut Dr' },
  { name: 'Family Fare (Hudsonville)', location: '5221 Cherry Ave' },
  { name: 'Family Fare (Zeeland)', location: '9479 Riley St' },
];

const HOW_TO = [
  {
    title: 'At a farmers market',
    steps: [
      'Go to the Information Booth first',
      'Swipe your Bridge Card for the amount you want to spend',
      'You will receive wooden tokens (for any SNAP-eligible food) and an equal amount of silver tokens (specifically for Michigan-grown fruits and vegetables)',
    ],
  },
  {
    title: 'At a grocery store',
    steps: [
      'Use your Bridge Card to buy fresh or frozen produce',
      'The system will automatically track your earnings on your store loyalty account or provide a coupon for your next visit',
    ],
  },
];

function TokenPair() {
  return (
    <div aria-hidden="true" className="flex items-center justify-center gap-4 sm:gap-6">
      <div className="flex size-32 flex-col items-center justify-center rounded-full bg-gradient-to-br from-sun-soft via-sun-bright to-sun text-center text-white shadow-2xl shadow-sun/40 ring-8 ring-white/10 sm:size-40">
        <span className="font-display text-4xl font-extrabold sm:text-5xl">$1</span>
        <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] sm:text-xs">Wooden token</span>
      </div>
      <span className="font-display text-4xl font-extrabold text-sun-soft">+</span>
      <div className="flex size-32 flex-col items-center justify-center rounded-full bg-gradient-to-br from-white via-slate-200 to-slate-400 text-center text-lake-950 shadow-2xl shadow-black/30 ring-8 ring-white/10 sm:size-40">
        <span className="font-display text-4xl font-extrabold sm:text-5xl">$1</span>
        <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] sm:text-xs">Silver token</span>
      </div>
    </div>
  );
}

export default function DoubleUpFoodBucksPage() {
  return (
    <>
      <CrisisStrip />
      <DetailHero
        eyebrow="Food assistance · Ottawa County"
        title={
          <>
            Double Up Food Bucks <span className="text-sun-soft">2026</span>
          </>
        }
        description="Making fresh produce more affordable for Ottawa County families. Spend your Bridge Card on fruits and vegetables and get the same amount back."
        aside={<TokenPair />}
      >
        <a href="#markets" className="btn-sun">Find a market</a>
        <a
          href="#how-to"
          className="inline-flex min-h-12 items-center rounded-full bg-white/10 px-6 font-bold text-white ring-1 ring-white/20 transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          How it works
        </a>
      </DetailHero>

      <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
        <p className="mb-16 max-w-3xl text-xl leading-9 text-slate-700">
          The &ldquo;2 for 1&rdquo; program you&apos;re looking for is the <strong className="text-lake-950">Double Up Food Bucks (DUFB) program</strong>. In 2026, significant updates have been made to make it even easier for families in Ottawa County to access fresh produce.
        </p>

        <section aria-labelledby="updates" className="mb-16">
          <h2 id="updates" className="mb-8 font-display text-3xl font-extrabold tracking-tight text-lake-950 sm:text-4xl">Major 2026 program updates</h2>
          <ul className="grid gap-5 md:grid-cols-3">
            {UPDATES.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-3xl border border-slate-900/5 bg-white p-7 shadow-lg shadow-slate-900/5">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-lake-900 text-white shadow-md shadow-teal-900/20">
                  <Icon aria-hidden="true" size={24} />
                </span>
                <h3 className="mt-5 font-display text-xl font-extrabold text-lake-950">{title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="markets" aria-labelledby="markets-heading" className="mb-16 scroll-mt-24">
          <h2 id="markets-heading" className="font-display text-3xl font-extrabold tracking-tight text-lake-950 sm:text-4xl">Participating farmers markets</h2>
          <p className="mb-8 mt-3 max-w-3xl text-lg leading-8 text-slate-600">
            Most farmers markets use a token system. You visit the information booth, tell them how much you want to spend from your Bridge Card, and they will match that amount with silver Double Up tokens.
          </p>
          <ul className="grid gap-5 md:grid-cols-2">
            {MARKETS.map((market) => (
              <li key={market.name} className="relative overflow-hidden rounded-3xl border border-slate-900/5 bg-white shadow-lg shadow-slate-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-900/10">
                <span aria-hidden="true" className="block h-1.5 bg-gradient-to-r from-teal-500 via-sun-soft to-sun-bright" />
                <div className="space-y-4 p-6">
                  <h3 className="font-display text-xl font-extrabold text-lake-950">{market.name}</h3>
                  <p className="flex items-start gap-3 text-slate-700">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-teal-100"><MapPin aria-hidden="true" size={18} /></span>
                    <a className="pt-1.5 underline decoration-slate-300 underline-offset-4 hover:text-teal-800" href={`https://maps.google.com/?q=${encodeURIComponent(market.location)}`} target="_blank" rel="noopener noreferrer">{market.location}</a>
                  </p>
                  <p className="flex items-start gap-3 text-slate-700">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-sun ring-1 ring-orange-100"><CalendarDays aria-hidden="true" size={18} /></span>
                    <span className="pt-1.5">{market.schedule}</span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="stores-heading" className="mb-16">
          <h2 id="stores-heading" className="font-display text-3xl font-extrabold tracking-tight text-lake-950 sm:text-4xl">Participating grocery stores</h2>
          <p className="mb-8 mt-3 max-w-3xl text-lg leading-8 text-slate-600">
            In grocery stores, the program usually works through a loyalty card (like the Yes Card) or an automatic coupon printed on your receipt.
          </p>
          <ul className="grid gap-5 md:grid-cols-3">
            {STORES.map((store) => (
              <li key={store.name} className="rounded-3xl border border-teal-200 bg-teal-50 p-6">
                <h3 className="font-display text-lg font-extrabold text-lake-950">{store.name}</h3>
                <a className="mt-2 inline-block leading-7 text-slate-700 underline decoration-teal-300 underline-offset-4 hover:text-teal-800" href={`https://maps.google.com/?q=${encodeURIComponent(store.location)}`} target="_blank" rel="noopener noreferrer">{store.location}</a>
              </li>
            ))}
          </ul>
        </section>

        <section id="how-to" aria-labelledby="how-heading" className="mb-16 scroll-mt-24">
          <h2 id="how-heading" className="mb-8 font-display text-3xl font-extrabold tracking-tight text-lake-950 sm:text-4xl">How to use the program</h2>
          <div className="grid gap-5 lg:grid-cols-2">
            {HOW_TO.map((block) => (
              <div key={block.title} className="rounded-3xl border border-slate-900/5 bg-white p-8 shadow-lg shadow-slate-900/5">
                <h3 className="font-display text-2xl font-extrabold text-lake-950">{block.title}</h3>
                <ol className="mt-6 space-y-5">
                  {block.steps.map((step, i) => (
                    <li key={step} className="flex gap-4">
                      <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sun-bright to-sun font-display font-extrabold text-white">{i + 1}</span>
                      <p className="leading-7 text-slate-700">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        <section className="relative overflow-hidden rounded-[2rem] bg-lake-950 p-8 text-center text-white sm:p-12">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(40rem_16rem_at_50%_-20%,rgba(255,122,69,0.35),transparent_70%)]" />
          <div className="relative">
            <h2 className="font-display text-3xl font-extrabold tracking-tight">Ready to stretch your food budget?</h2>
            <p className="mx-auto mt-3 max-w-2xl text-lg leading-8 text-teal-50/80">
              Visit your nearest participating farmers market or grocery store today to start earning Double Up Food Bucks on fresh produce.
            </p>
            <Link href="/" className="btn-sun mt-7 inline-flex">Back to Ottawa County resources</Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
