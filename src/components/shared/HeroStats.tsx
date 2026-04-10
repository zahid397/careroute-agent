import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Shield, Wind, MessageSquare, Activity } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import type { AQIData } from '@/lib/airquality'
import type { FloodRisk } from '@/lib/floodLogic'

type AppMode = 'careroute' | 'dhakasafe'

interface HeroStatsProps {
  mode: AppMode
  aqi: AQIData | null
  floodRisk: FloodRisk
}

const HeroStats = ({ mode, aqi, floodRisk }: HeroStatsProps) => {
  const [tripCount, setTripCount] = useState(0)
  const [reportCount, setReportCount] = useState(0)

  useEffect(() => {
    const load = async () => {
      try {
        const today = new Date().toISOString().split('T')[0]
        const { count: tc } = await supabase.from('trips').select('*', { count: 'exact', head: true }).gte('created_at', today)
        const { count: rc } = await supabase.from('community_reports').select('*', { count: 'exact', head: true })
        setTripCount(tc || 0)
        setReportCount(rc || 0)
      } catch (err) {
        console.warn('Stats load failed (demo mode):', err)
      }
    }
    load()
  }, [])

  const stats = [
    { icon: <Shield className="w-5 h-5" />, label: 'Mode', value: mode === 'careroute' ? '🛡️ Agent' : '🌊 Safe', color: 'text-accent' },
    { icon: <Activity className="w-5 h-5" />, label: 'Trips Today', value: tripCount.toString(), color: 'text-safe' },
    { icon: <Wind className="w-5 h-5" />, label: 'AQI', value: aqi ? aqi.pm25.toString() : '--', color: aqi ? '' : 'text-muted-foreground' },
    { icon: <MessageSquare className="w-5 h-5" />, label: 'Reports', value: reportCount.toString(), color: 'text-dhakasafe-purple' },
  ]

  return (
    <div className="grid grid-cols-4 gap-3 mb-6">
      {stats.map((s, i) => (
        <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
          className="glass p-3 text-center">
          <div className={`mx-auto mb-1 ${s.color}`}>{s.icon}</div>
          <p className="text-lg font-bold">{s.value}</p>
          <p className="text-xs text-muted-foreground">{s.label}</p>
        </motion.div>
      ))}
    </div>
  )
}

export default HeroStats
