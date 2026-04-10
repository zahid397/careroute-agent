import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mic, MicOff, X } from 'lucide-react'
import { useVoice } from '@/hooks/useVoice'
import { askAI } from '@/lib/groq'

const COMMANDS = ['flood', 'air', 'safe areas', 'tips', 'help']

const VoiceButton = () => {
  const { listening, transcript, startListening, speak } = useVoice()
  const [open, setOpen] = useState(false)
  const [response, setResponse] = useState('')
  const [processing, setProcessing] = useState(false)

  const processCommand = useCallback(async (text: string) => {
    if (!text) return
    setProcessing(true)
    try {
      const res = await askAI(text, 'DhakaSafe voice assistant. Keep answers brief.')
      setResponse(res)
      speak(res)
    } catch {
      setResponse('Unable to process. Stay safe.')
    }
    setProcessing(false)
  }, [speak])

  useEffect(() => {
    if (transcript && !processing && !response) {
      processCommand(transcript)
    }
  }, [transcript, processing, response, processCommand])

  const handleVoice = () => {
    if (!open) { setOpen(true); return }
    startListening()
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div key="voice-panel" initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-20 right-4 left-4 z-50 glass p-4 max-w-sm ml-auto">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium">🎤 Voice Assistant</span>
              <button onClick={() => { setOpen(false); setResponse('') }} className="p-1">
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>

            <div className="flex flex-wrap gap-1 mb-3">
              {COMMANDS.map(c => (
                <button key={c} onClick={() => processCommand(c)}
                  className="text-xs px-2 py-1 rounded-full bg-muted/50 text-muted-foreground hover:bg-muted transition">
                  {c}
                </button>
              ))}
            </div>

            {transcript && <p className="text-xs text-accent mb-2">"{transcript}"</p>}
            {processing && <p className="text-xs text-muted-foreground animate-pulse">Processing...</p>}
            {response && <p className="text-xs text-muted-foreground bg-muted/30 p-2 rounded-lg">{response}</p>}
          </motion.div>
        )}
      </AnimatePresence>

      <button onClick={handleVoice}
        className={`fixed bottom-6 right-4 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all ${
          listening ? 'bg-danger animate-pulse' : 'bg-gradient-to-br from-dhakasafe-blue to-dhakasafe-purple'
        }`}>
        {listening ? <MicOff className="w-6 h-6 text-foreground" /> : <Mic className="w-6 h-6 text-foreground" />}
      </button>
    </>
  )
}

export default VoiceButton
