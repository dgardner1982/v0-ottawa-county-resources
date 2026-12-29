import { SitePageJsonLd, sitePageMetadata } from "@/lib/seo"

export const metadata = sitePageMetadata("/naloxone-locations")

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <SitePageJsonLd path="/naloxone-locations" type="CollectionPage" />
    </>
  )
}
