'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { startTrialAction } from '@/app/actions/start-trial'
import { createClient } from '@/lib/supabase/client'
import { APP_VERSION, APP_COMMIT_ID } from '@/lib/utils'
import { ChitVaultLogo } from '@/components/ui/ChitVaultLogo'
import { 
  Building2, User, Mail, Lock, Phone, MapPin, 
  ArrowRight, ShieldCheck, CheckCircle2, AlertCircle, Loader2, Sparkles, Scale
} from 'lucide-react'

export default function StartTrialPage() {
  const router = useRouter()
  const supabase = createClient()

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [step, setStep] = useState<1 | 2>(1)

  const [form, setForm] = useState({
    firmName: '',
    city: '',
    phone: '',
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false
  })

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!form.firmName.trim()) return setError('Please enter your Chit Firm name.')
    if (!form.city.trim()) return setError('Please enter your city/town.')
    if (form.phone && form.phone.replace(/\D/g, '').length !== 10) {
      return setError('Mobile number must be exactly 10 digits.')
    }
    setStep(2)
  }

  const handleStartTrial = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!form.fullName.trim()) return setError('Please enter your full name.')
    if (!form.email.trim()) return setError('Please enter a valid work email.')
    if (!form.password || form.password.length < 6) return setError('Password must be at least 6 characters.')
    if (form.password !== form.confirmPassword) return setError('Passwords do not match.')
    if (!form.agreeTerms) return setError('Please review and agree to the Terms of Service & Statutory Undertaking.')

    setLoading(true)
    try {
      // 1. Execute Server Action to initialize user and trial firm
      await startTrialAction({
        firmName: form.firmName,
        city: form.city,
        phone: form.phone,
        fullName: form.fullName,
        email: form.email,
        password: form.password
      })

      // 2. Sign in the user on the client side
      const { error: signInErr } = await supabase.auth.signInWithPassword({
        email: form.email.trim(),
        password: form.password
      })

      if (signInErr) {
        router.push('/login?trial_started=1')
        return
      }

      // 3. Take them directly to the new Onboarding & Legal Undertaking wizard
      window.location.href = '/onboarding'
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FBFA] text-slate-800 flex flex-col justify-between selection:bg-[#107B88] selection:text-white">
      {/* Top Navbar */}
      <header className="border-b border-[#107B88]/15 bg-white px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between w-full">
          <Link href="/" className="flex items-center gap-2.5 group">
            <ChitVaultLogo size={36} showText subtitle="Cloud Ledger & Auction Engine" textClassName="text-lg text-slate-900" />
          </Link>
          <div className="flex items-center gap-3 text-xs">
            <span className="text-slate-500 hidden sm:inline">Already registered?</span>
            <Link 
              href="/login" 
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-[#107B88]/10 font-bold text-slate-700 hover:text-[#0C626D] border border-slate-200 transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 flex items-center justify-center p-4 py-12">
        <div className="w-full max-w-lg">
          {/* Header pill */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#107B88]/10 border border-[#107B88]/20 text-[#0C626D] text-xs font-semibold mb-3 shadow-sm">
              <Sparkles size={13} className="text-[#107B88]" /> 30-Day Free Trial • Complete Capabilities Included
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Start your ChitVault
            </h1>
            <p className="text-sm text-slate-500 mt-2 font-medium">
              Setup takes less than 60 seconds. Digitize your reverse auctions, member passbooks, and WhatsApp receipts.
            </p>
          </div>

          {/* Stepper Card */}
          <div className="bg-white border border-[#107B88]/20 rounded-2xl p-6 sm:p-9 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-[#107B88]" />

            {/* Progress Bar */}
            <div className="flex items-center gap-2 mb-6 pb-6 border-b border-slate-100">
              <div className={`flex items-center gap-2 flex-1 ${step >= 1 ? 'text-[#0C626D]' : 'text-slate-400'}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shadow-sm ${step >= 1 ? 'bg-[#107B88] hover:bg-[#0C626D] text-white' : 'bg-slate-100 text-slate-400'}`}>
                  1
                </div>
                <span className="text-xs font-bold">Chit Firm</span>
              </div>
              <div className="w-8 h-0.5 bg-slate-200" />
              <div className={`flex items-center gap-2 flex-1 ${step >= 2 ? 'text-[#0C626D]' : 'text-slate-400'}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shadow-sm ${step >= 2 ? 'bg-[#107B88] hover:bg-[#0C626D] text-white' : 'bg-slate-100 text-slate-400'}`}>
                  2
                </div>
                <span className="text-xs font-bold">Administrator</span>
              </div>
            </div>

            {error && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2.5 mb-5 animate-in fade-in">
                <AlertCircle size={16} className="shrink-0 text-rose-600" />
                <span className="font-semibold">{error}</span>
              </div>
            )}

            {step === 1 ? (
              <form onSubmit={handleNextStep} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 tracking-normal mb-1.5">
                    Chit Firm / Organization Name
                  </label>
                  <div className="relative">
                    <Building2 size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sri Murugan Chits"
                      value={form.firmName}
                      onChange={e => setForm({ ...form, firmName: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#107B88] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 tracking-normal mb-1.5">
                      City / Town
                    </label>
                    <div className="relative">
                      <MapPin size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Salem"
                        value={form.city}
                        onChange={e => setForm({ ...form, city: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#107B88] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 tracking-normal mb-1.5">
                      Mobile Number
                    </label>
                    <div className="relative">
                      <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="tel"
                        maxLength={10}
                        placeholder="10-digit mobile"
                        value={form.phone}
                        onChange={e => setForm({ ...form, phone: e.target.value.replace(/\D/g, '') })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#107B88] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-4 py-3.5 rounded-2xl bg-[#107B88] hover:bg-[#0C626D] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer"
                >
                  <span>Continue to Admin Setup</span>
                  <ArrowRight size={16} />
                </button>
              </form>
            ) : (
              <form onSubmit={handleStartTrial} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 tracking-normal mb-1.5">
                    Your Full Name
                  </label>
                  <div className="relative">
                    <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Selvakumar S."
                      value={form.fullName}
                      onChange={e => setForm({ ...form, fullName: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#107B88] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 tracking-normal mb-1.5">
                    Work Email (For Login)
                  </label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email"
                      required
                      placeholder="you@chits.com"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#107B88] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 tracking-normal mb-1.5">
                      Password
                    </label>
                    <div className="relative">
                      <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="password"
                        required
                        placeholder="••••••••"
                        value={form.password}
                        onChange={e => setForm({ ...form, password: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#107B88] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 tracking-normal mb-1.5">
                      Confirm
                    </label>
                    <div className="relative">
                      <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="password"
                        required
                        placeholder="••••••••"
                        value={form.confirmPassword}
                        onChange={e => setForm({ ...form, confirmPassword: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#107B88] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Statutory & Legal Undertaking Checkbox */}
                <div className="p-3.5 rounded-2xl bg-[#F0FDF4] border border-[#107B88]/20 space-y-2">
                  <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={form.agreeTerms}
                      onChange={e => setForm({ ...form, agreeTerms: e.target.checked })}
                      className="mt-0.5 rounded border-slate-300 text-[#107B88] focus:ring-[#107B88] w-4 h-4 cursor-pointer"
                    />
                    <span className="leading-relaxed">
                      I represent an authorized chit entity and agree to ChitVault&apos;s{' '}
                      <Link href="/legal/terms" target="_blank" className="text-[#0C626D] font-bold underline">
                        Terms of Service
                      </Link>
                      ,{' '}
                      <Link href="/legal/disclaimer" target="_blank" className="text-[#0C626D] font-bold underline">
                        Regulatory Disclaimer
                      </Link>
                      , and{' '}
                      <Link href="/legal/privacy" target="_blank" className="text-[#0C626D] font-bold underline">
                        Privacy Policy
                      </Link>
                      . I understand ChitVault provides strictly passive, non-custodial record-keeping software.
                    </span>
                  </label>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    disabled={loading}
                    className="px-5 py-3 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 transition-colors cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 py-3.5 rounded-2xl bg-[#107B88] hover:bg-[#0C626D] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={16} className="animate-spin" /> Initializing Vault...
                      </>
                    ) : (
                      <>
                        <span>Activate 30-Day Free Trial</span>
                        <CheckCircle2 size={16} />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Guarantee Badges */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500 font-semibold">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={15} className="text-[#107B88]" /> Non-Custodial Safe Harbor
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={15} className="text-[#107B88]" /> Full Capabilities
            </span>
            <span className="flex items-center gap-1.5">
              <Scale size={15} className="text-[#107B88]" /> Chit Funds Act Compliant
            </span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white px-6 py-6 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-xs font-bold text-slate-500 tracking-normal leading-relaxed">
            &copy; {new Date().getFullYear()} <span translate="no">CHITVAULT</span>. Developed by <span translate="no">SEYON NEXA LABS</span> (A subsidiary of <Link href="https://nvisionsystems.in" target="_blank" rel="noopener noreferrer" className="hover:text-[#107B88] underline decoration-dotted text-slate-700 transition-colors" translate="no">NVISION SYSTEMS</Link>) &bull; v{APP_VERSION} ({APP_COMMIT_ID})
          </p>
          <div className="flex items-center gap-4 text-xs font-bold tracking-normal text-slate-400">
            <Link href="/plans" className="hover:text-[#107B88] transition-colors">Pricing Plans</Link>
            <Link href="/legal/terms" className="hover:text-[#107B88] transition-colors">Terms</Link>
            <Link href="/legal/disclaimer" className="hover:text-[#107B88] transition-colors">Compliance</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
