import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, X, Share2 } from 'lucide-react'
import type { FloodRisk } from '@/lib/floodLogic'
import { shareWhatsApp } from '@/lib/share'

interface AlertBannerProps {
  floodRisk: FloodRisk
}

const AlertBanner = ({ floodRisk }: AlertBannerProps) => {
  const [dismissed, setDismissed] = useState(false)

  if (dismissed || floodRisk === 'LOW') return null

  const isHigh = floodRisk === 'HIGH'
  const message = isHigh
    ? '🚨 HIGH flood risk in Dhaka! Avoid low-lying areas.'
    : '⚠️ MODERATE flood risk. Stay alert and monitor updates.'

  return (
    <AnimatePresence>
      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
        className={`border-b ${isHigh ? 'bg-red-500/10 border-red-500/30' : 'bg-yellow-500/10 border-yellow-500/30'}`}>
        <div className="max-w-5xl mx-auto px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className={`w-4 h-4 ${isHigh ? 'text-danger' : 'text-warning'}`} />
            <p className="text-xs font-medium">{message}</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => shareWhatsApp(message)} className="p-1 hover:bg-muted/50 rounded transition">
              <Share2 className="w-3 h-3 text-muted-foreground" />
            </button>
            <button onClick={() => setDismissed(true)} className="p-1 hover:bg-muted/50 rounded transition">
              <X className="w-3 h-3 text-muted-foreground" />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

export default AlertBanner
