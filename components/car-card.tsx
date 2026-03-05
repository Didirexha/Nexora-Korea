"use client"

import Image from "next/image"
import Link from "next/link"
import { Fuel, Gauge, Calendar, ShieldCheck, AlertTriangle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import type { Car } from "@/lib/cars-data"

function formatCC(cc: number) {
  if (cc === 0) return "Electric"
  return `${(cc / 1000).toFixed(1)}L`
}

export function CarCard({ car }: { car: Car }) {
  return (
    <Link
      href={`/cars/${car.id}`}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5"
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <Image
          src={car.image}
          alt={`${car.brand} ${car.model} ${car.year}`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Badges overlay */}
        <div className="absolute left-3 top-3 flex gap-1.5">
          {car.inspected && (
            <Badge className="gap-1 bg-success/90 text-primary-foreground backdrop-blur-sm">
              <ShieldCheck className="h-3 w-3" />
              Inspected
            </Badge>
          )}
          {car.fuelType === "Electric" && (
            <Badge className="bg-chart-2/90 text-foreground backdrop-blur-sm">EV</Badge>
          )}
          {car.fuelType === "Hybrid" && (
            <Badge className="bg-chart-2/90 text-foreground backdrop-blur-sm">Hybrid</Badge>
          )}
        </div>
        {car.accidents > 0 && (
          <div className="absolute right-3 top-3">
            <Badge variant="destructive" className="gap-1 backdrop-blur-sm">
              <AlertTriangle className="h-3 w-3" />
              {car.accidents} accident{car.accidents > 1 ? "s" : ""}
            </Badge>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-primary">{car.brand}</p>
            <h3 className="font-mono text-lg font-bold text-foreground">
              {car.model}
            </h3>
          </div>
          <span className="shrink-0 font-mono text-lg font-bold text-primary">
            {"€"}{car.price.toLocaleString()}
          </span>
        </div>

        {/* Quick specs */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Calendar className="h-3.5 w-3.5" />
            <span>{car.year}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Gauge className="h-3.5 w-3.5" />
            <span>{car.mileage.toLocaleString()} km</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Fuel className="h-3.5 w-3.5" />
            <span>{car.fuelType}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="font-medium">{formatCC(car.engineCC)}</span>
            <span>{car.transmission}</span>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
          <span className="text-xs text-muted-foreground">{car.bodyType}</span>
          <span className="flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
            View Details
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  )
}
