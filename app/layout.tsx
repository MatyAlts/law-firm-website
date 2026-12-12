import type { ReactNode } from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Suspense } from "react"
import { ConditionalLayout } from "@/components/conditional-layout"
import { site } from "@/lib/site-identity"
import "./globals.css"
import "./public-site.css"

const siteTitle = `${site.name} | Abogada en Mendoza`

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: siteTitle, template: `%s | ${site.name}` },
  description: site.description,
  keywords: [
    "abogados Mendoza",
    "asesoría legal Mendoza",
    "derecho de familia Mendoza",
    "derecho civil Mendoza",
    "derecho laboral Mendoza",
    "divorcio Mendoza",
    "sucesiones Mendoza",
    "contratos Mendoza",
  ],
  creator: site.name,
  publisher: site.name,
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: site.name,
    title: siteTitle,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: site.description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: site.logo, type: "image/svg+xml" }],
    apple: [{ url: site.logo, type: "image/svg+xml" }],
  },
}

const legalService = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  "@id": site.url,
  name: site.name,
  url: site.url,
  image: new URL(site.logo, site.url).href,
  description: site.description,
  email: site.email,
  telephone: site.phone,
  areaServed: { "@type": "City", name: "Mendoza" },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-AR">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(legalService) }}
        />
      </head>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense fallback={<div>Cargando...</div>}>
          <ConditionalLayout>{children}</ConditionalLayout>
        </Suspense>
      </body>
    </html>
  )
}
