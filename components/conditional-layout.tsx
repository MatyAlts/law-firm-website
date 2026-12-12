"use client"

import { Suspense } from "react"
import { usePathname } from "next/navigation"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"
import { PageTransition } from "@/components/page-transition"

const redesignedPages = new Set(["/", "/areas", "/certificados", "/contacto"])

export function ConditionalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const blog = pathname === "/blog" || pathname.startsWith("/blog/")
  const redesigned = redesignedPages.has(pathname) || (blog && pathname !== "/blog/reformas-codigo-civil-2024")
  const layout = pathname.startsWith("/admin")
    ? <PageTransition>{children}</PageTransition>
    : (
      <div className="public-site">
        {redesigned && <a className="skip" href="#contenido">Ir al contenido</a>}
        <Navigation />
        {redesigned ? children : <PageTransition>{children}</PageTransition>}
        <Footer />
      </div>
    )

  // Serve the blog content in the initial HTML without a client-side loading fallback.
  return blog ? layout : <Suspense fallback={<div>Cargando...</div>}>{layout}</Suspense>
}
