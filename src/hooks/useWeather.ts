import { useState, useEffect } from 'react'
import { fetchWeather, type WeatherData } from '@/lib/weather'

export const useWeather = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      const data = await fetchWeather()
      setWeather(data)
      setLoading(false)
    }
    load()
    const interval = setInterval(load, 5 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  return { weather, loading }
}
