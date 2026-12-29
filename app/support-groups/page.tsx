import Link from 'next/link';
import { ExternalLink, HeartHandshake, Brain, RefreshCw, Users, MapPin, CalendarDays, type LucideIcon } from 'lucide-react';
import { Footer } from '@/components/footer';
import { CrisisStrip } from '@/components/crisis-strip';
import { cms } from '@/lib/cms'
import { DetailHero } from '@/components/detail-hero';

const categoryIcons: LucideIcon[] = [HeartHandshake, Brain, RefreshCw, Users];

export default async function SupportGroupsPage() {
  const fallbackSupportGroups = [
    {
      category: "Substance Recovery",
      icon: "🛡️",
      color: "orange",
      groups: [
        {
          name: "Alcoholics Anonymous (AA)",
          description: "Fellowship for people recovering from alcohol addiction using 12-step program",
          link: "https://www.aa.org",
          findMeetings: "https://www.aa.org/find-aa"
        },
        {
          name: "Narcotics Anonymous (NA)",
          description: "Support for recovery from drug addiction through peer support and 12-step principles",
          link: "https://www.na.org",
          findMeetings: "https://www.na.org/meetingsearch/find-na/"
        },
        {
          name: "SMART Recovery",
          description: "Science-based approach emphasizing self-empowerment and 4-point program",
          link: "https://www.smartrecovery.org",
          findMeetings: "https://meetings.smartrecovery.org/meetings"
        },
        {
          name: "Crystal Meth Anonymous (CMA)",
          description: "Specifically for those struggling with methamphetamine addiction",
          link: "https://www.crystalmeth.org",
          findMeetings: "https://www.crystalmeth.org/meetings"
        },
        {
          name: "Cocaine Anonymous (CA)",
          description: "12-step program specifically for cocaine and other stimulant addiction",
          link: "https://www.ca.org",
          findMeetings: "https://www.camichigan.org"
        },
        {
          name: "Recovery Dharma",
          description: "Buddhist-inspired approach to addiction recovery emphasizing mindfulness",
          link: "https://www.recoverydharma.org",
          findMeetings: "https://www.recoverydharma.org/meetings/"
        },
        {
          name: "LifeRing Secular Recovery",
          description: "Secular alternative recovery community emphasizing self-directed change",
          link: "https://www.lifering.org",
          findMeetings: "https://meetings.lifering.org/meetings/?scope=hide"
        },
        {
          name: "Celebrate Recovery",
          description: "A free, Christ-centered, biblically based 12-step recovery program",
          link: "https://celebraterecovery.com",
          findMeetings: "https://crlocator.com"
        }
      ]
    },
    {
      category: "Mental Health & Grief",
      icon: "🧠",
      color: "blue",
      groups: [
        {
          name: "Emotional Health Anonymous (EHA)",
          description: "Peer support for those recovering from emotional and mental health issues",
          link: "https://www.emotionalhealthanonymous.org",
          findMeetings: "https://www.emotionalhealthanonymous.org/meetings"
        },
        {
          name: "GriefShare",
          description: "Support for those grieving loss through structured sessions and community",
          link: "https://www.griefshare.org",
          findMeetings: "https://find.griefshare.org/find?_ga=2.184560737.918092790.1772460579-79549064.1772460579&_gl=1*jtw4hu*_gcl_au*OTEwMzQ5NjU2LjE3NzI0NjA1Nzk."
        },
        {
          name: "The Dinner Party",
          description: "Community for young adults grieving any loss",
          link: "https://www.thedinnerparty.org",
          findMeetings: "https://www.thedinnerparty.org/tables"
        }
      ]
    },
    {
      category: "Behavioral & Compulsive Disorders",
      icon: "🔄",
      color: "pink",
      groups: [
        {
          name: "Sex Addicts Anonymous (SAA)",
          description: "12-step program for those struggling with sex addiction and sexual compulsivity",
          link: "http://saa-recovery.org",
          findMeetings: "http://saa-recovery.org/meetings"
        },
        {
          name: "Sexaholics Anonymous (SA)",
          description: "Support group focused on sexual addiction recovery",
          link: "https://www.sa.org",
          findMeetings: "https://www.sa.org/meetings/"
        },
        {
          name: "Gamblers Anonymous (GA)",
          description: "12-step program for those struggling with gambling addiction",
          link: "http://www.gamblersanonymous.org",
          findMeetings: "https://www.gamblersanonymous.org/find-a-meeting/"
        },
        {
          name: "Overeaters Anonymous (OA)",
          description: "12-step program for those with compulsive eating and food-related issues",
          link: "https://www.oa.org",
          findMeetings: "https://www.oa.org/find-a-meeting"
        },
        {
          name: "Debtors Anonymous (DA)",
          description: "12-step program for those struggling with compulsive spending and debt",
          link: "https://www.debtorsanonymous.org",
          findMeetings: "https://www.debtorsanonymous.org/meeting-search-virtual/?mytz=Y&myoffset=-5"
        }
      ]
    },
    {
      category: "Family & Loved Ones Support",
      icon: "👨‍👩‍👧",
      color: "purple",
      groups: [
        {
          name: "Al-Anon/Alateen",
          description: "Support for families and friends affected by someone else's drinking",
          link: "https://www.al-anon.org",
          findMeetings: "https://www.al-anon.org/al-anon-meetings/find-an-al-anon-meeting/"
        },
        {
          name: "Nar-Anon",
          description: "Support for families and friends affected by someone's drug addiction",
          link: "https://www.nar-anon.org",
          findMeetings: "https://www.nar-anon.org/find-a-meeting"
        },
        {
          name: "CODA (Codependents Anonymous)",
          description: "For those in codependent relationships and seeking recovery",
          link: "https://coda.org",
          findMeetings: "https://coda.org/find-a-meeting/"
        },
        {
          name: "Gam-Anon",
          description: "Support for families and friends of those with gambling addiction",
          link: "https://www.gam-anon.org",
          findMeetings: "https://www.gam-anon.org/meeting-directory"
        }
      ]
    }
      ];
  const cmsGroupEntries = (await cms.getEntries('peerGroups'))
    .filter((entry) => entry.data.status === 'published')
    .sort((a, b) => a.data.categoryOrder - b.data.categoryOrder || a.data.displayOrder - b.data.displayOrder);
  const cmsCategories = Array.from(new Set(cmsGroupEntries.map((entry) => entry.data.category)));
  const supportGroups = cmsGroupEntries.length
    ? cmsCategories.map((category) => {
        const fallback = fallbackSupportGroups.find((section) => section.category === category);
        return {
          category,
          icon: fallback?.icon ?? '●',
          color: fallback?.color ?? 'teal',
          groups: cmsGroupEntries.filter((entry) => entry.data.category === category).map((entry) => ({
            name: entry.data.name,
            description: entry.data.description,
            link: entry.data.website,
            findMeetings: entry.data.meetingUrl,
          })),
        };
      })
    : fallbackSupportGroups;

  const linkClass =
    'inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700';

  return (
    <>
      <CrisisStrip />
      <DetailHero
        eyebrow="Peer support"
        title={
          <>
            Find a community that <span className="text-sun-soft">gets it.</span>
          </>
        }
        description="Peer support creates connection, accountability, and a place to be understood, wherever you are in your journey."
      >
        {supportGroups.map((section, idx) => (
          <a
            key={section.category}
            href={`#category-${idx}`}
            className="inline-flex min-h-11 items-center rounded-full bg-white/10 px-5 text-sm font-bold text-white ring-1 ring-white/20 transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {section.category}
          </a>
        ))}
      </DetailHero>

      <main id="groups" className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
        <section
          aria-labelledby="sobar-community"
          className="relative mb-14 overflow-hidden rounded-[2rem] border border-sun-soft/40 bg-gradient-to-br from-orange-50 via-white to-teal-50 p-7 shadow-lg shadow-lake-950/5 sm:p-10"
        >
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-sun">Local spotlight</p>
          <h2 id="sobar-community" className="font-display text-3xl font-extrabold tracking-tight text-lake-950 sm:text-4xl">
            SoBar Recovery Community Center
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700">
            SoBar provides a welcoming, judgment free environment where people in recovery and those seeking recovery can connect with peers, attend support meetings, and sober social events. SoBar also provides recovery coaching and resource navigation.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="https://sobarrco.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-lake-950 px-6 font-bold text-white shadow-lg shadow-lake-950/20 transition hover:-translate-y-0.5 hover:bg-lake-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lake-950"
            >
              Visit SoBar website <ExternalLink aria-hidden="true" size={16} />
            </a>
            <a
              href="/sobar-december-2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-lake-950 px-6 font-bold text-lake-950 transition hover:bg-lake-950 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lake-950"
            >
              <CalendarDays aria-hidden="true" size={16} /> December 2026 calendar (PDF)
            </a>
          </div>
        </section>

        <section aria-labelledby="find-community" className="mb-16 max-w-3xl">
          <h2 id="find-community" className="font-display text-3xl font-extrabold tracking-tight text-lake-950 sm:text-4xl">
            Find your community
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-700">
            Support groups connect you with people who understand your journey. Whether you&apos;re seeking recovery from addiction, supporting a loved one, or working through emotional challenges, there&apos;s a community for you.
          </p>
          <p className="mt-3 text-base leading-7 text-slate-600">
            All groups listed are peer led and confidential. These meetings are free and available locally or online. While the majority of our sessions are open to any interested individual, some meetings are designated as Closed.
          </p>
        </section>

        {supportGroups.map((section, idx) => {
          const Icon = categoryIcons[idx] ?? Users;
          return (
            <section key={section.category} id={`category-${idx}`} aria-labelledby={`heading-${idx}`} className="mb-16 scroll-mt-24">
              <div className="mb-7 flex items-center gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-lake-900 text-white shadow-lg shadow-teal-900/20">
                  <Icon aria-hidden="true" size={24} />
                </span>
                <h2 id={`heading-${idx}`} className="font-display text-3xl font-extrabold tracking-tight text-lake-950 sm:text-4xl">
                  {section.category}
                </h2>
                <span aria-hidden="true" className="hidden h-px flex-1 bg-gradient-to-r from-teal-300/60 to-transparent sm:block" />
              </div>

              <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {section.groups.map((group) => (
                  <li
                    key={group.name}
                    className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-900/5 bg-white p-6 shadow-lg shadow-slate-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-900/10"
                  >
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal-500 via-sun-soft to-sun-bright opacity-0 transition group-hover:opacity-100" />
                    <h3 translate="no" className="notranslate font-display text-xl font-extrabold leading-snug tracking-tight text-lake-950">{group.name}</h3>
                    <p className="mb-6 mt-2 leading-7 text-slate-600">{group.description}</p>
                    <div className="mt-auto flex flex-wrap gap-3">
                      {group.findMeetings && (
                        <a
                          href={group.findMeetings}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`${linkClass} bg-teal-700 text-white shadow-md shadow-teal-900/20 hover:bg-teal-800`}
                        >
                          <MapPin aria-hidden="true" size={16} /> Find meetings
                          <span className="sr-only"> for {group.name}</span>
                        </a>
                      )}
                      {group.link && (
                        <a
                          href={group.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`${linkClass} border border-teal-700/30 text-teal-800 hover:bg-teal-50`}
                        >
                          Visit website <ExternalLink aria-hidden="true" size={14} />
                          <span className="sr-only"> for {group.name}</span>
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}

        <div className="mb-8 grid gap-5 lg:grid-cols-2">
          <section aria-labelledby="finding-meetings" className="rounded-3xl border border-slate-900/5 bg-white p-8 shadow-lg shadow-slate-900/5">
            <h2 id="finding-meetings" className="font-display text-2xl font-extrabold tracking-tight text-lake-950">
              Finding meetings in Ottawa County
            </h2>
            <ul className="mt-5 space-y-3 leading-7 text-slate-700">
              <li className="flex gap-3"><span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-sun" />Call <a href="tel:211" className="font-bold text-teal-800 underline underline-offset-4">2-1-1</a> for local support group information and referrals</li>
              <li className="flex gap-3"><span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-sun" />Visit individual organization websites for meeting schedules and locations</li>
              <li className="flex gap-3"><span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-sun" />Many groups now offer hybrid (in-person and virtual) meetings</li>
              <li className="flex gap-3"><span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-sun" />Anonymity and confidentiality are core principles of all 12-step programs</li>
            </ul>
          </section>

          <section aria-labelledby="starting-journey" className="rounded-3xl border border-teal-200 bg-teal-50 p-8">
            <h2 id="starting-journey" className="font-display text-2xl font-extrabold tracking-tight text-lake-950">
              Starting your recovery journey
            </h2>
            <p className="mt-4 leading-7 text-slate-700">
              Everyone&apos;s recovery journey looks different. What works for one person may not work for another. No matter which group you choose, the most important step is reaching out. Each organization has:
            </p>
            <ul className="mt-4 space-y-2 leading-7 text-slate-700">
              <li className="flex gap-3"><span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-teal-600" />Experienced members ready to help newcomers</li>
              <li className="flex gap-3"><span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-teal-600" />Free or low-cost meetings and resources</li>
              <li className="flex gap-3"><span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-teal-600" />Online options for convenience and flexibility</li>
              <li className="flex gap-3"><span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-teal-600" />Strong emphasis on anonymity and respect</li>
              <li className="flex gap-3"><span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-teal-600" />Practical tools for lasting change</li>
            </ul>
          </section>
        </div>

        <section className="relative overflow-hidden rounded-[2rem] bg-lake-950 p-8 text-center text-white sm:p-12">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(40rem_16rem_at_50%_-20%,rgba(255,122,69,0.35),transparent_70%)]" />
          <div className="relative">
            <h2 className="font-display text-3xl font-extrabold tracking-tight">Still looking for help?</h2>
            <p className="mx-auto mt-3 max-w-2xl text-lg leading-8 text-teal-50/80">
              Contact Community Mental Health of Ottawa County or call 2-1-1 for personalized support group recommendations and recovery resources.
            </p>
            <Link href="/" className="btn-sun mt-7 inline-flex">
              Browse all resources
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
