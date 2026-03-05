"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import {
  ArrowLeft,
  ShieldCheck,
  AlertTriangle,
  FileCheck,
  Calendar,
  Gauge,
  Fuel,
  Cog,
  Car,
  Palette,
  Users,
  DoorOpen,
  Zap,
  RotateCw,
  Phone,
  MessageCircle,
  Share2,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  MapPin,
  Hash,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Car as CarType } from "@/lib/cars-data"
import { cars } from "@/lib/cars-data"
import { CarCard } from "@/components/car-card"

function formatCC(cc: number) {
  if (cc === 0) return "Electric Motor"
  return `${(cc / 1000).toFixed(1)}L (${cc} cc)`
}

function StatBox({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
}) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-xl border border-border bg-card p-4 text-center">
      <Icon className="h-5 w-5 text-primary" />
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="font-mono text-sm font-bold text-foreground">{value}</span>
    </div>
  )
}

export function CarDetailContent({ car }: { car: CarType }) {
  const [currentImage, setCurrentImage] = useState(0)

  const similar = cars
    .filter((c) => c.id !== car.id && (c.brand === car.brand || c.bodyType === car.bodyType))
    .slice(0, 3)

  return (
    <div>
      {/* Breadcrumb */}
      <div className="border-b border-border bg-card/50">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 text-sm lg:px-8">
          <Link href="/cars" className="flex items-center gap-1 text-muted-foreground transition-colors hover:text-primary">
            <ArrowLeft className="h-4 w-4" />
            Back to Cars
          </Link>
          <span className="text-border">/</span>
          <span className="text-muted-foreground">{car.brand}</span>
          <span className="text-border">/</span>
          <span className="text-foreground font-medium">{car.model}</span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Left column: Images */}
          <div className="flex-1">
            {/* Main image */}
            <div className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-muted">
              <Image
                src={car.images[currentImage] || car.image}
                alt={`${car.brand} ${car.model} - Image ${currentImage + 1}`}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
              {/* Nav arrows */}
              {car.images.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentImage((p) => (p === 0 ? car.images.length - 1 : p - 1))}
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-background/80 text-foreground opacity-0 backdrop-blur-sm transition-all hover:bg-background group-hover:opacity-100"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setCurrentImage((p) => (p === car.images.length - 1 ? 0 : p + 1))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-background/80 text-foreground opacity-0 backdrop-blur-sm transition-all hover:bg-background group-hover:opacity-100"
                    aria-label="Next image"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
              {/* Badges */}
              <div className="absolute left-3 top-3 flex gap-1.5">
                {car.inspected && (
                  <Badge className="gap-1 bg-success/90 text-primary-foreground backdrop-blur-sm">
                    <ShieldCheck className="h-3 w-3" />
                    Inspected
                  </Badge>
                )}
                {car.reportAvailable && (
                  <Badge className="gap-1 bg-secondary text-secondary-foreground backdrop-blur-sm">
                    <FileCheck className="h-3 w-3" />
                    Report Available
                  </Badge>
                )}
              </div>
            </div>

            {/* Thumbnail strip */}
            {car.images.length > 1 && (
              <div className="mt-3 flex gap-2">
                {car.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentImage(i)}
                    className={`relative aspect-video w-20 overflow-hidden rounded-lg border-2 transition-all ${
                      i === currentImage ? "border-primary" : "border-border opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right column: Info */}
          <div className="w-full lg:w-[420px]">
            {/* Title & Price */}
            <div>
              <p className="text-sm font-medium text-primary">{car.brand}</p>
              <h1 className="font-mono text-3xl font-bold text-foreground md:text-4xl">
                {car.model}
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">{car.year} &middot; {car.color}</p>
            </div>

            <div className="mt-6 flex items-end gap-3">
              <span className="font-mono text-4xl font-bold text-primary">
                {"€"}{car.price.toLocaleString()}
              </span>
            </div>

            {/* Quick stat grid */}
            <div className="mt-6 grid grid-cols-3 gap-2">
              <StatBox icon={Calendar} label="Year" value={String(car.year)} />
              <StatBox icon={Gauge} label="Mileage" value={`${car.mileage.toLocaleString()} km`} />
              <StatBox icon={Fuel} label="Fuel" value={car.fuelType} />
              <StatBox icon={Cog} label="Transmission" value={car.transmission} />
              <StatBox icon={Zap} label="Power" value={`${car.horsepower} hp`} />
              <StatBox icon={RotateCw} label="Torque" value={car.torque} />
            </div>

            {/* Accident / Inspection Status */}
            <div className="mt-6 flex flex-col gap-2">
              <div className={`flex items-center gap-3 rounded-xl border p-4 ${
                car.accidents === 0
                  ? "border-success/30 bg-success/5"
                  : "border-destructive/30 bg-destructive/5"
              }`}>
                {car.accidents === 0 ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />
                ) : (
                  <AlertTriangle className="h-5 w-5 shrink-0 text-destructive" />
                )}
                <div>
                  <p className={`text-sm font-semibold ${car.accidents === 0 ? "text-success" : "text-destructive"}`}>
                    {car.accidents === 0 ? "No Accidents" : `${car.accidents} Accident${car.accidents > 1 ? "s" : ""} Reported`}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {car.accidents === 0
                      ? "This vehicle has a clean accident history"
                      : "Fully documented and repaired. See report for details."}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-primary/30 bg-primary/5 p-4">
                <ShieldCheck className="h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-primary">
                    {car.inspected ? "Professionally Inspected" : "Pending Inspection"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Multi-point mechanical & body inspection completed
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="mt-6 flex flex-col gap-2">
              <a
                href="tel:+38349123456"
                className="flex items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.98]"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`https://wa.me/38349123456?text=Hi, I'm interested in the ${car.brand} ${car.model} (${car.year})`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-border bg-secondary py-3 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
                <button
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({ title: `${car.brand} ${car.model}`, url: window.location.href })
                    } else {
                      navigator.clipboard.writeText(window.location.href)
                    }
                  }}
                  className="flex items-center justify-center gap-2 rounded-xl border border-border bg-secondary py-3 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
                >
                  <Share2 className="h-4 w-4" />
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs section */}
        <div className="mt-12">
          <Tabs defaultValue="specs" className="w-full">
            <TabsList className="w-full justify-start border-b border-border bg-transparent p-0">
              <TabsTrigger value="specs" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none">
                Specifications
              </TabsTrigger>
              <TabsTrigger value="features" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none">
                Features
              </TabsTrigger>
              <TabsTrigger value="report" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none">
                Report & History
              </TabsTrigger>
            </TabsList>

            <TabsContent value="specs" className="mt-6">
              <div className="rounded-xl border border-border bg-card">
                <div className="grid divide-y divide-border md:grid-cols-2 md:divide-x md:divide-y-0">
                  <div className="flex flex-col divide-y divide-border">
                    <SpecRow icon={Car} label="Body Type" value={car.bodyType} />
                    <SpecRow icon={Cog} label="Engine" value={formatCC(car.engineCC)} />
                    <SpecRow icon={Zap} label="Horsepower" value={`${car.horsepower} hp`} />
                    <SpecRow icon={RotateCw} label="Torque" value={car.torque} />
                    <SpecRow icon={Fuel} label="Fuel Type" value={car.fuelType} />
                    <SpecRow icon={Cog} label="Transmission" value={car.transmission} />
                  </div>
                  <div className="flex flex-col divide-y divide-border">
                    <SpecRow icon={Car} label="Drivetrain" value={car.drivetrain} />
                    <SpecRow icon={DoorOpen} label="Doors" value={String(car.doors)} />
                    <SpecRow icon={Users} label="Seats" value={String(car.seats)} />
                    <SpecRow icon={Palette} label="Color" value={car.color} />
                    <SpecRow icon={Gauge} label="Mileage" value={`${car.mileage.toLocaleString()} km`} />
                    <SpecRow icon={MapPin} label="Import Date" value={car.importDate} />
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="features" className="mt-6">
              <div className="rounded-xl border border-border bg-card p-6">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {car.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="report" className="mt-6">
              <div className="flex flex-col gap-4">
                {/* VIN */}
                <div className="rounded-xl border border-border bg-card p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Hash className="h-5 w-5 text-primary" />
                    <h3 className="font-mono text-base font-bold text-foreground">Vehicle Identification</h3>
                  </div>
                  <div className="flex items-center gap-3 rounded-lg bg-muted p-3">
                    <span className="text-xs text-muted-foreground">VIN:</span>
                    <span className="font-mono text-sm font-medium text-foreground">{car.vin}</span>
                  </div>
                </div>

                {/* Accident History */}
                <div className="rounded-xl border border-border bg-card p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <AlertTriangle className="h-5 w-5 text-primary" />
                    <h3 className="font-mono text-base font-bold text-foreground">Accident History</h3>
                  </div>
                  {car.accidents === 0 ? (
                    <div className="flex items-center gap-3 rounded-lg bg-success/10 p-4">
                      <CheckCircle2 className="h-5 w-5 text-success" />
                      <div>
                        <p className="text-sm font-semibold text-success">Clean Record</p>
                        <p className="text-xs text-muted-foreground">No accidents or damage reported in Korean vehicle registry</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3 rounded-lg bg-warning/10 p-4">
                      <AlertTriangle className="h-5 w-5 text-warning" />
                      <div>
                        <p className="text-sm font-semibold text-warning">{car.accidents} Incident{car.accidents > 1 ? "s" : ""} Found</p>
                        <p className="text-xs text-muted-foreground">All incidents have been professionally repaired and documented. Full repair records available upon request.</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Inspection */}
                <div className="rounded-xl border border-border bg-card p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <ShieldCheck className="h-5 w-5 text-primary" />
                    <h3 className="font-mono text-base font-bold text-foreground">Inspection Status</h3>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {[
                      { label: "Engine & Transmission", passed: true },
                      { label: "Brakes & Suspension", passed: true },
                      { label: "Electrical Systems", passed: true },
                      { label: "Body & Frame", passed: car.accidents === 0 },
                      { label: "Interior Condition", passed: true },
                      { label: "Exterior Paint", passed: true },
                      { label: "Tire Condition", passed: true },
                      { label: "Emissions Test", passed: true },
                    ].map((check) => (
                      <div key={check.label} className="flex items-center gap-2 rounded-lg bg-muted p-2.5">
                        {check.passed ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                        ) : (
                          <XCircle className="h-4 w-4 shrink-0 text-warning" />
                        )}
                        <span className="text-xs text-foreground">{check.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Report */}
                <div className="rounded-xl border border-border bg-card p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <FileCheck className="h-5 w-5 text-primary" />
                    <h3 className="font-mono text-base font-bold text-foreground">Full Report</h3>
                  </div>
                  {car.reportAvailable ? (
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-sm text-foreground">Comprehensive vehicle report is available</p>
                        <p className="text-xs text-muted-foreground">Includes Korean vehicle registry data, service history, and ownership records</p>
                      </div>
                      <a
                        href="tel:+38349123456"
                        className="shrink-0 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                      >
                        Request Report
                      </a>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">Report is being prepared. Contact us for details.</p>
                  )}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Description */}
        <div className="mt-8 rounded-xl border border-border bg-card p-6">
          <h3 className="font-mono text-base font-bold text-foreground">About This Car</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{car.description}</p>
        </div>

        {/* Similar cars */}
        {similar.length > 0 && (
          <div className="mt-12">
            <h2 className="mb-6 font-mono text-2xl font-bold text-foreground">Similar Cars</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((c) => (
                <CarCard key={c.id} car={c} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function SpecRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
}) {
  return (
    <div className="flex items-center justify-between px-5 py-3.5">
      <div className="flex items-center gap-2.5">
        <Icon className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm text-muted-foreground">{label}</span>
      </div>
      <span className="font-mono text-sm font-medium text-foreground">{value}</span>
    </div>
  )
}
