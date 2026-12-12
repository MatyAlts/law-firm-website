import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight, FileText } from "lucide-react"
import { site } from "@/lib/site-identity"

export const metadata: Metadata = {
  title: "Certificados",
  description: `Certificados profesionales de ${site.name}.`,
  alternates: { canonical: "/certificados" },
}

export default function CertificatesPage() {
  return (
    <main id="contenido" tabIndex={-1} className="public-screen">
      <section className="frame inner-page split-page certificate-page" aria-labelledby="titulo">
        <div className="page-title">
          <h1 id="titulo">Certificados</h1>
        </div>
        <div className="empty-state">
          <FileText className="document-icon" strokeWidth={1.4} aria-hidden="true" />
          <h2>Todavía no hay certificados publicados.</h2>
          <Link className="text-link" href="/contacto">
            Contactar a Natalia <ArrowUpRight strokeWidth={1.65} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  )
}
