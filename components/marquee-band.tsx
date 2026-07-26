const items = ["Residential", "Commercial", "Industrial", "Materials", "Renovation", "Turnkey"]

export function MarqueeBand() {
  const loop = [...items, ...items]
  return (
    <div className="overflow-hidden bg-primary py-4 text-primary-foreground">
      <div className="flex w-max animate-marquee items-center">
        {loop.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="whitespace-nowrap px-6 font-heading text-lg font-extrabold uppercase tracking-wider sm:text-xl">
              {item}
            </span>
            <span className="text-2xl leading-none" aria-hidden="true">
              &bull;
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}
