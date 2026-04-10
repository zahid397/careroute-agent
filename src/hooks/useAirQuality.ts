import { useState, useEffect } from 'react'
import { fetchAQI, type AQIData } from '@/lib/airquality'

export const useAirQuality = () => {
  const [aqi, setAqi] = useState<AQIData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      const data = await fetchAQI()
      setAqi(data)
      setLoading(false)
    }
    load()
  }, [])

  return { aqi, loading }
}
