import { EducationPageJsonLd, streetNamesMetadata } from "@/lib/seo"

export const metadata = streetNamesMetadata("xylazine")

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <EducationPageJsonLd kind="street-names" slug="xylazine" />
    </>
  )
}
