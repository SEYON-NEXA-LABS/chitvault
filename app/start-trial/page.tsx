'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { startTrialAction } from '@/app/actions/start-trial'
import { createClient } from '@/lib/supabase/client'
import { useI18n } from '@/lib/i18n/context'
import { APP_VERSION, APP_COMMIT_ID } from '@/lib/utils'
import { ChitVaultLogo } from '@/components/ui/ChitVaultLogo'
import { PublicHeader } from '@/components/PublicHeader'
import { 
  Building2, User, Mail, Lock, Phone, MapPin, 
  ArrowRight, ShieldCheck, CheckCircle2, AlertCircle, Loader2, Scale
} from 'lucide-react'

const TRIAL_COPY = {
  en: {
    subtitle: 'Cloud Ledger & Auction Engine',
    already: 'Already registered?',
    signIn: 'Sign In',
    badge: '30-Day Free Trial • Complete Capabilities Included',
    heading: 'Start your ChitVault',
    subhead: 'Setup takes less than 60 seconds. Digitize your auctions, member passbooks, and WhatsApp receipts.',
    step1: 'Chit Firm',
    step2: 'Administrator',
    firmLabel: 'Chit Firm / Organization Name',
    firmPlaceholder: 'e.g. Sri Murugan Chits',
    cityLabel: 'City / Town',
    cityPlaceholder: 'e.g. Salem',
    phoneLabel: 'Mobile Number',
    phonePlaceholder: '10-digit mobile',
    nextBtn: 'Continue to Admin Setup',
    nameLabel: 'Your Full Name',
    namePlaceholder: 'e.g. Selvakumar S.',
    emailLabel: 'Work Email (For Login)',
    emailPlaceholder: 'you@chits.com',
    passLabel: 'Password',
    confirmLabel: 'Confirm',
    agreePre: 'I represent an authorized chit entity and agree to ChitVault’s',
    terms: 'Terms of Service',
    disclaimer: 'Regulatory Disclaimer',
    privacy: 'Privacy Policy',
    agreePost: 'I understand ChitVault provides strictly passive, non-custodial record-keeping software.',
    back: 'Back',
    activating: 'Initializing Vault...',
    activate: 'Activate 30-Day Free Trial',
    g1: 'Private & Encrypted Records',
    g2: 'Zero Data Sharing',
    g3: 'Chit Funds Act & DPDP Compliant',
  },
  ta: {
    subtitle: 'சீட்டு கணக்கு & ஏலப் பதிவேடு',
    already: 'ஏற்கனவே கணக்கு உள்ளதா?',
    signIn: 'உள்நுழைக',
    badge: '30-நாள் இலவச சோதனை • அனைத்து வசதிகளும் உள்ளடக்கம்',
    heading: 'உங்கள் ChitVault கணக்கைத் தொடங்குங்கள்',
    subhead: '60 வினாடிகளில் அமைக்கலாம். ஏலங்கள், உறுப்பினர் பாஸ்புக் மற்றும் WhatsApp ரசீதுகளை டிஜிட்டலாக்குங்கள்.',
    step1: 'சீட்டு நிறுவனம்',
    step2: 'நிர்வாகி விவரம்',
    firmLabel: 'சீட்டு நிறுவனம் / அமைப்பின் பெயர்',
    firmPlaceholder: 'எ.கா. ஸ்ரீ முருகன் சிட்ஸ்',
    cityLabel: 'நகரம் / ஊர்',
    cityPlaceholder: 'எ.கா. சேலம்',
    phoneLabel: 'மொபைல் எண்',
    phonePlaceholder: '10-இலக்க மொபைல்',
    nextBtn: 'நிர்வாகி அமைப்பிற்குச் செல்லவும்',
    nameLabel: 'உங்கள் முழுப் பெயர்',
    namePlaceholder: 'எ.கா. செல்வகுமார் S.',
    emailLabel: 'மின்னஞ்சல் (உள்நுழைய)',
    emailPlaceholder: 'you@chits.com',
    passLabel: 'கடவுச்சொல்',
    confirmLabel: 'உறுதிப்படுத்தவும்',
    agreePre: 'நான் அங்கீகரிக்கப்பட்ட சீட்டு நிறுவனத்தின் சார்பாக ChitVault-இன்',
    terms: 'சேவை விதிமுறைகள்',
    disclaimer: 'சட்ட அறிவிப்பு',
    privacy: 'தனியுரிமைக் கொள்கை',
    agreePost: 'ஆகியவற்றை ஏற்கிறேன். ChitVault பணத்தைக் கையாளாத கணக்குப் பதிவு மென்பொருள் மட்டுமே என்பதைப் புரிந்துகொள்கிறேன்.',
    back: 'பின்செல்க',
    activating: 'கணக்கு உருவாக்கப்படுகிறது...',
    activate: '30-நாள் இலவச சோதனையைத் தொடங்குக',
    g1: 'பாதுகாக்கப்பட்ட தனிப்பட்ட தரவுகள்',
    g2: 'மூன்றாம் தரப்பு பகிர்வு இல்லை',
    g3: 'சீட்டு & DPDP சட்ட விதிகளுக்கு உட்பட்டது',
  },
} as const

