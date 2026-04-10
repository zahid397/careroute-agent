import { useState } from 'react'
import { motion } from 'framer-motion'
import { Brain, Send, AlertTriangle, CheckCircle, MapPin, Lightbulb } from 'lucide-react'
import { getAIBrief, askAI } from '@/lib/groq'
import type { WeatherData } from '@/lib/weather'
import type { AQIData } from '@/lib/airquality'
import type { FloodRisk } from '@/lib/floodLogic'

interface AIBriefingProps {
  weather: WeatherData | null
  aqi: AQIData | null
  floodRisk: FloodRisk
}

const AIBriefing = ({ weather, aqi, floodRisk }: AIBriefingProps) => {
  const [brief, setBrief] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [askLoading, setAskLoading] = useState(false)

  const handleGetBrief = async () => {
    setLoading(true)
    const result = await getAIBrief({
      temp: weather?.temp || 30,
      humidity: weather?.humidity || 75,
      rainfall: weather?.rainfall || 10,
      aqi: aqi?.pm25 || 78,
      floodRisk,
      month: new Date().getMonth() + 1
    })
    setBrief(result)
    setLoading(false)
  }

  const handleAsk = async () => {
    if (!question.trim()) return
    setAskLoading(true)
    const ctx = `Weather: ${weather?.temp}°C, AQI: ${aqi?.pm25}, Flood: ${floodRisk}`
    const res = await askAI(question, ctx)
    setAnswer(res)
    setAskLoading(false)
  }

  const statusColor = (s: string) => {
    if (s === 'SAFE') return 'text-safe'
    if (s === 'CAUTION') return 'text-warning'
    return 'text-danger'
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-6">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Brain className="w-5 h-5 text-dhakasafe-purple" />
        AI Safety Brief
      </h3>

      {!brief ? (
        <button onClick={handleGetBrief} disabled={loading}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-dhakasafe-blue to-dhakasafe-purple text-foreground font-medium hover:opacity-90 disabled:opacity-50 transition">
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-foreground/30 border-t-foreground rounded-full animate-spin" />
              Analyzing...
            </span>
          ) : '🧠 Get AI Safety Brief'}
        </button>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            {brief.overall_status === 'SAFE' ? <CheckCircle className="w-5 h-5 text-safe" /> : <AlertTriangle className="w-5 h-5 text-warning" />}
            <span className={`font-bold ${statusColor(brief.overall_status)}`}>{brief.overall_status}</span>
          </div>

          <p className="text-sm">{brief.headline}</p>
          <p className="text-xs text-muted-foreground">{brief.headline_bn}</p>

          <div className="space-y-2">
            <p className="text-xs"><span className="text-dhakasafe-blue font-medium">🌊 Flood:</span> {brief.flood_advice}</p>
            <p className="text-xs"><span className="text-dhakasafe-purple font-medium">🌬️ Air:</span> {brief.air_advice}</p>
          </div>

          {brief.top_tips && (
            <div>
              <p className="text-xs font-medium flex items-center gap-1 mb-1"><Lightbulb className="w-3 h-3 text-warning" /> Tips</p>
              {brief.top_tips.map((tip: string, i: number) => (
                <p key={i} className="text-xs text-muted-foreground ml-4">• {tip}</p>
              ))}
            </div>
          )}

          {brief.affected_areas && (
            <div className="flex gap-4">
              <div>
                <p className="text-xs font-medium text-danger flex items-center gap-1"><MapPin className="w-3 h-3" /> Affected</p>
                {brief.affected_areas.map((a: string) => <p key={a} className="text-xs text-muted-foreground ml-4">{a}</p>)}
              </div>
              <div>
                <p className="text-xs font-medium text-safe flex items-center gap-1"><MapPin className="w-3 h-3" /> Safe</p>
                {brief.safe_zones?.map((z: string) => <p key={z} className="text-xs text-muted-foreground ml-4">{z}</p>)}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Ask AI */}
      <div className="mt-4 flex gap-2">
        <input className="flex-1 bg-muted/50 border border-border rounded-xl px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-dhakasafe-blue"
          placeholder="Ask AI about safety..." value={question} onChange={e => setQuestion(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleAsk()} />
        <button onClick={handleAsk} disabled={askLoading || !question}
          className="p-2 rounded-xl bg-dhakasafe-blue text-foreground hover:opacity-90 disabled:opacity-50 transition">
          <Send className="w-4 h-4" />
        </button>
      </div>
      {answer && <p className="text-xs text-muted-foreground mt-2 p-2 bg-muted/30 rounded-lg">{answer}</p>}
    </motion.div>
  )
}

export default AIBriefing
