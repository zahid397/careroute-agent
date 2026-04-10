import type { WeatherData } from './weather'

export type FloodRisk = 'LOW' | 'MODERATE' | 'HIGH'

export const calculateFloodRisk = (weather: WeatherData | null): FloodRisk => {
  if (!weather) return 'LOW'
  const { rainfall, humidity } = weather
  const month = new Date().getMonth() + 1
  const isMonsoon = month >= 6 && month <= 10

  if (rainfall > 30 || (rainfall > 15 && humidity > 85 && isMonsoon)) return 'HIGH'
  if (rainfall > 10 || (humidity > 80 && isMonsoon)) return 'MODERATE'
  return 'LOW'
}

export const floodRiskColor = (risk: FloodRisk) => {
  switch (risk) {
    case 'HIGH': return 'text-danger'
    case 'MODERATE': return 'text-warning'
    case 'LOW': return 'text-safe'
  }
}

export const floodRiskBg = (risk: FloodRisk) => {
  switch (risk) {
    case 'HIGH': return 'bg-red-500/20 border-red-500/50'
    case 'MODERATE': return 'bg-yellow-500/20 border-yellow-500/50'
    case 'LOW': return 'bg-green-500/20 border-green-500/50'
  }
}
