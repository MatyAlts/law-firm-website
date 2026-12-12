import Link from "next/link"
import { site } from "@/lib/site-identity"

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="frame footer-inner">
        <strong>{site.name}</strong>
        <nav className="footer-links" aria-label="Información legal">
          <Link href="/aviso-legal">Aviso legal</Link>
          <Link href="/politica-privacidad">Política de privacidad</Link>
        </nav>
      </div>
    </footer>
  )
}
