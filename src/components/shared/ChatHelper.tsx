import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Globe } from 'lucide-react'
import { supabase } from '@/integrations/supabase/client'

type Msg = { role: 'user' | 'assistant'; content: string }
type Lang = 'en' | 'bn'

const CHIPS: Record<Lang, string[]> = {
  en: ['What can you do?', 'Flood info', 'Safe routes', 'Emergency contacts', 'Air quality'],
  bn: ['তুমি কী করতে পারো?', 'বন্যার তথ্য', 'নিরাপদ রুট', 'জরুরি নম্বর', 'বায়ু মান'],
}

const ChatHelper = () => {
  const [open, setOpen] = useState(false)
  const [lang, setLang] = useState<Lang>('en')
  const [messages, setMessages] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, loading])

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return
    const userMsg: Msg = { role: 'user', content: text.trim() }
    const newMessages = [...messages, userMsg]
    setMessages(newMessages)
    setInput('')
    setLoading(true)

    try {
      const { data, error } = await supabase.functions.invoke('chat-helper', {
        body: { messages: newMessages },
      })
      if (error) throw error
      const reply = data?.reply || (lang === 'bn' ? 'দুঃখিত, সমস্যা হয়েছে।' : 'Sorry, something went wrong.')
      setMessages(prev => [...prev, { role: 'assistant', content: reply }])
    } catch (err) {
      console.warn('Chat error:', err)
      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: lang === 'bn' ? 'সংযোগ সমস্যা। আবার চেষ্টা করুন।' : 'Connection issue. Please try again.' },
      ])
    }
    setLoading(false)
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            key="chat-panel"
            initial={{ opacity: 0, y: 80, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 80, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-20 left-4 z-50 w-[calc(100vw-2rem)] max-w-sm rounded-2xl border border-white/10 bg-background/80 backdrop-blur-xl shadow-2xl flex flex-col"
            style={{ maxHeight: '70vh' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <span className="text-sm font-semibold">🤖 AI Helper</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setLang(l => (l === 'en' ? 'bn' : 'en'))}
                  className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-muted/40 hover:bg-muted/60 transition text-muted-foreground"
                >
                  <Globe className="w-3 h-3" />
                  {lang === 'en' ? 'বাং' : 'EN'}
                </button>
                <button onClick={() => setOpen(false)} className="p-1 text-muted-foreground hover:text-foreground">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-3 py-3 space-y-2" style={{ minHeight: 120 }}>
              {messages.length === 0 && (
                <p className="text-xs text-muted-foreground text-center py-4">
                  {lang === 'en' ? 'Ask me anything about Dhaka safety!' : 'ঢাকার নিরাপত্তা নিয়ে যেকোনো প্রশ্ন করুন!'}
                </p>
              )}
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[80%] text-xs px-3 py-2 rounded-xl ${
                      m.role === 'user'
                        ? 'bg-primary/20 text-foreground rounded-br-sm'
                        : 'bg-muted/30 text-foreground rounded-bl-sm'
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-muted/30 text-xs px-3 py-2 rounded-xl rounded-bl-sm text-muted-foreground animate-pulse">
                    {lang === 'en' ? 'Thinking...' : 'ভাবছি...'}
                  </div>
                </div>
              )}
            </div>

            {/* Quick chips */}
            {messages.length === 0 && (
              <div className="px-3 pb-2 flex flex-wrap gap-1">
                {CHIPS[lang].map(c => (
                  <button
                    key={c}
                    onClick={() => sendMessage(c)}
                    className="text-[10px] px-2 py-1 rounded-full bg-muted/40 text-muted-foreground hover:bg-muted/60 transition"
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="flex items-center gap-2 px-3 py-2 border-t border-white/10">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
                placeholder={lang === 'en' ? 'Type a message...' : 'মেসেজ লিখুন...'}
                className="flex-1 bg-muted/20 text-xs px-3 py-2 rounded-xl outline-none placeholder:text-muted-foreground"
              />
              <button
                onClick={() => sendMessage(input)}
                disabled={!input.trim() || loading}
                className="p-2 rounded-xl bg-primary/20 text-primary hover:bg-primary/30 transition disabled:opacity-40"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB */}
      <button
        onClick={() => setOpen(o => !o)}
        className="fixed bottom-6 left-4 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg bg-gradient-to-br from-primary to-accent transition-all hover:scale-105"
      >
        {open ? <X className="w-6 h-6 text-primary-foreground" /> : <MessageCircle className="w-6 h-6 text-primary-foreground" />}
      </button>
    </>
  )
}

export default ChatHelper
