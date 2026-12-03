'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { Lock, Delete, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { usePinLock } from '@/lib/lock/context'
import { useFirm } from '@/lib/firm/context'
import Image from 'next/image'

interface PinOverlayProps {
  onUnlock: (pin: string) => boolean
}

export function PinOverlay({ onUnlock }: PinOverlayProps) {
  const [pin, setPin] = useState('')
  const [error, setError] = useState(false)
  const [resetting, setResetting] = useState(false)
  const { clearLock } = usePinLock()
  const { email } = useFirm()

  const maskedEmail = React.useMemo(() => {
    if (!email) return '...'
    const [user, domain] = email.split('@')
    if (!domain) return user.slice(0, 3) + '***'
    if (user.length <= 2) return `${user[0]}*@${domain}`
    return `${user[0]}${'*'.repeat(Math.min(user.length - 2, 8))}${user[user.length - 1]}@${domain}`
  }, [email])

  const handleKey = useCallback((num: string) => {
    if (pin.length >= 4) return
    setError(false)
    setPin(prev => prev + num)
  }, [pin])

  const handleBackspace = useCallback(() => {
    setPin(prev => prev.slice(0, -1))
    setError(false)
  }, [])

  const handleSubmit = useCallback((manualPin?: string) => {
    const target = manualPin || pin
    if (onUnlock(target)) {
      setPin('')
    } else {
      setError(true)
      setPin('')
      // Haptic shake effect (visual)
      const el = document.getElementById('pin-card')
      el?.classList.add('animate-shake')
      setTimeout(() => el?.classList.remove('animate-shake'), 400)
    }
  }, [pin, onUnlock])

  // Auto-submit when 4 digits are entered
  useEffect(() => {
    if (pin.length === 4) {
      const timer = setTimeout(() => {
        handleSubmit()
      }, 150) // Tiny delay for visual feedback of the 4th dot
      return () => clearTimeout(timer)
    }
  }, [pin, handleSubmit])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '0' && e.key <= '9') {
        handleKey(e.key)
      } else if (e.key === 'Backspace') {
        handleBackspace()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleKey, handleBackspace])

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#F8FBFA] text-slate-900 overflow-hidden selection:bg-[#107B88] selection:text-white animate-in fade-in">
      {/* Visual Context */}
      <div className="absolute top-6 left-6 hidden lg:flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center overflow-hidden shadow-sm">
          <Image src="/icons/icon-512.png" alt="Logo" width={28} height={28} className="object-cover" />
        </div>
        <span className="text-lg font-bold tracking-wider text-slate-900 uppercase font-brand">ChitVault</span>
      </div>

      <div id="pin-card" className={cn(
        "w-full max-w-[340px] p-6 rounded-2xl bg-white border border-slate-200 shadow-lg flex flex-col items-center relative transition-colors animate-in zoom-in-95",
        error ? "border-rose-300" : ""
      )}>
        {/* Lock Icon */}
        <div className="w-12 h-12 rounded-xl bg-[#107B88]/10 border border-[#107B88]/20 flex items-center justify-center mb-4">
          <Lock className={cn("transition-colors", error ? "text-rose-600 scale-110" : "text-[#107B88]")} size={24} strokeWidth={2.2} />
        </div>

        <div className="text-center mb-5">
          <h2 className="text-xl font-bold text-slate-900 mb-1 tracking-tight">Security Access</h2>
          <p className="text-xs font-semibold text-slate-500 mb-2">Verify Vault PIN</p>
          <div className="px-3 py-1 rounded-lg bg-slate-50 border border-slate-200 text-xs font-medium text-slate-600">
            {maskedEmail}
          </div>
        </div>

        {/* Dynamic 4-Digit Indicators */}
        <div className="flex gap-4 mb-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} 
              className={cn(
                "w-3.5 h-3.5 rounded-full border-2 transition-colors duration-200",
                pin.length >= i 
                  ? "bg-[#107B88] border-[#107B88] scale-110" 
                  : "bg-slate-100 border-slate-300"
              )}
            />
          ))}
        </div>

        {/* Crisp Tactile Keypad */}
        <div className="grid grid-cols-3 gap-3 w-full mb-5">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <button
              key={num}
              className="w-full py-3.5 text-xl font-bold rounded-xl bg-slate-50 text-slate-900 hover:bg-[#107B88]/10 hover:text-[#0C626D] transition-colors border border-slate-200 flex items-center justify-center"
              onClick={() => handleKey(num.toString())}
            >
              {num}
            </button>
          ))}
          <button
            className="w-full py-3.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50"
            onClick={handleBackspace}
          >
            <Delete size={22} />
          </button>
          <button
            className="w-full py-3.5 text-xl font-bold rounded-xl bg-slate-50 text-slate-900 hover:bg-[#107B88]/10 hover:text-[#0C626D] transition-colors border border-slate-200 flex items-center justify-center"
            onClick={() => handleKey('0')}
          >
            0
          </button>
          <div className="w-full py-3.5 flex items-center justify-center text-[#107B88]/40">
            <ShieldCheck size={24} />
          </div>
        </div>

        {error && (
          <div className="mb-3 text-center text-rose-600 text-xs font-bold">
            Incorrect PIN. Access Denied.
          </div>
        )}

        <button 
          onClick={async () => {
            if (confirm('For security, this will sign you out and clear local device settings. You will need to log in again to set a new PIN. Continue?')) {
              setResetting(true)
              await clearLock()
            }
          }}
          disabled={resetting}
          className="group flex items-center justify-center gap-1.5 mx-auto text-xs font-semibold text-slate-500 hover:text-[#107B88] transition-colors"
        >
          <AlertCircle size={14} />
          {resetting ? 'Resetting...' : 'Forgot PIN? Reset Vault'}
        </button>

        {/* ── Hidden Shadow Form for Password Manager Integration ── */}
        <form 
          className="sr-only" 
          aria-hidden="true"
          onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}
        >
          <input 
            type="text" 
            name="username" 
            autoComplete="username" 
            readOnly 
            value="chitvault-user"
          />
          <input 
            type="password" 
            name="password" 
            autoComplete="current-password" 
            value={pin}
            onChange={(e) => {
              if (e.target.value.length <= 4) setPin(e.target.value)
            }}
          />
          <button type="submit">Unlock</button>
        </form>
      </div>

      {/* Re-use the shake animation from Global or add local inline */}
      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-8px); }
          75% { transform: translateX(8px); }
        }
        .animate-shake {
          animation: shake 0.2s cubic-bezier(.36,.07,.19,.97) both;
        }
      `}</style>
    </div>
  )
}
