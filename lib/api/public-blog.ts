import "server-only"

import { cache } from "react"
import { getApiBaseUrl } from "./config"

export type PublicBlogPost = {
  id: string
  slug: string
  title: string
  summary: string
  content: string
  createdAt: string
  updatedAt: string
  authorName?: string
}

type BlogResult<T> =
  | { kind: "found"; value: T }
  | { kind: "missing" }
  | { kind: "unavailable" }

const legacySlug = "reformas-codigo-civil-2024"
// Las firmas se incorporan por slug después de confirmar la atribución editorial.
const confirmedAuthorNames: ReadonlyMap<string, string> = new Map()

const dateFormatter = new Intl.DateTimeFormat("es-AR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "America/Argentina/Mendoza",
})

export function formatBlogDate(date: string) {
  return dateFormatter.format(new Date(date))
}

export function blogArticlePath(slug: string) {
  return `/blog/${encodeURIComponent(slug)}`
}

function isArticleSlug(slug: string) {
  return slug.length > 0 && slug !== "." && slug !== ".." && !/[/\\?#\s]/.test(slug)
}

function readPost(value: unknown): PublicBlogPost | null {
  if (typeof value !== "object" || value === null) return null

  const { id, slug, title, summary, content, createdAt, updatedAt } = value as Record<string, unknown>
  if (
    (typeof id !== "string" && typeof id !== "number") ||
    typeof slug !== "string" ||
    !isArticleSlug(slug) ||
    typeof title !== "string" ||
    !title.trim() ||
    typeof summary !== "string" ||
    typeof content !== "string" ||
    typeof createdAt !== "string" ||
    !Number.isFinite(Date.parse(createdAt))
  ) return null

  return {
    id: String(id),
    slug,
    title,
    summary,
    content,
    createdAt,
    updatedAt: typeof updatedAt === "string" && Number.isFinite(Date.parse(updatedAt)) ? updatedAt : createdAt,
    authorName: confirmedAuthorNames.get(slug),
  }
}

async function readBlog(path: string): Promise<BlogResult<unknown>> {
  try {
    const response = await fetch(`${getApiBaseUrl().replace(/\/$/, "")}/api/blogs${path}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(4000),
    })
    if (response.status === 404) return { kind: "missing" }
    if (!response.ok) return { kind: "unavailable" }
    const value: unknown = await response.json()
    return { kind: "found", value }
  } catch {
    return { kind: "unavailable" }
  }
}

export async function readPublicCatalog(): Promise<BlogResult<PublicBlogPost[]>> {
  const result = await readBlog("")
  if (result.kind !== "found" || !Array.isArray(result.value)) return { kind: "unavailable" }

  const catalog = new Map<string, PublicBlogPost>()
  for (const value of result.value) {
    const post = readPost(value)
    if (!post) return { kind: "unavailable" }
    if (post.slug !== legacySlug && !catalog.has(post.slug)) catalog.set(post.slug, post)
  }
  return { kind: "found", value: Array.from(catalog.values()) }
}

export const readPublicArticle = cache(async (slug: string): Promise<BlogResult<PublicBlogPost>> => {
  if (!isArticleSlug(slug)) return { kind: "missing" }

  const result = await readBlog(`/slug/${encodeURIComponent(slug)}`)
  if (result.kind !== "found") return result

  const post = readPost(result.value)
  return post?.slug === slug ? { kind: "found", value: post } : { kind: "unavailable" }
})
