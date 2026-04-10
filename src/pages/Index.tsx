import { useState } from 'react'
import LoginPage from './LoginPage'
import { useAuth } from '@/hooks/useAuth'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '@/components/shared/Navbar'
import AlertBanner from '@/components/shared/AlertBanner'
import HeroStats from '@/components/shared/HeroStats'
import Footer from '@/components/shared/Footer'
import VoiceButton from '@/components/shared/VoiceButton'
import ChatHelper from '@/components/shared/ChatHelper'
import AgentDashboard from '@/components/careroute/AgentDashboard'
import FloodRiskMap from '@/components/dhakasafe/FloodRiskMap'
import WeatherPanel from '@/components/dhakasafe/WeatherPanel'
import AirQualityPanel from '@/components/dhakasafe/AirQualityPanel'
import AIBriefing from '@/components/dhakasafe/AIBriefing'
import CommunityReports from '@/components/dhakasafe/CommunityReports'
import EmergencyGuide from '@/components/dhakasafe/EmergencyGuide'
import { useWeather } from '@/hooks/useWeather'
import { useAirQuality } from '@/hooks/useAirQuality'
import { calculateFloodRisk, type FloodRisk } from '@/lib/floodLogic'
import type { Lang } from '@/lib/i18n'

type AppMode = 'careroute' | 'dhakasafe'

const DhakaSafeTabs = ({ weather, aqi, floodRisk, weatherLoading, aqiLoading }: any) => {
  const [tab, setTab] = useState('map')
  const tabs = [
    { id: 'map', label: '🗺️ Map' },
    { id: 'weather', label: '🌤️ Weather' },
    { id: 'air', label: '🌬️ Air' },
    { id: 'ai', label: '🧠 AI Brief' },
    { id: 'community', label: '💬 Reports' },
    { id: 'emergency', label: '🆘 Emergency' },
  ]

  return (
    <div className="max-w-2xl mx-auto px-4">
      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto pb-2 mb-6 scrollbar-none">
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition ${
              tab === t.id ? 'bg-dhakasafe-blue text-foreground' : 'bg-muted/30 text-muted-foreground hover:bg-muted/50'
            }`}>
            {t.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
          {tab === 'map' && <FloodRiskMap />}
          {tab === 'weather' && <WeatherPanel weather={weather} loading={weatherLoading} />}
          {tab === 'air' && <AirQualityPanel aqi={aqi} loading={aqiLoading} />}
          {tab === 'ai' && <AIBriefing weather={weather} aqi={aqi} floodRisk={floodRisk} />}
          {tab === 'community' && <CommunityReports />}
          {tab === 'emergency' && <EmergencyGuide />}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

const Index = () => {
  const [mode, setMode] = useState<AppMode>('careroute')
  const [lang, setLang] = useState<Lang>('en')
  const [showLogin, setShowLogin] = useState(false)
  const { user, loading: authLoading } = useAuth()
  const { weather, loading: weatherLoading } = useWeather()
  const { aqi, loading: aqiLoading } = useAirQuality()
  const floodRisk: FloodRisk = calculateFloodRisk(weather)

  if (showLogin && !user) {
    return <LoginPage onSuccess={() => setShowLogin(false)} />
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar mode={mode} setMode={setMode} lang={lang} setLang={setLang} floodRisk={floodRisk} onLoginClick={() => setShowLogin(true)} />
      <AlertBanner floodRisk={floodRisk} />

      <main className="py-6">
        <div className="max-w-2xl mx-auto px-4">
          <HeroStats mode={mode} aqi={aqi} floodRisk={floodRisk} />
        </div>

        <AnimatePresence mode="wait">
          {mode === 'careroute' ? (
            <motion.div key="careroute" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.35 }}>
              <AgentDashboard />
            </motion.div>
          ) : (
            <motion.div key="dhakasafe" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.35 }}>
              <DhakaSafeTabs weather={weather} aqi={aqi} floodRisk={floodRisk} weatherLoading={weatherLoading} aqiLoading={aqiLoading} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {mode === 'dhakasafe' && <VoiceButton />}
      <ChatHelper />
      <Footer />
    </div>
  )
}

export default Index
