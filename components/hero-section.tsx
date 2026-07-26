"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

const stats = [
  { value: 10, suffix: "+", label: "Years Experience" },
  { value: 500, suffix: "+", label: "Happy Customers" },
  { value: 350, suffix: "+", label: "Projects Completed" },
  { value: 80, suffix: "+", label: "Skilled Workers" },
]

function useCountUp(target: number, active: boolean, duration = 1600) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!active) return
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(eased * target))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, target, duration])
  return value
}

function StatItem({ stat, active }: { stat: (typeof stats)[number]; active: boolean }) {
  const value = useCountUp(stat.value, active)
  return (
    <div className="text-center sm:text-left">
      <div className="font-heading text-3xl font-extrabold text-primary sm:text-4xl">
        {value}
        {stat.suffix}
      </div>
      <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-navy-foreground/70">
        {stat.label}
      </div>
    </div>
  )
}

export function HeroSection() {
  const [active, setActive] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="home" className="relative overflow-hidden bg-navy pt-18 text-navy-foreground">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-construction.png"
          alt="Construction site with workers and a modern building under construction"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-navy/85" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-16 sm:px-6 lg:px-8 lg:pt-24">
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full border border-primary/40 bg-primary/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary">
            Building Quality. Delivering Trust.
          </span>
          <h1 className="mt-6 text-balance font-heading text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl">
            Building Strong <span className="text-primary">Foundations</span> for a Better Tomorrow
          </h1>
          <p className="mt-6 max-w-2xl text-pretty leading-relaxed text-navy-foreground/80">
            Ahmed Building Material Suppliers is a trusted civil contractor providing high-quality construction,
            building materials, labour supply and project management for residential, commercial and industrial
            projects.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
            >
              Get a Free Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-md border border-navy-foreground/30 px-6 py-3 text-sm font-semibold text-navy-foreground transition-colors hover:bg-navy-foreground/10"
            >
              Contact Us
            </a>
          </div>
        </div>

        <div
          ref={ref}
          className="mt-14 grid grid-cols-2 gap-8 border-t border-navy-foreground/15 pt-10 lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <StatItem key={stat.label} stat={stat} active={active} />
          ))}
        </div>
      </div>
    </section>
  )
}
