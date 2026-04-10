import { motion } from 'framer-motion'
import { Shield, Clock, LogIn, LogOut, User } from 'lucide-react'
import type { FloodRisk } from '@/lib/floodLogic'
import type { Lang } from '@/lib/i18n'
import { useAuth } from '@/hooks/useAuth'

type AppMode = 'careroute' | 'dhakasafe'

interface NavbarProps {
  mode: AppMode
  setMode: (m: AppMode) => void
  lang: Lang
  setLang: (l: Lang) => void
  floodRisk: FloodRisk
  onLoginClick?: () => void
}

const Navbar = ({ mode, setMode, lang, setLang, floodRisk, onLoginClick }: NavbarProps) => {
  const { user, signOut } = useAuth()
  const now = new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Dhaka', hour: '2-digit', minute: '2-digit' })

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
      <div className="max-w-5xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-accent" />
            <span className="hidden sm:inline font-bold text-sm bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent">
              CareRoute
            </span>
          </div>

          {/* Mode Switcher */}
          <div className="flex bg-muted/50 rounded-xl p-1 relative">
            <button onClick={() => setMode('careroute')}
              className={`relative z-10 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${mode === 'careroute' ? 'text-foreground' : 'text-muted-foreground'}`}>
              🛡️ <span className="hidden sm:inline">CareRoute</span>
            </button>
            <button onClick={() => setMode('dhakasafe')}
              className={`relative z-10 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${mode === 'dhakasafe' ? 'text-foreground' : 'text-muted-foreground'}`}>
              🌊 <span className="hidden sm:inline">DhakaSafe</span>
            </button>
            <motion.div layoutId="mode-indicator"
              className={`absolute top-1 bottom-1 rounded-lg ${mode === 'careroute' ? 'bg-careroute-blue' : 'bg-dhakasafe-blue'}`}
              style={{ left: mode === 'careroute' ? '4px' : '50%', width: 'calc(50% - 4px)' }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
          </div>

          {/* Right */}
          <div className="flex items-center gap-2">
            <button onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
              className="text-xs px-2 py-1 rounded-lg bg-muted/50 text-muted-foreground hover:text-foreground transition">
              {lang === 'en' ? 'বাং' : 'EN'}
            </button>
            <div className="hidden sm:flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="w-3 h-3" /> {now}
            </div>
            {floodRisk !== 'LOW' && (
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-danger" />
              </span>
            )}
            {user ? (
              <div className="flex items-center gap-1">
                {user.user_metadata?.avatar_url ? (
                  <img src={user.user_metadata.avatar_url} alt="" className="w-6 h-6 rounded-full" />
                ) : (
                  <User className="w-4 h-4 text-muted-foreground" />
                )}
                <button onClick={signOut} className="p-1 hover:bg-muted/50 rounded transition" title="Sign out">
                  <LogOut className="w-3.5 h-3.5 text-muted-foreground" />
                </button>
              </div>
            ) : (
              <button onClick={onLoginClick} className="p-1.5 rounded-lg bg-careroute-blue/20 text-accent hover:bg-careroute-blue/40 transition" title="Sign in">
                <LogIn className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
