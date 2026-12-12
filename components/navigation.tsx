"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { site } from "@/lib/site-identity"

const links = [
  { href: "/", label: "Inicio" },
  { href: "/areas", label: "Áreas" },
  { href: "/certificados", label: "Certificados" },
  { href: "/blog", label: "Blog" },
  { href: "/contacto", label: "Contacto" },
]

function NavigationLinks({ pathname, desktop }: { pathname: string; desktop?: boolean }) {
  return (
    <>
      {links.map(({ href, label }) => {
        const active = pathname === href || (href !== "/" && pathname.startsWith(href + "/"))
        return (
          <Link
            key={href}
            href={href}
            prefetch={href === "/blog" ? false : undefined}
            className={desktop && href === "/contacto" ? "nav-contact" : undefined}
            aria-current={active ? "page" : undefined}
          >
            {label}
          </Link>
        )
      })}
    </>
  )
}

export function Navigation() {
  const pathname = usePathname()

  return (
    <header className="site-header">
      <div className="frame header-inner">
        <Link className="brand" href="/">
          <Image src={site.logo} alt="" width={48} height={42} />
          <span>{site.name}</span>
        </Link>
        <nav className="navigation" aria-label="Principal">
          <NavigationLinks pathname={pathname} desktop />
        </nav>
        <details className="menu" key={pathname}>
          <summary>Menú</summary>
          <nav aria-label="Principal">
            <NavigationLinks pathname={pathname} />
          </nav>
        </details>
      </div>
    </header>
  )
}
