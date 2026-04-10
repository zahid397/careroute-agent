import { Shield, Heart, ExternalLink } from 'lucide-react'
import { shareWhatsApp } from '@/lib/share'

const Footer = () => {
  return (
    <footer className="border-t border-border/30 mt-12 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-5 h-5 text-accent" />
              <span className="font-bold text-sm">CareRoute by team believer</span>
            </div>
            <p className="text-xs text-muted-foreground">AI-powered urban mobility & safety agent for Dhaka commuters</p>
          </div>

          <div>
            <p className="text-xs font-medium mb-2">Built for</p>
            <p className="text-xs text-muted-foreground">Impact Dhaka 2026 — Cognisor AI Hackathon</p>
            <p className="text-xs text-muted-foreground">Track: Vibe Coding — AI Agents + Urban Mobility</p>
          </div>

          <div>
            <p className="text-xs font-medium mb-2">Powered by</p>
            <p className="text-xs text-muted-foreground">n8n × Supabase × Groq</p>
            <button onClick={() => shareWhatsApp('Check out CareRoute — AI safety agent for Dhaka! 🛡️')}
              className="mt-2 flex items-center gap-1 text-xs text-safe hover:text-safe/80 transition">
              <ExternalLink className="w-3 h-3" /> Share on WhatsApp
            </button>
          </div>
        </div>

        <div className="text-center pt-4 border-t border-border/20">
          <p className="text-xs text-muted-foreground flex items-center justify-center gap-1">
            Made with <Heart className="w-3 h-3 text-danger" /> by zahid
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
