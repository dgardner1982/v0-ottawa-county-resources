'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CrisisStrip } from '@/components/crisis-strip';
import { CychlorphineSpotlight } from '@/components/cychlorphine-spotlight';
import { DetailHero } from '@/components/detail-hero';
import { Footer } from '@/components/footer';
import { SpinningLogo } from '@/components/spinning-logo';
import { Input } from '@/components/ui/input';
import {
  AlertTriangle,
  Atom,
  Brain,
  Droplets,
  FlaskConical,
  Leaf,
  Microscope,
  Pill,
  ShieldAlert,
  Sparkles,
  Syringe,
  TestTube,
  Wind,
  Wine,
  Zap,
  Search,
} from 'lucide-react';

function SubstanceThumb({ src, alt, Fallback }: { src?: string; alt: string; Fallback: typeof Pill }) {
  const [failed, setFailed] = useState(false);
  // Server-rendered images can fail before hydration attaches onError, so check once mounted.
  // Blocked hotlinked images resolve as 1x1 placeholders, so treat those as failures too.
  const imageRef = (node: HTMLImageElement | null) => {
    if (node && node.complete && node.naturalWidth <= 1) setFailed(true);
  };
  if (!src || failed) return <Fallback aria-hidden="true" className="h-10 w-10 stroke-[1.6]" />;
  // eslint-disable-next-line @next/next/no-img-element
  return (
    <img
      ref={imageRef}
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      onLoad={(event) => { if (event.currentTarget.naturalWidth <= 1) setFailed(true); }}
      className="h-14 w-14 rounded-xl object-contain"
    />
  );
}

