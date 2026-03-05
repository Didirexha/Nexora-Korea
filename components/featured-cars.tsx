"use client"

import { useEffect, useState } from "react"
import type { Car } from "@/lib/cars-data"
import { fetchCars } from "@/lib/cars-api"
import { CarCard } from "@/components/car-card"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function FeaturedCars() {
  const [cars, setCars] = useState<Car[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true

    const load = async () => {
      try {
        setLoading(true)
        const data = await fetchCars()
        if (mounted) {
          setCars(data)
        }
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }

    load()

    return () => {
      mounted = false
    }
  }, [])

  const featured = cars.filter((c) => c.condition === "Excellent").slice(0, 6)

  return (
    <section className="border-t border-border bg-card/50 py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12 flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="mb-2 inline-block text-xs font-semibold uppercase tracking-widest text-primary">
              Featured
            </span>
            <h2 className="font-mono text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Handpicked for You
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Our best vehicles, inspected and ready for delivery
            </p>
          </div>
          <Link
            href="/cars"
            className="flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary/80"
          >
            See all cars
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {loading && featured.length === 0 ? (
            <div className="col-span-full flex justify-center">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            </div>
          ) : (
            featured.map((car) => <CarCard key={car.id} car={car} />)
          )}
        </div>
      </div>
    </section>
  )
}
