import { ArrowUpRight } from "lucide-react"
import { contact, site } from "@/lib/site-identity"

const channels = [
  { label: "Correo electrónico", value: site.email, href: contact.emailHref },
  { label: "Teléfono", value: site.phone, href: contact.phoneHref },
]

export function ContactLinks({ labeled = false }: { labeled?: boolean }) {
  return (
    <div className="contact-items">
      {channels.map(({ label, value, href }) => (
        <a key={href} href={href}>
          {labeled ? <span className="contact-label"><span>{label}</span><strong>{value}</strong></span> : value}
          <ArrowUpRight strokeWidth={1.65} aria-hidden="true" />
        </a>
      ))}
    </div>
  )
}
