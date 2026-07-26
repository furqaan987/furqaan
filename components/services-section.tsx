import { Home, Building2, Factory, Truck, Hammer, Sofa, ArrowRight, ArrowUpRight } from "lucide-react"

const services = [
  { icon: Home, title: "Residential Construction", desc: "Villas, individual houses and apartments built to last." },
  { icon: Building2, title: "Commercial Construction", desc: "Offices, complexes, schools and hospitals." },
  { icon: Factory, title: "Industrial Construction", desc: "Warehouses, factories and industrial sheds." },
  { icon: Truck, title: "Building Material Supply", desc: "Cement, steel, sand, bricks & more, delivered." },
  { icon: Hammer, title: "Renovation Services", desc: "Home & office renovation and remodeling." },
  { icon: Sofa, title: "Interior Works", desc: "False ceiling, modular kitchen and wardrobes." },
]

export function ServicesSection() {
  return (
    <section id="services" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-primary">What We Do</span>
            <h2 className="mt-3 text-balance font-heading text-3xl font-extrabold leading-tight text-foreground sm:text-4xl">
              Comprehensive construction services
            </h2>
          </div>
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            View All Services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-secondary text-primary">
                <service.icon className="h-7 w-7" aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-heading text-xl font-bold text-foreground">{service.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{service.desc}</p>
              <ArrowUpRight
                className="absolute right-6 top-7 h-5 w-5 text-muted-foreground/40 transition-colors group-hover:text-primary"
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
