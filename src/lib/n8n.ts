const N8N_URL = import.meta.env.VITE_N8N_WEBHOOK_URL ||
  'https://zahid398.app.n8n.cloud/webhook/careroute-alerts'

export interface AlertPayload {
  type: 'trip_start' | 'sos' | 'arrived' | 'update'
  userName: string
  guardianName: string
  guardianPhone: string
  origin: string
  destination: string
  routeChoice?: string
  safetyScore?: number
  timestamp: string
  app: string
}

const MESSAGES = {
  trip_start: (p: AlertPayload) =>
    `🛡️ *CareRoute Agent Alert*\n\nHello ${p.guardianName},\n\n${p.userName} has started a trip:\n📍 From: ${p.origin}\n🎯 To: ${p.destination}\n🗺️ Route: ${p.routeChoice || 'Agent recommended'}\n🔒 Safety Score: ${p.safetyScore || 85}/100\n\nAgent is actively monitoring their journey.\n\n_CareRoute by Lovebele AI — Impact Dhaka 2026_`,

  sos: (p: AlertPayload) =>
    `🚨 *EMERGENCY SOS ALERT*\n\n${p.userName} needs immediate help!\n\n📍 Last known: ${p.origin} → ${p.destination}\n⏰ Time: ${new Date().toLocaleTimeString('en-BD')}\n\n🆘 Please contact them NOW and alert local authorities if needed.\n\n_CareRoute Emergency System — Lovebele AI_`,

  arrived: (p: AlertPayload) =>
    `✅ *Safe Arrival Confirmed*\n\nHello ${p.guardianName},\n\n${p.userName} has arrived safely at ${p.destination}.\n\nJourney complete. Thank you for being their guardian. 🙏\n\n_CareRoute by Lovebele AI_`,

  update: (p: AlertPayload) =>
    `📍 *Trip Update*\n\n${p.userName} is on their way to ${p.destination}.\nStatus: All safe. Agent monitoring active.\n\n_CareRoute Auto-Update_`
}

export const sendGuardianAlert = async (
  payload: Omit<AlertPayload, 'timestamp' | 'app'>
) => {
  const fullPayload: AlertPayload = {
    ...payload,
    timestamp: new Date().toISOString(),
    app: 'CareRoute by Lovebele AI — Impact Dhaka 2026'
  }

  const message = MESSAGES[payload.type](fullPayload)

  try {
    const { supabase } = await import('./supabase')
    await supabase.from('guardian_alerts').insert({
      alert_type: payload.type,
      message,
      guardian_name: payload.guardianName,
      guardian_phone: payload.guardianPhone,
      status: 'sending'
    })
  } catch (e) {
    console.warn('Supabase alert log failed:', e)
  }

  try {
    const res = await fetch(N8N_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        ...fullPayload,
        message,
        whatsapp_message: message,
        email_subject: `CareRoute Alert: ${payload.type.replace('_', ' ').toUpperCase()}`,
        email_body: message
      })
    })
    console.log('n8n response:', res.status)
    return { success: res.ok, message }
  } catch (err) {
    console.warn('n8n webhook failed (demo mode):', err)
    return { success: false, message }
  }
}