export default function EducationPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const drugs: { name: string; symbol: typeof Pill; slug: string; color: string; bgColor: string; image?: string }[] = [
    { name: "Alcohol", symbol: Wine, slug: "alcohol", color: "border-amber-600", bgColor: "bg-amber-50" },
    { name: "Bromazolam", symbol: Pill, slug: "bromazolam", color: "border-slate-700", bgColor: "bg-slate-50" },
    { name: "7-Hydroxymitragynine", symbol: Leaf, slug: "7-hydroxymitragynine", color: "border-lime-600", bgColor: "bg-lime-50" },
    { name: "Alprazolam", symbol: Pill, slug: "alprazolam", color: "border-sky-600", bgColor: "bg-sky-50" },
    { name: "Mixed Amphetamine Salts (Adderall)", symbol: Zap, slug: "adderall", color: "border-orange-600", bgColor: "bg-orange-50" },
    { name: "Nicotine", symbol: Pill, slug: "nicotine", color: "border-teal-600", bgColor: "bg-teal-50" },
    { name: "Cocaine", symbol: Pill, slug: "cocaine", color: "border-red-500", bgColor: "bg-red-50" },
    { name: "Crack Cocaine", symbol: Atom, slug: "crack-cocaine", color: "border-red-700", bgColor: "bg-red-50" },
    { name: "Dextromethorphan", symbol: FlaskConical, slug: "dextromethorphan", color: "border-cyan-600", bgColor: "bg-cyan-50" },
    { name: "GHB", symbol: Droplets, slug: "ghb", color: "border-cyan-600", bgColor: "bg-cyan-50" },
    { name: "MDMA", symbol: Sparkles, slug: "mdma", color: "border-cyan-600", bgColor: "bg-cyan-50" },
    { name: "Oxycodone", symbol: Pill, slug: "oxycodone", color: "border-amber-600", bgColor: "bg-amber-50" },
    { name: "Pregabalin", symbol: Brain, slug: "pregabalin", color: "border-green-600", bgColor: "bg-green-50" },
    { name: "Gabapentin", symbol: Brain, slug: "gabapentin", color: "border-green-700", bgColor: "bg-green-50" },
    { name: "Cychlorphine", symbol: ShieldAlert, slug: "cychlorphine", color: "border-purple-700", bgColor: "bg-purple-100" },
    { name: "Fentanyl", symbol: AlertTriangle, slug: "fentanyl", color: "border-red-600", bgColor: "bg-red-100" },
    { name: "Hemp-Derived Cannabinoids", symbol: Leaf, slug: "hemp-derived-cannabinoids", color: "border-green-600", bgColor: "bg-green-100" },
    { name: "Heroin", symbol: Syringe, slug: "heroin", color: "border-amber-700", bgColor: "bg-amber-50" },
    { name: "Nitrous Oxide", symbol: Wind, slug: "nitrous-oxide", color: "border-cyan-600", bgColor: "bg-cyan-50" },
    { name: "Duster", symbol: Wind, slug: "duster", color: "border-cyan-600", bgColor: "bg-cyan-50" },
       { name: "Solvents / Aerosols", symbol: Wind, slug: "solvents-aerosols", color: "border-cyan-600", bgColor: "bg-cyan-50" },
    { name: "Ketamine", symbol: TestTube, slug: "ketamine", color: "border-cyan-600", bgColor: "bg-cyan-50" },
    { name: "Kratom", symbol: Leaf, slug: "kratom", color: "border-cyan-600", bgColor: "bg-cyan-50" },
    { name: "Medetomidine", symbol: Microscope, slug: "medetomidine", color: "border-cyan-600", bgColor: "bg-cyan-50" },
    { name: "Methadone", symbol: Pill, slug: "methadone", color: "border-cyan-600", bgColor: "bg-cyan-50" },
    { name: "Hydrocodone", symbol: Pill, slug: "hydrocodone", color: "border-violet-600", bgColor: "bg-violet-50" },
    { name: "Hydromorphone", symbol: Syringe, slug: "hydromorphone", color: "border-violet-800", bgColor: "bg-violet-100" },
  { name: "Codeine", symbol: Pill, slug: "codeine", color: "border-purple-600", bgColor: "bg-purple-50" },
  { name: "Tramadol", symbol: Pill, slug: "tramadol", color: "border-fuchsia-600", bgColor: "bg-fuchsia-50" },
  { name: "Oxymorphone", symbol: Syringe, slug: "oxymorphone", color: "border-rose-700", bgColor: "bg-rose-50" },
  { name: "Morphine", symbol: Pill, slug: "morphine", color: "border-slate-700", bgColor: "bg-slate-100" },
    { name: "Methamphetamine", symbol: Zap, slug: "methamphetamine", color: "border-cyan-600", bgColor: "bg-cyan-50" },
    { name: "Nitazenes", symbol: Pill, slug: "nitazine", color: "border-yellow-600", bgColor: "bg-yellow-50" },
    { name: "PCP", symbol: FlaskConical, slug: "pcp", color: "border-red-700", bgColor: "bg-red-200" },
    { name: "Psilocybin", symbol: Leaf, slug: "psilocybin", color: "border-emerald-600", bgColor: "bg-emerald-50" },
    { name: "LSD", symbol: Sparkles, slug: "lsd", color: "border-cyan-600", bgColor: "bg-cyan-50" },
    { name: "DMT", symbol: Sparkles, slug: "dmt", color: "border-indigo-700", bgColor: "bg-indigo-50" },
    { name: "Mescaline", symbol: Leaf, slug: "mescaline", color: "border-emerald-700", bgColor: "bg-emerald-50" },
    { name: "2C-B", symbol: Sparkles, slug: "2c-b", color: "border-fuchsia-700", bgColor: "bg-fuchsia-50" },
    { name: "Salvia Divinorum", symbol: Leaf, slug: "salvia", color: "border-teal-700", bgColor: "bg-teal-50" },
    { name: "Lisdexamfetamine (Vyvanse)", symbol: Zap, slug: "vyvanse", color: "border-orange-700", bgColor: "bg-orange-50" },
    { name: "Dexmethylphenidate (Focalin)", symbol: Pill, slug: "dexmethylphenidate", color: "border-blue-700", bgColor: "bg-blue-50" },
    { name: "Modafinil", symbol: Zap, slug: "modafinil", color: "border-sky-700", bgColor: "bg-sky-50" },
    { name: "Synthetic Cathinones", symbol: Zap, slug: "synthetic-cathinones", color: "border-red-700", bgColor: "bg-red-50" },
    { name: "Alkyl Nitrites", symbol: Pill, slug: "alkyl-nitrites", color: "border-sky-600", bgColor: "bg-sky-50" },
    { name: "Zolpidem", symbol: Pill, slug: "zolpidem", color: "border-sky-600", bgColor: "bg-sky-50" },
    { name: "Anabolic-Androgenic Steroids", symbol: Zap, slug: "anabolic-steroids", color: "border-amber-700", bgColor: "bg-amber-50" },
    { name: "Methylphenidate (Ritalin)", symbol: Pill, slug: "ritalin", color: "border-indigo-600", bgColor: "bg-indigo-50" },
    { name: "Tianeptine", symbol: Pill, slug: "tianeptine", color: "border-cyan-600", bgColor: "bg-cyan-50" },
 { name: "Kava", symbol: Pill, slug: "kava", color: "border-cyan-600", bgColor: "bg-cyan-50" },
 { name: "Phenibut", symbol: Pill, slug: "phenibut", color: "border-cyan-600", bgColor: "bg-cyan-50" },
    { name: "Buprenorphine / Naloxone", symbol: Pill, slug: "suboxone", color: "border-cyan-600", bgColor: "bg-cyan-50" },
    { name: "Synthetic Cannabinoids", symbol: Leaf, slug: "synthetic-cannabinoids", color: "border-teal-500", bgColor: "bg-teal-50" },
    { name: "THC", symbol: Leaf, slug: "thc", color: "border-lime-500", bgColor: "bg-lime-50" },
    { name: "Carfentanil", symbol: AlertTriangle, slug: "carfentanil", color: "border-red-800", bgColor: "bg-red-50" },
    { name: "Parafluorofentanyl", symbol: AlertTriangle, slug: "parafluorofentanyl", color: "border-orange-700", bgColor: "bg-orange-50" },
    { name: "Meperidine / Pethidine", symbol: Syringe, slug: "meperidine", color: "border-violet-700", bgColor: "bg-violet-50" },
    { name: "Tapentadol", symbol: Pill, slug: "tapentadol", color: "border-sky-700", bgColor: "bg-sky-50" },
    { name: "Barbiturates", symbol: Pill, slug: "barbiturates", color: "border-slate-700", bgColor: "bg-slate-50" },
 { name: "Carisoprodol", symbol: Pill, slug: "carisoprodol", color: "border-slate-700", bgColor: "bg-slate-50" },
    { name: "Cyclobenzaprine", symbol: Pill, slug: "cyclobenzaprine", color: "border-slate-700", bgColor: "bg-slate-50" },
    { name: "Clonazepam", symbol: Pill, slug: "clonazepam", color: "border-slate-700", bgColor: "bg-slate-50" },
    { name: "Diazepam", symbol: Pill, slug: "diazepam", color: "border-slate-700", bgColor: "bg-slate-50" },
    { name: "Lorazepam", symbol: Pill, slug: "lorazepam", color: "border-slate-700", bgColor: "bg-slate-50" },
    { name: "Etizolam", symbol: Pill, slug: "etizolam", color: "border-slate-700", bgColor: "bg-slate-50" },
    { name: "Flualprazolam", symbol: Pill, slug: "flualprazolam", color: "border-slate-700", bgColor: "bg-slate-50" },
    { name: "Clonazolam", symbol: Pill, slug: "clonazolam", color: "border-slate-700", bgColor: "bg-slate-50" },
    { name: "Flubromazepam", symbol: Pill, slug: "flubromazepam", color: "border-slate-700", bgColor: "bg-slate-50" },
    { name: "GBL", symbol: Droplets, slug: "gbl", color: "border-cyan-600", bgColor: "bg-cyan-50" },
    { name: "1,4-Butanediol", symbol: Droplets, slug: "1-4-butanediol", color: "border-cyan-600", bgColor: "bg-cyan-50" },
    { name: "Eszopiclone", symbol: Pill, slug: "eszopiclone", color: "border-violet-600", bgColor: "bg-violet-50" },
    { name: "Zaleplon", symbol: Pill, slug: "zaleplon", color: "border-violet-600", bgColor: "bg-violet-50" },
    { name: "Baclofen", symbol: Pill, slug: "baclofen", color: "border-slate-700", bgColor: "bg-slate-50" },
    { name: "Diphenhydramine", symbol: Pill, slug: "diphenhydramine", color: "border-amber-600", bgColor: "bg-amber-50" },
    { name: "Loperamide (Imodium)", symbol: Pill, slug: "loperamide", color: "border-rose-600", bgColor: "bg-rose-50" },
    { name: "Promethazine (Phenergan)", symbol: Pill, slug: "promethazine", color: "border-purple-600", bgColor: "bg-purple-50" },
    { name: "SARMs", symbol: Zap, slug: "sarms", color: "border-orange-600", bgColor: "bg-orange-50" },
    { name: "Xylazine", symbol: FlaskConical, slug: "xylazine", color: "border-purple-500", bgColor: "bg-purple-50" },
    { name: "MGM-15", symbol: Leaf, slug: "mgm-15", color: "border-lime-600", bgColor: "bg-lime-50" },
    { name: "Blue Lotus", symbol: Leaf, slug: "blue-lotus", color: "border-sky-600", bgColor: "bg-sky-50" },
    { name: "Kanna", symbol: Leaf, slug: "kanna", color: "border-emerald-600", bgColor: "bg-emerald-50" },
    { name: "NBOMe Compounds", symbol: Sparkles, slug: "nbome", color: "border-fuchsia-600", bgColor: "bg-fuchsia-50" },
    { name: "Amanita muscaria", symbol: Leaf, slug: "amanita-muscaria", color: "border-red-600", bgColor: "bg-red-50" },
    { name: "Ayahuasca", symbol: Leaf, slug: "ayahuasca", color: "border-indigo-600", bgColor: "bg-indigo-50" },
    { name: "5-MeO-DMT", symbol: Sparkles, slug: "5-meo-dmt", color: "border-violet-600", bgColor: "bg-violet-50" },
    { name: "Ibogaine", symbol: Leaf, slug: "ibogaine", color: "border-amber-600", bgColor: "bg-amber-50" },
    { name: "Datura", symbol: Leaf, slug: "datura", color: "border-purple-600", bgColor: "bg-purple-50" },
    { name: "Caffeine", symbol: Zap, slug: "caffeine", color: "border-orange-600", bgColor: "bg-orange-50" },
    { name: "Propylhexedrine", symbol: Zap, slug: "propylhexedrine", color: "border-rose-600", bgColor: "bg-rose-50" },
    { name: "Ephedrine and Pseudoephedrine", symbol: Pill, slug: "ephedrine", color: "border-teal-600", bgColor: "bg-teal-50" },
    { name: "Phentermine", symbol: Pill, slug: "phentermine", color: "border-sky-700", bgColor: "bg-sky-50" },
    { name: "MDA", symbol: Sparkles, slug: "mda", color: "border-pink-600", bgColor: "bg-pink-50" },
    { name: "Khat", symbol: Leaf, slug: "khat", color: "border-green-600", bgColor: "bg-green-50" }
  ];

  const substanceImages: Record<string, string> = {
    '2c-b': '/drug-images/2c-b.jpg',
    '7-hydroxymitragynine': '/drug-images/7-hydroxymitragynine.jpg',
    adderall: '/drug-images/adderall.jpg',
    'alkyl-nitrites': '/images/substances/alkyl-nitrites.png',
    'anabolic-steroids': '/images/substances/anabolic-steroids.png',
    dexmethylphenidate: '/drug-images/dexmethylphenidate.jpg',
    gabapentin: '/drug-images/gabapentin.jpg',
    ghb: '/drug-images/ghb.jpg',
    mescaline: '/drug-images/mescaline.jpg',
    modafinil: '/drug-images/modafinil.jpg',
    alcohol: '/drug-images/alcohol.jpg',
    alprazolam: '/drug-images/alprazolam.jpg',
    barbiturates: '/drug-images/barbiturates.jpg',
    bromazolam: '/drug-images/bromazolam.jpg',
    carfentanil: '/drug-images/carfentanil.jpg',
    carisoprodol: '/images/substances/carisoprodol.png',
    clonazepam: '/drug-images/clonazepam.jpg',
    cyclobenzaprine: '/drug-images/cyclobenzaprine.jpg',
    diazepam: '/drug-images/diazepam.jpg',
    lorazepam: '/drug-images/lorazepam.jpg',
    etizolam: '/drug-images/etizolam.jpg',
    flualprazolam: '/drug-images/flualprazolam.jpg',
    clonazolam: '/drug-images/clonazolam.jpg',
    flubromazepam: '/drug-images/flubromazepam.jpg',
    gbl: '/drug-images/gbl.jpg',
    '1-4-butanediol': '/drug-images/1-4-butanediol.jpg',
    eszopiclone: '/drug-images/eszopiclone.jpg',
    zaleplon: '/drug-images/zaleplon.jpg',
    baclofen: '/drug-images/baclofen.jpg',
    diphenhydramine: '/drug-images/diphenhydramine.jpg',
    codeine: '/drug-images/codeine.jpg',
    cocaine: '/drug-images/cocaine.jpg',
    'crack-cocaine': '/drug-images/crack-cocaine.jpg',
    cychlorphine: '/drug-images/cychlorphine.jpg',
    dextromethorphan: '/drug-images/dextromethorphan.jpg',
    dmt: '/drug-images/dmt.jpg',
    duster: '/drug-images/duster.jpg',
    fentanyl: '/drug-images/fentanyl.jpg',
    'hemp-derived-cannabinoids': '/drug-images/hemp-derived-cannabinoids.jpg',
    heroin: '/drug-images/heroin.jpg',
    hydrocodone: '/drug-images/hydrocodone.jpg',
    hydromorphone: '/drug-images/hydromorphone.jpg',
    ketamine: '/drug-images/ketamine.jpg',
    kratom: '/drug-images/kratom.jpg',
    kava: '/images/substances/kava.png',
    lsd: '/drug-images/lsd.jpg',
    mdma: '/drug-images/mdma.jpg',
    medetomidine: '/drug-images/medetomidine.jpg',
    meperidine: '/drug-images/meperidine.jpg',
    methadone: '/drug-images/methadone.jpg',
    methamphetamine: '/drug-images/methamphetamine.jpg',
    morphine: '/drug-images/morphine.jpg',
    nicotine: '/drug-images/nicotine.jpg',
    nitazine: '/drug-images/nitazine.jpg',
    'nitrous-oxide': '/drug-images/nitrous-oxide.jpg',
    oxycodone: '/drug-images/oxycodone.jpg',
    oxymorphone: '/drug-images/oxymorphone.jpg',
    parafluorofentanyl: '/drug-images/parafluorofentanyl.jpg',
    pcp: '/drug-images/pcp.jpg',
    phenibut: '/images/substances/phenibut.png',
    pregabalin: '/drug-images/pregabalin.jpg',
    psilocybin: '/drug-images/psilocybin.jpg',
    ritalin: '/drug-images/ritalin.jpg',
    salvia: '/drug-images/salvia.jpg',
    suboxone: '/drug-images/suboxone.jpg',
    'synthetic-cathinones': '/drug-images/synthetic-cathinones.jpg',
    'synthetic-cannabinoids': '/drug-images/synthetic-cannabinoids.jpg',
    tapentadol: '/drug-images/tapentadol.jpg',
    thc: '/drug-images/thc.jpg',
    tianeptine: '/images/substances/tianeptine.png',
    tramadol: '/drug-images/tramadol.jpg',
    vyvanse: '/drug-images/vyvanse.jpg',
    xylazine: '/drug-images/xylazine.jpg',
    zolpidem: '/drug-images/zolpidem.jpg',
    'mgm-15': '/drug-images/mgm-15.jpg',
    'blue-lotus': '/drug-images/blue-lotus.jpg',
    'kanna': '/drug-images/kanna.jpg',
    'nbome': '/drug-images/nbome.jpg',
    'amanita-muscaria': '/drug-images/amanita-muscaria.jpg',
    'ayahuasca': '/drug-images/ayahuasca.jpg',
    '5-meo-dmt': '/drug-images/5-meo-dmt.jpg',
    'ibogaine': '/drug-images/ibogaine.jpg',
    'datura': '/drug-images/datura.jpg',
    'caffeine': '/drug-images/caffeine.jpg',
    'propylhexedrine': '/drug-images/propylhexedrine.jpg',
    'ephedrine': '/drug-images/ephedrine.jpg',
    'phentermine': '/drug-images/phentermine.jpg',
    'mda': '/drug-images/mda.jpg',
    'khat': '/drug-images/khat.jpg',
    'loperamide': '/drug-images/loperamide.jpg',
    'promethazine': '/drug-images/promethazine.jpg',
    'sarms': '/drug-images/sarms.jpg',
  };

  const categories = [
    { name: 'Opioids & Pain Medications', eyebrow: 'High overdose risk', description: 'Guides covering opioid effects, dependence, interactions, and emergency response.', slugs: ['fentanyl', 'carfentanil', 'parafluorofentanyl', 'heroin', 'oxycodone', 'hydrocodone', 'hydromorphone', 'codeine', 'tramadol', 'oxymorphone', 'morphine', 'methadone', 'suboxone', 'nitazine', 'meperidine', 'tapentadol', 'cychlorphine', 'mgm-15', 'loperamide'] },
    { name: 'Sedatives & Depressants', eyebrow: 'Slow the nervous system', description: 'Learn how sedatives affect breathing, coordination, dependence, and withdrawal.', slugs: ['alcohol', 'bromazolam', 'alprazolam', 'clonazepam', 'diazepam', 'lorazepam', 'etizolam', 'flualprazolam', 'clonazolam', 'flubromazepam', 'barbiturates', 'carisoprodol', 'cyclobenzaprine', 'baclofen', 'ghb', 'gbl', '1-4-butanediol', 'zolpidem', 'eszopiclone', 'zaleplon', 'diphenhydramine', 'pregabalin', 'gabapentin', 'xylazine', 'medetomidine', 'promethazine'] },
    { name: 'Stimulants', eyebrow: 'Energy & alertness', description: 'Understand stimulant effects, cardiovascular risks, and safer response steps.', slugs: ['adderall', 'methamphetamine', 'cocaine', 'crack-cocaine', 'vyvanse', 'dexmethylphenidate', 'modafinil', 'ritalin', 'synthetic-cathinones', 'nicotine', 'caffeine', 'propylhexedrine', 'ephedrine', 'phentermine', 'khat'] },
    { name: 'Psychedelics & Dissociatives', eyebrow: 'Perception & consciousness', description: 'Explore altered perception, dissociation, set and setting, and acute safety concerns.', slugs: ['lsd', 'psilocybin', 'dmt', 'mescaline', '2c-b', 'salvia', 'pcp', 'ketamine', 'dextromethorphan', 'mdma', 'nbome', 'mda', 'ayahuasca', '5-meo-dmt', 'ibogaine'] },
    { name: 'Cannabinoids & Plant-Based Substances', eyebrow: 'Botanical & cannabinoid guides', description: 'Clear information about cannabis products, kratom, and synthetic cannabinoids.', slugs: ['thc', 'hemp-derived-cannabinoids', 'synthetic-cannabinoids', 'kratom', '7-hydroxymitragynine', 'kava', 'blue-lotus', 'kanna', 'amanita-muscaria', 'datura'] },
    { name: 'Inhalants', eyebrow: 'Household and pressurized products', description: 'Learn about duster, poppers, nitrous oxide, and volatile solvents or aerosols that can cause sudden oxygen loss and cardiac arrest.', slugs: ['duster', 'alkyl-nitrites', 'nitrous-oxide', 'solvents-aerosols'] },
    { name: 'Performance & Appearance Enhancing Drugs', eyebrow: 'Hormonal & muscle-building', description: 'Understand anabolic steroids and SARMs, including hormone suppression, organ strain, product quality concerns, and post-cycle risks.', slugs: ['anabolic-steroids', 'sarms'] },
    { name: 'Other Substances', eyebrow: 'Additional guides', description: 'Additional substances and products with unique effects or exposure risks.', slugs: ['phenibut', 'tianeptine'] },
  ];

  const aliases: Record<string, string> = {
    oxycodone: 'OxyContin / Percocet',
    hydrocodone: 'Vicodin / Norco',
    hydromorphone: 'Dilaudid',
    codeine: 'Tylenol with Codeine',
    tramadol: 'Ultram',
    oxymorphone: 'Opana',
    morphine: 'MS Contin',
    methadone: 'Dolophine',
    suboxone: 'Suboxone',
    meperidine: 'Demerol',
    tapentadol: 'Nucynta',
    fentanyl: 'Duragesic / Actiq',
    pregabalin: 'Lyrica',
    gabapentin: 'Neurontin',
    carisoprodol: 'Soma',
    barbiturates: 'Luminal / Fioricet',
    ghb: 'Xyrem',
    xylazine: 'Rompun',
    medetomidine: 'Domitor',
    methamphetamine: 'Desoxyn',
    modafinil: 'Provigil',
    ketamine: 'Ketalar / Spravato',
    thc: 'Marinol',
    tianeptine: 'Stablon / Coaxil',
    phenibut: 'Anvifen / Noofen',
    alprazolam: 'Xanax',
    clonazepam: 'Klonopin',
    cyclobenzaprine: 'Flexeril',
    diazepam: 'Valium',
    lorazepam: 'Ativan',
    'gbl': 'Gamma-Butyrolactone',
    '1-4-butanediol': '1,4-BDO',
    eszopiclone: 'Lunesta',
    zaleplon: 'Sonata',
    baclofen: 'Lioresal',
    diphenhydramine: 'Benadryl',
    loperamide: 'Imodium',
    promethazine: 'Phenergan / Lean',
    sarms: 'Ostarine / Ligandrol / RAD-140',
    '7-hydroxymitragynine': '7-OH',
    dextromethorphan: 'DXM / Delsym / Robitussin',
    'alkyl-nitrites': 'Poppers',
    zolpidem: 'Ambien',
    'synthetic-cathinones': 'Bath Salts',
    nbome: '25I-NBOMe / N-Bomb',
    'mgm-15': 'Dihydro-7-hydroxymitragynine',
    ephedrine: 'Sudafed / Bronkaid',
    phentermine: 'Adipex-P',
    propylhexedrine: 'Benzedrex',
    '5-meo-dmt': 'Toad',
    'amanita-muscaria': 'Fly Agaric',
    datura: 'Jimsonweed',
  };

  const drugNames = new Map(drugs.map((drug) => [drug.slug, drug.name]));

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredDrugs = drugs.filter((drug) =>
    `${drug.name} ${aliases[drug.slug] ?? ''}`.toLowerCase().includes(normalizedQuery),
  );

  return (
    <>
      <CrisisStrip />
      <DetailHero
        eyebrow="Learn something new"
        title={<>Education that helps you <span className="text-sun-soft">move forward.</span></>}
        description="Explore clear, current substance guides and harm-reduction information designed to help you make informed choices."
        aside={
          <div className="mx-auto w-full max-w-sm rounded-[2rem] bg-white/10 p-3 ring-1 ring-white/20 backdrop-blur">
            <Link href="/" aria-label="Go to Ottawa County Recovery Alliance homepage" className="block">
              <SpinningLogo />
            </Link>
          </div>
        }
      >
        <a href="#guides" className="btn-sun text-base">Browse substance guides</a>
        <Link href="/support-groups" className="inline-flex min-h-12 items-center rounded-full bg-white/10 px-6 font-extrabold text-white ring-1 ring-white/25 transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Support groups</Link>
        <Link href="/get-involved" className="inline-flex min-h-12 items-center rounded-full bg-white/10 px-6 font-extrabold text-white ring-1 ring-white/25 transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Get involved</Link>
      </DetailHero>

      <main id="guides" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-12 sm:px-8 lg:py-16">
        <section className="relative mb-12 overflow-hidden rounded-3xl bg-lake-950 p-8 text-white shadow-xl shadow-slate-900/10 sm:p-10">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(30rem_16rem_at_100%_0%,rgba(255,122,69,0.30),transparent_70%),radial-gradient(26rem_14rem_at_0%_100%,rgba(20,184,166,0.28),transparent_70%)]" />
          <div className="relative max-w-4xl">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-sun-soft">Harm reduction and education</p>
            <h2 className="mb-4 text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Knowledge saves lives</h2>
            <p className="text-lg leading-8 text-teal-50/80">
              Learn about emerging substances, recognize dangers, and discover paths to recovery. This information is for harm reduction and education based on current CDC and public health data.{' '}
              <Link href="/medical-disclaimer" className="font-bold text-sun-soft underline underline-offset-4 transition hover:text-white">Medical disclaimer</Link>
            </p>
          </div>
        </section>

        <div className="mb-12">
          <CychlorphineSpotlight id="cychlorphine-alert" showGuideLink />
        </div>

        <div className="mb-14">
          <label htmlFor="substance-search" className="sr-only">
            Search substance guides
          </label>
          <div className="relative mx-auto max-w-3xl">
            <Search aria-hidden="true" className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-teal-700" />
            <Input
              id="substance-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search substance guides..."
              className="h-14 w-full rounded-full border border-slate-900/10 bg-white pl-13 pr-5 text-lg font-semibold text-lake-950 shadow-xl shadow-slate-900/5 placeholder:text-slate-500 focus-visible:border-teal-500 focus-visible:ring-teal-500/30"
            />
          </div>
        </div>

        <div className="mb-16 space-y-14">
          {filteredDrugs.length > 0 ? categories.map((category, categoryIndex) => {
            const categoryDrugs = filteredDrugs
              .filter((drug) => category.slugs.includes(drug.slug))
              .sort((a, b) => (drugNames.get(a.slug) ?? a.name).localeCompare(drugNames.get(b.slug) ?? b.name));
            if (!categoryDrugs.length) return null;
            return (
              <section key={category.name} aria-labelledby={`category-${categoryIndex}`}>
                <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700">{category.eyebrow}</p>
                    <h2 id={`category-${categoryIndex}`} className="mt-2 text-balance font-display text-3xl font-extrabold tracking-tight text-lake-950 sm:text-4xl">{category.name}</h2>
                  </div>
                  <p className="max-w-xl text-sm leading-6 text-slate-600">{category.description}</p>
                </div>
                <div aria-hidden="true" className="mb-6 h-1 w-24 rounded-full bg-gradient-to-r from-teal-400 via-sun-soft to-sun-bright" />
                <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {categoryDrugs.map((drug) => {
                    const href = drug.slug === 'synthetic-cannabinoids' ? '/synthetic-cannabinoids' : `/drug/${drug.slug}`;
                    const image = drug.image ?? substanceImages[drug.slug];
                    const alias = aliases[drug.slug];
                    return (
                      <li key={drug.slug}>
                        <Link href={href} className="group flex h-full min-h-56 flex-col items-center justify-center rounded-3xl border border-slate-900/5 bg-white p-6 text-center shadow-lg shadow-slate-900/5 transition duration-300 hover:-translate-y-1.5 hover:border-teal-400/60 hover:shadow-xl hover:shadow-teal-900/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600">
                          <span className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-50 to-orange-50 text-teal-700 ring-1 ring-teal-100 transition duration-300 group-hover:scale-105">
                            <SubstanceThumb
                              src={image}
                              alt={drug.slug === 'pregabalin' ? 'Red-and-white capsule marked AUU and PG75' : `${drug.name} reference`}
                              Fallback={drug.symbol}
                            />
                          </span>
                          <h3 className="font-display text-lg font-extrabold leading-tight tracking-tight text-lake-950">
                            {drug.name}
                            {alias ? <span className="block text-sm font-semibold text-teal-700">({alias})</span> : null}
                          </h3>
                          <span className="mt-3 text-sm font-bold text-orange-700 transition group-hover:translate-x-1">Read the guide →</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          }) : (
            <p className="rounded-3xl border border-dashed border-teal-400/50 bg-teal-50 p-8 text-center text-lg text-lake-950">No substance guides match &ldquo;{searchQuery}&rdquo;.</p>
          )}
        </div>

        <section className="relative overflow-hidden rounded-3xl bg-lake-950 p-8 text-center text-white shadow-xl shadow-slate-900/10 sm:p-12">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(30rem_16rem_at_50%_0%,rgba(255,122,69,0.30),transparent_70%)]" />
          <div className="relative">
            <h2 className="mb-3 text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Ready to get help?</h2>
            <p className="mx-auto mb-7 max-w-xl text-lg leading-8 text-teal-50/80">Recovery is possible. Find resources and support in Ottawa County.</p>
            <Link href="/" className="btn-sun">Browse recovery resources</Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
