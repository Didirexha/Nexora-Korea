import type { Car } from "./cars-data"

function getBaseUrl() {
  const envUrl = process.env.NEXT_PUBLIC_API_BASE_URL || ""
  return envUrl.replace(/\/+$/, "")
}

function buildUrl(path: string) {
  const base = getBaseUrl()
  if (!base) return path
  return `${base}${path}`
}

export async function fetchCars(): Promise<Car[]> {
  const res = await fetch(buildUrl("/cars"))

  if (!res.ok) {
    throw new Error(`Failed to fetch cars: ${res.status}`)
  }

  return res.json()
}

export async function fetchCar(id: string): Promise<Car | null> {
  const res = await fetch(buildUrl(`/cars/${id}`))

  if (res.status === 404) {
    return null
  }

  if (!res.ok) {
    throw new Error(`Failed to fetch car ${id}: ${res.status}`)
  }

  return res.json()
}

