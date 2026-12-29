export type SitePage = {
  key: string
  path: string
  title: string
  description: string
  changeFrequency: 'weekly' | 'monthly' | 'yearly'
  priority: number
}

export const SITE_PAGES: SitePage[] = [
  {
    key: 'education',
    path: '/education',
    title: 'Substance Education and Harm Reduction',
    description:
      'Plain-language education on more than 90 substances, including effects, risks, overdose signs, and harm-reduction tips, with local help in Ottawa County, Michigan.',
    changeFrequency: 'monthly',
    priority: 0.9,
  },
  {
    key: 'naloxone-locations',
    path: '/naloxone-locations',
    title: 'Free Naloxone (Narcan) Locations',
    description:
      'Find free naloxone (Narcan) kits and overdose-prevention training in Ottawa County, Michigan, with addresses, phone numbers, and hours.',
    changeFrequency: 'monthly',
    priority: 0.9,
  },
  {
    key: 'support-groups',
    path: '/support-groups',
    title: 'Recovery Support Groups',
    description:
      'Local recovery and mental health support groups in Ottawa County, Michigan, including meeting details and how to get connected.',
    changeFrequency: 'monthly',
    priority: 0.8,
  },
  {
    key: 'mat-resources',
    path: '/mat-resources',
    title: 'Medication-Assisted Treatment Resources',
    description:
      'Learn about medication-assisted treatment (MAT) for opioid and alcohol use disorder, and find local providers serving Ottawa County, Michigan.',
    changeFrequency: 'monthly',
    priority: 0.8,
  },
  {
    key: 'domestic-violence-resources',
    path: '/domestic-violence-resources',
    title: 'Domestic Violence Resources',
    description:
      'Confidential help for survivors of domestic violence in Ottawa County, Michigan, including hotlines, shelter, safety planning, and legal support.',
    changeFrequency: 'monthly',
    priority: 0.8,
  },
  {
    key: 'double-up-food-bucks',
    path: '/double-up-food-bucks',
    title: 'Double Up Food Bucks',
    description:
      'How the Double Up Food Bucks program helps Michigan families stretch food assistance dollars on fresh fruits and vegetables.',
    changeFrequency: 'yearly',
    priority: 0.6,
  },
  {
    key: 'calendar',
    path: '/calendar',
    title: 'Recovery Events Calendar',
    description:
      'Recovery, wellness, and mental health events happening across Ottawa County, Michigan.',
    changeFrequency: 'weekly',
    priority: 0.7,
  },
  {
    key: 'calendar-submit',
    path: '/calendar/submit',
    title: 'Submit a Recovery Event',
    description:
      'Share a recovery, wellness, or mental health event with the Ottawa County community calendar.',
    changeFrequency: 'yearly',
    priority: 0.3,
  },
  {
    key: 'get-involved',
    path: '/get-involved',
    title: 'Get Involved',
    description:
      'Ways to support prevention, recovery, and wellbeing across Ottawa County, Michigan.',
    changeFrequency: 'monthly',
    priority: 0.6,
  },
  {
    key: 'recovery-alliance',
    path: '/get-involved/recovery-alliance',
    title: 'Ottawa County Recovery Alliance',
    description:
      'The Ottawa County Recovery Alliance brings together health care, treatment, and community partners to support people in and seeking recovery.',
    changeFrequency: 'monthly',
    priority: 0.6,
  },
  {
    key: 'osap',
    path: '/get-involved/osap',
    title: 'OSAP: Ottawa Substance Abuse Prevention',
    description:
      'OSAP brings community partners together to promote substance use prevention, education, and healthier choices throughout Ottawa County.',
    changeFrequency: 'monthly',
    priority: 0.5,
  },
  {
    key: 'ottawa-county-map',
    path: '/ottawa-county-map',
    title: 'Naloxone Locations Map',
    description:
      'Interactive map of free naloxone locations across Ottawa County, Michigan.',
    changeFrequency: 'monthly',
    priority: 0.5,
  },
  {
    key: 'medical-disclaimer',
    path: '/medical-disclaimer',
    title: 'Medical Disclaimer',
    description:
      'This site provides educational and harm-reduction information only and is not a substitute for professional medical advice.',
    changeFrequency: 'yearly',
    priority: 0.2,
  },
]

export function findSitePage(key: string) {
  return SITE_PAGES.find((page) => page.key === key)
}

export function findSitePageByPath(path: string) {
  return SITE_PAGES.find((page) => page.path === path)
}
