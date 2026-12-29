import { EducationPageJsonLd, substanceMetadata } from "@/lib/seo"

export const metadata = substanceMetadata("kava")

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <EducationPageJsonLd kind="drug" slug="kava" />
    </>
  )
}
