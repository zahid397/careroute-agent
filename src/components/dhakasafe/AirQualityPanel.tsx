import { motion } from 'framer-motion'
import type { AQIData } from '@/lib/airquality'

interface AirQualityPanelProps {
  aqi: AQIData | null
  loading: boolean
}

const AirQualityPanel = ({ aqi, loading }: AirQualityPanelProps) => {
  if (loading || !aqi) {
    return (
      <div className="glass p-6 animate-pulse">
        <div className="h-6 bg-muted rounded w-1/3 mb-4" />
        <div className="h-32 bg-muted rounded-full w-32 mx-auto mb-4" />
      </div>
    )
  }

  const angle = Math.min((aqi.pm25 / 300) * 180, 180)
  const radius = 60
  const endX = 70 + radius * Math.cos((Math.PI * (180 - angle)) / 180)
  const endY = 75 - radius * Math.sin((Math.PI * (180 - angle)) / 180)

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-6">
      <h3 className="text-lg font-semibold mb-4">🌬️ Air Quality</h3>

      <div className="flex justify-center mb-4">
        <svg width="140" height="85" viewBox="0 0 140 85">
          {/* Background arc */}
          <path d="M 10 75 A 60 60 0 0 1 130 75" fill="none" stroke="hsl(var(--muted))" strokeWidth="8" strokeLinecap="round" />
          {/* Value arc */}
          <motion.path
            d={`M 10 75 A 60 60 0 ${angle > 90 ? 1 : 0} 1 ${endX} ${endY}`}
            fill="none" stroke={aqi.color} strokeWidth="8" strokeLinecap="round"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5 }}
          />
          <text x="70" y="65" textAnchor="middle" fill={aqi.color} className="text-2xl font-bold" fontSize="24">{aqi.pm25}</text>
          <text x="70" y="80" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="10">PM2.5 µg/m³</text>
        </svg>
      </div>

      <div className="text-center">
        <span className="px-3 py-1 rounded-full text-sm font-medium" style={{ backgroundColor: `${aqi.color}20`, color: aqi.color }}>
          {aqi.category}
        </span>
        <p className="text-sm text-muted-foreground mt-3">{aqi.advice}</p>
        <p className="text-xs text-muted-foreground mt-1">{aqi.adviceBn}</p>
      </div>
    </motion.div>
  )
}

export default AirQualityPanel
