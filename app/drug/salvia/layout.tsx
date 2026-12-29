import { EducationPageJsonLd, substanceMetadata } from "@/lib/seo"

export const metadata = substanceMetadata("salvia")

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <EducationPageJsonLd kind="drug" slug="salvia" />
    </>
  )
}
