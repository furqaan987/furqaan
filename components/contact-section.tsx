import { Phone, Mail, MapPin } from "lucide-react"

const contacts = [
  {
    icon: Phone,
    label: "Call Us",
    value: "+91 70936 94987",
    href: "tel:+917093694987",
  },
  {
    icon: Mail,
    label: "Email Us",
    value: "mohdfurqaan70@gmail.com",
    href: "mailto:mohdfurqaan70@gmail.com",
  },
  {
    icon: MapPin,
    label: "Visit Us",
    value: "4-113/B/1, Gandimaisamma, Hyderabad, Telangana, India",
    href: "https://maps.google.com/?q=Gandimaisamma,+Hyderabad,+Telangana,+India",
  },
]

export function ContactSection() {
  return (
    <section id="contact" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Get In Touch</span>
            <h2 className="mt-3 text-balance font-heading text-3xl font-extrabold leading-tight text-foreground sm:text-4xl">
              Let&apos;s build something great together
            </h2>
            <p className="mt-5 max-w-lg leading-relaxed text-muted-foreground">
              Reach out for a free consultation and estimate. Our team responds within one business day.
            </p>

            <div className="mt-10 flex flex-col gap-4">
              {contacts.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.icon === MapPin ? "_blank" : undefined}
                  rel={c.icon === MapPin ? "noopener noreferrer" : undefined}
                  className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 shadow-sm transition-colors hover:border-primary/40"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <c.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      {c.label}
                    </span>
                    <span className="mt-1 block font-semibold text-foreground">{c.value}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
            <iframe
              title="Ahmed Building Material Suppliers location"
              src="https://www.google.com/maps?q=Gandimaisamma,+Hyderabad,+Telangana,+India&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[420px] w-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
