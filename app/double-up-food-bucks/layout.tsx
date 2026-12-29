import { SitePageJsonLd, sitePageMetadata } from "@/lib/seo"

export const metadata = sitePageMetadata("/double-up-food-bucks")

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <SitePageJsonLd path="/double-up-food-bucks" />
    </>
  )
}
