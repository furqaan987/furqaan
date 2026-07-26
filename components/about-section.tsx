import Image from "next/image"
import { Check, ArrowRight } from "lucide-react"

const highlights = ["Turnkey Construction", "Certified Materials", "Skilled Workforce", "On-Time Delivery"]

export function AboutSection() {
  return (
    <section id="about" className="bg-background py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="relative">
          <div className="relative overflow-hidden rounded-2xl">
            <Image
              src="/images/team-onsite.png"
              alt="Ahmed Building Material Suppliers team reviewing plans on a construction site"
              width={640}
              height={520}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-6 rounded-xl bg-primary px-6 py-4 text-primary-foreground shadow-lg sm:left-8">
            <div className="font-heading text-3xl font-extrabold leading-none">10+</div>
            <div className="mt-1 text-xs font-semibold uppercase tracking-wider">Years of Trusted Service</div>
          </div>
        </div>

        <div>
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Who We Are</span>
          <h2 className="mt-3 text-balance font-heading text-3xl font-extrabold leading-tight text-foreground sm:text-4xl">
            Craftsmanship that stands the test of time
          </h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Ahmed Building Material Suppliers has years of experience in civil construction and building material
            supply. We are committed to delivering quality workmanship, premium materials and timely project
            completion while ensuring complete customer satisfaction.
          </p>

          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-foreground">{item}</span>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="mt-9 inline-flex items-center gap-2 rounded-md bg-secondary px-6 py-3 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-secondary/90"
          >
            More About Us
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
