import type { Metadata } from "next"
import { substanceMetadata } from "@/lib/seo"

const canonical = substanceMetadata("synthetic-cannabinoids")

export const metadata: Metadata = {
  ...canonical,
  alternates: { canonical: "/drug/synthetic-cannabinoids" },
  robots: { index: false, follow: true },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
