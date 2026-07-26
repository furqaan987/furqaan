import { Phone, Mail, MapPin } from "lucide-react"
import { FacebookIcon, InstagramIcon, LinkedinIcon, YoutubeIcon, WhatsappIcon } from "@/components/brand-icons"

const explore = ["Home", "About", "Services", "Projects", "Gallery", "Materials", "Blog", "Contact"]
const company = ["Request a Quote", "Our Process", "Certifications", "Privacy Policy", "Terms & Conditions"]
const socials = [
  { icon: FacebookIcon, label: "Facebook", href: "#" },
  { icon: InstagramIcon, label: "Instagram", href: "#" },
  { icon: LinkedinIcon, label: "LinkedIn", href: "#" },
  { icon: YoutubeIcon, label: "YouTube", href: "#" },
  { icon: WhatsappIcon, label: "WhatsApp", href: "https://wa.me/917093694987" },
]

export function SiteFooter() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary font-heading text-lg font-extrabold text-primary-foreground">
                A
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-heading text-base font-extrabold tracking-tight">AHMED</span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-primary">
                  Building Material Suppliers
                </span>
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-navy-foreground/70">
              Building Quality. Delivering Trust. A trusted civil contractor delivering quality construction and
              building materials.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-md bg-navy-foreground/10 text-navy-foreground/80 transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <s.icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider">Explore</h4>
            <ul className="mt-5 space-y-3">
              {explore.map((item) => (
                <li key={item}>
                  <a href="#home" className="text-sm text-navy-foreground/70 transition-colors hover:text-primary">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider">Company</h4>
            <ul className="mt-5 space-y-3">
              {company.map((item) => (
                <li key={item}>
                  <a href="#contact" className="text-sm text-navy-foreground/70 transition-colors hover:text-primary">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider">Get In Touch</h4>
            <ul className="mt-5 space-y-4">
              <li>
                <a
                  href="tel:+917093694987"
                  className="flex items-center gap-3 text-sm text-navy-foreground/70 transition-colors hover:text-primary"
                >
                  <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  +91 70936 94987
                </a>
              </li>
              <li>
                <a
                  href="mailto:mohdfurqaan70@gmail.com"
                  className="flex items-center gap-3 text-sm text-navy-foreground/70 transition-colors hover:text-primary"
                >
                  <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  mohdfurqaan70@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-navy-foreground/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                4-113/B/1, Gandimaisamma, Hyderabad, Telangana, India
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-navy-foreground/10 pt-6 sm:flex-row">
          <p className="text-sm text-navy-foreground/60">
            &copy; 2026 Ahmed Building Material Suppliers. All rights reserved.
          </p>
          <a href="#home" className="text-sm text-navy-foreground/40 transition-colors hover:text-primary">
            Admin Login
          </a>
        </div>
      </div>
    </footer>
  )
}
