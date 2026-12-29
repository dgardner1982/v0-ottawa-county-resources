export const overdoseAnnualDeaths = [
  { year: 2000, deaths: 6 }, { year: 2001, deaths: 7 }, { year: 2002, deaths: 16 },
  { year: 2003, deaths: 13 }, { year: 2004, deaths: 14 }, { year: 2005, deaths: 14 },
  { year: 2006, deaths: 19 }, { year: 2007, deaths: 29 }, { year: 2008, deaths: 21 },
  { year: 2009, deaths: 30 }, { year: 2010, deaths: 22 }, { year: 2011, deaths: 27 },
  { year: 2012, deaths: 22 }, { year: 2013, deaths: 22 }, { year: 2014, deaths: 31 },
  { year: 2015, deaths: 31 }, { year: 2016, deaths: 39 }, { year: 2017, deaths: 48 },
  { year: 2018, deaths: 31 }, { year: 2019, deaths: 34 }, { year: 2020, deaths: 37 },
  { year: 2021, deaths: 27 }, { year: 2022, deaths: 36 }, { year: 2023, deaths: 32 },
  { year: 2024, deaths: 20 }, { year: 2025, deaths: 18 },
]

export type YearComparisonRow = {
  measure: string
  unit: string
  value2024: string
  value2025: string
  change: string
}

export const overdoseComparison2024To2025: YearComparisonRow[] = [
  { measure: 'Resident overdose deaths', unit: 'count', value2024: '20', value2025: '18', change: '2 fewer deaths; third consecutive annual decline' },
  { measure: 'Crude death rate', unit: 'per 100,000 residents', value2024: '6.5', value2025: '5.9', change: 'About 10% lower, as reported; lowest since 2005' },
  { measure: 'Deaths involving more than one drug', unit: '% of overdose deaths', value2024: '65%', value2025: '44%', change: 'Lowest level since 2019' },
]

export const overdoseComparisonNotes = [
  'The county rate fell from 6.5 to 5.9 per 100,000. The report describes this as a 10% decrease; the displayed rates are rounded, so the percentage is calculated from unrounded values.',
  'The 2025 count is small. A change of 2 deaths can reflect normal year-to-year variation, and the report notes that rates based on fewer than 20 annual deaths may be less stable.',
  '2025 population estimates were not yet available, so the report used 2024 estimates in their place when calculating 2025 rates.',
  'The polysubstance comparison uses the report’s current definition (two or more different drug codes on the death certificate). It is not comparable to percentages published in earlier editions.',
  'For context, the report puts Michigan’s 2024 polysubstance share at 52%, calculated from MDHHS dashboard rates. Ottawa County’s 2024 share was 65%.',
  'Nationally, provisional CDC estimates show about 69,973 overdose deaths in 2025 versus 81,313 in 2024 (almost 14% fewer). Provisional counts are still being reviewed and may change. Michigan’s provisional 2025 data also show a further decrease, though the report gives no figure.',
]

export const overdoseSubgroupRates = [
  { group: 'Southeast quadrant', rate: 6.5 },
  { group: 'Female', rate: 8.1 },
  { group: 'Northeast quadrant', rate: 8.5 },
  { group: 'Non-White or Hispanic', rate: 9.1 },
  { group: 'Under age 50', rate: 9.5 },
  { group: 'Ottawa County average', rate: 10.6 },
  { group: 'White, non-Hispanic', rate: 10.8 },
  { group: 'Southwest quadrant', rate: 12.0 },
  { group: 'Age 50+', rate: 12.4 },
  { group: 'Male', rate: 12.7 },
  { group: 'Adult non-veteran', rate: 13.7 },
  { group: 'Northwest quadrant', rate: 15.3 },
  { group: 'Adult veteran', rate: 15.7 },
]

export const overdoseMonthlyDeaths2025 = [
  { month: 'Jan', deaths: 3 }, { month: 'Feb', deaths: 1 }, { month: 'Mar', deaths: 1 },
  { month: 'Apr', deaths: 1 }, { month: 'May', deaths: 2 }, { month: 'Jun', deaths: 2 },
  { month: 'Jul', deaths: 1 }, { month: 'Aug', deaths: 2 }, { month: 'Sep', deaths: 1 },
  { month: 'Oct', deaths: 1 }, { month: 'Nov', deaths: 1 }, { month: 'Dec', deaths: 2 },
]
