"use client"

import { ShieldCheck, FileCheck, Truck, BadgeEuro } from "lucide-react"

const features = [
  {
    icon: ShieldCheck,
    title: "100% Inspected",
    description: "Every vehicle undergoes a thorough multi-point inspection before listing. We guarantee mechanical soundness.",
  },
  {
    icon: FileCheck,
    title: "Full History Reports",
    description: "Complete accident history, service records, and ownership details. Full transparency, no surprises.",
  },
  {
    icon: Truck,
    title: "Direct from Korea",
    description: "We import directly from Korean dealers and auctions, cutting out middlemen to bring you the best prices.",
  },
  {
    icon: BadgeEuro,
    title: "Best Prices in Kosovo",
    description: "Competitive pricing with flexible payment options. We work with banks to help you finance your dream car.",
  },
]

export function WhyNexora() {
  return (
    <section className="border-t border-border bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12 text-center">
          <span className="mb-2 inline-block text-xs font-semibold uppercase tracking-widest text-primary">
            Why Choose Us
          </span>
          <h2 className="font-mono text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Trust Built on Transparency
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
            We believe every buyer deserves to know exactly what they are getting. That is why every car comes with full documentation.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="font-mono text-base font-bold text-foreground">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
