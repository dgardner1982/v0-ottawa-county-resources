import { EducationPageJsonLd, streetNamesMetadata } from "@/lib/seo"

export const metadata = streetNamesMetadata("synthetic-cannabinoids")

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <EducationPageJsonLd kind="street-names" slug="synthetic-cannabinoids" />
    </>
  )
}
