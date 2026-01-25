import React, { useState, useEffect, useRef } from 'react'
import { Send } from 'lucide-react'
import { getBelviaResponse } from '../../lib/ai'
import { cn } from '../../lib/utils'

interface Message {
  role: 'user' | 'model'
  text: string
}

interface BelviaTerminalProps {
  className?: string
}

export function BelviaTerminal({ className }: BelviaTerminalProps) {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Sistemas BelvIA optimizados. ¿Cómo podemos escalar vuestra marca hoy?' },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMsg = input.trim()
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }])
    setInput('')
    setIsLoading(true)

    try {
      const response = await getBelviaResponse(userMsg, messages)
      setMessages((prev) => [...prev, { role: 'model', text: response }])
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { role: 'model', text: 'Error de conexión. Intentadlo de nuevo.' },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div
      className={cn(
        'liquid-glass rounded-3xl overflow-hidden shadow-2xl animate-soft-float max-w-sm w-full',
        className
      )}
    >
      {/* Terminal Header */}
      <div className="bg-white/[0.02] p-4 flex justify-between items-center border-b border-white/[0.05]">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
          <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
          <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
        </div>
        <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-white/30">
          BelvIA Engine v4.0
        </span>
      </div>

      {/* Messages */}
      <div className="h-60 overflow-y-auto p-5 space-y-4 font-sans text-xs scrollbar-hide">
        {messages.map((m, i) => (
          <div key={i} className={cn('flex', m.role === 'user' ? 'justify-end' : 'justify-start')}>
            <div
              className={cn(
                'max-w-[85%] p-3 rounded-2xl',
                m.role === 'user'
                  ? 'bg-belvi-peach text-black font-medium'
                  : 'bg-white/5 text-white/80 border border-white/5'
              )}
            >
              {m.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="text-belvi-peach/60 animate-pulse font-mono text-[10px]">
            _Sincronizando...
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-black/20 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Escribe un objetivo..."
          className="flex-1 bg-transparent border-none text-xs text-white placeholder:text-white/20 focus:outline-none"
        />
        <button
          onClick={handleSend}
          disabled={isLoading || !input.trim()}
          className="text-belvi-peach/80 hover:text-belvi-peach transition-colors disabled:opacity-50"
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  )
}
