import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export function BlogReturnLink() {
  return (
    <div className="reading-return">
      <Link className="text-link" href="/blog">
        <ArrowLeft aria-hidden="true" /> Volver al blog
      </Link>
    </div>
  )
}

export function ArticleState({ title, copy, retryHref }: { title: string; copy: string; retryHref?: string }) {
  return (
    <main id="contenido" className="public-screen" tabIndex={-1}>
      <section className="frame blog-state detail-state" aria-labelledby="article-title">
        <BlogReturnLink />
        <div className="state-content">
          <h1 id="article-title" className="state-title">{title}</h1>
          <p className="state-copy">{copy}</p>
          {retryHref && (
            <div className="state-actions">
              <a className="button state-primary" href={retryHref}>Reintentar</a>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
