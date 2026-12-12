import type { MetadataRoute } from "next"
import { site } from "@/lib/site-identity"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.shortName,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f5f5f5",
    theme_color: "#4d1616",
    icons: [{ src: site.logo, sizes: "any", type: "image/svg+xml" }],
  }
}
