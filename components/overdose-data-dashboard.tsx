'use client'

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'
import {
  overdoseAnnualDeaths,
  overdoseComparison2024To2025,
  overdoseComparisonNotes,
  overdoseMonthlyDeaths2025,
  overdoseSubgroupRates,
} from '@/lib/overdose-report-data'

const annualConfig = { deaths: { label: 'Deaths', color: 'var(--chart-1)' } } satisfies ChartConfig
const subgroupConfig = { rate: { label: 'Rate per 100,000', color: 'var(--chart-2)' } } satisfies ChartConfig
const monthlyConfig = { deaths: { label: 'Deaths', color: 'var(--chart-3)' } } satisfies ChartConfig

function DataChart({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <section className="min-w-0 rounded-2xl border border-border bg-card p-5 text-card-foreground sm:p-7" aria-label={title}>
      <h2 className="font-display text-xl font-bold tracking-tight text-lake-950 sm:text-2xl">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
      {children}
    </section>
  )
}

export function OverdoseDataDashboard() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-5 py-10 sm:px-8 lg:py-14">
      <section className="grid gap-4 sm:grid-cols-3" aria-label="2025 key figures">
        <article className="rounded-2xl bg-lake-950 p-6 text-white">
          <p className="text-sm font-semibold text-teal-100">Ottawa County · 2025</p>
          <p className="mt-2 font-display text-4xl font-extrabold">18</p>
          <p className="mt-1 leading-6 text-teal-50/80">resident overdose deaths</p>
        </article>
        <article className="rounded-2xl border border-border bg-card p-6">
          <p className="text-sm font-semibold text-muted-foreground">Crude death rate · 2025</p>
          <p className="mt-2 font-display text-4xl font-extrabold text-lake-950">5.9</p>
          <p className="mt-1 leading-6 text-muted-foreground">per 100,000 residents</p>
        </article>
        <article className="rounded-2xl border border-border bg-card p-6">
          <p className="text-sm font-semibold text-muted-foreground">Opioids involved · 2025</p>
          <p className="mt-2 font-display text-4xl font-extrabold text-lake-950">67%</p>
          <p className="mt-1 leading-6 text-muted-foreground">of overdose deaths</p>
        </article>
      </section>

      <DataChart title="2024 to 2025: what changed" description="Ottawa County resident overdose deaths, compared year over year using figures published in the 2025 report.">
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-0 border-collapse text-left text-sm">
            <caption className="sr-only">Ottawa County overdose measures, 2024 compared with 2025</caption>
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th scope="col" className="py-2 pr-3 font-semibold">Measure</th>
                <th scope="col" className="px-3 py-2 font-semibold">2024</th>
                <th scope="col" className="px-3 py-2 font-semibold">2025</th>
                <th scope="col" className="py-2 pl-3 font-semibold">Change</th>
              </tr>
            </thead>
            <tbody>
              {overdoseComparison2024To2025.map((row) => (
                <tr key={row.measure} className="border-b border-border align-top last:border-0">
                  <th scope="row" className="py-3 pr-3 font-semibold text-lake-950">
                    {row.measure}
                    <span className="block text-xs font-normal text-muted-foreground">{row.unit}</span>
                  </th>
                  <td className="px-3 py-3 font-display text-lg font-bold text-muted-foreground">{row.value2024}</td>
                  <td className="px-3 py-3 font-display text-lg font-bold text-lake-950">{row.value2025}</td>
                  <td className="py-3 pl-3 leading-6 text-secondary-foreground">{row.change}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3 className="mt-6 font-display text-base font-bold text-lake-950">How to read this comparison</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
          {overdoseComparisonNotes.map((note) => <li key={note}>{note}</li>)}
        </ul>
      </DataChart>

      <DataChart title="A long rise, a recent decline" description="Annual number of Ottawa County resident deaths by overdose, 2000–2025. These are counts, not population-adjusted rates.">
        <ChartContainer config={annualConfig} className="mt-6 h-[280px] w-full min-w-0 sm:h-[340px]">
          <BarChart data={overdoseAnnualDeaths} accessibilityLayer margin={{ left: 4, right: 8, top: 8, bottom: 0 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis dataKey="year" tickLine={false} axisLine={false} tickMargin={8} minTickGap={24} />
            <YAxis allowDecimals={false} tickLine={false} axisLine={false} width={32} />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Bar dataKey="deaths" fill="var(--color-deaths)" radius={[4, 4, 0, 0]} maxBarSize={22} />
          </BarChart>
        </ChartContainer>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">Deaths rose from 6 in 2000 to a peak of 48 in 2017, then declined to 18 in 2025. Ottawa County’s rate in 2025 was 5.9 per 100,000, compared with 17.5 in Michigan and 20.4 in the U.S. (crude rates).</p>
        <details className="mt-4 text-sm">
          <summary className="cursor-pointer font-semibold text-teal-800">View annual counts as text</summary>
          <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-4">
            {overdoseAnnualDeaths.map(({ year, deaths }) => <li key={year}>{year}: {deaths} deaths</li>)}
          </ul>
        </details>
      </DataChart>

      <div className="grid gap-8 lg:grid-cols-2">
        <DataChart title="Rates vary across groups" description="Crude rates per 100,000 people across 2010–2025. These are multi-year subgroup rates, not 2025 rates.">
          <ChartContainer config={subgroupConfig} className="mt-6 h-[440px] w-full min-w-0">
            <BarChart data={overdoseSubgroupRates} layout="vertical" accessibilityLayer margin={{ left: 8, right: 16, top: 4, bottom: 4 }}>
              <CartesianGrid horizontal={false} strokeDasharray="3 3" />
              <XAxis type="number" tickLine={false} axisLine={false} domain={[0, 18]} />
              <YAxis dataKey="group" type="category" tickLine={false} axisLine={false} width={148} interval={0} tick={{ fontSize: 11 }} />
              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
              <Bar dataKey="rate" fill="var(--color-rate)" radius={[0, 4, 4, 0]} maxBarSize={18} />
            </BarChart>
          </ChartContainer>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">Small counts can make subgroup rates less stable. The report does not display unstable rates for some race/ethnicity groups.</p>
          <details className="mt-4 text-sm">
            <summary className="cursor-pointer font-semibold text-teal-800">View subgroup rates as text</summary>
            <ul className="mt-3 grid gap-1 sm:grid-cols-2">
              {overdoseSubgroupRates.map(({ group, rate }) => <li key={group}>{group}: {rate} per 100,000 (2010–2025)</li>)}
            </ul>
          </details>
        </DataChart>

        <DataChart title="Deaths occurred in every month" description="Monthly number of Ottawa County resident deaths in 2025 (18 deaths total). A single year’s monthly pattern may reflect random variation.">
          <ChartContainer config={monthlyConfig} className="mt-6 h-[280px] w-full min-w-0">
            <BarChart data={overdoseMonthlyDeaths2025} accessibilityLayer margin={{ left: 4, right: 8, top: 8, bottom: 0 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis dataKey="month" tickLine={false} axisLine={false} />
              <YAxis allowDecimals={false} tickLine={false} axisLine={false} width={28} />
              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
              <Bar dataKey="deaths" fill="var(--color-deaths)" radius={[4, 4, 0, 0]} maxBarSize={32} />
            </BarChart>
          </ChartContainer>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">January had the highest count (3). The report cautions that single-year monthly differences should not be read as reliable seasonal patterns.</p>
          <ul className="sr-only">{overdoseMonthlyDeaths2025.map(({ month, deaths }) => <li key={month}>{month}: {deaths} {deaths === 1 ? 'death' : 'deaths'}</li>)}</ul>
        </DataChart>
      </div>

      <section className="rounded-2xl border-l-4 border-teal-700 bg-secondary p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold text-lake-950">What the 2025 report highlights</h2>
        <ul className="mt-4 grid gap-3 leading-7 text-secondary-foreground sm:grid-cols-2">
          <li>Fentanyl involvement decreased from 66% in 2023 to 28% in 2025.</li>
          <li>Prescription-type opioids were involved in 28% of deaths, the same share as fentanyl.</li>
          <li>44% of 2025 deaths involved more than one drug, down from 65% in 2024.</li>
          <li>Adults ages 40–49 had the highest reported rate in 2020–2025: 20.5 per 100,000.</li>
        </ul>
        <p className="mt-5 text-sm leading-6 text-muted-foreground">Percentages can overlap because one death may involve more than one substance. The annual 2025 total is small, so drug-specific percentages can shift substantially year to year.</p>
      </section>

      <p className="text-xs leading-5 text-muted-foreground">Source: <cite>2025 Death by Overdose Report, Ottawa County Department of Public Health</cite>, December 2026. <a className="font-semibold text-teal-800 underline underline-offset-2" href="/reports/ottawa-county-deaths-by-overdose-2025.pdf">Read the full report (PDF)</a>. Values are reported as published; provisional national/state comparisons and small-number estimates may be revised or unstable. This dashboard is descriptive and does not explain causes or predict individual risk.</p>
    </div>
  )
}
