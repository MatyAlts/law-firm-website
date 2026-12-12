"use client"

import { usePathname } from "next/navigation"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"
import { PageTransition } from "@/components/page-transition"

const redesignedPages = new Set(["/", "/areas", "/blog", "/certificados", "/contacto"])

export function ConditionalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  if (pathname.startsWith("/admin")) {
    return <PageTransition>{children}</PageTransition>
  }

  const blogArticle = pathname.startsWith("/blog/") && pathname !== "/blog/reformas-codigo-civil-2024"
  const redesigned = redesignedPages.has(pathname) || blogArticle
  return (
    <div className="public-site">
      {redesigned && <a className="skip" href="#contenido">Ir al contenido</a>}
      <Navigation />
      {redesigned ? children : <PageTransition>{children}</PageTransition>}
      <Footer />
    </div>
  )
}
