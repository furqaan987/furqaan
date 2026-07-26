import { HardHat, Package, BadgeIndianRupee, Clock, Users, Wrench, Smile, ShieldCheck } from "lucide-react"

const reasons = [
  { icon: HardHat, title: "Experienced Contractors", desc: "A decade of civil engineering expertise across every project type." },
  { icon: Package, title: "High-Quality Materials", desc: "Only certified, brand-grade materials sourced for lasting strength." },
  { icon: BadgeIndianRupee, title: "Affordable Pricing", desc: "Transparent, competitive quotes with no hidden costs." },
  { icon: Clock, title: "On-Time Delivery", desc: "Disciplined scheduling that respects your timelines and budget." },
  { icon: Users, title: "Skilled Workforce", desc: "Trained masons, electricians, plumbers and welders on every site." },
  { icon: Wrench, title: "Modern Equipment", desc: "Latest construction machinery for precision and speed." },
  { icon: Smile, title: "Customer Satisfaction", desc: "A 500+ strong family of clients who trust and refer us." },
  { icon: ShieldCheck, title: "Safety Standards", desc: "Strict on-site safety protocols protecting workers and work." },
]

export function WhyChooseUs() {
  return (
    <section id="why" className="bg-muted py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Why Choose Us</span>
          <h2 className="mt-3 text-balance font-heading text-3xl font-extrabold leading-tight text-foreground sm:text-4xl">
            Reasons clients build with Ahmed
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="group rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <reason.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-heading text-lg font-bold text-foreground">{reason.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{reason.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