export default function StartTrialPage() {
  const router = useRouter()
  const supabase = createClient()
  const { lang, setLang } = useI18n()
  const c = TRIAL_COPY[lang] || TRIAL_COPY.en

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
      await startTrialAction({
        firmName: form.firmName,
        city: form.city,
        phone: form.phone,
        fullName: form.fullName,
        email: form.email,
        password: form.password
      })

      const { error: signInErr } = await supabase.auth.signInWithPassword({
        email: form.email.trim(),
        password: form.password
      })

      if (signInErr) {
        router.push(`/login?trial_started=1&lang=${lang}`)
        return
      }

      window.location.href = `/onboarding?lang=${lang}`
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[var(--pub-bg)] text-slate-800 flex flex-col justify-between selection:bg-[var(--pub-primary)] selection:text-white">
      <PublicHeader subtitle={c.subtitle} />

      {/* Main Container */}
      <main className="flex-1 flex items-center justify-center p-4 py-8">
        <div className="w-full max-w-lg">
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--pub-tint-primary)] border border-[var(--pub-border-primary)] text-[var(--pub-primary)] text-xs font-bold mb-2.5">
              {c.badge}
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              {c.heading}
            </h1>
            <p className="text-sm text-slate-500 mt-1.5 font-medium">
              {c.subhead}
            </p>
          </div>

          <div className="bg-white border border-[var(--pub-border-primary)] rounded-2xl p-5 sm:p-6 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-[var(--pub-primary)]" />

            <div className="flex items-center gap-2 mb-5 pb-4 border-b border-slate-100">
              <div className={`flex items-center gap-2 flex-1 ${step >= 1 ? 'text-[var(--pub-primary)]' : 'text-slate-400'}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step >= 1 ? 'bg-[var(--pub-primary)] text-white' : 'bg-slate-100 text-slate-400'}`}>
                  1
                </div>
                <span className="text-xs font-bold">{c.step1}</span>
              </div>
              <div className="w-8 h-0.5 bg-[var(--pub-border-primary)]" />
              <div className={`flex items-center gap-2 flex-1 ${step >= 2 ? 'text-[var(--pub-primary)]' : 'text-slate-400'}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step >= 2 ? 'bg-[var(--pub-primary)] text-white' : 'bg-slate-100 text-slate-400'}`}>
                  2
                </div>
                <span className="text-xs font-bold">{c.step2}</span>
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2 mb-4">
                <AlertCircle size={16} className="shrink-0 text-rose-600" />
                <span className="font-semibold">{error}</span>
              </div>
            )}

            {step === 1 ? (
              <form onSubmit={handleNextStep} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {c.firmLabel}
                  </label>
                  <div className="relative">
                    <Building2 size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder={c.firmPlaceholder}
                      value={form.firmName}
                      onChange={e => setForm({ ...form, firmName: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[var(--pub-primary)] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {c.cityLabel}
                    </label>
                    <div className="relative">
                      <MapPin size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        required
                        placeholder={c.cityPlaceholder}
                        value={form.city}
                        onChange={e => setForm({ ...form, city: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[var(--pub-primary)] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {c.phoneLabel}
                    </label>
                    <div className="relative">
                      <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="tel"
                        maxLength={10}
                        placeholder={c.phonePlaceholder}
                        value={form.phone}
                        onChange={e => setForm({ ...form, phone: e.target.value.replace(/\D/g, '') })}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium font-mono text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[var(--pub-primary)] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-2 py-3 rounded-xl bg-[var(--pub-primary)] hover:bg-[var(--pub-primary-hover)] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>{c.nextBtn}</span>
                  <ArrowRight size={16} />
                </button>
              </form>
            ) : (
              <form onSubmit={handleStartTrial} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {c.nameLabel}
                  </label>
                  <div className="relative">
                    <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder={c.namePlaceholder}
                      value={form.fullName}
                      onChange={e => setForm({ ...form, fullName: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[var(--pub-primary)] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {c.emailLabel}
                  </label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email"
                      required
                      placeholder={c.emailPlaceholder}
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[var(--pub-primary)] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {c.passLabel}
                    </label>
                    <div className="relative">
                      <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="password"
                        required
                        placeholder="••••••••"
                        value={form.password}
                        onChange={e => setForm({ ...form, password: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[var(--pub-primary)] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {c.confirmLabel}
                    </label>
                    <div className="relative">
                      <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="password"
                        required
                        placeholder="••••••••"
                        value={form.confirmPassword}
                        onChange={e => setForm({ ...form, confirmPassword: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[var(--pub-primary)] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[var(--pub-tint-secondary)] border border-[var(--pub-border-secondary)]">
                  <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={form.agreeTerms}
                      onChange={e => setForm({ ...form, agreeTerms: e.target.checked })}
                      className="mt-0.5 rounded border-slate-300 text-[var(--pub-primary)] focus:ring-[var(--pub-primary)] w-4 h-4 cursor-pointer"
                    />
                    <span className="leading-relaxed">
                      {c.agreePre}{' '}
                      <Link href="/legal/terms" target="_blank" className="text-[var(--pub-primary)] font-bold underline">
                        {c.terms}
                      </Link>
                      ,{' '}
                      <Link href="/legal/disclaimer" target="_blank" className="text-[var(--pub-primary)] font-bold underline">
                        {c.disclaimer}
                      </Link>
                      ,{' '}
                      <Link href="/legal/privacy" target="_blank" className="text-[var(--pub-primary)] font-bold underline">
                        {c.privacy}
                      </Link>{' '}
                      {c.agreePost}
                    </span>
                  </label>
                </div>

                <div className="flex gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    disabled={loading}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 transition-colors cursor-pointer"
                  >
                    {c.back}
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 py-2.5 rounded-xl bg-[var(--pub-primary)] hover:bg-[var(--pub-primary-hover)] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={16} className="animate-spin" /> {c.activating}
                      </>
                    ) : (
                      <>
                        <span>{c.activate}</span>
                        <CheckCircle2 size={16} />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-5 text-xs text-slate-600 font-semibold">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={15} className="text-[var(--pub-primary)]" /> {c.g1}
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={15} className="text-[var(--pub-green)]" /> {c.g2}
            </span>
            <span className="flex items-center gap-1.5">
              <Scale size={15} className="text-[var(--pub-secondary)]" /> {c.g3}
            </span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white px-6 py-5 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-xs font-semibold text-slate-500 leading-relaxed">
            &copy; {new Date().getFullYear()} <span translate="no">CHITVAULT</span>. Developed by <span translate="no">SEYON NEXA LABS</span> (A subsidiary of <Link href="https://nvisionsystems.in" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--pub-primary)] underline decoration-dotted text-slate-700 transition-colors" translate="no">NVISION SYSTEMS</Link>) &bull; v{APP_VERSION} ({APP_COMMIT_ID})
          </p>
          <div className="flex items-center gap-4 text-xs font-semibold text-slate-500">
            <Link href={`/plans?lang=${lang}`} className="hover:text-[var(--pub-primary)] transition-colors">Pricing</Link>
            <Link href="/legal/terms" className="hover:text-[var(--pub-primary)] transition-colors">Terms</Link>
            <Link href="/legal/disclaimer" className="hover:text-[var(--pub-primary)] transition-colors">Compliance</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
