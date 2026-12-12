import type { Metadata } from "next"
import { ContactLinks } from "@/components/contact-links"
import { site } from "@/lib/site-identity"

export const metadata: Metadata = {
  title: "Contacto",
  description: `Correo y teléfono de ${site.name}, abogada en Mendoza.`,
  alternates: { canonical: "/contacto" },
}

export default function ContactPage() {
  return (
    <main id="contenido" tabIndex={-1} className="public-screen">
      <section className="frame inner-page split-page contact-page" aria-labelledby="titulo">
        <div className="page-title">
          <h1 id="titulo">Contacto</h1>
        </div>
        <div className="contact-panel">
          <ContactLinks labeled />
        </div>
      </section>
    </main>
  )
}
