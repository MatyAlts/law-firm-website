import "server-only"

import { NextResponse } from "next/server"

import { getAdminTokenFromCookies } from "./auth"
import { fetchApi } from "./fetch"
import type { LoginResponse } from "./types"

const responseHeaders = {
  "Cache-Control": "private, no-store",
  Vary: "Cookie",
}

async function getVerifiedAdminToken() {
  const token = await getAdminTokenFromCookies()
  if (!token) return null

  try {
    const session = await fetchApi<LoginResponse>("/auth/me", {
      skipAuth: true,
      headers: { Authorization: `Bearer ${token}` },
      redirect: "error",
      signal: AbortSignal.timeout(4000),
    })

    if (typeof session?.email !== "string" || !session.email.trim()) return null
    if (typeof session.role !== "string" || !session.role.trim()) return null

    return token
  } catch {
    return null
  }
}

export async function readBlogResponse(path: string, error: string, status: number) {
  try {
    const token = await getVerifiedAdminToken()
    const data = await fetchApi<unknown>(path, {
      skipAuth: true,
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      redirect: "error",
    })

    const body = JSON.stringify(data, (key, value) => !token && key === "authorName" ? undefined : value)
    return new NextResponse(body, {
      headers: { ...responseHeaders, "Content-Type": "application/json" },
    })
  } catch {
    return NextResponse.json({ error }, { status, headers: responseHeaders })
  }
}
