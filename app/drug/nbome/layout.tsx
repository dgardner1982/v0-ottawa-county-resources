import { EducationPageJsonLd, substanceMetadata } from "@/lib/seo"

export const metadata = substanceMetadata("nbome")

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <EducationPageJsonLd kind="drug" slug="nbome" />
    </>
  )
}
