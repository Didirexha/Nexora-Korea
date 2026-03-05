export interface Car {
  id: string
  brand: string
  model: string
  year: number
  price: number
  mileage: number
  engineCC: number
  fuelType: "Petrol" | "Diesel" | "Hybrid" | "Electric"
  transmission: "Automatic" | "Manual"
  bodyType: "Sedan" | "SUV" | "Hatchback" | "Coupe" | "Van"
  color: string
  horsepower: number
  torque: string
  drivetrain: "FWD" | "RWD" | "AWD"
  doors: number
  seats: number
  accidents: number
  inspected: boolean
  reportAvailable: boolean
  features: string[]
  description: string
  image: string
  images: string[]
  condition: "Excellent" | "Good" | "Fair"
  importDate: string
  vin: string
}

export const brands = ["Hyundai", "Kia", "Genesis"] as const
export const bodyTypes = ["Sedan", "SUV", "Hatchback", "Coupe", "Van"] as const
export const fuelTypes = ["Petrol", "Diesel", "Hybrid", "Electric"] as const
export const transmissions = ["Automatic", "Manual"] as const
