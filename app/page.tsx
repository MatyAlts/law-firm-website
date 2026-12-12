import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { cache, Suspense, use } from "react"
import { ArrowUpRight } from "lucide-react"
import architecture from "@/design-system/assets/architecture.jpg"
import { ContactLinks } from "@/components/contact-links"
import { PracticeList } from "@/components/practice-list"
import { blogArticlePath, formatBlogDate, readPublicArticle, readPublicCatalog } from "@/lib/api/public-blog"
import { contact, site } from "@/lib/site-identity"

export const metadata: Metadata = { alternates: { canonical: "/" } }

const featuredArticleSlug = "fallo-consumo"

const readFeaturedBlogArticle = cache(async () => {
  const [catalog, article] = await Promise.all([
    readPublicCatalog(),
    readPublicArticle(featuredArticleSlug),
  ])

  if (
    catalog.kind !== "found" ||
    article.kind !== "found" ||
    !catalog.value.some((post) => post.slug === featuredArticleSlug)
  ) return null

  return article.value
})

function FeaturedBlogArticle() {
  const post = use(readFeaturedBlogArticle())
  if (!post) return null

  return (
    <div className="entry">
      <time className="entry-meta" dateTime={post.createdAt}>{formatBlogDate(post.createdAt)}</time>
      <h3>{post.title}</h3>
      <Link className="text-link" href={blogArticlePath(post.slug)} prefetch={false}>
        Leer artículo <ArrowUpRight strokeWidth={1.65} aria-hidden="true" />
      </Link>
    </div>
  )
}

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
            <Suspense fallback={null}>
              <FeaturedBlogArticle />
            </Suspense>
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
