'use client';

import { MapPin, Phone, Globe } from 'lucide-react';
import Link from 'next/link';

export default function DomesticViolenceResources() {
  const resources = [
    {
      name: "Every Woman's Place Inc",
      address: "1221 W Laketon Ave, Muskegon, MI 49441",
      phone: "(231) 722-3333",
      hours: "Monday through Friday, 9:00 AM – 4:30 PM (Emergency services available 24/7)",
      details: "Crisis intervention, emergency shelter, counseling, and legal advocacy for survivors of domestic violence, sexual assault, and sex trafficking.",
      website: "https://www.everywomansplace.org"
    },
    {
      name: "Resilience: Advocates for Ending Violence",
      address: "411 Butternut Dr, Holland, MI 49424",
      phone: "(800) 848-5991",
      officePhone: "(616) 392-1970",
      hours: "Monday through Friday, 9:00 AM – 5:00 PM (Emergency services available 24/7)",
      details: "Comprehensive support for survivors of domestic and sexual violence including crisis support, emergency shelter, supportive services, and community education.",
      website: "https://www.resiliencemi.org"
    },
    {
      name: "Sylvia's Place",
      address: "235 North St, Allegan, MI 49010",
      phone: "(269) 673-8700",
      tollfree: "(888) 411-7837",
      hours: "24/7 - Emergency services and help line always available",
      details: "Primary domestic violence agency for Allegan County providing 24-hour crisis help line, emergency shelter, legal advocacy for Personal Protection Orders, and support services.",
      website: "https://www.sylviasplace.com"
    }
  ];

  return (
    <main className="min-h-screen bg-[radial-gradient(60rem_28rem_at_90%_-5%,rgba(244,63,94,0.10),transparent_70%),radial-gradient(50rem_26rem_at_0%_0%,rgba(255,180,84,0.14),transparent_70%)] bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <Link href="/" className="mb-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 font-bold text-rose-800 shadow-sm ring-1 ring-rose-100 transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-700">
          ← Back to all resources
        </Link>

        <div className="mb-14 grid gap-8 lg:grid-cols-[1fr_0.72fr] lg:items-center">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-rose-100 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-rose-800 ring-1 ring-rose-200">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-rose-600" />
              Support in Ottawa County and nearby
            </p>
            <h1 className="max-w-3xl text-balance font-display text-5xl font-extrabold tracking-tight text-lake-950 sm:text-7xl">
              Domestic violence <span className="bg-gradient-to-r from-rose-600 to-sun-bright bg-clip-text text-transparent">resources</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              If you or someone you know is experiencing domestic violence, confidential help is available. Connect with crisis support, shelter, legal advocacy, and safety planning.
            </p>
          </div>
          <section aria-labelledby="urgent-help" className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-rose-700 via-rose-800 to-rose-950 p-8 text-white shadow-2xl shadow-rose-900/25 sm:p-10">
            <span aria-hidden="true" className="absolute -right-12 -top-12 size-44 rounded-full bg-sun-bright/30 blur-3xl" />
            <h2 id="urgent-help" className="relative font-display text-3xl font-extrabold">In immediate danger?</h2>
            <p className="relative mt-3 leading-7 text-rose-50">Call emergency services. For confidential support and safety planning, contact a 24-hour help line below.</p>
            <a href="tel:911" className="relative mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-white px-7 py-3 font-extrabold text-rose-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Call 9-1-1</a>
          </section>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource) => (
            <div
              key={resource.name}
              className="relative flex flex-col overflow-hidden rounded-3xl border border-slate-900/5 bg-white shadow-lg shadow-slate-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-rose-900/10"
            >
              <span aria-hidden="true" className="h-1.5 bg-gradient-to-r from-rose-600 via-rose-500 to-sun-bright" />
              <div className="border-b border-slate-100 px-6 py-5">
                <h3 translate="no" className="notranslate font-display text-xl font-extrabold leading-snug tracking-tight text-lake-950">{resource.name}</h3>
              </div>

              <div className="flex flex-1 flex-col gap-5 p-6">
                <div>
                  <p className="text-gray-600 mb-2">{resource.details}</p>
                </div>

                {resource.address && (
                  <div className="flex gap-3 items-start">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-700 ring-1 ring-rose-100"><MapPin size={18} /></span>
                    <div>
                      <p className="font-semibold text-gray-900">Address</p>
                      <a className="text-slate-700 underline decoration-slate-300 underline-offset-4 hover:text-rose-800" href={`https://maps.google.com/?q=${encodeURIComponent(resource.address)}`} target="_blank" rel="noopener noreferrer">{resource.address}</a>
                    </div>
                  </div>
                )}

                <div>
                  <div className="flex gap-3 items-start">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-700 ring-1 ring-rose-100"><Phone size={18} /></span>
                    <div>
                      <p className="font-semibold text-gray-900">24-Hour Help Line</p>
                      <a href={`tel:${resource.phone.replace(/\D/g, '')}`} className="inline-flex min-h-11 items-center font-bold text-rose-800 underline underline-offset-4">{resource.phone}</a>
                      {resource.tollfree && (
                        <p className="text-sm text-slate-600">Toll-free: <a href={`tel:${resource.tollfree.replace(/\D/g, '')}`} className="font-semibold text-rose-800 underline underline-offset-4">{resource.tollfree}</a></p>
                      )}
                      {resource.officePhone && (
                        <p className="text-sm text-slate-600">Office: <a href={`tel:${resource.officePhone.replace(/\D/g, '')}`} className="font-semibold text-rose-800 underline underline-offset-4">{resource.officePhone}</a></p>
                      )}
                    </div>
                  </div>
                </div>

                {resource.hours && (
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">Hours</p>
                    <p className="text-gray-700 text-sm">{resource.hours}</p>
                  </div>
                )}

                {resource.website && (
                  <a
                    href={resource.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-br from-rose-600 to-rose-800 px-5 py-3 font-bold text-white shadow-lg shadow-rose-900/20 transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
                  >
                    <Globe size={18} />
                    Visit Website
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-3xl border border-slate-900/5 bg-white p-8 shadow-lg shadow-slate-900/5 sm:p-10">
          <h2 className="mb-5 font-display text-3xl font-extrabold tracking-tight text-lake-950">Important Information</h2>
          <div className="space-y-4 text-gray-700">
            <p>
              <strong>What is domestic violence?</strong> Domestic violence includes physical abuse, emotional abuse, sexual abuse, financial control, and intimidation by an intimate partner or family member.
            </p>
            <p>
              <strong>You are not alone.</strong> Domestic violence affects people of all backgrounds, ages, and income levels. Help is available, and recovery is possible.
            </p>
            <p>
              <strong>Services are confidential.</strong> These organizations maintain confidentiality and can help you develop a safety plan tailored to your situation.
            </p>
            <p>
              <strong>Emergency shelter is available.</strong> If you need to leave immediately, these organizations can provide emergency shelter for you and your children.
            </p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link href="/" className="inline-block rounded-full bg-gradient-to-br from-rose-600 to-rose-800 px-8 py-3.5 font-bold text-white shadow-lg shadow-rose-900/20 transition hover:-translate-y-0.5 hover:brightness-110">
            Back to All Resources
          </Link>
        </div>
      </div>
    </main>
  );
}
