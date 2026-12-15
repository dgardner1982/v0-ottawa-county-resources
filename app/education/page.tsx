'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CrisisStrip } from '@/components/crisis-strip';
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
    { name: "Adderall", symbol: Zap, slug: "adderall", color: "border-orange-600", bgColor: "bg-orange-50" },
    { name: "Nicotine", symbol: Pill, slug: "nicotine", color: "border-teal-600", bgColor: "bg-teal-50" },
    { name: "Cocaine", symbol: Pill, slug: "cocaine", color: "border-red-500", bgColor: "bg-red-50" },
    { name: "Crack Cocaine", symbol: Atom, slug: "crack-cocaine", color: "border-red-700", bgColor: "bg-red-50" },
    { name: "Dextromethorphan", symbol: FlaskConical, slug: "dextromethorphan", color: "border-cyan-600", bgColor: "bg-cyan-50" },
    { name: "GHB", symbol: Droplets, slug: "ghb", color: "border-cyan-600", bgColor: "bg-cyan-50" },
    { name: "MDMA", symbol: Sparkles, slug: "mdma", color: "border-cyan-600", bgColor: "bg-cyan-50" },
    { name: "Oxycodone", symbol: Pill, slug: "oxycodone", color: "border-amber-600", bgColor: "bg-amber-50" },
    { name: "Pregabalin", symbol: Brain, slug: "pregabalin", color: "border-green-600", bgColor: "bg-green-50" },
    { name: "Gabapentin", symbol: Brain, slug: "gabapentin", color: "border-green-700", bgColor: "bg-green-50" },
    { name: "Cyclorphine", symbol: ShieldAlert, slug: "cyclorphine", color: "border-purple-700", bgColor: "bg-purple-100" },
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
    { name: "Nitazine", symbol: Pill, slug: "nitazine", color: "border-yellow-600", bgColor: "bg-yellow-50" },
    { name: "PCP", symbol: FlaskConical, slug: "pcp", color: "border-red-700", bgColor: "bg-red-200" },
    { name: "Psilocybin", symbol: Leaf, slug: "psilocybin", color: "border-emerald-600", bgColor: "bg-emerald-50" },
    { name: "LSD", symbol: Sparkles, slug: "lsd", color: "border-cyan-600", bgColor: "bg-cyan-50" },
    { name: "DMT", symbol: Sparkles, slug: "dmt", color: "border-indigo-700", bgColor: "bg-indigo-50" },
    { name: "Mescaline", symbol: Leaf, slug: "mescaline", color: "border-emerald-700", bgColor: "bg-emerald-50" },
    { name: "2C-B", symbol: Sparkles, slug: "2c-b", color: "border-fuchsia-700", bgColor: "bg-fuchsia-50" },
    { name: "Salvia Divinorum", symbol: Leaf, slug: "salvia", color: "border-teal-700", bgColor: "bg-teal-50" },
    { name: "Vyvanse", symbol: Zap, slug: "vyvanse", color: "border-orange-700", bgColor: "bg-orange-50" },
    { name: "Focalin", symbol: Pill, slug: "dexmethylphenidate", color: "border-blue-700", bgColor: "bg-blue-50" },
    { name: "Modafinil", symbol: Zap, slug: "modafinil", color: "border-sky-700", bgColor: "bg-sky-50" },
    { name: "Synthetic Cathinones", symbol: Zap, slug: "synthetic-cathinones", color: "border-red-700", bgColor: "bg-red-50" },
    { name: "Alkyl Nitrites", symbol: Pill, slug: "alkyl-nitrites", color: "border-sky-600", bgColor: "bg-sky-50" },
    { name: "Zolpidem", symbol: Pill, slug: "zolpidem", color: "border-sky-600", bgColor: "bg-sky-50" },
    { name: "Anabolic-Androgenic Steroids", symbol: Zap, slug: "anabolic-steroids", color: "border-amber-700", bgColor: "bg-amber-50" },
    { name: "Ritalin", symbol: Pill, slug: "ritalin", color: "border-indigo-600", bgColor: "bg-indigo-50" },
    { name: "Tianeptine", symbol: Pill, slug: "tianeptine", color: "border-cyan-600", bgColor: "bg-cyan-50" },
 { name: "Kava", symbol: Pill, slug: "kava", color: "border-cyan-600", bgColor: "bg-cyan-50" },
 { name: "Phenibut", symbol: Pill, slug: "phenibut", color: "border-cyan-600", bgColor: "bg-cyan-50" },
    { name: "Suboxone", symbol: Pill, slug: "suboxone", color: "border-cyan-600", bgColor: "bg-cyan-50" },
    { name: "Synthetic Cannabinoids", symbol: Leaf, slug: "synthetic-cannabinoids", color: "border-teal-500", bgColor: "bg-teal-50" },
    { name: "THC", symbol: Leaf, slug: "thc", color: "border-lime-500", bgColor: "bg-lime-50" },
    { name: "Carfentanil", symbol: AlertTriangle, slug: "carfentanil", color: "border-red-800", bgColor: "bg-red-50" },
    { name: "Parafluorofentanyl", symbol: AlertTriangle, slug: "parafluorofentanyl", color: "border-orange-700", bgColor: "bg-orange-50" },
    { name: "Meperidine / Pethidine", symbol: Syringe, slug: "meperidine", color: "border-violet-700", bgColor: "bg-violet-50" },
    { name: "Tapentadol", symbol: Pill, slug: "tapentadol", color: "border-sky-700", bgColor: "bg-sky-50" },
    { name: "Barbiturates", symbol: Pill, slug: "barbiturates", color: "border-slate-700", bgColor: "bg-slate-50" },
 { name: "Carisoprodol", symbol: Pill, slug: "carisoprodol", color: "border-slate-700", bgColor: "bg-slate-50" },
    { name: "Xylazine", symbol: FlaskConical, slug: "xylazine", color: "border-purple-500", bgColor: "bg-purple-50" }
  ];

  const substanceImages: Record<string, string> = {
    '2c-b': 'https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcTfgkVN--dYcKc55Q9yigB1nvXMuq9gaMR2p2-qGXfjWivSHj4wC4erWllV9bk_BtNcRCbS-M_uqPwSm7Y',
    '7-hydroxymitragynine': 'https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSODgrYgx2z9bWoe2dqiSzRMeX7P7WWPC1OJ4hfoJAo0puxnM95pQwanYPlnr4ze_UV2Bi2W7cNk6-CR34',
    adderall: 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQH-gpmFGzjXILg0FqP9M1B7d22UT8OJ_Nx0ZlfrGnPJT2JMdWV7d8aw0DNXJkJ4wLfP84UR0mL1A69fSY',
    'alkyl-nitrites': '/images/substances/alkyl-nitrites.png',
    'anabolic-steroids': '/images/substances/anabolic-steroids.png',
    dexmethylphenidate: 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQiB30lHtEpRprpAfGo3lToufDDQ9meUt8SZQoj7a0qCZH2oN72LiIbMANtPQT_9cn38cVhd3bXVLt97r8',
    gabapentin: 'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSdxcS8eXWztbUHvjUpRB4pyvkHhn_VUTJ7dvTjs-6-nfypCK-wKSdQal5EUqDciV6D5dcjO8Rrj6snOM4',
    ghb: 'https://images.ctfassets.net/ip74mqmfgvqf/2z3arlHW9S6MUSsqcImSWg/0c88cbdbd6b4819658027d89ebd352b0/FRANK_drug_image_ghb.jpg?fit=scale&f=bottom&q=70&fm=webp&w=3840',
    mescaline: 'https://upload.wikimedia.org/wikipedia/commons/6/62/Starr_070320-5799_Echinopsis_pachanoi.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original',
    modafinil: 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTuxVQO9eruV1ZZYdcKU0bRRGGeG6FjJAS1tYgYnqVvbE_u8rMixD5iZqAaL_nxGT50pOU4zAZSCnnEuw4',
    alcohol: 'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcStXHdUhFaCABQ1jpeLLGJok9Yogo9YcUlUXL1xQsVV_hAUYTxTiGvdwBeflvEBneexNnNb6WbPwSnWj6I',
    alprazolam: 'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcR6FW80k1h4L_RzyTH6HNeHixeDbKSdprv0Tx_VsuktkXFzVrXrd8vtb46hQMhzhgsmH8O846sE91bAoVU',
    barbiturates: 'https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcR2hxCXglyf8YBCatxdYRi6--UWf4iO3em-87BheN2uAoXdObFghPx3p15n2xhFMznNhDB7MODklALaiik',
    bromazolam: 'https://www.hanleycenter.org/wp-content/uploads/2024/03/bromazolam.jpg',
    carfentanil: 'https://summitbhc.com/wp-content/uploads/2017/05/carfentanil.jpg',
    carisoprodol: '/images/substances/carisoprodol.png',
    codeine: 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcRKZccQz_AsBNSwaLGAttGeEHTu7ridyD5qYptqLa_2khofjEflMuHNWWo2CeclSKOoqpdXuRd0x35JaBE',
    cocaine: 'https://medlineplus.gov/images/Cocaine_share.jpg',
    'crack-cocaine': 'https://upload.wikimedia.org/wikipedia/commons/c/c7/Rocks_of_crack_cocaine.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original',
    cyclorphine: 'https://www.narcotics.com/wp-content/uploads/2026/03/new-synthetic-opioid-cyclorphine-raises-overdose-risk.jpg',
    dextromethorphan: 'https://thenestledrecovery.com/wp-content/uploads/What-is-DXM-Addiction-1024x800.jpg',
    dmt: 'https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQlKcup2bXI_6YFkK0gbPBRrYoI8t4YQKGLXLISWBv2xq8c7DX3cxu1S5QAnSVA7_J7AzPCBRZjUNVtqdE',
    duster: 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSL-N3p69vEkXyoOzYKfW42Qan37EJY43103KVCYsKkJT9_ZbEEWok-HYYtLLq-slaFrHz1_gpaTC1ixf8',
    fentanyl: 'https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQu-lpXGNgmxzsv4m6IL6mQYp-7Hqgbb-TtV-UXQPixoczgLhuq9IguZ3vOA7qvYPmn7_jgdC3rI6rPfKU',
    'hemp-derived-cannabinoids': 'https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSuPDsrc8MU2dvPAGKfKfdMlKqQr9Hc6Z9m-tob_7MR5XyoUg3a7fhuiEQvauALzu9fnhNKdhiV2ikHUrw',
    heroin: 'https://bocarecoverycenter.com/wp-content/uploads/2023/09/brown-heroin-scaled.jpg',
    hydrocodone: 'https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcTRAvdod2BfzmOoqsVZzuL6lOXwOlLMUBUeWuqIZV6JQqUA2Mu9v4VB9rim4fv2YotQ-qxSbrnVk8kK7Fk',
    hydromorphone: 'https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcT3ohlV-qqKPJOY_ugAGQtxpoxjH2H3toQ9sJt_HvkQoYL7L7P5Lg7nZQf3NQ8ERYV-N_MLe75WcCrPB-s',
    ketamine: 'https://cdn.adf.org.au/media/images/ketamine-social.2e16d0ba.fill-1200x1200.webp',
    kratom: 'https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSH3ZqfKFC2cB2riN41U25Sxm8Hur7F2igxrCtxn2TNVDnWn4LwTwEPAo8pmKVNfwGFvy9jWpSgcL1dN4g',
    kava: '/images/substances/kava.png',
    lsd: 'https://d7hftxdivxxvm.cloudfront.net/?height=800&quality=85&resize_to=fit&src=https%3A%2F%2Fd32dm0rphc51dk.cloudfront.net%2FgxuGvWYeyC6S2rbasLyV7w%2Fnormalized.jpg&width=800',
    mdma: 'https://images.ctfassets.net/ip74mqmfgvqf/564b953afSI0iKU448sOAK/dad96622c34abc30b0076373ae859dae/FRANK_news_ecstasy_2.jpg?fit=scale&f=bottom&q=70&fm=webp&w=3840',
    medetomidine: 'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQWqo_mbfbvRJ1UYbrMomPPCyJGX0k_MhkcGe-Bvogvm1ayH_CViVA3X5l562N6eecdDu-RdE2M7pMm4Io',
    meperidine: 'https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcR_aS9zKvpjc1nZf0tYDDR5WzuznvoEKZp_3FRyDSOGxtp9NDDjcfJtsV-ReqCcqnlHkGo63lxzyBE-QyY',
    methadone: 'https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQAAcgkEqgQomj5W-bVAsS0VobGSmK4RufOi53z2hJqGdYJX7RukIswsInn7JLfJGMWfN4ZHBNAkhoDJSw',
    methamphetamine: 'https://positivechoices.org.au/pic/iLtr5JK8R7/4/methamphetamine',
    morphine: 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcToVlCcKd2oIea253fVBpRZ8EUXU7cvPyTkjeXW_YOc1UEV_nKnjGGyt6iCesyaS6zCpLS5XKloTPzoSro',
    nicotine: 'https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQheeX-LnT1AaHHLGoCw7baUfLF8lOiiIT7f5GWiG5T1NpLqzOl_FbKvHujLZqTwGk2jZqa0siX-ctjETo',
    nitazine: 'https://wp.anrclinic.com/wp-content/uploads/2024/10/image2-1-1024x692.webp',
    'nitrous-oxide': 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSh97b6xzAil4eztsb7AfaU6H2OCMGnZx1EiF9-INSWNqzbUTW-Cz_7fnnr13OcxzDDBsJv_ZGRj-kx7h0',
    oxycodone: 'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcT4kqVXdnedf7S7LgEMlTqHXfE7nsNNRZ0r2RNdw0SfHZWg2xo30LYJ4ObzQpAlRKhGXZLk2DHy10YvrBs',
    oxymorphone: 'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQ-HIIeu5VmO_hE56jqP-jw6mCAxDpPoTXdDlNygMxBcfN7W4rNl8GclpvdzXHxwGKJVuS6di655cEtj_Y',
    parafluorofentanyl: 'https://media.labcompare.com/m/53/article/611571.jpg',
    pcp: 'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQ8pSTB13rQcJAnr4uUvSW_pbuPUplURyjOoA1dyBfKwZxAhSTb4XycZIfnIEtbp79wLXduq4aU4Vce1yM',
    phenibut: '/images/substances/phenibut.png',
    pregabalin: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pregabalin-cpVgTPWOJk4lzE5xwrwczc2jDSSv4B.jpg',
    psilocybin: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Psilocybe_semilanceata_6514.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original',
    ritalin: 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQaxE7-fNgK2punuE0AnRnetlcqbKZdmTZzUEJ1Iep3jmn65aqCt29J_ouAxgIFvnKNcws07inBLZOavpY',
    salvia: 'https://upload.wikimedia.org/wikipedia/commons/8/82/Salvia_divinorum_-_Herba_de_Maria.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original',
    suboxone: 'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQIOMVlxwnyt0DjlyIlyQtowQGCg1RSoYLXNTCJKjmaVhPIsE7aaHLpYYt0844jxZXOIBR_aXGsqKJmZlw',
    'synthetic-cathinones': 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcRciodumvlOExVp2NxZotzFswfMR-Ksyrf5DY_qWZer8NVxsdZVEHQeEz9yiW6OYdTPRcNfOOV1OivvkOg',
    'synthetic-cannabinoids': 'https://media.defense.gov/2011/Jan/05/2000295332/2000/2000/0/110105-F-9999B-003.JPG',
    tapentadol: 'https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQTACBWJ9_FjQfRWljGbOtiGkRKYbG8-M48-TX0_et7XiQ8lGirgwPJHrCF02x4ci_LgN0hId_t1U-mPkA',
    thc: 'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQB_G-Zb7kQhRzGPEpR8PrYn-gV8UfZLlokl5_6VmxznIagNPlu1mVFQnK4nsRkffvesQUC164riMb47HQ',
    tianeptine: '/images/substances/tianeptine.png',
    tramadol: 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTAuIkxzitwYPmm_ZuN1ljTJsxxlOvePSi7Ez8GUWcuDvnkLTBFdnMF3SvmCmCMVJCKGpMREJzfccc45gk',
    vyvanse: 'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcRNtSKS-PhG1-irx2-QHYLQ2b16iVvfJhhRv7bSdO4CrboaZ_T7p6_dHo4Kjs6bNO-LZaOHsMtvnxSLjmw',
    xylazine: 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTBneWHk_659F9qtuFnE1kpquM-JCFfWOR-EVrqx7DrYSNle6g1A_FAZfozytfL3C8gswzOHBlo0J0BhFA',
    zolpidem: 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSxd6Vvj4urvEJx71f3ZXbGCe6joKZm_wMbKkZnZLKWjTntFdViWrt3nAJsBghTT0_CxBBMQUxpUcVDm9Y',
  };

  const filteredDrugs = drugs.filter((drug) =>
    drug.name.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );

  const categories = [
    { name: 'Opioids & Pain Medications', eyebrow: 'High overdose risk', description: 'Guides covering opioid effects, dependence, interactions, and emergency response.', slugs: ['fentanyl', 'carfentanil', 'parafluorofentanyl', 'heroin', 'oxycodone', 'hydrocodone', 'hydromorphone', 'codeine', 'tramadol', 'oxymorphone', 'morphine', 'methadone', 'suboxone', 'nitazine', 'meperidine', 'tapentadol', 'cyclorphine'] },
    { name: 'Sedatives & Depressants', eyebrow: 'Slow the nervous system', description: 'Learn how sedatives affect breathing, coordination, dependence, and withdrawal.', slugs: ['alcohol', 'bromazolam', 'alprazolam', 'barbiturates', 'carisoprodol', 'ghb', 'zolpidem', 'pregabalin', 'gabapentin', 'xylazine', 'medetomidine'] },
    { name: 'Stimulants', eyebrow: 'Energy & alertness', description: 'Understand stimulant effects, cardiovascular risks, and safer response steps.', slugs: ['adderall', 'methamphetamine', 'cocaine', 'crack-cocaine', 'vyvanse', 'dexmethylphenidate', 'modafinil', 'ritalin', 'synthetic-cathinones', 'nicotine'] },
    { name: 'Psychedelics & Dissociatives', eyebrow: 'Perception & consciousness', description: 'Explore altered perception, dissociation, set and setting, and acute safety concerns.', slugs: ['lsd', 'psilocybin', 'dmt', 'mescaline', '2c-b', 'salvia', 'pcp', 'ketamine', 'dextromethorphan', 'mdma'] },
    { name: 'Cannabinoids & Plant-Based Substances', eyebrow: 'Botanical & cannabinoid guides', description: 'Clear information about cannabis products, kratom, and synthetic cannabinoids.', slugs: ['thc', 'hemp-derived-cannabinoids', 'synthetic-cannabinoids', 'kratom', '7-hydroxymitragynine', 'kava'] },
    { name: 'Inhalants', eyebrow: 'Household and pressurized products', description: 'Learn about duster, poppers, nitrous oxide, and volatile solvents or aerosols that can cause sudden oxygen loss and cardiac arrest.', slugs: ['duster', 'alkyl-nitrites', 'nitrous-oxide', 'solvents-aerosols'] },
    { name: 'Other Substances', eyebrow: 'Additional guides', description: 'Additional substances and products with unique effects or exposure risks.', slugs: ['anabolic-steroids', 'phenibut', 'tianeptine'] },
  ];

  const aliases: Record<string, string> = {
    alprazolam: 'Xanax',
    '7-hydroxymitragynine': '7-OH',
    dextromethorphan: 'DXM',
    'alkyl-nitrites': 'Poppers',
    zolpidem: 'Ambien',
    'synthetic-cathinones': 'Bath Salts',
  };

  const drugNames = new Map(drugs.map((drug) => [drug.slug, drug.name]));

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
        <a href="#guides" className="btn-sun">Browse substance guides</a>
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
