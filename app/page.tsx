"use client"

import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { BrandShowcase } from "@/components/brand-showcase"
import { FeaturedCars } from "@/components/featured-cars"
import { WhyNexora } from "@/components/why-nexora"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <BrandShowcase />
        <FeaturedCars />
        <WhyNexora />
      </main>
      <Footer />
    </div>
  )
}
