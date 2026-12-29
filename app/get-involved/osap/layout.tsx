import { SitePageJsonLd, sitePageMetadata } from "@/lib/seo"

export const metadata = sitePageMetadata("/get-involved/osap")

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <SitePageJsonLd path="/get-involved/osap" />
    </>
  )
}
