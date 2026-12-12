import { NextResponse } from "next/server"

import { readPublicArticle } from "@/lib/api/public-blog"

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = await readPublicArticle(slug)
  if (article.kind === "missing") {
    return NextResponse.json({ error: "No encontrado" }, { status: 404 })
  }
  if (article.kind === "unavailable") {
    return NextResponse.json({ error: "Artículo temporalmente indisponible" }, { status: 503 })
  }
  return NextResponse.json(article.value)
}
