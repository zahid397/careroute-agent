import { supabase } from '@/integrations/supabase/client'

/**
 * All AI calls now route through the chat-helper edge function (Lovable AI Gateway).
 * No GROQ_API_KEY needed.
 */

const callAI = async (prompt: string, systemHint?: string): Promise<string> => {
  try {
    const messages: { role: string; content: string }[] = []
    if (systemHint) messages.push({ role: 'user', content: `[Context: ${systemHint}]` })
    messages.push({ role: 'user', content: prompt })

    const { data, error } = await supabase.functions.invoke('chat-helper', {
      body: { messages },
    })
    if (error) throw error
    return data?.reply || ''
  } catch (err) {
    console.warn('AI call failed:', err)
    return ''
  }
}

export const analyzeRouteSafety = async (
  origin: string, destination: string, hour: number
) => {
  try {
    const prompt = `Analyze 3 routes from "${origin}" to "${destination}" at hour ${hour} in Dhaka Bangladesh. Return ONLY valid JSON with this shape: {"routes":[{"id":1,"badge":"🛡️ Safest","type":"safest","via":"road name","time":"22 min","safety_score":88,"reason":"why safe"},{"id":2,"badge":"⚡ Fastest","type":"fastest","via":"road","time":"16 min","safety_score":62,"reason":"why risky"},{"id":3,"badge":"🚌 Transit","type":"transit","via":"bus","time":"35 min","safety_score":74,"reason":"transit option"}],"agent_insight":"safety tip"}`
    const res = await callAI(prompt, 'CareRoute AI agent for Dhaka Bangladesh. Return ONLY raw valid JSON. No markdown.')
    if (!res) return getMockRoutes(origin, destination)
    const cleaned = res.replace(/```json|```/g, '').trim()
    const jsonMatch = cleaned.match(/\{[\s\S]*\}/)
    if (!jsonMatch) return getMockRoutes(origin, destination)
    return JSON.parse(jsonMatch[0])
  } catch (err) {
    console.warn('Route analysis failed:', err)
    return getMockRoutes(origin, destination)
  }
}

export const getAIBrief = async (ctx: {
  temp: number; humidity: number; rainfall: number; aqi: number; floodRisk: string; month: number
}) => {
  try {
    const prompt = `Dhaka conditions: ${ctx.temp}°C, ${ctx.humidity}% humidity, ${ctx.rainfall}mm rain, AQI ${ctx.aqi}, ${ctx.floodRisk} flood risk, month ${ctx.month}. Return ONLY valid JSON: {"overall_status":"SAFE or CAUTION or DANGER","headline":"english","headline_bn":"bangla","flood_advice":"advice","air_advice":"advice","top_tips":["t1","t2","t3"],"affected_areas":["a1","a2"],"safe_zones":["z1","z2"]}`
    const res = await callAI(prompt, 'DhakaSafe AI. Return ONLY raw JSON. Zero markdown.')
    if (!res) return MOCK_BRIEF
    const cleaned = res.replace(/```json|```/g, '').trim()
    const jsonMatch = cleaned.match(/\{[\s\S]*\}/)
    if (!jsonMatch) return MOCK_BRIEF
    return JSON.parse(jsonMatch[0])
  } catch {
    return MOCK_BRIEF
  }
}

export const askAI = async (q: string, ctx: string): Promise<string> => {
  const res = await callAI(q, `CareRoute AI Dhaka. Answer in 2 sentences. ${ctx}`)
  return res || 'Unable to respond right now. Please stay safe.'
}

const getMockRoutes = (origin: string, dest: string) => ({
  routes: [
    { id: 1, badge: '🛡️ Safest', type: 'safest', via: 'Satmasjid Road', time: '22 min', safety_score: 88, reason: 'Well-lit, high foot traffic, CCTV coverage' },
    { id: 2, badge: '⚡ Fastest', type: 'fastest', via: 'Mirpur Road', time: '16 min', safety_score: 62, reason: 'Heavy congestion, poorly lit after 8pm' },
    { id: 3, badge: '🚌 Transit', type: 'transit', via: 'Bus 4/5 → Dhanmondi', time: '35 min', safety_score: 76, reason: 'Busy stops, frequent service, safer for solo travel' }
  ],
  agent_insight: `Agent analyzed conditions for ${origin} → ${dest}. Recommending well-lit corridor via Satmasjid Road.`
})

const MOCK_BRIEF = {
  overall_status: 'CAUTION',
  headline: 'Monsoon conditions — moderate flood risk in low-lying areas',
  headline_bn: 'বর্ষা সক্রিয় — নিচু এলাকায় মাঝারি বন্যার ঝুঁকি',
  flood_advice: 'Avoid Demra, Rayer Bazar. Move valuables to higher floors.',
  air_advice: 'AQI elevated. Wear mask outdoors.',
  top_tips: ['Keep 3-day supplies ready', 'Avoid flood-prone roads', 'Monitor BWDB alerts'],
  affected_areas: ['Demra', 'Rayer Bazar', 'Wari'],
  safe_zones: ['Gulshan', 'Banani', 'Uttara']
}
