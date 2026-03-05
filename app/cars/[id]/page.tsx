import type { Car } from "@/lib/cars-data"
import { fetchCar } from "@/lib/cars-api"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CarDetailContent } from "@/components/car-detail-content"

export default async function CarDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const car: Car | null = await fetchCar(params.id)

  if (!car) {
    notFound()
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <CarDetailContent car={car} />
      </main>
      <Footer />
    </div>
  )
}
