import { sitePageMetadata } from "@/lib/seo"

export const metadata = sitePageMetadata("/calendar")

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
