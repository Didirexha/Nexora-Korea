"use client"

import { useState, useMemo, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CarCard } from "@/components/car-card"
import { CarFilters, type FilterState, defaultFilters } from "@/components/car-filters"
import type { Car } from "@/lib/cars-data"
import { fetchCars } from "@/lib/cars-api"
import { Search, SlidersHorizontal, LayoutGrid, List } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

function CarsContent() {
  const searchParams = useSearchParams()

  const [cars, setCars] = useState<Car[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [filters, setFilters] = useState<FilterState>(() => {
    const initial = { ...defaultFilters }
    const brand = searchParams.get("brand")
    const bodyType = searchParams.get("bodyType")
    const fuelType = searchParams.get("fuelType")
    const search = searchParams.get("search")
    if (brand) initial.brand = [brand]
    if (bodyType) initial.bodyType = [bodyType]
    if (fuelType) initial.fuelType = [fuelType]
    if (search) initial.search = search
    return initial
  })

  const [sortBy, setSortBy] = useState("newest")
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  useEffect(() => {
    let mounted = true

    const load = async () => {
      try {
        setLoading(true)
        setError(null)
        const data = await fetchCars()
        if (mounted) {
          setCars(data)
        }
      } catch (err) {
        if (mounted) {
          setError(err instanceof Error ? err.message : "Failed to load cars")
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

  // Sync URL params on mount
  useEffect(() => {
    const brand = searchParams.get("brand")
    const bodyType = searchParams.get("bodyType")
    const fuelType = searchParams.get("fuelType")
    const search = searchParams.get("search")
    if (brand || bodyType || fuelType || search) {
      setFilters((prev) => ({
        ...prev,
        brand: brand ? [brand] : prev.brand,
        bodyType: bodyType ? [bodyType] : prev.bodyType,
        fuelType: fuelType ? [fuelType] : prev.fuelType,
        search: search || prev.search,
      }))
    }
  }, [searchParams])

  const filteredCars = useMemo(() => {
    let result = cars.filter((car) => {
      if (filters.brand.length > 0 && !filters.brand.includes(car.brand)) return false
      if (filters.bodyType.length > 0 && !filters.bodyType.includes(car.bodyType)) return false
      if (filters.fuelType.length > 0 && !filters.fuelType.includes(car.fuelType)) return false
      if (filters.transmission.length > 0 && !filters.transmission.includes(car.transmission)) return false
      if (car.price < filters.priceRange[0] || car.price > filters.priceRange[1]) return false
      if (car.year < filters.yearRange[0] || car.year > filters.yearRange[1]) return false
      if (car.engineCC < filters.engineRange[0] || car.engineCC > filters.engineRange[1]) return false
      if (filters.search) {
        const q = filters.search.toLowerCase()
        const searchFields = `${car.brand} ${car.model} ${car.bodyType} ${car.fuelType} ${car.color}`.toLowerCase()
        if (!searchFields.includes(q)) return false
      }
      return true
    })

    switch (sortBy) {
      case "price-asc": result.sort((a, b) => a.price - b.price); break
      case "price-desc": result.sort((a, b) => b.price - a.price); break
      case "year-desc": result.sort((a, b) => b.year - a.year); break
      case "mileage-asc": result.sort((a, b) => a.mileage - b.mileage); break
      case "newest": result.sort((a, b) => b.year - a.year || a.mileage - b.mileage); break
    }

    return result
  }, [cars, filters, sortBy])

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        {/* Page header */}
        <div className="border-b border-border bg-card/50">
          <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
            <h1 className="font-mono text-3xl font-bold text-foreground md:text-4xl">Browse Cars</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {filteredCars.length} vehicle{filteredCars.length !== 1 ? "s" : ""} available
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
          {/* Search + controls bar */}
          <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-1 items-center gap-2 rounded-lg border border-border bg-card px-3">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search cars..."
                className="w-full bg-transparent py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground"
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2.5 text-sm font-medium text-foreground lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </button>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-44 bg-card">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                  <SelectItem value="year-desc">Year: Newest</SelectItem>
                  <SelectItem value="mileage-asc">Mileage: Lowest</SelectItem>
                </SelectContent>
              </Select>
              <div className="hidden items-center rounded-lg border border-border bg-card md:flex">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`rounded-l-lg p-2.5 ${viewMode === "grid" ? "bg-primary/10 text-primary" : "text-muted-foreground"}`}
                  aria-label="Grid view"
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`rounded-r-lg p-2.5 ${viewMode === "list" ? "bg-primary/10 text-primary" : "text-muted-foreground"}`}
                  aria-label="List view"
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="flex gap-6">
            <CarFilters
              filters={filters}
              onChange={setFilters}
              resultCount={filteredCars.length}
              mobileOpen={mobileFiltersOpen}
              onMobileClose={() => setMobileFiltersOpen(false)}
            />

            {/* Cars grid */}
            <div className="flex-1">
              {loading ? (
                <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card py-20">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                    <div className="h-7 w-7 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                  </div>
                  <h3 className="font-mono text-lg font-bold text-foreground">Loading cars...</h3>
                </div>
              ) : error ? (
                <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card py-20">
                  <h3 className="font-mono text-lg font-bold text-foreground">Failed to load cars</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{error}</p>
                  <button
                    onClick={() => {
                      setFilters({ ...defaultFilters })
                      setError(null)
                    }}
                    className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Try again
                  </button>
                </div>
              ) : filteredCars.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card py-20">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                    <Search className="h-7 w-7 text-muted-foreground" />
                  </div>
                  <h3 className="font-mono text-lg font-bold text-foreground">No cars found</h3>
                  <p className="mt-1 text-sm text-muted-foreground">Try adjusting your filters</p>
                  <button
                    onClick={() => setFilters({ ...defaultFilters })}
                    className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Reset all filters
                  </button>
                </div>
              ) : (
                <div
                  className={
                    viewMode === "grid"
                      ? "grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
                      : "flex flex-col gap-4"
                  }
                >
                  {filteredCars.map((car) => (
                    <CarCard key={car.id} car={car} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default function CarsPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    }>
      <CarsContent />
    </Suspense>
  )
}
