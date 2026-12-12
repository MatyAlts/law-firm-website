import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { blogArticlePath, formatBlogDate, readPublicArticle } from "@/lib/api/public-blog"
import { site } from "@/lib/site-identity"

import { ArticleState, BlogReturnLink } from "./article-state"

type ArticlePageProps = { params: Promise<{ slug: string }> }

interface Section {
  title: string
  content: string
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params
  const article = await readPublicArticle(slug)

  if (article.kind !== "found") {
    return {
      title: article.kind === "missing" ? "Artículo no encontrado" : "Artículo temporalmente indisponible",
      robots: { index: false, follow: true },
      creator: null,
    }
  }

  const post = article.value
  const authors = post.authorName ? [post.authorName] : undefined

  return {
    title: post.title,
    description: post.summary,
    creator: post.authorName ?? null,
    authors: authors?.map((name) => ({ name })),
    alternates: { canonical: blogArticlePath(post.slug) },
    openGraph: {
      title: post.title,
      description: post.summary,
      siteName: site.name,
      locale: "es_AR",
      url: blogArticlePath(post.slug),
      type: "article",
      publishedTime: post.createdAt,
      modifiedTime: post.updatedAt,
      authors,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.summary, images: ["/opengraph-image"] },
  }
}

export default async function BlogPostPage({ params }: ArticlePageProps) {
  const { slug } = await params
  const article = await readPublicArticle(slug)

  if (article.kind === "missing") {
    return (
      <ArticleState
        title="Artículo no encontrado."
        copy="Revisá el enlace o elegí otra publicación desde el blog."
      />
    )
  }

  if (article.kind === "unavailable") {
    return (
      <ArticleState
        title="No pudimos cargar este artículo."
        copy="El contenido está temporalmente indisponible. Podés volver a intentar."
        retryHref={blogArticlePath(slug)}
      />
    )
  }

  const post = article.value
  const sections = parseContent(post.content)

  return (
    <main id="contenido" className="public-screen" tabIndex={-1}>
      <article className="frame blog-reading" aria-labelledby="article-title">
        <BlogReturnLink />
        <div>
          <header className="article-heading page-title">
            <time dateTime={post.createdAt}>{formatBlogDate(post.createdAt)}</time>
            <h1 id="article-title">{post.title}</h1>
            <p className="article-lead">{post.summary}</p>
            {post.authorName && <p className="article-byline">{post.authorName}</p>}
          </header>
          {sections.length > 0 && (
            <div className="article-body">
              {sections.map((section, index) => (
                <div className="article-section" key={index}>
                  {section.title && <h2>{section.title}</h2>}
                  {section.content.split(/\n[^\S\n]*\n/).filter(Boolean).map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>{paragraph}</p>
                  ))}
                </div>
              ))}
            </div>
          )}
          <div className="article-footer">
            <Link className="text-link" href="/contacto">
              Contactar a Natalia <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    </main>
  )
}

function parseContent(content: string): Section[] {
  if (!content) {
    return []
  }

  const lines = content.split(/\r?\n/)
  const sections: Section[] = []
  let currentTitle = ""
  let currentContent: string[] = []

  const flush = () => {
    if (currentTitle || currentContent.length > 0) {
      sections.push({
        title: currentTitle.replace(/^##\s*/, ""),
        content: currentContent.join("\n").trim(),
      })
    }
    currentTitle = ""
    currentContent = []
  }

  lines.forEach((line) => {
    if (line.startsWith("## ")) {
      flush()
      currentTitle = line
    } else {
      currentContent.push(line)
    }
  })

  flush()

  if (sections.length === 0) {
    return [{ title: "", content }]
  }

  return sections
}
