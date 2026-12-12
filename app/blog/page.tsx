import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { blogArticlePath, formatBlogDate, readPublicCatalog } from "@/lib/api/public-blog"
import { site } from "@/lib/site-identity"

const title = "Blog jurídico"
const description = "Artículos, análisis de jurisprudencia y novedades del derecho argentino."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: {
    title,
    description,
    siteName: site.name,
    locale: "es_AR",
    url: "/blog",
  },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
}

export default async function BlogPage() {
  const catalog = await readPublicCatalog()
  const posts = catalog.kind === "found" ? catalog.value : []
  const unavailable = catalog.kind === "unavailable"

  return (
    <main id="contenido" className="public-screen" tabIndex={-1}>
      <section className={`frame ${posts.length ? "blog-index" : "blog-state"}`} aria-labelledby="blog-title">
        <div className="blog-intro">
          <div className="page-title"><h1 id="blog-title">{title}</h1></div>
          <p>{description}</p>
        </div>

        {posts.length ? (
          <div className="blog-articles">
            {posts.map((post) => (
              <article key={post.slug} className="feature" aria-labelledby={`post-${post.slug}`}>
                <div>
                  <time dateTime={post.createdAt}>{formatBlogDate(post.createdAt)}</time>
                  <h2 id={`post-${post.slug}`}>{post.title}</h2>
                  <p>{post.summary}</p>
                </div>
                <Link className="button" href={blogArticlePath(post.slug)} aria-label={`Leer artículo: ${post.title}`}>
                  Leer artículo <ArrowUpRight aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <section className="state-content" aria-labelledby="catalog-state">
            <h2 id="catalog-state" className="state-title">
              {unavailable ? "No pudimos cargar el blog." : "Todavía no hay artículos publicados."}
            </h2>
            <p className="state-copy">
              {unavailable ? "Volvé a intentar para consultar los artículos." : "Podés consultar las áreas de práctica mientras tanto."}
            </p>
            <div className="state-actions">
              {unavailable ? (
                <a className="button state-primary" href="/blog">Reintentar</a>
              ) : (
                <Link className="text-link" href="/areas">
                  Ver áreas de práctica <ArrowUpRight aria-hidden="true" />
                </Link>
              )}
            </div>
          </section>
        )}
      </section>
    </main>
  )
}
