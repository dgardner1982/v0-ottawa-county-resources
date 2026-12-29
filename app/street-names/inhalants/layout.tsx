import { EducationPageJsonLd, streetNamesMetadata } from "@/lib/seo"

export const metadata = streetNamesMetadata("inhalants")

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <EducationPageJsonLd kind="street-names" slug="inhalants" />
    </>
  )
}
