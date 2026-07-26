import { Quote, Star } from "lucide-react"

const testimonials = [
  {
    quote:
      "Ahmed Building Material Suppliers completed our house construction on time with excellent quality. Highly professional team.",
    name: "Ramesh Kumar",
    role: "Homeowner, Hyderabad",
    initial: "R",
  },
  {
    quote:
      "They delivered our commercial complex flawlessly. The attention to detail and material quality was outstanding.",
    name: "Priya Sharma",
    role: "Business Owner, Bangalore",
    initial: "P",
  },
  {
    quote: "From estimate to handover, everything was transparent. Our warehouse was built ahead of schedule.",
    name: "Abdul Rahman",
    role: "Developer, Chennai",
    initial: "A",
  },
  {
    quote: "Beautiful interiors and solid construction. They treated our home like their own. Truly trustworthy.",
    name: "Sunitha Reddy",
    role: "Homeowner, Pune",
    initial: "S",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-navy py-20 text-navy-foreground lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Testimonials</span>
          <h2 className="mt-3 text-balance font-heading text-3xl font-extrabold leading-tight sm:text-4xl">
            Trusted by 500+ happy customers
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="rounded-2xl border border-navy-foreground/10 bg-navy-foreground/5 p-7 backdrop-blur"
            >
              <div className="flex items-center justify-between">
                <Quote className="h-8 w-8 text-primary" aria-hidden="true" />
                <div className="flex gap-0.5" aria-label="5 star rating">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" aria-hidden="true" />
                  ))}
                </div>
              </div>
              <blockquote className="mt-4 text-pretty leading-relaxed text-navy-foreground/90">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary font-heading font-bold text-primary-foreground">
                  {t.initial}
                </span>
                <span>
                  <span className="block font-heading font-bold text-navy-foreground">{t.name}</span>
                  <span className="block text-sm text-navy-foreground/60">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
