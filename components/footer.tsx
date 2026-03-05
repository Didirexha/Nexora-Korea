import Link from "next/link"
import { Car, MapPin, Phone, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Car className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-mono text-lg font-bold text-foreground">NEXORA</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Premium Korean cars imported directly to Kosovo. Quality, transparency, and trust.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Navigate</h4>
            <div className="flex flex-col gap-2">
              <Link href="/" className="text-sm text-foreground/80 transition-colors hover:text-primary">Home</Link>
              <Link href="/cars" className="text-sm text-foreground/80 transition-colors hover:text-primary">Browse Cars</Link>
              <Link href="#" className="text-sm text-foreground/80 transition-colors hover:text-primary">About Us</Link>
              <Link href="#" className="text-sm text-foreground/80 transition-colors hover:text-primary">Contact</Link>
            </div>
          </div>

          {/* Brands */}
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Brands</h4>
            <div className="flex flex-col gap-2">
              <Link href="/cars?brand=Hyundai" className="text-sm text-foreground/80 transition-colors hover:text-primary">Hyundai</Link>
              <Link href="/cars?brand=Kia" className="text-sm text-foreground/80 transition-colors hover:text-primary">Kia</Link>
              <Link href="/cars?brand=Genesis" className="text-sm text-foreground/80 transition-colors hover:text-primary">Genesis</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Contact</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-sm text-foreground/80">
                <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" />
                Prishtina, Kosovo
              </div>
              <a href="tel:+38349123456" className="flex items-center gap-2 text-sm text-foreground/80 transition-colors hover:text-primary">
                <Phone className="h-4 w-4 shrink-0 text-muted-foreground" />
                +383 49 123 456
              </a>
              <a href="mailto:info@nexora-ks.com" className="flex items-center gap-2 text-sm text-foreground/80 transition-colors hover:text-primary">
                <Mail className="h-4 w-4 shrink-0 text-muted-foreground" />
                info@nexora-ks.com
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 md:flex-row">
          <p className="text-xs text-muted-foreground">
            2026 Nexora. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Made in Kosovo with care
          </p>
        </div>
      </div>
    </footer>
  )
}
