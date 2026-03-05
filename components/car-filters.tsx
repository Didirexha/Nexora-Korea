"use client"

import { brands, bodyTypes, fuelTypes, transmissions } from "@/lib/cars-data"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { SlidersHorizontal, X, RotateCcw } from "lucide-react"

export interface FilterState {
  brand: string[]
  bodyType: string[]
  fuelType: string[]
  transmission: string[]
  priceRange: [number, number]
  yearRange: [number, number]
  engineRange: [number, number]
  search: string
}

export const defaultFilters: FilterState = {
  brand: [],
  bodyType: [],
  fuelType: [],
  transmission: [],
  priceRange: [0, 50000],
  yearRange: [2019, 2026],
  engineRange: [0, 3000],
  search: "",
}

interface CarFiltersProps {
  filters: FilterState
  onChange: (filters: FilterState) => void
  resultCount: number
  mobileOpen?: boolean
  onMobileClose?: () => void
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
        active
          ? "border-primary bg-primary/15 text-primary"
          : "border-border bg-secondary text-secondary-foreground hover:border-primary/30"
      }`}
    >
      {label}
    </button>
  )
}

function toggleArrayItem<T>(arr: T[], item: T): T[] {
  return arr.includes(item) ? arr.filter((i) => i !== item) : [...arr, item]
}

export function CarFilters({ filters, onChange, resultCount, mobileOpen, onMobileClose }: CarFiltersProps) {
  const activeCount =
    filters.brand.length +
    filters.bodyType.length +
    filters.fuelType.length +
    filters.transmission.length +
    (filters.priceRange[0] !== defaultFilters.priceRange[0] || filters.priceRange[1] !== defaultFilters.priceRange[1] ? 1 : 0) +
    (filters.yearRange[0] !== defaultFilters.yearRange[0] || filters.yearRange[1] !== defaultFilters.yearRange[1] ? 1 : 0) +
    (filters.engineRange[0] !== defaultFilters.engineRange[0] || filters.engineRange[1] !== defaultFilters.engineRange[1] ? 1 : 0)

  const resetFilters = () => {
    onChange({ ...defaultFilters, search: filters.search })
  }

  const content = (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-primary" />
          <h2 className="font-mono text-sm font-bold text-foreground">Filters</h2>
          {activeCount > 0 && (
            <Badge variant="secondary" className="text-xs">{activeCount}</Badge>
          )}
        </div>
        <div className="flex items-center gap-2">
          {activeCount > 0 && (
            <button
              onClick={resetFilters}
              className="flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          )}
          {onMobileClose && (
            <button onClick={onMobileClose} className="rounded-lg p-1 text-muted-foreground hover:text-foreground lg:hidden">
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      {/* Brand */}
      <div>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Brand</h3>
        <div className="flex flex-wrap gap-2">
          {brands.map((brand) => (
            <FilterChip
              key={brand}
              label={brand}
              active={filters.brand.includes(brand)}
              onClick={() => onChange({ ...filters, brand: toggleArrayItem(filters.brand, brand) })}
            />
          ))}
        </div>
      </div>

      {/* Body Type */}
      <div>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Body Type</h3>
        <div className="flex flex-wrap gap-2">
          {bodyTypes.map((type) => (
            <FilterChip
              key={type}
              label={type}
              active={filters.bodyType.includes(type)}
              onClick={() => onChange({ ...filters, bodyType: toggleArrayItem(filters.bodyType, type) })}
            />
          ))}
        </div>
      </div>

      {/* Fuel Type */}
      <div>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Fuel Type</h3>
        <div className="flex flex-wrap gap-2">
          {fuelTypes.map((fuel) => (
            <FilterChip
              key={fuel}
              label={fuel}
              active={filters.fuelType.includes(fuel)}
              onClick={() => onChange({ ...filters, fuelType: toggleArrayItem(filters.fuelType, fuel) })}
            />
          ))}
        </div>
      </div>

      {/* Transmission */}
      <div>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Transmission</h3>
        <div className="flex flex-wrap gap-2">
          {transmissions.map((trans) => (
            <FilterChip
              key={trans}
              label={trans}
              active={filters.transmission.includes(trans)}
              onClick={() => onChange({ ...filters, transmission: toggleArrayItem(filters.transmission, trans) })}
            />
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Price Range</h3>
          <span className="text-xs text-muted-foreground">
            {"€"}{filters.priceRange[0].toLocaleString()} - {"€"}{filters.priceRange[1].toLocaleString()}
          </span>
        </div>
        <Slider
          min={0}
          max={50000}
          step={1000}
          value={filters.priceRange}
          onValueChange={(val) => onChange({ ...filters, priceRange: val as [number, number] })}
        />
      </div>

      {/* Year Range */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Year</h3>
          <span className="text-xs text-muted-foreground">
            {filters.yearRange[0]} - {filters.yearRange[1]}
          </span>
        </div>
        <Slider
          min={2019}
          max={2026}
          step={1}
          value={filters.yearRange}
          onValueChange={(val) => onChange({ ...filters, yearRange: val as [number, number] })}
        />
      </div>

      {/* Engine CC */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Engine (cc)</h3>
          <span className="text-xs text-muted-foreground">
            {filters.engineRange[0]} - {filters.engineRange[1]} cc
          </span>
        </div>
        <Slider
          min={0}
          max={3000}
          step={100}
          value={filters.engineRange}
          onValueChange={(val) => onChange({ ...filters, engineRange: val as [number, number] })}
        />
      </div>

      {/* Result count */}
      <div className="rounded-lg bg-primary/10 p-3 text-center">
        <span className="text-sm font-medium text-primary">
          {resultCount} car{resultCount !== 1 ? "s" : ""} found
        </span>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-72 shrink-0 lg:block">
        <div className="sticky top-20 rounded-xl border border-border bg-card p-5">
          {content}
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <>
          <div className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden" onClick={onMobileClose} />
          <div className="fixed inset-y-0 left-0 z-50 w-80 overflow-y-auto border-r border-border bg-card p-5 lg:hidden">
            {content}
          </div>
        </>
      )}
    </>
  )
}
