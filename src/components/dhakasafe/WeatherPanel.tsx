import { motion } from 'framer-motion'
import { Cloud, Droplets, Wind, Thermometer } from 'lucide-react'
import type { WeatherData } from '@/lib/weather'

interface WeatherPanelProps {
  weather: WeatherData | null
  loading: boolean
}

const WeatherPanel = ({ weather, loading }: WeatherPanelProps) => {
  if (loading || !weather) {
    return (
      <div className="glass p-6 animate-pulse">
        <div className="h-6 bg-muted rounded w-1/3 mb-4" />
        <div className="h-16 bg-muted rounded mb-4" />
        <div className="h-4 bg-muted rounded w-2/3" />
      </div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-6">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Cloud className="w-5 h-5 text-dhakasafe-blue" />
        Dhaka Weather
      </h3>

      <div className="grid grid-cols-2 gap-4">
        <div className="text-center">
          <Thermometer className="w-6 h-6 mx-auto text-careroute-coral mb-1" />
          <p className="text-3xl font-bold">{weather.temp}°C</p>
          <p className="text-xs text-muted-foreground">Feels like {weather.feelsLike}°C</p>
        </div>
        <div className="text-center">
          <Droplets className="w-6 h-6 mx-auto text-dhakasafe-blue mb-1" />
          <p className="text-3xl font-bold">{weather.humidity}%</p>
          <p className="text-xs text-muted-foreground">Humidity</p>
        </div>
        <div className="text-center">
          <Cloud className="w-6 h-6 mx-auto text-accent mb-1" />
          <p className="text-2xl font-bold">{weather.rainfall}mm</p>
          <p className="text-xs text-muted-foreground">Rainfall</p>
        </div>
        <div className="text-center">
          <Wind className="w-6 h-6 mx-auto text-muted-foreground mb-1" />
          <p className="text-2xl font-bold">{weather.wind}</p>
          <p className="text-xs text-muted-foreground">km/h Wind</p>
        </div>
      </div>

      <p className="text-center text-sm text-muted-foreground mt-4 capitalize">{weather.description}</p>
    </motion.div>
  )
}

export default WeatherPanel
