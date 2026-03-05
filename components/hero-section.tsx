"use client"

import { Search, ArrowRight } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"

const quickCategories = [
  { label: "SUV", value: "SUV" },
  { label: "Sedan", value: "Sedan" },
  { label: "Hatchback", value: "Hatchback" },
  { label: "Electric", value: "Electric" },
  { label: "Hybrid", value: "Hybrid" },
]

export function HeroSection() {
  const [search, setSearch] = useState("")
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (search.trim()) {
      router.push(`/cars?search=${encodeURIComponent(search.trim())}`)
    } else {
      router.push("/cars")
    }
  }

  const handleQuickFilter = (value: string) => {
    const isBody = ["SUV", "Sedan", "Hatchback", "Coupe", "Van"].includes(value)
    if (isBody) {
      router.push(`/cars?bodyType=${value}`)
    } else {
      router.push(`/cars?fuelType=${value}`)
    }
  }

  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bg.jpg"
          alt=""
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-background/85" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background" />
      </div>

      <div className="relative mx-auto flex w-full max-w-7xl flex-col items-center px-4 py-20 text-center lg:px-8">
        {/* Tag */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5">
          <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-medium text-primary">Premium Korean Imports</span>
        </div>

        {/* Heading */}
        <h1 className="max-w-4xl text-balance font-mono text-4xl font-bold leading-tight tracking-tight text-foreground md:text-6xl lg:text-7xl">
          What kind of car are you looking for?
        </h1>

        <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
          Discover premium Korean vehicles imported directly to Kosovo. Every car inspected, every history verified, every price transparent.
        </p>

        {/* Search bar */}
        <form onSubmit={handleSearch} className="mt-10 w-full max-w-2xl">
          <div className="flex items-center gap-2 rounded-xl border border-border bg-card p-2 shadow-2xl shadow-primary/5 transition-all focus-within:border-primary/50 focus-within:shadow-primary/10">
            <div className="flex flex-1 items-center gap-3 px-3">
              <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by brand, model, or keyword..."
                className="w-full bg-transparent py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="flex shrink-0 items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.98]"
            >
              Search
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>

        {/* Quick categories */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <span className="mr-2 text-sm text-muted-foreground">Popular:</span>
          {quickCategories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => handleQuickFilter(cat.value)}
              className="rounded-full border border-border bg-secondary px-4 py-1.5 text-sm font-medium text-secondary-foreground transition-all hover:border-primary/50 hover:bg-primary/10 hover:text-primary active:scale-[0.97]"
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-12">
          {[
            { value: "120+", label: "Cars Available" },
            { value: "100%", label: "Inspected" },
            { value: "98%", label: "Satisfied Clients" },
            { value: "3", label: "Brands" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span className="font-mono text-2xl font-bold text-primary md:text-3xl">{stat.value}</span>
              <span className="mt-1 text-xs text-muted-foreground md:text-sm">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
