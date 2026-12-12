import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import architecture from "@/design-system/assets/architecture.jpg"
import { ContactLinks } from "@/components/contact-links"
import { PracticeList } from "@/components/practice-list"
import { contact, site } from "@/lib/site-identity"

export const metadata: Metadata = { alternates: { canonical: "/" } }

export default function HomePage() {
  return (
    <main id="contenido" tabIndex={-1} className="public-screen">
      <div className="frame">
        <section className="hero" aria-labelledby="nombre">
          <div className="hero-copy">
            <h1 className="hero-title" id="nombre">{site.name}</h1>
            <p className="hero-description">{site.description}</p>
            <div className="hero-actions">
              <a className="button" href={contact.emailHref}>
                Escribir a Natalia <ArrowUpRight strokeWidth={1.65} aria-hidden="true" />
              </a>
              <a className="text-link" href={contact.phoneHref}>Llamar</a>
            </div>
          </div>
          <figure className="hero-art">
            <Image src={architecture} alt="" fill sizes="(max-width: 820px) 96vw, 40vw" preload />
          </figure>
        </section>
        <section className="section practice" aria-labelledby="areas-titulo">
          <div className="section-intro">
            <h2 id="areas-titulo">Áreas de práctica</h2>
            <Link className="text-link" href="/areas">
              Ver todas las áreas <ArrowUpRight strokeWidth={1.65} aria-hidden="true" />
            </Link>
          </div>
          <PracticeList featured />
        </section>
      </div>
      <section className="publication-shell" aria-label="Certificados y publicaciones">
        <div className="frame section editorial-grid">
          <article className="credential" aria-labelledby="certificados-titulo">
            <h2 id="certificados-titulo">Certificados</h2>
            <div className="entry">
              <p className="entry-meta">Todavía no hay certificados publicados.</p>
              <Link className="text-link" href="/certificados">
                Ver Certificados <ArrowUpRight strokeWidth={1.65} aria-hidden="true" />
              </Link>
            </div>
          </article>
          <article className="journal" aria-labelledby="blog-titulo">
            <h2 id="blog-titulo">Blog</h2>
            <div className="entry">
              <time className="entry-meta" dateTime="2025-10-28">28 de octubre de 2025</time>
              <h3>Fallo consumo</h3>
              <Link className="text-link" href="/blog/fallo-consumo" prefetch={false}>
                Leer artículo <ArrowUpRight strokeWidth={1.65} aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </section>
      <section className="frame section contact" aria-labelledby="contacto-titulo">
        <h2 id="contacto-titulo">Contacto</h2>
        <ContactLinks />
      </section>
    </main>
  )
}
