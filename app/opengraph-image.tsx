import { ImageResponse } from "next/og"
import { site } from "@/lib/site-identity"

export const alt = `${site.name} · Abogada en Mendoza`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "88px",
          background: "#4d1616",
          color: "#ffffff",
        }}
      >
        <div style={{ width: 72, height: 2, background: "#cba135", marginBottom: 36 }} />
        <div style={{ fontSize: 72, fontWeight: 700 }}>{site.name}</div>
        <div style={{ fontSize: 32, marginTop: 24 }}>{site.description}</div>
      </div>
    ),
    size,
  )
}
