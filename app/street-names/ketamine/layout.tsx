import { EducationPageJsonLd, streetNamesMetadata } from "@/lib/seo"

export const metadata = streetNamesMetadata("ketamine")

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <EducationPageJsonLd kind="street-names" slug="ketamine" />
    </>
  )
}
