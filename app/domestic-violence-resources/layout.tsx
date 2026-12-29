import { SitePageJsonLd, sitePageMetadata } from "@/lib/seo"

export const metadata = sitePageMetadata("/domestic-violence-resources")

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <SitePageJsonLd path="/domestic-violence-resources" />
    </>
  )
}
