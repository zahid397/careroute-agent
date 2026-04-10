import { useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'

interface SOSButtonProps {
  onSOS: () => void
}

const SOSButton = ({ onSOS }: SOSButtonProps) => {
  const [progress, setProgress] = useState(0)
  const [triggered, setTriggered] = useState(false)
  const [flash, setFlash] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout>()
  const HOLD_DURATION = 3000
  const TICK = 50

  const startHold = useCallback(() => {
    if (triggered) return
    let elapsed = 0
    intervalRef.current = setInterval(() => {
      elapsed += TICK
      setProgress(Math.min((elapsed / HOLD_DURATION) * 100, 100))
      if (elapsed >= HOLD_DURATION) {
        clearInterval(intervalRef.current)
        setTriggered(true)
        setFlash(true)
        setTimeout(() => setFlash(false), 500)
        onSOS()
      }
    }, TICK)
  }, [triggered, onSOS])

  const cancelHold = useCallback(() => {
    if (!triggered) {
      clearInterval(intervalRef.current)
      setProgress(0)
    }
  }, [triggered])

  return (
    <>
      {flash && (
        <div className="fixed inset-0 bg-red-600/50 z-50 animate-pulse pointer-events-none" />
      )}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background/95 backdrop-blur-sm z-40">
        <button
          onMouseDown={startHold}
          onMouseUp={cancelHold}
          onMouseLeave={cancelHold}
          onTouchStart={startHold}
          onTouchEnd={cancelHold}
          disabled={triggered}
          className={`w-full py-4 rounded-2xl font-bold text-lg relative overflow-hidden transition-all ${
            triggered ? 'bg-muted text-muted-foreground' : 'bg-gradient-to-r from-red-600 to-red-500 text-foreground hover:from-red-700 hover:to-red-600 shadow-lg shadow-red-500/30'
          }`}
        >
          {!triggered && progress > 0 && (
            <div className="absolute inset-0 bg-red-400/30" style={{ width: `${progress}%` }} />
          )}
          <span className="relative z-10">
            {triggered ? '🚨 SOS Sent! Help is coming.' : '🆘 SOS — Hold 3 Seconds'}
          </span>
        </button>
        {triggered && (
          <p className="text-xs text-center text-danger mt-2 animate-pulse">
            Guardian and emergency contacts notified.
          </p>
        )}
      </div>
    </>
  )
}

export default SOSButton
