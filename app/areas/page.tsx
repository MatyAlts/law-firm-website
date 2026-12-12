import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { PracticeList } from "@/components/practice-list"

export const metadata: Metadata = {
  title: "Áreas de práctica",
  description: "Asesoramiento en familia, divorcios, sucesiones, daños, derecho laboral, civil y defensa del consumidor en Mendoza.",
  alternates: { canonical: "/areas" },
}

export default function AreasPage() {
  return (
    <main id="contenido" tabIndex={-1} className="public-screen">
      <section className="frame inner-page split-page areas-page" aria-labelledby="titulo">
        <div className="page-title">
          <h1 id="titulo">Áreas de práctica</h1>
          <p>Elegí un área para conocer qué consultas abarca.</p>
          <Link className="text-link" href="/contacto">
            Contactar a Natalia <ArrowUpRight strokeWidth={1.65} aria-hidden="true" />
          </Link>
        </div>
        <PracticeList />
      </section>
    </main>
  )
}
