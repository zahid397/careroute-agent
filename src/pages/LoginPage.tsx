import { useState } from 'react'
import { motion } from 'framer-motion'
import { Shield, LogIn, Mail, Lock, Eye, EyeOff } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { lovable } from '@/integrations/lovable/index'
import { useToast } from '@/hooks/use-toast'

interface LoginPageProps {
  onSuccess?: () => void
}

const LoginPage = ({ onSuccess }: LoginPageProps) => {
  const { toast } = useToast()
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleGoogleSignIn = async () => {
    setLoading(true)
    const result = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: window.location.origin,
    })
    if (result.error) {
      toast({ title: 'Sign-in failed', description: String(result.error), variant: 'destructive' })
      setLoading(false)
      return
    }
    if (result.redirected) return
    toast({ title: '✅ Signed in successfully!' })
    onSuccess?.()
    setLoading(false)
  }

  const handleEmailAuth = async () => {
    if (!email || !password) return
    setLoading(true)
    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
        toast({ title: '✅ Signed in!' })
      } else {
        const { error } = await supabase.auth.signUp({
          email, password,
          options: { emailRedirectTo: window.location.origin }
        })
        if (error) throw error
        toast({ title: '✅ Account created!', description: 'Check your email to confirm.' })
      }
      onSuccess?.()
    } catch (err: any) {
      toast({ title: 'Error', description: err.message, variant: 'destructive' })
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="p-3 rounded-2xl bg-gradient-to-br from-careroute-blue to-careroute-coral">
              <Shield className="w-8 h-8 text-foreground" />
            </div>
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent">
            CareRoute
          </h1>
          <p className="text-xs text-muted-foreground mt-1">by team believer</p>
          <p className="text-sm text-muted-foreground mt-2">
            {isLogin ? 'Sign in to track your trips safely' : 'Create your safety account'}
          </p>
        </div>

        {/* Google Sign In */}
        <button onClick={handleGoogleSignIn} disabled={loading}
          className="w-full py-3 rounded-2xl font-medium bg-foreground/10 border border-border hover:bg-foreground/20 transition flex items-center justify-center gap-3 mb-4 disabled:opacity-50">
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          {loading ? 'Signing in...' : 'Continue with Google'}
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-border" />
          <span className="text-xs text-muted-foreground">or</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* Email/Password */}
        <div className="space-y-3 mb-4">
          <div className="relative">
            <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full bg-muted/50 border border-border rounded-xl pl-10 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-careroute-blue" />
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full bg-muted/50 border border-border rounded-xl pl-10 pr-10 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-careroute-blue" />
            <button onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3">
              {showPassword ? <EyeOff className="w-4 h-4 text-muted-foreground" /> : <Eye className="w-4 h-4 text-muted-foreground" />}
            </button>
          </div>
        </div>

        <button onClick={handleEmailAuth} disabled={loading || !email || !password}
          className="w-full py-3 rounded-2xl font-medium bg-gradient-to-r from-careroute-blue to-blue-600 text-foreground hover:from-blue-700 hover:to-blue-500 disabled:opacity-50 transition mb-4">
          <LogIn className="w-4 h-4 inline mr-2" />
          {isLogin ? 'Sign In' : 'Create Account'}
        </button>

        <p className="text-center text-xs text-muted-foreground">
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <button onClick={() => setIsLogin(!isLogin)} className="text-accent hover:underline">
            {isLogin ? 'Sign Up' : 'Sign In'}
          </button>
        </p>

        {/* Skip */}
        <button onClick={onSuccess}
          className="w-full mt-6 py-2 text-xs text-muted-foreground hover:text-foreground transition">
          Skip for now →
        </button>
      </motion.div>
    </div>
  )
}

export default LoginPage
