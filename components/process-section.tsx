import { ArrowRight } from "lucide-react"

const steps = [
  { num: "01", title: "Site Visit", desc: "We visit your site to assess conditions, soil and scope." },
  { num: "02", title: "Planning", desc: "Detailed architectural and structural planning with you." },
  { num: "03", title: "Estimate", desc: "A transparent, itemised cost estimate — no surprises." },
  { num: "04", title: "Material Selection", desc: "Choose from certified, brand-grade materials." },
]

export function ProcessSection() {
  return (
    <section id="process" className="bg-muted py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Our Process</span>
          <h2 className="mt-3 text-balance font-heading text-3xl font-extrabold leading-tight text-foreground sm:text-4xl">
            Seven steps from vision to reality
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div key={step.num} className="relative rounded-xl border border-border bg-card p-7 shadow-sm">
              <span className="font-heading text-4xl font-extrabold text-primary/25">{step.num}</span>
              <h3 className="mt-3 font-heading text-lg font-bold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            See the full process
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
