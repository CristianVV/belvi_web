import React, { useState } from 'react'
import { MessageSquare, X } from 'lucide-react'
import { BelviaTerminal } from './BelviaTerminal'
import { cn } from '../../lib/utils'

export function BelviaWidget() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Chat Window */}
      <div
        className={cn(
          'fixed bottom-24 right-6 z-50 transition-all duration-300',
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        )}
      >
        <BelviaTerminal />
      </div>

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center',
          'shadow-xl shadow-belvi-peach/20 transition-all duration-300',
          isOpen
            ? 'bg-white/10 text-white rotate-0'
            : 'bg-belvi-peach text-black hover:scale-110'
        )}
        aria-label={isOpen ? 'Cerrar chat' : 'Abrir chat con BelvIA'}
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>

      {/* Floating Label (only when closed) */}
      {!isOpen && (
        <div className="fixed bottom-6 right-24 z-50 hidden md:block">
          <div className="liquid-glass px-4 py-2 rounded-full text-xs text-white/60 whitespace-nowrap">
            ¿Hablamos? Preguntad a BelvIA
          </div>
        </div>
      )}
    </>
  )
}
