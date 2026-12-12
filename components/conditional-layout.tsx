"use client"

import { usePathname } from "next/navigation"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"
import { PageTransition } from "@/components/page-transition"

const redesignedPages = new Set(["/", "/areas", "/certificados", "/contacto"])

export function ConditionalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  if (pathname.startsWith("/admin")) {
    return <PageTransition>{children}</PageTransition>
  }

  const redesigned = redesignedPages.has(pathname)
  return (
    <div className="public-site">
      {redesigned && <a className="skip" href="#contenido">Ir al contenido</a>}
      <Navigation />
      {redesigned ? children : <PageTransition>{children}</PageTransition>}
      <Footer />
    </div>
  )
}
