import { SitePageJsonLd, sitePageMetadata } from "@/lib/seo"

export const metadata = sitePageMetadata("/support-groups")

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <SitePageJsonLd path="/support-groups" type="CollectionPage" />
    </>
  )
}
