'use client';

import { Fragment, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { Phone, MapPin, Globe, Search, X, ArrowRight, BookOpen, Users, HeartHandshake, Clock } from 'lucide-react';
import { Footer } from '@/components/footer';
import { ContactForm } from '@/components/contact-form';
import { SpinningLogo } from '@/components/spinning-logo';
import { ContactLines } from '@/components/contact-lines';
import { getPrimaryContact, splitAddressParts, toMapsQuery } from '@/lib/contact-format';
import type { Resource, Location } from '@/lib/resources';


// Second Chance Employment Modal Component
function SecondChanceModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-[100] flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-h-[90vh] overflow-y-auto w-full max-w-4xl shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-purple-600 text-white p-6 flex items-center justify-between border-b-4 border-purple-800">
          <h2 className="text-3xl font-bold">Second Chance Employment Agencies</h2>
          <button onClick={onClose} className="hover:bg-purple-700 p-2 rounded transition">
            <X size={28} />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 space-y-8">
          {/* Introduction */}
          <div className="bg-purple-50 border-l-4 border-purple-600 p-6 rounded-lg">
            <p className="text-gray-800 font-medium text-lg">
              Don&apos;t let your background hold you back. There are employers and agencies in Ottawa County that specialize in helping individuals with records find meaningful employment. Below are resources and tips to help you navigate your job search.
            </p>
          </div>

          {/* Agency 1: West Michigan Works */}
          <div className="bg-purple-100 border-b-4 border-purple-500 rounded-lg p-6 shadow-md">
            <div className="flex gap-2 mb-3 items-center">
              <span className="text-3xl">💼</span>
              <h3 className="text-2xl font-bold text-gray-900">West Michigan Works!</h3>
            </div>
            <p className="text-gray-700 mb-4 font-medium">The most comprehensive resource in the county with a dedicated Returning Citizens program.</p>
            <div className="space-y-3 text-sm leading-6">
              <div className="flex gap-3 items-start">
                <MapPin size={18} className="text-purple-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Holland:</p>
                  <p className="text-gray-700">121 Clover Ave, Holland, MI 49423</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <MapPin size={18} className="text-purple-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Grand Haven:</p>
                  <p className="text-gray-700">1445 Sheldon Rd, Grand Haven, MI 49417</p>
                </div>
              </div>
              <div className="flex gap-3 items-center">
                <Phone size={18} className="text-purple-600 flex-shrink-0" />
                <a href="tel:616-396-2154" className="text-purple-700 font-bold hover:underline">(616) 396-2154</a>
              </div>
              <div className="bg-white p-4 rounded mt-3 border-l-4 border-purple-600">
                <p className="font-semibold text-gray-900 mb-2">How They Help:</p>
                <p className="text-gray-700">Offers &ldquo;Federal Bonding,&rdquo; which is a free insurance policy for employers that covers them if they hire a person with a record. Also provides leads on &ldquo;second chance&rdquo; employers in the region.</p>
              </div>
            </div>
          </div>

          {/* Agency 6: 70x7 Life Recovery */}
          <div className="bg-green-100 border-b-4 border-green-500 rounded-lg p-6 shadow-md">
            <div className="flex gap-2 mb-3 items-center">
              <span className="text-3xl">💼</span>
              <h3 className="text-2xl font-bold text-gray-900">70x7 Life Recovery</h3>
            </div>
            <p className="text-gray-700 mb-4 font-medium">Specialized organization providing restoration and long-term support for men and women returning to the community after incarceration.</p>
            <div className="space-y-3 text-sm leading-6">
              <div className="flex gap-3 items-start">
                <MapPin size={18} className="text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Holland:</p>
                  <p className="text-gray-700">97 W 22nd St, Holland, MI 49423</p>
                </div>
              </div>
              <div className="flex gap-3 items-center">
                <Phone size={18} className="text-green-600 flex-shrink-0" />
                <a href="tel:616-796-0685" className="text-green-700 font-bold hover:underline">(616) 796-0685</a>
              </div>
              <div className="flex gap-3 items-center">
                <Globe size={18} className="text-green-600 flex-shrink-0" />
                <a href="https://70x7liferecovery.org" target="_blank" rel="noopener noreferrer" className="text-green-700 font-bold hover:underline">70x7liferecovery.org</a>
              </div>
              <div className="bg-white p-4 rounded mt-3 border-l-4 border-green-600">
                <p className="font-semibold text-gray-900 mb-2">Programs & Services:</p>
                <ul className="text-gray-700 space-y-2">
                  <li>• <strong>Employment Support:</strong> Partners with local employers to help graduates find stable, meaningful work</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Agency 7: Fresh Coast Alliance */}
          <div className="bg-blue-100 border-b-4 border-blue-500 rounded-lg p-6 shadow-md">
            <div className="flex gap-2 mb-3 items-center">
              <span className="text-3xl">💼</span>
              <h3 className="text-2xl font-bold text-gray-900">Fresh Coast Alliance</h3>
            </div>
            <p className="text-gray-700 mb-4 font-medium">Muskegon-based non-profit specializing in employment placement and recovery support for individuals returning from incarceration and those in substance use recovery.</p>
            <div className="space-y-3 text-sm leading-6">
              <div className="flex gap-3 items-start">
                <MapPin size={18} className="text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Muskegon:</p>
                  <p className="text-gray-700">1128 Roberts St, Muskegon, MI 49442</p>
                </div>
              </div>
              <div className="flex gap-3 items-center">
                <Phone size={18} className="text-blue-600 flex-shrink-0" />
                <a href="tel:231-286-1992" className="text-blue-700 font-bold hover:underline">(231) 286-1992</a>
              </div>
              <div className="flex gap-3 items-center">
                <Globe size={18} className="text-blue-600 flex-shrink-0" />
                <a href="https://freshcoastalliance.org" target="_blank" rel="noopener noreferrer" className="text-blue-700 font-bold hover:underline">freshcoastalliance.org</a>
              </div>
              <div className="bg-white p-4 rounded mt-3 border-l-4 border-blue-600">
                <p className="font-semibold text-gray-900 mb-2">Programs & Services:</p>
                <ul className="text-gray-700 space-y-2">
                  <li>• <strong>Fresh Coast Cleaning:</strong> Job placement through their cleaning enterprise with employer partnership</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Agency 8: Fettig.jobs */}
          <div className="bg-yellow-100 border-b-4 border-yellow-500 rounded-lg p-6 shadow-md">
            <div className="flex gap-2 mb-3 items-center">
              <span className="text-3xl">🏭</span>
              <h3 className="text-2xl font-bold text-gray-900">Fettig.jobs</h3>
            </div>
            <p className="text-gray-700 mb-4 font-medium">Established regional agency specializing in connecting workers with industrial and manufacturing roles, known for their personalized approach to candidate backgrounds.</p>
            <div className="space-y-3 text-sm leading-6">
              <div className="flex gap-3 items-start">
                <MapPin size={18} className="text-yellow-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Holland:</p>
                  <p className="text-gray-700">12465 James St #2, Holland, MI 49424</p>
                </div>
              </div>
              <div className="flex gap-3 items-center">
                <Phone size={18} className="text-yellow-600 flex-shrink-0" />
                <a href="tel:616-335-6770" className="text-yellow-700 font-bold hover:underline">(616) 335-6770</a>
              </div>
              <div className="flex gap-3 items-center">
                <Globe size={18} className="text-yellow-600 flex-shrink-0" />
                <a href="https://fettig.jobs" target="_blank" rel="noopener noreferrer" className="text-yellow-700 font-bold hover:underline">fettig.jobs</a>
              </div>
              <div className="bg-white p-4 rounded mt-3 border-l-4 border-yellow-600">
                <p className="font-semibold text-gray-900 mb-2">Focus:</p>
                <p className="text-gray-700">Industrial and manufacturing roles with personalized approach to candidate backgrounds.</p>
              </div>
            </div>
          </div>

          {/* Agency 9: Forge Industrial Staffing */}
          <div className="bg-red-100 border-b-4 border-red-500 rounded-lg p-6 shadow-md">
            <div className="flex gap-2 mb-3 items-center">
              <span className="text-3xl">⚙️</span>
              <h3 className="text-2xl font-bold text-gray-900">Forge Industrial Staffing</h3>
            </div>
            <p className="text-gray-700 mb-4 font-medium">Local staffing agency specializing in entry-level labor and manufacturing jobs. Focuses on current ability to perform work with many accessible opportunities for those with past convictions.</p>
            <div className="space-y-3 text-sm leading-6">
              <div className="flex gap-3 items-start">
                <MapPin size={18} className="text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Holland:</p>
                  <p className="text-gray-700">520 Butternut Dr, Holland, MI 49424</p>
                </div>
              </div>
              <div className="flex gap-3 items-center">
                <Phone size={18} className="text-red-600 flex-shrink-0" />
                <a href="tel:616-393-8800" className="text-red-700 font-bold hover:underline">(616) 393-8800</a>
              </div>
              <div className="flex gap-3 items-center">
                <Globe size={18} className="text-red-600 flex-shrink-0" />
                <a href="https://forgestaff.com" target="_blank" rel="noopener noreferrer" className="text-red-700 font-bold hover:underline">forgestaff.com</a>
              </div>
              <div className="bg-white p-4 rounded mt-3 border-l-4 border-red-600">
                <p className="font-semibold text-gray-900 mb-2">Focus:</p>
                <p className="text-gray-700">Entry-level manufacturing and labor positions with focus on current ability to perform work.</p>
              </div>
            </div>
          </div>

          {/* Agency 10: Cascade Engineering */}
          <div className="bg-pink-100 border-b-4 border-pink-500 rounded-lg p-6 shadow-md">
            <div className="flex gap-2 mb-3 items-center">
              <span className="text-3xl">🌱</span>
              <h3 className="text-2xl font-bold text-gray-900">Cascade Engineering</h3>
            </div>
            <p className="text-gray-700 mb-4 font-medium">National leader in the "Returning Citizens" movement based in Grand Rapids. Features a formalized program designed specifically to hire and support individuals transitioning from the correctional system.</p>
            <div className="space-y-3 text-sm leading-6">
              <div className="flex gap-3 items-start">
                <MapPin size={18} className="text-pink-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Grand Rapids:</p>
                  <p className="text-gray-700">5175 36th St SE, Grand Rapids, MI 49512</p>
                </div>
              </div>
              <div className="flex gap-3 items-center">
                <Phone size={18} className="text-pink-600 flex-shrink-0" />
                <a href="tel:616-975-4800" className="text-pink-700 font-bold hover:underline">(616) 975-4800</a>
              </div>
              <div className="flex gap-3 items-center">
                <Globe size={18} className="text-pink-600 flex-shrink-0" />
                <a href="https://cascadeng.com" target="_blank" rel="noopener noreferrer" className="text-pink-700 font-bold hover:underline">cascadeng.com</a>
              </div>
              <div className="bg-white p-4 rounded mt-3 border-l-4 border-pink-600">
                <p className="font-semibold text-gray-900 mb-2">Program:</p>
                <p className="text-gray-700">Formalized program specifically designed to hire and support individuals transitioning from the correctional system.</p>
              </div>
            </div>
          </div>

          {/* Agency 11: Pure Michigan Talent Connect */}
          <div className="bg-orange-100 border-b-4 border-orange-500 rounded-lg p-6 shadow-md">
            <div className="flex gap-2 mb-3 items-center">
              <span className="text-3xl">🌐</span>
              <h3 className="text-2xl font-bold text-gray-900">Pure Michigan Talent Connect</h3>
            </div>
            <p className="text-gray-700 mb-4 font-medium">Official statewide portal for job seekers and employers, featuring a dedicated section for "Returning Citizens" with resources on the Fidelity Bonding Program and tools to find employers actively participating in second-chance hiring.</p>
            <div className="space-y-3 text-sm leading-6">
              <div className="flex gap-3 items-center">
                <Phone size={18} className="text-orange-600 flex-shrink-0" />
                <a href="tel:800-285-9675" className="text-orange-700 font-bold hover:underline">(800) 285-WORKS (9675)</a>
              </div>
              <div className="flex gap-3 items-center">
                <Globe size={18} className="text-orange-600 flex-shrink-0" />
                <a href="https://mitalent.org/returning-citizens" target="_blank" rel="noopener noreferrer" className="text-orange-700 font-bold hover:underline">mitalent.org/returning-citizens</a>
              </div>
              <div className="bg-white p-4 rounded mt-3 border-l-4 border-orange-600">
                <p className="font-semibold text-gray-900">Statewide Resources:</p>
                <ul className="text-gray-700 space-y-1 mt-2">
                  <li>• Fidelity Bonding Program information</li>
                  <li>• Directory of second-chance employers</li>
                  <li>• Job search tools for returning citizens</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Key Tips Section */}
          <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Key Tips for Your Job Search</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex gap-3">
                <span className="text-amber-600 font-bold text-lg flex-shrink-0">→</span>
                <div>
                  <p className="font-semibold">Federal Bonding Program:</p>
                  <p>Mention to any agency or employer that you are eligible for the Federal Bonding Program through Michigan Works! This can often mitigate an employer&apos;s concerns about liability.</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-amber-600 font-bold text-lg flex-shrink-0">→</span>
                <div>
                  <p className="font-semibold">Honesty is Vital:</p>
                  <p>Most &ldquo;felony friendly&rdquo; agencies emphasize that they can work with you as long as you disclose your record upfront. Surprises during a background check usually lead to an automatic &ldquo;no.&rdquo;</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-amber-600 font-bold text-lg flex-shrink-0">���</span>
                <div>
                  <p className="font-semibold">Manufacturing and Trades:</p>
                  <p>Ottawa County is a manufacturing hub. Large companies in Holland, Zeeland, and Grand Haven (like Gentex, Herman Miller, or Haworth) occasionally work with specialized staffing agencies to fill &ldquo;second chance&rdquo; roles.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Close Button at Bottom */}
        <div className="sticky bottom-0 bg-white border-t-2 border-purple-200 p-4 flex justify-end">
          <button 
            onClick={onClose}
            className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-6 py-3 rounded-lg transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// Recovery Friendly Workplaces in Ottawa County Modal Component
function RFWModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-[100] flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-h-[90vh] overflow-y-auto w-full max-w-4xl shadow-2xl">
        <div className="sticky top-0 bg-emerald-700 text-white p-6 flex items-center justify-between border-b-4 border-emerald-900">
          <h2 className="text-3xl font-bold">Recovery Friendly Workplaces in Ottawa County</h2>
          <button onClick={onClose} aria-label="Close" className="hover:bg-emerald-800 p-2 rounded transition">
            <X size={28} />
          </button>
        </div>

        <div className="p-8 space-y-8">
          <div className="bg-emerald-50 border-l-4 border-emerald-700 p-6 rounded-lg">
            <p className="text-gray-800 font-medium text-lg">
              These Ottawa County employers have chosen to go above and beyond in supporting employees in or seeking recovery from substance use or mental health disorders.
            </p>
          </div>

          <div className="bg-emerald-100 border-b-4 border-emerald-600 rounded-lg p-6 shadow-md">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Harbor Industries, Inc.</h3>
            <p className="text-gray-700 mb-4 font-medium">
              Harbor specializes in providing end-to-end solutions that help businesses grow sales and optimize operations across Custom Retail, Convenience Retail, Digital Signage, and Casework production. We are committed to delivering innovative and customized solutions designed to enhance customer engagement and improve in-store experiences. We have been in business over 80 years, and have manufacturing facilities in Grand Haven and Charlevoix, Michigan.
            </p>
            <div className="space-y-3 text-sm leading-6">
              <div className="flex gap-3 items-center">
                <Phone size={18} className="text-emerald-700 flex-shrink-0" />
                <a href="tel:616-842-5330" className="text-emerald-800 font-bold hover:underline">616-842-5330</a>
              </div>
              <div className="flex gap-3 items-center">
                <Globe size={18} className="text-emerald-700 flex-shrink-0" />
                <a href="mailto:department_hr@harborretail.com" className="text-emerald-800 font-bold hover:underline break-all">department_hr@harborretail.com</a>
              </div>
              <div className="flex gap-3 items-center">
                <Globe size={18} className="text-emerald-700 flex-shrink-0" />
                <a
                  href="https://recruitingbypaycor.com/career/CareerHome.action?clientId=8a7883d08bd4f76e018c21d715c71878"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-800 font-bold hover:underline"
                >
                  View open positions at Harbor Industries
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 bg-white border-t-2 border-emerald-200 p-4 flex justify-end">
          <button
            onClick={onClose}
            className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-6 py-3 rounded-lg transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// MCDC Locations Modal Component
