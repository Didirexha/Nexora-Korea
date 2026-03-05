"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"

const brands = [
  {
    name: "Hyundai",
    description: "Innovative design meets reliability",
    models: "Tucson, Sonata, Santa Fe, Ioniq 5, i20, Elantra N",
    accent: "from-primary/20 to-primary/5",
  },
  {
    name: "Kia",
    description: "Inspiring movement since 1944",
    models: "Sportage, K5, EV6, Ceed",
    accent: "from-primary/20 to-primary/5",
  },
  {
    name: "Genesis",
    description: "Luxury redefined from Korea",
    models: "G70, GV70",
    accent: "from-primary/20 to-primary/5",
  },
]

export function BrandShowcase() {
  return (
    <section className="border-t border-border bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12 flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="mb-2 inline-block text-xs font-semibold uppercase tracking-widest text-primary">
              Our Brands
            </span>
            <h2 className="font-mono text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Trusted Korean Manufacturers
            </h2>
          </div>
          <Link
            href="/cars"
            className="flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary/80"
          >
            View all cars
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {brands.map((brand) => (
            <Link
              key={brand.name}
              href={`/cars?brand=${brand.name}`}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${brand.accent} opacity-0 transition-opacity group-hover:opacity-100`} />
              <div className="relative">
                <h3 className="font-mono text-2xl font-bold text-foreground">{brand.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{brand.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {brand.models.split(", ").map((model) => (
                    <span
                      key={model}
                      className="rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground"
                    >
                      {model}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  Explore
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
