import { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageSquare, ThumbsUp, Plus, AlertTriangle } from 'lucide-react'
import { useCommunityReports } from '@/hooks/useCommunityReports'
import { useToast } from '@/hooks/use-toast'

const TYPES = ['Flooding', 'Waterlogging', 'Road Damage', 'Power Outage', 'Traffic', 'Crime', 'Other']
const AREAS = ['Demra', 'Rayer Bazar', 'Wari', 'Mirpur', 'Motijheel', 'Gulshan', 'Uttara', 'Dhanmondi', 'Old Dhaka', 'Mohammadpur']
const SEVERITIES = ['low', 'medium', 'high', 'critical']

const CommunityReports = () => {
  const { toast } = useToast()
  const { reports, loading, addReport, vote } = useCommunityReports()
  const [showForm, setShowForm] = useState(false)
  const [filter, setFilter] = useState('all')
  const [form, setForm] = useState({ type: 'Flooding', area: 'Demra', description: '', severity: 'medium' })

  const handleSubmit = async () => {
    if (!form.description.trim()) return
    await addReport(form)
    toast({ title: '✅ Report submitted', description: 'Thank you for keeping Dhaka safe!' })
    setForm({ type: 'Flooding', area: 'Demra', description: '', severity: 'medium' })
    setShowForm(false)
  }

  const severityColor = (s: string) => {
    if (s === 'critical') return 'text-danger bg-red-500/10'
    if (s === 'high') return 'text-careroute-coral bg-orange-500/10'
    if (s === 'medium') return 'text-warning bg-yellow-500/10'
    return 'text-safe bg-green-500/10'
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-dhakasafe-blue" /> Community Reports
        </h3>
        <button onClick={() => setShowForm(!showForm)} className="p-2 rounded-lg bg-dhakasafe-blue/20 text-dhakasafe-blue hover:bg-dhakasafe-blue/30 transition">
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {showForm && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mb-4 space-y-3 p-3 bg-muted/30 rounded-xl">
          <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}
            className="w-full bg-muted/50 border border-border rounded-lg px-3 py-2 text-sm text-foreground">
            {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <select value={form.area} onChange={e => setForm({ ...form, area: e.target.value })}
            className="w-full bg-muted/50 border border-border rounded-lg px-3 py-2 text-sm text-foreground">
            {AREAS.map(a => <option key={a} value={a}>{a}</option>)}
          </select>
          <select value={form.severity} onChange={e => setForm({ ...form, severity: e.target.value })}
            className="w-full bg-muted/50 border border-border rounded-lg px-3 py-2 text-sm text-foreground">
            {SEVERITIES.map(s => <option key={s} value={s}>{s.toUpperCase()}</option>)}
          </select>
          <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
            placeholder="Describe the situation..." rows={2}
            className="w-full bg-muted/50 border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground resize-none" />
          <button onClick={handleSubmit} className="w-full py-2 rounded-lg bg-dhakasafe-blue text-foreground text-sm font-medium hover:opacity-90 transition">
            Submit Report
          </button>
        </motion.div>
      )}

      {/* Filter */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
        {['all', ...TYPES.slice(0, 4)].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded-full text-xs whitespace-nowrap transition ${filter === f ? 'bg-dhakasafe-blue text-foreground' : 'bg-muted/50 text-muted-foreground hover:bg-muted'}`}>
            {f === 'all' ? 'All' : f}
          </button>
        ))}
      </div>

      {/* Reports */}
      <div className="space-y-3 max-h-64 overflow-y-auto">
        {loading ? (
          <div className="text-center text-sm text-muted-foreground py-4">Loading reports...</div>
        ) : reports.filter(r => filter === 'all' || r.type === filter).length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">No reports yet. Be the first!</p>
        ) : reports.filter(r => filter === 'all' || r.type === filter).map(report => (
          <div key={report.id} className="p-3 bg-muted/20 rounded-xl border border-border/50">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-3 h-3 text-warning" />
                <span className="text-xs font-medium">{report.type}</span>
                <span className={`text-xs px-1.5 py-0.5 rounded ${severityColor(report.severity)}`}>{report.severity}</span>
              </div>
              <button onClick={() => vote(report.id)} className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition">
                <ThumbsUp className="w-3 h-3" /> {report.votes}
              </button>
            </div>
            <p className="text-xs text-muted-foreground">{report.area} — {report.description}</p>
            <p className="text-xs text-muted-foreground/50 mt-1">{new Date(report.created_at).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default CommunityReports