function MCDCLocationsModal({ isOpen, onClose, locations }: { isOpen: boolean; onClose: () => void; locations: Location[] }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-96 overflow-y-auto">
        <div className="sticky top-0 bg-teal-600 text-white p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold">My Community Dental Centers (MCDC) Locations</h2>
          <button onClick={onClose} className="text-white hover:text-gray-200">
            <X size={24} />
          </button>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {locations.map((location, idx) => (
              <div key={idx} className="border border-gray-300 rounded-lg p-4 hover:shadow-md transition">
                <h3 className="font-bold text-gray-900 text-lg mb-2">{location.city}</h3>
                <div className="space-y-2 text-sm">
                  <a 
                    href={`https://maps.google.com/?q=${encodeURIComponent(location.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-700 hover:underline flex gap-2 items-start"
                  >
                    <MapPin size={16} className="flex-shrink-0 mt-0.5" />
                    {location.address}
                  </a>
                  <a 
                    href={`tel:${location.phone}`}
                    className="text-teal-700 hover:underline flex gap-2 items-center"
                  >
                    <Phone size={16} className="flex-shrink-0" />
                    {location.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const CATEGORIES = ['All'];

type Accent = { chip: string; shadow: string; dot: string; bar: string; pill: string; icon: string; btn: string };

const ACCENTS: Record<string, Accent> = {
  teal: { chip: 'from-teal-500 to-teal-800', shadow: 'shadow-teal-800/30', dot: 'bg-teal-500', bar: 'from-teal-300 via-teal-500 to-teal-700', pill: 'bg-teal-50 text-teal-800 ring-teal-200', icon: 'bg-teal-50 text-teal-700', btn: 'from-teal-600 to-teal-800 shadow-teal-900/30' },
  sky: { chip: 'from-sky-500 to-blue-700', shadow: 'shadow-blue-700/30', dot: 'bg-sky-500', bar: 'from-sky-300 via-sky-500 to-blue-600', pill: 'bg-sky-50 text-sky-800 ring-sky-200', icon: 'bg-sky-50 text-sky-700', btn: 'from-sky-600 to-blue-700 shadow-blue-900/30' },
  violet: { chip: 'from-violet-500 to-purple-800', shadow: 'shadow-violet-800/30', dot: 'bg-violet-500', bar: 'from-fuchsia-300 via-violet-500 to-purple-700', pill: 'bg-violet-50 text-violet-800 ring-violet-200', icon: 'bg-violet-50 text-violet-700', btn: 'from-violet-600 to-purple-800 shadow-violet-900/30' },
  emerald: { chip: 'from-emerald-500 to-green-800', shadow: 'shadow-emerald-800/30', dot: 'bg-emerald-500', bar: 'from-lime-300 via-emerald-500 to-green-700', pill: 'bg-emerald-50 text-emerald-800 ring-emerald-200', icon: 'bg-emerald-50 text-emerald-700', btn: 'from-emerald-600 to-green-800 shadow-emerald-900/30' },
  amber: { chip: 'from-amber-500 to-orange-700', shadow: 'shadow-orange-700/30', dot: 'bg-amber-500', bar: 'from-yellow-300 via-amber-500 to-orange-600', pill: 'bg-amber-50 text-amber-900 ring-amber-200', icon: 'bg-amber-50 text-amber-700', btn: 'from-amber-600 to-orange-700 shadow-orange-900/30' },
  rose: { chip: 'from-rose-500 to-red-700', shadow: 'shadow-rose-700/30', dot: 'bg-rose-500', bar: 'from-pink-300 via-rose-500 to-red-600', pill: 'bg-rose-50 text-rose-800 ring-rose-200', icon: 'bg-rose-50 text-rose-700', btn: 'from-rose-600 to-red-700 shadow-rose-900/30' },
  orange: { chip: 'from-orange-500 to-red-600', shadow: 'shadow-orange-700/30', dot: 'bg-orange-500', bar: 'from-amber-300 via-orange-500 to-red-500', pill: 'bg-orange-50 text-orange-900 ring-orange-200', icon: 'bg-orange-50 text-orange-700', btn: 'from-orange-500 to-red-600 shadow-orange-900/30' },
  indigo: { chip: 'from-indigo-500 to-blue-800', shadow: 'shadow-indigo-800/30', dot: 'bg-indigo-500', bar: 'from-blue-300 via-indigo-500 to-indigo-700', pill: 'bg-indigo-50 text-indigo-800 ring-indigo-200', icon: 'bg-indigo-50 text-indigo-700', btn: 'from-indigo-600 to-blue-800 shadow-indigo-900/30' },
};

const CATEGORY_ACCENT: Record<string, string> = {
  All: 'teal',
  'Mental Health': 'violet',
  Housing: 'sky',
  Food: 'emerald',
  'Substance Recovery': 'teal',
  Seniors: 'amber',
  Employment: 'indigo',
  Legal: 'indigo',
  'Health Care': 'rose',
  'Clothing and Furniture': 'violet',
  'Prenatal/Maternal': 'rose',
  'Medicated Assisted Treatment': 'orange',
  Dental: 'sky',
  'Parenting/Youth': 'amber',
  'Domestic Violence': 'rose',
  'Overdose Prevention/Free Naloxone(Narcan)': 'orange',
  'Local Recovery Podcasts': 'violet',
  'Harm Reduction': 'orange',
  'Government Services': 'indigo',
  Prevention: 'sky',
  'Substance Use Prevention': 'emerald',
  'Suicide Prevention': 'violet',
};

const PREVENTION_BUTTON = 'Prevention';

const PREVENTION_GROUPS = [
  {
    category: 'Substance Use Prevention',
    id: 'sud-prevention',
    title: 'Substance Use Prevention',
    blurb: 'Programs, tools, and campaigns that help families, schools, and neighbors prevent substance misuse before it starts.',
    accent: 'emerald',
  },
  {
    category: 'Suicide Prevention',
    id: 'suicide-prevention',
    title: 'Suicide Prevention',
    blurb: 'Coalitions, training, and support for people who are struggling and the people who care about them. In crisis? Call or text 988, or call 911 in an emergency.',
    accent: 'violet',
  },
] as const;

const PREVENTION_CATEGORIES: string[] = PREVENTION_GROUPS.map((group) => group.category);

function getResourceCategories(resource: Resource): string[] {
  return resource.categories?.length ? resource.categories : [resource.category];
}

function subscribeToCategoryUrl(onChange: () => void) {
  window.addEventListener('popstate', onChange);
  return () => window.removeEventListener('popstate', onChange);
}

function getCategoryFromUrl() {
  return new URLSearchParams(window.location.search).get('category') ?? 'All';
}

export function HomePage({ resources, locations }: { resources: Resource[]; locations: Location[] }) {
  const [searchTerm, setSearchTerm] = useState('');
  const categoryFromUrl = useSyncExternalStore(subscribeToCategoryUrl, getCategoryFromUrl, () => 'All');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const categories = [
    'All',
    ...[
      PREVENTION_BUTTON,
      ...Array.from(new Set(resources.flatMap(getResourceCategories))).filter(
        (category) => category && !PREVENTION_CATEGORIES.includes(category),
      ),
    ].sort(),
  ];
  const activeCategory = selectedCategory ?? (categories.includes(categoryFromUrl) ? categoryFromUrl : 'All');
  const [showSecondChanceModal, setShowSecondChanceModal] = useState(false);
  const [showRFWModal, setShowRFWModal] = useState(false);
  const [showMCDCLocations, setShowMCDCLocations] = useState(false);

  const isPreventionView = activeCategory === PREVENTION_BUTTON;

  const getDisplayCategory = (r: Resource) => {
    const resourceCategories = getResourceCategories(r);
    if (isPreventionView) return resourceCategories.find((c) => PREVENTION_CATEGORIES.includes(c)) ?? r.category;
    if (activeCategory !== 'All' && resourceCategories.includes(activeCategory)) return activeCategory;
    return resourceCategories[0] ?? r.category;
  };

  const filtered = resources.filter(r => {
    const matchesSearch = r.name.toLowerCase().includes(searchTerm.toLowerCase()) || r.info.toLowerCase().includes(searchTerm.toLowerCase());
    const resourceCategories = getResourceCategories(r);
    const matchesCategory =
      activeCategory === 'All' ||
      (isPreventionView ? resourceCategories.some((c) => PREVENTION_CATEGORIES.includes(c)) : resourceCategories.includes(activeCategory));
    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    if (isPreventionView) {
      const byGroup = PREVENTION_CATEGORIES.indexOf(getDisplayCategory(a)) - PREVENTION_CATEGORIES.indexOf(getDisplayCategory(b));
      if (byGroup !== 0) return byGroup;
    }
    return a.name.localeCompare(b.name);
  });

  const getCategoryColor = () => ({
    button: "bg-teal-800 hover:bg-teal-900",
  });

  return (
    <>
  <aside aria-label="Urgent support" className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 border-b border-white/10 bg-lake-950 px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white sm:text-sm">
    <a href="tel:211" className="inline-flex min-h-8 items-center gap-2 rounded-full bg-white/8 px-4 py-1.5 ring-1 ring-white/15 transition hover:bg-white/15">
      <span className="text-slate-300">Local resources</span>
      <span className="font-extrabold text-[#24f2a2]">Call 2-1-1</span>
    </a>
    <a href="tel:911" className="inline-flex min-h-8 items-center gap-2 rounded-full bg-white/8 px-4 py-1.5 ring-1 ring-white/15 transition hover:bg-white/15">
      <span className="text-slate-300">Emergency</span>
      <span className="font-extrabold text-[#ff6b6b]">Call 9-1-1</span>
    </a>
    <a href="tel:988" className="inline-flex min-h-8 items-center gap-2 rounded-full bg-white/8 px-4 py-1.5 ring-1 ring-white/15 transition hover:bg-white/15">
      <span className="text-slate-300">Suicide crisis</span>
      <span className="font-extrabold text-sun-soft">Call 9-8-8</span>
    </a>
  </aside>

      <header className="hero-lake text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center px-5 pb-36 pt-14 text-center sm:px-8 sm:pt-16 lg:pb-44 lg:pt-20">
          <p className="animate-rise-in inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold tracking-wide text-teal-50">
            <span className="relative flex size-2.5">
              <span className="animate-ping-soft absolute inline-flex size-full rounded-full bg-sun-soft" />
              <span className="relative inline-flex size-2.5 rounded-full bg-sun-soft" />
            </span>
            Ottawa County, Michigan
          </p>

          <div className="animate-rise-in mt-9 w-full max-w-[21rem] [animation-delay:120ms] sm:max-w-md">
            <div className="animate-float-soft logo-frame">
              <div className="overflow-hidden rounded-[1.7rem] bg-white p-2.5">
                <Link href="/" aria-label="Go to Ottawa County Recovery Alliance homepage" className="block">
                  <SpinningLogo />
                </Link>
              </div>
            </div>
          </div>

          <h1 className="animate-rise-in mt-12 max-w-4xl text-balance text-5xl font-extrabold leading-[1.02] tracking-tight text-white [animation-delay:220ms] sm:text-6xl lg:text-7xl">
            Find your{' '}
            <span className="bg-gradient-to-r from-amber-200 via-orange-300 to-rose-300 bg-clip-text text-transparent">next step</span>{' '}
            forward.
          </h1>
          <p className="animate-rise-in mt-6 max-w-2xl text-pretty text-lg leading-8 text-teal-50/85 [animation-delay:320ms] sm:text-xl">
            A central destination for recovery resources, education, and community support. Built to help you find the right resource without the runaround.
          </p>

          <nav aria-label="Start here" className="animate-rise-in mt-12 grid w-full max-w-5xl grid-cols-1 gap-4 [animation-delay:420ms] sm:grid-cols-2 lg:grid-cols-4">
            <Link href="#resources" className="glass-tile group">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-300 to-teal-600 text-white shadow-lg shadow-teal-950/40">
                <Search aria-hidden="true" className="size-6" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="font-display text-base font-bold leading-tight">Explore resources</span>
                <span className="mt-1 text-sm text-teal-50/70">Browse the directory</span>
              </span>
              <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-sun-soft transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link href="/education" className="glass-tile group">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-300 to-blue-600 text-white shadow-lg shadow-blue-950/40">
                <BookOpen aria-hidden="true" className="size-6" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="font-display text-base font-bold leading-tight">Learn something new</span>
                <span className="mt-1 text-sm text-teal-50/70">Education guides</span>
              </span>
              <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-sun-soft transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link href="/support-groups" className="glass-tile group">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-300 to-violet-600 text-white shadow-lg shadow-violet-950/40">
                <Users aria-hidden="true" className="size-6" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="font-display text-base font-bold leading-tight">Explore support groups</span>
                <span className="mt-1 text-sm text-teal-50/70">Find your community</span>
              </span>
              <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-sun-soft transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link href="/get-involved" className="glass-tile group">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-300 to-orange-600 text-white shadow-lg shadow-orange-950/40">
                <HeartHandshake aria-hidden="true" className="size-6" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="font-display text-base font-bold leading-tight">Explore ways to get involved</span>
                <span className="mt-1 text-sm text-teal-50/70">Give back locally</span>
              </span>
              <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-sun-soft transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </nav>
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-20 overflow-hidden sm:h-28">
          <div className="wave-track absolute bottom-0 h-full opacity-40">
            <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="h-full w-1/2 fill-white/40">
              <path d="M0,64 C180,110 360,18 540,52 C720,86 900,112 1080,60 C1260,8 1350,40 1440,64 L1440,120 L0,120 Z" />
            </svg>
            <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="h-full w-1/2 fill-white/40">
              <path d="M0,64 C180,110 360,18 540,52 C720,86 900,112 1080,60 C1260,8 1350,40 1440,64 L1440,120 L0,120 Z" />
            </svg>
          </div>
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute bottom-0 h-3/4 w-full fill-background">
            <path d="M0,70 C240,20 480,110 720,70 C960,30 1200,100 1440,60 L1440,120 L0,120 Z" />
          </svg>
        </div>
      </header>

      <main id="resources" className="mx-auto max-w-7xl px-5 pb-16 pt-6 sm:px-8 lg:pb-24 lg:pt-10">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-sun-deep">Ottawa County directory</p>
            <h2 className="text-balance text-4xl font-extrabold tracking-tight text-lake-950 sm:text-5xl">Start where you are.</h2>
            <span className="section-title-bar mt-4" aria-hidden="true" />
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">Search by need, browse by category, and connect directly with people who can help.</p>
          </div>
          <div className="relative w-full lg:max-w-md">
            <label htmlFor="resource-search" className="sr-only">Search resources</label>
            <input
              id="resource-search"
              type="search"
              placeholder="Search resources..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="min-h-14 w-full rounded-full border border-slate-200 bg-white px-6 py-3 pr-14 text-base shadow-[0_18px_40px_-26px_rgba(6,32,44,0.6)] outline-none transition placeholder:text-slate-500 focus:border-teal-600 focus:ring-4 focus:ring-teal-500/20"
            />
            <span aria-hidden="true" className="pointer-events-none absolute right-2.5 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-teal-800 text-white">
              <Search className="size-5" />
            </span>
          </div>
        </div>

        <div role="group" aria-label="Filter resources by category" className="mb-12 grid grid-cols-[repeat(auto-fill,minmax(min(100%,14rem),1fr))] gap-2.5">
          {categories.map((cat) => {
            const accent = ACCENTS[CATEGORY_ACCENT[cat] ?? 'teal'];
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(cat)}
                className={`flex min-h-11 items-center justify-center gap-2 rounded-full border px-4 py-2 text-center text-sm font-semibold leading-tight transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                  isActive
                    ? `border-transparent bg-gradient-to-br ${accent.chip} text-white shadow-lg ${accent.shadow}`
                    : "border-slate-200 bg-white text-slate-700 shadow-sm hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
                }`}
              >
  <span className="text-center">
  <span aria-hidden="true" className={`mr-2 inline-block size-2 rounded-full align-middle ${isActive ? 'bg-white/90' : accent.dot}`} />
  {cat}
  </span>
              </button>
            );
          })}
        </div>

{(activeCategory === 'Substance Recovery' || activeCategory === 'Medicated Assisted Treatment') && (
  <div className="mb-8 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 p-6 text-white shadow-lg">
  <h3 className="mb-4 text-2xl font-bold">Medicated Assisted Treatment</h3>
  <Link href="/mat-resources" className="inline-block rounded-lg bg-white px-6 py-3 text-lg font-bold text-orange-600 transition hover:bg-orange-50">
  To learn about Medicated Assisted Treatment and find providers, click here.
  </Link>
  </div>
  )}

        {isPreventionView && (
          <div className="mb-8 rounded-lg bg-gradient-to-r from-sky-700 to-teal-700 p-6 text-white shadow-lg">
            <h3 className="mb-3 text-2xl font-bold">Prevention Resources</h3>
            <p className="mb-4 max-w-3xl">Support that reaches people before a crisis. Jump to a section below, or call or text 988 any time if you or someone you know is thinking about suicide.</p>
            <nav aria-label="Prevention sections" className="flex flex-wrap gap-3">
              {PREVENTION_GROUPS.map((group) => (
                <a
                  key={group.id}
                  href={`#${group.id}`}
                  className="inline-flex min-h-11 items-center rounded-lg bg-white px-5 py-2.5 font-bold text-sky-900 transition hover:bg-sky-50"
                >
                  {group.title}
                </a>
              ))}
            </nav>
          </div>
        )}

        {activeCategory === 'Domestic Violence' && (
          <div className="mb-8 p-6 bg-gradient-to-r from-rose-600 to-red-600 text-white rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold mb-3">Get Help for Domestic Violence</h3>
            <p className="mb-4">If you or someone you know is experiencing domestic violence, comprehensive support and emergency services are available. Visit our dedicated resources page for crisis lines and shelter information.</p>
            <Link href="/domestic-violence-resources">
              <button className="bg-white text-rose-600 hover:bg-rose-50 font-bold px-6 py-3 rounded-lg transition text-lg">
                View Domestic Violence Resources
              </button>
            </Link>
          </div>
        )}

        {activeCategory === 'Food' && (
          <div className="mb-8 space-y-6">
            <div className="p-6 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold mb-3">Find Food Assistance</h3>
              <p className="mb-4">Looking for food resources in Ottawa County, MI? Explore nearby food pantries, food banks, and community resources offering free or low-cost options.</p>
              <a 
                href="https://ottawafood.org/findfood/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-white text-green-600 hover:bg-green-50 font-bold px-6 py-3 rounded-lg transition text-lg"
              >
                Click Here to Find Food
              </a>
            </div>

            <div className="p-6 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold mb-3">Double Up Food Bucks 2026</h3>
              <p className="mb-4">Learn about the 2026 Double Up Food Bucks program with major updates including unlimited earn & spend, frozen produce inclusion, and expanded access to fresh produce at farmers markets and grocery stores across Ottawa County.</p>
              <a 
                href="/double-up-food-bucks"
                className="inline-block bg-white text-amber-600 hover:bg-amber-50 font-bold px-6 py-3 rounded-lg transition text-lg"
              >
                Learn More About Double Up Food Bucks
              </a>
            </div>
          </div>
        )}

        {activeCategory === 'Employment' && (
          <div className="mb-8 p-6 bg-gradient-to-r from-emerald-700 to-teal-600 text-white rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold mb-3">Recovery Friendly Workplace (RFW)</h3>
            <p className="mb-4">RFW campaign was originally envisioned and developed in New Hampshire and has since grown to include several initiatives across the country including Michigan. An RFW is a business or organization that chooses to go above and beyond in supporting employees by creating a workplace culture that supports people in or seeking recovery from substance use or mental health disorders, as well as those family members, loved ones, and community members impacted.</p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://recoveryfriendlymi.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-white text-emerald-800 hover:bg-emerald-50 font-bold px-6 py-3 rounded-lg transition text-lg"
              >
                Click here for more information
              </a>
              <button
                onClick={() => setShowRFWModal(true)}
                className="bg-emerald-900 text-white hover:bg-emerald-950 border-2 border-white font-bold px-6 py-3 rounded-lg transition text-lg"
              >
                RFWs in Ottawa County
              </button>
            </div>
          </div>
        )}

        {activeCategory === 'Employment' && (
          <div className="mb-8 p-6 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold mb-3">Looking for Employment with a Criminal Background?</h3>
            <p className="mb-4">Worried your background will prevent you from getting a job? You&apos;re not alone. There are employers and agencies in Ottawa County that specialize in helping individuals with records find meaningful employment. We&apos;ve compiled a list of &quot;second chance&quot; employment agencies and resources specifically designed to support you.</p>
            <button 
              onClick={() => setShowSecondChanceModal(true)}
              className="bg-white text-purple-600 hover:bg-purple-50 font-bold px-6 py-3 rounded-lg transition text-lg"
            >
              View Second Chance Employment Resources
            </button>
          </div>
        )}

        {activeCategory === 'Legal' && (
          <div className="mb-8 p-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold mb-3">Legal Resources & Support</h3>
            <p className="mb-4">Ottawa County offers a variety of legal assistance services, from affordable legal representation to court self-help resources. Whether you need help with probation, immigration, domestic relations, or criminal matters, these resources can help guide you through the legal process.</p>
          </div>
        )}

        {activeCategory === 'Transportation' && (
          <div className="mb-8 space-y-6">
            {/* Medicaid Transportation Section */}
            <div className="p-6 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold mb-3">Have Medicaid and Need a Ride to Your Appointment?</h3>
              <p className="mb-4 font-medium">In Michigan, Non-Emergency Medical Transportation (NEMT) is a covered benefit for Medicaid members. To reserve a ride, contact your health plan's transportation vendor at least 2 to 3 business days before your appointment.</p>
              
              {/* Medicaid Plans Table */}
              <div className="bg-white rounded-lg overflow-hidden shadow-md">
                <div className="overflow-x-auto">
                  <table className="w-full text-gray-800 text-sm">
                    <thead className="bg-teal-50 border-b-2 border-teal-300">
                      <tr>
                        <th className="px-4 py-3 text-left font-bold">Health Plan</th>
                        <th className="px-4 py-3 text-left font-bold">Reservation Phone</th>
                        <th className="px-4 py-3 text-left font-bold">Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b hover:bg-teal-50">
                        <td className="px-4 py-3 font-semibold">Aetna Better Health</td>
                        <td className="px-4 py-3 text-teal-700 font-bold">(866) 316-3784</td>
                        <td className="px-4 py-3 text-gray-600">Mon��Fri, 8 AM – 5 PM</td>
                      </tr>
                      <tr className="border-b hover:bg-teal-50">
                        <td className="px-4 py-3 font-semibold">Blue Cross Complete</td>
                        <td className="px-4 py-3 text-teal-700 font-bold">(888) 803-4947</td>
                        <td className="px-4 py-3 text-gray-600">Available 24/7; managed by MTMHAP</td>
                      </tr>
                      <tr className="border-b hover:bg-teal-50">
                        <td className="px-4 py-3 font-semibold">CareSource</td>
                        <td className="px-4 py-3 text-teal-700 font-bold">(833) 230-2053</td>
                        <td className="px-4 py-3 text-gray-600">Schedule 2 business days in advance</td>
                      </tr>
                      <tr className="border-b hover:bg-teal-50">
                        <td className="px-4 py-3 font-semibold">McLaren Health Plan</td>
                        <td className="px-4 py-3 text-teal-700 font-bold">(888) 327-0671</td>
                        <td className="px-4 py-3 text-gray-600">Call 2–3 business days prior</td>
                      </tr>
                      <tr className="border-b hover:bg-teal-50">
                        <td className="px-4 py-3 font-semibold">Meridian Health Plan</td>
                        <td className="px-4 py-3 text-teal-700 font-bold">(800) 821-9369</td>
                        <td className="px-4 py-3 text-gray-600">Managed by Modivcare</td>
                      </tr>
                      <tr className="border-b hover:bg-teal-50">
                        <td className="px-4 py-3 font-semibold">Molina Healthcare</td>
                        <td className="px-4 py-3 text-teal-700 font-bold">(888) 898-7969</td>
                        <td className="px-4 py-3 text-gray-600">Available 24/7</td>
                      </tr>
                      <tr className="border-b hover:bg-teal-50">
                        <td className="px-4 py-3 font-semibold">Priority Health</td>
                        <td className="px-4 py-3 text-teal-700 font-bold">(888) 975-8102</td>
                        <td className="px-4 py-3 text-gray-600">Local: (616) 575-8102</td>
                      </tr>
                      <tr className="hover:bg-teal-50">
                        <td className="px-4 py-3 font-semibold">UnitedHealthcare</td>
                        <td className="px-4 py-3 text-teal-700 font-bold">(800) 903-5253</td>
                        <td className="px-4 py-3 text-gray-600">Call Member Services to schedule</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="mt-4 text-sm text-teal-100">Information as of April 2026</p>
            </div>
          </div>
        )}

        {activeCategory === 'Housing' && (
          <div className="mb-8 p-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold mb-3">Good Samaritan Housing Search Packet</h3>
            <p className="mb-4">Get step-by-step guidance to help you in your housing search. This comprehensive packet includes tips, resources, and important information for finding affordable housing.</p>
            <a 
              href="https://goodsamottawa.org/wp-content/uploads/2025/09/Housing-Search-Packet.August.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-blue-600 hover:bg-blue-50 font-bold px-6 py-3 rounded-lg transition text-lg"
            >
              Download Housing Search Packet
            </a>
            <p className="mt-3 text-sm text-blue-100">Updated August 2025</p>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.length > 0 ? (
            filtered.map((resource, idx) => {
              const displayCategory = getDisplayCategory(resource);
              const accent = ACCENTS[CATEGORY_ACCENT[displayCategory] ?? 'teal'];
              const resourceCategories = getResourceCategories(resource);
              const orderedCategories = [displayCategory, ...resourceCategories.filter((c) => c !== displayCategory)];
              const group = isPreventionView ? PREVENTION_GROUPS.find((g) => g.category === displayCategory) : undefined;
              const startsGroup = group && filtered.findIndex((r) => getDisplayCategory(r) === displayCategory) === idx;
              const groupAccent = group ? ACCENTS[group.accent] : undefined;
              return (
                <Fragment key={idx}>
                {group && groupAccent && startsGroup && (
                  <div id={group.id} className={`col-span-full scroll-mt-24 ${idx > 0 ? 'mt-6' : ''}`}>
                    <span aria-hidden="true" className={`mb-4 block h-1.5 w-24 rounded-full bg-gradient-to-r ${groupAccent.bar}`} />
                    <h3 className="text-3xl font-extrabold tracking-tight text-lake-950">{group.title}</h3>
                    <p className="mt-2 max-w-3xl text-base leading-7 text-slate-600">{group.blurb}</p>
                  </div>
                )}
                <article className="dir-card">
                  <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${accent.bar}`} />
                  <div className="mb-4 mt-1">
                    <ul aria-label="Categories" className="mb-3 flex flex-wrap gap-2">
                      {orderedCategories.map((cat) => {
                        const pillAccent = ACCENTS[CATEGORY_ACCENT[cat] ?? 'teal'];
                        return (
                          <li key={cat} className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ring-1 ${pillAccent.pill}`}>
                            <span aria-hidden="true" className={`size-1.5 rounded-full ${pillAccent.dot}`} />
                            {cat}
                          </li>
                        );
                      })}
                    </ul>
                    <h3 translate="no" className="notranslate text-xl font-bold leading-snug tracking-tight text-lake-950">{resource.name}</h3>
                  </div>
                  {resource.infoSections ? (
                    <div className="mb-6 space-y-3 text-sm leading-6 text-slate-600">
                      {resource.infoSections.map((section) => {
                        const sectionAccent = ACCENTS[CATEGORY_ACCENT[section.categories[0]] ?? 'teal'];
                        return (
                          <p key={section.categories.join('|')}>
                            <span className="inline-flex items-center gap-1.5 font-bold text-lake-950">
                              <span aria-hidden="true" className={`size-1.5 rounded-full ${sectionAccent.dot}`} />
                              {section.categories.join(' / ')}:
                            </span>{' '}
                            {section.info}
                          </p>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="mb-6 text-sm leading-6 text-slate-600">{resource.info}</p>
                  )}
                  <div className="mb-6 space-y-3 text-sm leading-6">
                    {resource.address && (
                      <div className="flex gap-3 items-start">
                        <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${accent.icon}`}><MapPin size={16} /></span>
                        {resource.address === "Multiple Locations" && resource.locations ? (
                          <div className="flex flex-col gap-1">
                            <button
                              onClick={() => setShowMCDCLocations(true)}
                              className="text-teal-700 hover:underline cursor-pointer font-semibold text-left"
                            >
                              {resource.address}
                            </button>
                            <span className="text-xs text-gray-500">(Click for address and direct phone number)</span>
                          </div>
                        ) : (
                          <div className="flex min-w-0 flex-col gap-1.5">
                            {splitAddressParts(resource.address).map((part) => (
                              <a
                                key={part}
                                href={`https://maps.google.com/?q=${encodeURIComponent(toMapsQuery(part))}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-teal-700 hover:underline"
                                dangerouslySetInnerHTML={{ __html: part }}
                              ></a>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                    {resource.phone && resource.phone !== "See Locations" && (
                      <div className="flex gap-3 items-start">
                        {resource.name !== "Smile Help Now" && <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${accent.icon}`}><Phone size={16} /></span>}
                        <ContactLines value={resource.phone} />
                      </div>
                    )}
                    {resource.website && (
                      <div className="flex gap-3 items-center">
                        <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${accent.icon}`}><Globe size={16} /></span>
                        <a href={resource.website} target="_blank" rel="noopener noreferrer" className="text-teal-800 font-medium underline underline-offset-2 hover:text-teal-950">
                          {(() => {
                            try {
                              return new URL(resource.website).hostname.replace('www.', '');
                            } catch {
                              return resource.website;
                            }
                          })()}
                        </a>
                      </div>
                    )}
                    {resource.secondaryWebsite && (
                      <div className="flex gap-3 items-center">
                        <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${accent.icon}`}><Globe size={16} /></span>
                        <a href={resource.secondaryWebsite} target="_blank" rel="noopener noreferrer" className="text-teal-800 font-medium underline underline-offset-2 hover:text-teal-950">
                          Find a meeting
                        </a>
                      </div>
                    )}
                    {resource.hours && (
                      <div className="pt-2 border-t border-gray-300">
                        <p className="text-gray-800"><span className="font-bold">{resource.officeAddress ? 'Restore Hours:' : 'Hours:'}</span> {resource.hours}</p>
                      </div>
                    )}
                    {resource.officeAddress && (
                      <div className="pt-3 border-t border-gray-300 mt-3">
                        <div className="flex gap-3 items-start">
                          <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${accent.icon}`}><MapPin size={16} /></span>
                          <a 
                            href={`https://maps.google.com/?q=${encodeURIComponent(resource.officeAddress.replace(/Office, /, '').replace(/Spring Lake, /, ''))}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-teal-700 hover:underline"
                          >
                            {resource.officeAddress}
                          </a>
                        </div>
                      </div>
                    )}
                    {resource.officePhone && (
                      <div className="flex gap-3 items-start">
                        <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${accent.icon}`}><Phone size={16} /></span>
                        <ContactLines value={resource.officePhone} />
                      </div>
                    )}
                    {resource.officeWebsite && (
                      <div className="flex gap-3 items-center">
                        <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${accent.icon}`}><Globe size={16} /></span>
                        <a href={resource.officeWebsite} target="_blank" rel="noopener noreferrer" className="text-teal-700 font-bold hover:underline">
                          {(() => {
                            try {
                              return new URL(resource.officeWebsite).hostname.replace('www.', '');
                            } catch {
                              return resource.officeWebsite;
                            }
                          })()}
                        </a>
                      </div>
                    )}
                    {resource.officeHours && (
                      <div className="pt-2">
                        <p className="text-gray-800"><span className="font-bold">Office Hours:</span> {resource.officeHours}</p>
                      </div>
                    )}
                    {resource.officeDescription && (
                      <div className="pt-3 border-t border-gray-300 mt-3">
                        <p className="text-sm text-gray-700">{resource.officeDescription}</p>
                      </div>
                    )}
                  </div>
                  {resource.link ? (
                    <Link href={resource.link} className="mt-auto block">
                      <button className={`mt-auto inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-br ${accent.btn} px-5 py-3 text-center text-sm font-bold text-white shadow-lg transition duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800`}>
                        See Locations
                      </button>
                    </Link>
                  ) : !getPrimaryContact(resource.phone) && resource.website ? (
                    <a
                      href={resource.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-auto inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-br ${accent.btn} px-5 py-3 text-center text-sm font-bold text-white shadow-lg transition duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800`}
                    >
                      <Globe size={16} aria-hidden="true" />
                      Visit Website
                    </a>
                  ) : (
                    (() => {
                      const primary = getPrimaryContact(resource.phone);
                      if (!primary) return null;
                      return (
                        <a
                          href={primary.href}
                          onClick={(e) => {
                            const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
                            if (!isMobile) {
                              e.preventDefault();
                              navigator.clipboard.writeText(primary.number);
                              alert(`Phone number copied: ${primary.number}`);
                            }
                          }}
                          className={`mt-auto inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-br ${accent.btn} px-5 py-3 text-center text-sm font-bold text-white shadow-lg transition duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800`}
                        >
                          <Phone size={16} aria-hidden="true" />
                          {primary.kind === 'sms' ? 'Text Now' : 'Call Now'}
                        </a>
                      );
                    })()
                  )}
                </article>
                </Fragment>
              );
            })
          ) : (
            <div className="col-span-full text-center py-12 text-gray-500">
              No resources found. Try adjusting your search.
            </div>
          )}
        </div>
        <ContactForm />
      </main>

      <Footer />
      <MCDCLocationsModal isOpen={showMCDCLocations} onClose={() => setShowMCDCLocations(false)} locations={locations} />
      <SecondChanceModal isOpen={showSecondChanceModal} onClose={() => setShowSecondChanceModal(false)} />
      <RFWModal isOpen={showRFWModal} onClose={() => setShowRFWModal(false)} />
    </>
  )
}
