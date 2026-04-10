import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bot, MapPin, Navigation, ArrowUpDown, Clock, Shield, ChevronLeft, Users, Sparkles, Map, Check } from 'lucide-react'
import { analyzeRouteSafety } from '@/lib/groq'
import { sendGuardianAlert } from '@/lib/n8n'
import { supabase } from '@/lib/supabase'
import SOSButton from './SOSButton'
import { useToast } from '@/hooks/use-toast'

type Step = 'home' | 'routes' | 'active' | 'arrived'

const INSIGHTS = [
  "Mirpur Road has moderate congestion right now",
  "Evening hours — recommend well-lit routes",
  "Community reports: 2 incidents near Old Dhaka today"
]

const AgentDashboard = () => {
  const { toast } = useToast()
  const [step, setStep] = useState<Step>('home')
  const [origin, setOrigin] = useState('')
  const [destination, setDestination] = useState('')
  const [guardianName, setGuardianName] = useState('')
  const [guardianPhone, setGuardianPhone] = useState('')
  const [routes, setRoutes] = useState<any[]>([])
  const [agentInsight, setAgentInsight] = useState('')
  const [selectedRoute, setSelectedRoute] = useState<any>(null)
  const [tripId, setTripId] = useState('')
  const [loading, setLoading] = useState(false)
  const [timer, setTimer] = useState(0)
  const [alertsSent, setAlertsSent] = useState<string[]>([])
  const [insightIdx, setInsightIdx] = useState(0)
  const [guardianOpen, setGuardianOpen] = useState(false)
  const timerRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    const i = setInterval(() => setInsightIdx(prev => (prev + 1) % INSIGHTS.length), 4000)
    return () => clearInterval(i)
  }, [])

  useEffect(() => {
    if (step === 'active') {
      timerRef.current = setInterval(() => setTimer(p => p + 1), 1000)
      return () => clearInterval(timerRef.current)
    }
  }, [step])

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`
  }

  const handleFindRoute = async () => {
    if (!origin || !destination) return
    setLoading(true)
    const result = await analyzeRouteSafety(origin, destination, new Date().getHours())
    setRoutes(result.routes)
    setAgentInsight(result.agent_insight)
    setLoading(false)
    setStep('routes')
  }

  const handleSelectRoute = async (route: any) => {
    setSelectedRoute(route)
    setLoading(true)
    try {
      const { data } = await supabase.from('trips').insert({
        origin, destination,
        route_choice: route.via,
        safety_score: route.safety_score,
        guardian_name: guardianName,
        guardian_phone: guardianPhone
      }).select().single()
      if (data) setTripId(data.id)

      const result = await sendGuardianAlert({
        type: 'trip_start',
        userName: 'Traveler',
        guardianName: guardianName || 'Guardian',
        guardianPhone: guardianPhone || '+8801787715005',
        origin, destination,
        routeChoice: route.via,
        safetyScore: route.safety_score
      })
      setAlertsSent([`✅ Trip started alert sent via n8n`, ...alertsSent])
      toast({ title: '✅ Guardian notified!', description: 'Trip started. Agent monitoring active.' })
    } catch (e) {
      console.warn(e)
    }
    setLoading(false)
    setStep('active')
  }

  const handleArrived = async () => {
    await sendGuardianAlert({
      type: 'arrived',
      userName: 'Traveler',
      guardianName: guardianName || 'Guardian',
      guardianPhone: guardianPhone || '+8801787715005',
      origin, destination
    })
    if (tripId) await supabase.from('trips').update({ status: 'completed' }).eq('id', tripId)
    toast({ title: '✅ Safe arrival confirmed!', description: 'Guardian has been notified.' })
    setStep('arrived')
  }

  const handleSOS = async () => {
    await sendGuardianAlert({
      type: 'sos',
      userName: 'Traveler',
      guardianName: guardianName || 'Guardian',
      guardianPhone: guardianPhone || '+8801787715005',
      origin, destination
    })
    if (tripId) await supabase.from('trips').update({ sos_triggered: true }).eq('id', tripId)
    setAlertsSent(['🚨 SOS sent! Guardian and emergency contacts notified.', ...alertsSent])
    toast({ title: '🚨 SOS Alert Sent!', description: 'Guardian and emergency services notified.', variant: 'destructive' })
  }

  const resetTrip = () => {
    setStep('home')
    setOrigin('')
    setDestination('')
    setRoutes([])
    setSelectedRoute(null)
    setTripId('')
    setTimer(0)
    setAlertsSent([])
  }

  const getGPS = () => {
    navigator.geolocation?.getCurrentPosition(
      (pos) => setOrigin(`${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`),
      () => toast({ title: 'GPS unavailable', description: 'Please enter manually' })
    )
  }

  const scoreColor = (s: number) => s >= 80 ? 'text-safe' : s >= 65 ? 'text-warning' : 'text-danger'
  const scoreBg = (s: number) => s >= 80 ? 'bg-green-500/20' : s >= 65 ? 'bg-yellow-500/20' : 'bg-red-500/20'
  const routeBorder = (type: string) => {
    if (type === 'safest') return 'border-green-500/50 bg-green-500/5'
    if (type === 'fastest') return 'border-amber-500/50 bg-amber-500/5'
    return 'border-blue-500/50 bg-blue-500/5'
  }

  return (
    <div className="max-w-lg mx-auto px-4 pb-32">
      <AnimatePresence mode="wait">
        {step === 'home' && (
          <motion.div key="home" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            {/* Header */}
            <div className="text-center py-8">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="p-3 rounded-2xl bg-gradient-to-br from-careroute-blue to-careroute-coral">
                  <Shield className="w-8 h-8 text-foreground" />
                </div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent">
                  CareRoute Agent
                </h1>
              </div>
              <p className="text-muted-foreground text-sm">আমি আপনার নিরাপদ যাত্রার AI সঙ্গী</p>
              <p className="text-muted-foreground text-xs">I'm your AI safety guardian for Dhaka</p>
            </div>

            {/* Agent Insight */}
            <motion.div className="glass p-4 mb-6" initial={false}>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-careroute-coral" />
                <span className="text-xs font-medium text-careroute-coral">Agent Insight</span>
              </div>
              <AnimatePresence mode="wait">
                <motion.p key={insightIdx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-sm text-muted-foreground">
                  {INSIGHTS[insightIdx]}
                </motion.p>
              </AnimatePresence>
            </motion.div>

            {/* Inputs */}
            <div className="space-y-3 mb-4">
              <div className="relative">
                <MapPin className="absolute left-3 top-3 w-5 h-5 text-safe" />
                <input className="w-full bg-muted/50 border border-border rounded-xl pl-10 pr-12 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-careroute-blue"
                  placeholder="Starting point / আপনার অবস্থান" value={origin} onChange={e => setOrigin(e.target.value)} />
                <button onClick={getGPS} className="absolute right-2 top-2 p-1.5 rounded-lg bg-careroute-blue/20 hover:bg-careroute-blue/40 transition">
                  <Navigation className="w-4 h-4 text-accent" />
                </button>
              </div>

              <div className="flex justify-center">
                <button onClick={() => { const t = origin; setOrigin(destination); setDestination(t) }}
                  className="p-2 rounded-full bg-muted/50 hover:bg-muted transition">
                  <ArrowUpDown className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>

              <div className="relative">
                <Navigation className="absolute left-3 top-3 w-5 h-5 text-careroute-coral" />
                <input className="w-full bg-muted/50 border border-border rounded-xl pl-10 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-careroute-blue"
                  placeholder="Destination / গন্তব্য" value={destination} onChange={e => setDestination(e.target.value)} />
              </div>

              <button onClick={() => { setOrigin('BUET, Palashi'); setDestination('Dhanmondi 27') }}
                className="text-xs text-accent hover:text-accent/80 transition">
                📍 Demo: BUET → Dhanmondi 27
              </button>
            </div>

            {/* Guardian */}
            <div className={`border rounded-2xl mb-6 transition-all ${guardianName && guardianPhone ? 'border-safe/50' : 'border-careroute-blue/30'}`}>
              <button onClick={() => setGuardianOpen(!guardianOpen)} className="w-full p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-accent" />
                  <span className="text-sm font-medium">👤 Guardian Setup</span>
                  {guardianName && guardianPhone && <span className="w-2 h-2 rounded-full bg-safe" />}
                </div>
                <ChevronLeft className={`w-4 h-4 transition-transform ${guardianOpen ? '-rotate-90' : ''}`} />
              </button>
              {guardianOpen && (
                <div className="px-4 pb-4 space-y-3">
                  <input className="w-full bg-muted/50 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-careroute-blue"
                    placeholder="Guardian name" value={guardianName} onChange={e => setGuardianName(e.target.value)} />
                  <input className="w-full bg-muted/50 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-careroute-blue"
                    placeholder="+880XXXXXXXXXX" value={guardianPhone} onChange={e => setGuardianPhone(e.target.value)} />
                  <p className="text-xs text-muted-foreground">Your guardian receives WhatsApp/SMS via n8n automation</p>
                </div>
              )}
            </div>

            {/* Find Route */}
            <button onClick={handleFindRoute} disabled={!origin || !destination || loading}
              className="w-full py-4 rounded-2xl font-semibold text-foreground bg-gradient-to-r from-careroute-blue to-blue-600 hover:from-blue-700 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-careroute-blue/20">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-foreground/30 border-t-foreground rounded-full animate-spin" />
                  Agent analyzing Dhaka routes...
                </span>
              ) : '🤖 Find Safe Route'}
            </button>
          </motion.div>
        )}

        {step === 'routes' && (
          <motion.div key="routes" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
            <button onClick={() => setStep('home')} className="flex items-center gap-1 text-sm text-muted-foreground mb-4 hover:text-foreground transition">
              <ChevronLeft className="w-4 h-4" /> Back
            </button>

            <div className="glass p-4 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <Bot className="w-5 h-5 text-safe" />
                <span className="text-sm font-medium text-safe">✅ Agent found {routes.length} routes</span>
              </div>
              <p className="text-xs text-muted-foreground mb-2">{agentInsight}</p>
              <p className="text-xs text-accent">{origin} → {destination}</p>
            </div>

            <div className="space-y-4">
              {routes.map((route: any, i: number) => (
                <motion.div key={route.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                  className={`border rounded-2xl p-4 ${routeBorder(route.type)}`}>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium px-2 py-1 rounded-full bg-muted/50">{route.badge}</span>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${scoreBg(route.safety_score)} ${scoreColor(route.safety_score)}`}>
                      {route.safety_score}
                    </div>
                  </div>
                  <p className="text-sm font-medium mb-1">via {route.via}</p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
                    <Clock className="w-3 h-3" /> {route.time}
                  </div>
                  <p className="text-xs text-muted-foreground mb-3">{route.reason}</p>
                  <div className="flex gap-2">
                    <button onClick={() => handleSelectRoute(route)} disabled={loading}
                      className="flex-1 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-careroute-blue to-blue-600 text-foreground hover:from-blue-700 hover:to-blue-500 disabled:opacity-50 transition">
                      {loading ? 'Starting...' : 'Select This Route'}
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {step === 'active' && (
          <motion.div key="active" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
            {/* Status Bar */}
            <div className="flex items-center justify-between mb-4 p-3 glass">
              <div className="flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-safe" />
                </span>
                <span className="text-xs text-safe">Agent Monitoring Active</span>
              </div>
              <span className="text-sm font-mono text-muted-foreground">{formatTime(timer)}</span>
            </div>

            {/* Map Placeholder */}
            <div className="h-48 rounded-2xl bg-gradient-to-br from-blue-900/20 to-green-900/20 border border-blue-500/20 flex flex-col items-center justify-center mb-4">
              <Map className="w-8 h-8 text-accent/50 mb-2" />
              <p className="text-xs text-muted-foreground">{origin} → {destination}</p>
              <div className="mt-3 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-safe" />
                <div className="w-20 h-0.5 bg-gradient-to-r from-safe to-accent" />
                <div className="w-3 h-3 rounded-full bg-accent animate-pulse" />
                <div className="w-20 h-0.5 bg-muted" />
                <div className="w-3 h-3 rounded-full bg-muted" />
              </div>
            </div>

            {/* Trip Details */}
            <div className="glass p-4 mb-4">
              <p className="text-sm mb-1">📍 {origin} → 🎯 {destination}</p>
              <p className="text-xs text-muted-foreground">Via: {selectedRoute?.via}</p>
              <div className="flex items-center gap-3 mt-2">
                <span className={`text-xs px-2 py-0.5 rounded-full ${scoreBg(selectedRoute?.safety_score)} ${scoreColor(selectedRoute?.safety_score)}`}>
                  Safety: {selectedRoute?.safety_score}
                </span>
                {guardianName && <span className="text-xs text-safe">👤 {guardianName} ✅</span>}
              </div>
            </div>

            {/* Alert Log */}
            {alertsSent.length > 0 && (
              <div className="glass p-3 mb-4 max-h-32 overflow-y-auto">
                <p className="text-xs font-medium text-muted-foreground mb-2">Agent Activity</p>
                {alertsSent.map((a, i) => (
                  <p key={i} className="text-xs text-muted-foreground mb-1">{a}</p>
                ))}
              </div>
            )}

            {/* Arrived */}
            <button onClick={handleArrived}
              className="w-full py-4 rounded-2xl font-semibold bg-gradient-to-r from-green-600 to-emerald-500 text-foreground hover:from-green-700 hover:to-emerald-600 transition-all shadow-lg shadow-green-500/20 mb-4">
              ✅ I've Arrived Safely
            </button>

            <SOSButton onSOS={handleSOS} />
          </motion.div>
        )}

        {step === 'arrived' && (
          <motion.div key="arrived" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
            {/* Confetti */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
              {Array.from({ length: 20 }).map((_, i) => (
                <div key={i} className="absolute w-3 h-3 rounded-full" style={{
                  left: `${Math.random() * 100}%`,
                  top: '100%',
                  backgroundColor: ['#10B981', '#3B82F6', '#F97316', '#8B5CF6', '#EF4444'][i % 5],
                  animation: `float-up ${2 + Math.random() * 2}s ease-out ${Math.random() * 0.5}s forwards`
                }} />
              ))}
            </div>

            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200 }}>
              <div className="w-24 h-24 rounded-full bg-safe/20 flex items-center justify-center mx-auto mb-6">
                <Check className="w-12 h-12 text-safe" />
              </div>
            </motion.div>
            <h2 className="text-2xl font-bold mb-2">নিরাপদে পৌঁছেছেন!</h2>
            <p className="text-muted-foreground mb-6">You arrived safely!</p>

            <div className="glass p-4 mb-6 text-left">
              <p className="text-sm mb-1">📍 {origin} → 🎯 {destination}</p>
              <p className="text-xs text-muted-foreground">Duration: {formatTime(timer)}</p>
              <p className="text-xs text-muted-foreground">Via: {selectedRoute?.via}</p>
              {guardianName && <p className="text-xs text-safe mt-1">👤 {guardianName} notified ✅</p>}
            </div>

            <button onClick={resetTrip}
              className="w-full py-3 rounded-2xl font-medium bg-gradient-to-r from-careroute-blue to-blue-600 text-foreground hover:from-blue-700 hover:to-blue-500 transition">
              🔄 Start New Trip
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default AgentDashboard
