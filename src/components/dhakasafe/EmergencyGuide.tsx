import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, MapPin, ChevronDown, CheckCircle2 } from 'lucide-react'

const EMERGENCY_CONTACTS = [
  { name: 'National Emergency', number: '999', icon: '🚨' },
  { name: 'Fire Service', number: '199', icon: '🚒' },
  { name: 'Ambulance', number: '199', icon: '🚑' },
  { name: 'BWDB Flood Info', number: '16163', icon: '🌊' },
  { name: 'Police', number: '999', icon: '👮' },
  { name: 'WhatsApp Support', number: '+8801787715005', icon: '💬' },
]

const SHELTERS = [
  { name: 'Dhaka University Gym', area: 'Shahbagh', capacity: '500+' },
  { name: 'BUET Auditorium', area: 'Palashi', capacity: '300+' },
  { name: 'Mirpur Stadium', area: 'Mirpur', capacity: '1000+' },
]

const CHECKLIST = [
  'Store 3 days of drinking water',
  'Charge all devices & power banks',
  'Keep important documents in waterproof bag',
  'Stock emergency food (dry/canned)',
  'Have first aid kit ready',
  'Know nearest shelter location',
  'Save emergency contacts offline',
  'Keep flashlight with extra batteries',
]

const EmergencyGuide = () => {
  const [checked, setChecked] = useState<boolean[]>(() => {
    const saved = localStorage.getItem('emergency-checklist')
    return saved ? JSON.parse(saved) : Array(CHECKLIST.length).fill(false)
  })
  const [openTip, setOpenTip] = useState<number | null>(null)

  const toggleCheck = (i: number) => {
    const next = [...checked]
    next[i] = !next[i]
    setChecked(next)
    localStorage.setItem('emergency-checklist', JSON.stringify(next))
  }

  const TIPS = [
    { q: 'What to do during flooding?', a: 'Move to higher ground immediately. Avoid walking through flowing water. Turn off electrical appliances. Call 999 for emergency.' },
    { q: 'How to purify water?', a: 'Boil water for at least 1 minute. Use water purification tablets. Filter through clean cloth first.' },
    { q: 'First aid for injuries?', a: 'Apply pressure to stop bleeding. Clean wounds with clean water. Seek medical help if severe.' },
  ]

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {/* Emergency Contacts */}
      <div className="glass p-6">
        <h3 className="text-lg font-semibold mb-4">📞 Emergency Contacts</h3>
        <div className="grid grid-cols-2 gap-3">
          {EMERGENCY_CONTACTS.map(c => (
            <a key={c.number + c.name} href={`tel:${c.number}`}
              className="flex items-center gap-2 p-3 bg-muted/30 rounded-xl hover:bg-muted/50 transition">
              <span className="text-lg">{c.icon}</span>
              <div>
                <p className="text-xs font-medium">{c.name}</p>
                <p className="text-xs text-accent">{c.number}</p>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Shelters */}
      <div className="glass p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-safe" /> Shelter Locations
        </h3>
        <div className="space-y-3">
          {SHELTERS.map(s => (
            <div key={s.name} className="p-3 bg-muted/20 rounded-xl border border-border/50">
              <p className="text-sm font-medium">{s.name}</p>
              <p className="text-xs text-muted-foreground">{s.area} · Capacity: {s.capacity}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Checklist */}
      <div className="glass p-6">
        <h3 className="text-lg font-semibold mb-4">✅ Emergency Checklist</h3>
        <p className="text-xs text-muted-foreground mb-3">{checked.filter(Boolean).length}/{CHECKLIST.length} completed</p>
        <div className="space-y-2">
          {CHECKLIST.map((item, i) => (
            <button key={i} onClick={() => toggleCheck(i)}
              className={`w-full flex items-center gap-3 p-2 rounded-lg text-left transition ${checked[i] ? 'bg-green-500/10' : 'bg-muted/20 hover:bg-muted/40'}`}>
              <CheckCircle2 className={`w-4 h-4 flex-shrink-0 ${checked[i] ? 'text-safe' : 'text-muted-foreground'}`} />
              <span className={`text-sm ${checked[i] ? 'line-through text-muted-foreground' : ''}`}>{item}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tips */}
      <div className="glass p-6">
        <h3 className="text-lg font-semibold mb-4">💡 Safety Tips</h3>
        <div className="space-y-2">
          {TIPS.map((tip, i) => (
            <div key={i} className="border border-border/50 rounded-xl overflow-hidden">
              <button onClick={() => setOpenTip(openTip === i ? null : i)}
                className="w-full flex items-center justify-between p-3 hover:bg-muted/30 transition">
                <span className="text-sm text-left">{tip.q}</span>
                <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${openTip === i ? 'rotate-180' : ''}`} />
              </button>
              {openTip === i && (
                <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} className="px-3 pb-3">
                  <p className="text-xs text-muted-foreground">{tip.a}</p>
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default EmergencyGuide
