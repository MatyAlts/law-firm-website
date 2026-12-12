export const site = {
  name: "Natalia Lucero Salafia",
  shortName: "NLS",
  url: "https://www.belmontesalafia.com",
  logo: "/images/colegio-abogados-logo.svg",
  description: "Asesoramiento jurídico en Mendoza.",
  email: "natal00203@gmail.com",
  phone: "+54 261 207 1333",
} as const

export const contact = {
  emailHref: `mailto:${site.email}`,
  phoneHref: `tel:${site.phone.replaceAll(" ", "")}`,
}
