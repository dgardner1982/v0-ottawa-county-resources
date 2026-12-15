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
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <Link href="/" className="mb-8 inline-flex min-h-11 items-center font-semibold text-rose-800 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-700">
          ← Back to all resources
        </Link>

        <div className="mb-12 grid gap-8 lg:grid-cols-[1fr_0.72fr] lg:items-end">
          <div>
            <p className="mb-3 text-sm font-bold tracking-wide text-rose-800">Support in Ottawa County and nearby</p>
            <h1 className="max-w-3xl text-balance text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl">
              Domestic violence resources
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-700">
              If you or someone you know is experiencing domestic violence, confidential help is available. Connect with crisis support, shelter, legal advocacy, and safety planning.
            </p>
          </div>
          <section aria-labelledby="urgent-help" className="rounded-2xl bg-rose-800 p-6 text-white sm:p-8">
            <h2 id="urgent-help" className="text-2xl font-bold">In immediate danger?</h2>
            <p className="mt-2 leading-7 text-rose-50">Call emergency services. For confidential support and safety planning, contact a 24-hour help line below.</p>
            <a href="tel:911" className="mt-5 inline-flex min-h-12 items-center justify-center rounded-lg bg-white px-5 py-3 font-bold text-rose-900 transition hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Call 9-1-1</a>
          </section>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource) => (
            <div
              key={resource.name}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="border-b border-slate-200 px-6 py-5">
                <h3 className="text-xl font-bold leading-snug text-slate-950">{resource.name}</h3>
              </div>

              <div className="flex flex-1 flex-col gap-5 p-6">
                <div>
                  <p className="text-gray-600 mb-2">{resource.details}</p>
                </div>

                {resource.address && (
                  <div className="flex gap-3 items-start">
                    <MapPin size={20} className="text-rose-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-gray-900">Address</p>
                      <a className="text-slate-700 underline decoration-slate-300 underline-offset-4 hover:text-rose-800" href={`https://maps.google.com/?q=${encodeURIComponent(resource.address)}`} target="_blank" rel="noopener noreferrer">{resource.address}</a>
                    </div>
                  </div>
                )}

                <div>
                  <div className="flex gap-3 items-start">
                    <Phone size={20} className="text-rose-600 flex-shrink-0 mt-0.5" />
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
                    className="inline-flex gap-2 items-center bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-lg font-semibold transition"
                  >
                    <Globe size={18} />
                    Visit Website
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Important Information</h2>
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
          <Link href="/" className="inline-block bg-rose-600 hover:bg-rose-700 text-white px-6 py-3 rounded-lg font-semibold transition">
            Back to All Resources
          </Link>
        </div>
      </div>
    </main>
  );
}
