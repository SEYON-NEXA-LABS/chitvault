'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import type { Firm } from '@/types'
import { ChitVaultLogo } from '@/components/ui/ChitVaultLogo'
import { useI18n } from '@/lib/i18n/context'
import { completeOnboardingAction } from '@/app/actions/complete-onboarding'
import { 
  ShieldCheck, Scale, CheckCircle2, ArrowRight, ArrowLeft, 
  Sparkles, Layers, Building2, Gavel, FileText, Check, PhoneCall, Loader2
} from 'lucide-react'
import { APP_VERSION, APP_COMMIT_ID } from '@/lib/utils'

export default function OnboardingPage() {
  const router = useRouter()
  const supabase = createClient()
  const { lang, setLang } = useI18n()
  
  const [firm, setFirm] = useState<Firm | null>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1)

  // Form State
  const [legalAccepted, setLegalAccepted] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<'trial' | 'basic' | 'pro' | 'perpetual'>('trial')
  const [stateOfOperation, setStateOfOperation] = useState('Tamil Nadu')
  const [discountCeiling, setDiscountCeiling] = useState(30)
  const [foremanCommission, setForemanCommission] = useState(5)
  const [enabledSchemes, setEnabledSchemes] = useState<string[]>(['DIVIDEND_SHARE', 'ACCUMULATION', 'BOUNDED_AUCTION'])

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { 
        router.push('/login')
        return 
      }
      
      let { data: profile } = await supabase
        .from('profiles')
        .select('firm_id')
        .eq('id', user.id)
        .maybeSingle()
      
      if (!profile) {
        await new Promise(resolve => setTimeout(resolve, 800))
        const { data: retryProfile } = await supabase
          .from('profiles')
          .select('firm_id')
          .eq('id', user.id)
          .maybeSingle()
        profile = retryProfile
      }

      if (!profile?.firm_id) { 
        router.push('/access-denied')
        return 
      }
      
      const { data: f } = await supabase
        .from('firms')
        .select('*')
        .eq('id', profile.firm_id)
        .maybeSingle()

      if (f) {
        setFirm(f)
        if (f.enabled_schemes?.length) {
          setEnabledSchemes(f.enabled_schemes)
        }
      }
      setLoading(false)
    }
    load()
  }, [router, supabase])

  const toggleScheme = (schemeId: string) => {
    if (enabledSchemes.includes(schemeId)) {
      if (enabledSchemes.length > 1) {
        setEnabledSchemes(enabledSchemes.filter(s => s !== schemeId))
      }
    } else {
      setEnabledSchemes([...enabledSchemes, schemeId])
    }
  }

  const handleFinishOnboarding = async () => {
    if (!firm) return
    setError('')
    if (!legalAccepted) {
      setCurrentStep(1)
      setError('You must review and accept the statutory compliance undertaking to proceed.')
      return
    }

    setSubmitting(true)
    try {
      await completeOnboardingAction({
        firmId: firm.id,
        legalAccepted: true,
        undertakingVersion: 'v1.0-act1982',
        selectedPlan,
        stateOfOperation,
        discountCeiling,
        foremanCommission,
        enabledSchemes
      })

      window.location.replace('/dashboard')
    } catch (err: any) {
      setError(err.message || 'Failed to complete onboarding. Please try again.')
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FBFA] flex items-center justify-center">
        <div className="text-center space-y-3">
          <Loader2 size={36} className="animate-spin text-[#107B88] mx-auto" />
          <p className="text-xs font-bold text-slate-500 tracking-normal">
            Preparing your Vault configuration...
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F8FBFA] text-slate-800 flex flex-col justify-between selection:bg-[#107B88] selection:text-white">
      {/* Top Navbar */}
      <header className="border-b border-[#107B88]/15 bg-white px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ChitVaultLogo size={36} showText subtitle="Onboarding & Compliance" textClassName="text-lg text-slate-900" />
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center p-0.5 rounded-lg bg-slate-100 border border-slate-200">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-0.5 rounded-md text-xs font-bold transition-colors ${
                  lang === 'en' ? 'bg-white text-[#0C626D] shadow-sm' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('ta')}
                className={`px-2 py-0.5 rounded-md text-xs font-bold transition-colors ${
                  lang === 'ta' ? 'bg-white text-[#0C626D] shadow-sm' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                தமிழ்
              </button>
            </div>
            <span className="text-xs font-bold text-slate-400">Step {currentStep} of 4</span>
          </div>
        </div>
      </header>

      {/* Main Wizard Area */}
      <main className="flex-1 flex items-center justify-center p-4 py-10">
        <div className="w-full max-w-3xl">
          {/* Stepper Indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between max-w-xl mx-auto">
              {[
                { num: 1, label: 'Legal Shield' },
                { num: 2, label: 'By-Laws' },
                { num: 3, label: 'Choose Plan' },
                { num: 4, label: 'Ready' }
              ].map(s => {
                const isActive = currentStep === s.num
                const isPast = currentStep > s.num

                return (
                  <div key={s.num} className="flex flex-col items-center gap-1.5 flex-1 relative">
                    <button
                      type="button"
                      onClick={() => {
                        if (isPast) setCurrentStep(s.num as any)
                      }}
                      className={`w-9 h-9 rounded-2xl flex items-center justify-center text-xs font-bold transition-colors ${
                        isActive
                          ? 'bg-[#107B88] hover:bg-[#0C626D] text-white shadow-md scale-105'
                          : isPast
                          ? 'bg-[#107B88]/15 text-[#0C626D] font-bold'
                          : 'bg-slate-200 text-slate-400'
                      }`}
                    >
                      {isPast ? <Check size={16} /> : s.num}
                    </button>
                    <span className={`text-xs tracking-normal font-semibold ${isActive ? 'text-[#0C626D]' : 'text-slate-400'}`}>
                      {s.label}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          {error && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold mb-6 flex items-center gap-3">
              <span>{error}</span>
            </div>
          )}

          {/* Step 1: Legal Shield & Statutory Warranty */}
          {currentStep === 1 && (
            <div className="bg-white border border-[#107B88]/20 rounded-2xl p-6 p-6 shadow-xl space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#107B88]/10 text-[#0C626D] flex items-center justify-center">
                  <Scale size={24} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                    Statutory Warranty & Compliance Shield
                  </h2>
                  <p className="text-xs text-slate-500 font-medium">
                    Legal framework governing {firm?.name || 'your firm'} on the ChitVault technology platform.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3.5 text-xs text-slate-600 leading-relaxed max-h-72 overflow-y-auto">
                <div className="font-bold text-slate-800 text-xs tracking-normal">
                  Important Declarations under Indian Law:
                </div>
                
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-md bg-[#107B88]/15 text-[#0C626D] flex items-center justify-center font-bold shrink-0 mt-0.5">1</span>
                  <p>
                    <strong>Non-Custodial Safe Harbor (IT Act, 2000 Section 79):</strong> ChitVault is strictly a passive double-entry bookkeeping and accounting tool. ChitVault does not pool subscriber money, hold escrow accounts, or conduct auctions on its own behalf.
                  </p>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-md bg-[#107B88]/15 text-[#0C626D] flex items-center justify-center font-bold shrink-0 mt-0.5">2</span>
                  <p>
                    <strong>Chit Funds Act, 1982 Compliance:</strong> The subscriber/operator represents and warrants that their chit fund schemes comply with Section 4 prior state sanction requirements, maintain mandatory foreman security deposits, and respect statutory discount limits (30% / 40%).
                  </p>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-md bg-[#107B88]/15 text-[#0C626D] flex items-center justify-center font-bold shrink-0 mt-0.5">3</span>
                  <p>
                    <strong>Data Protection (DPDP Act, 2023):</strong> The operator acknowledges their status as the <em>Data Fiduciary</em> for subscriber personal details and confirms all member information uploaded is obtained with lawful subscriber consent.
                  </p>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-md bg-[#107B88]/15 text-[#0C626D] flex items-center justify-center font-bold shrink-0 mt-0.5">4</span>
                  <p>
                    <strong>BUDS Act, 2019 Prohibition:</strong> Multi-level marketing (MLM), illegal deposit pooling, or pyramid prize circulations are strictly prohibited on this platform.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#F0FDF4] border border-[#107B88]/20">
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={legalAccepted}
                    onChange={e => setLegalAccepted(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300 text-[#107B88] focus:ring-[#107B88] w-5 h-5 cursor-pointer"
                  />
                  <div className="text-xs text-slate-700 leading-relaxed">
                    <span className="font-semibold text-slate-900 block mb-0.5">
                      Statutory Warranty Confirmation
                    </span>
                    I hereby represent that I am an authorized foreman/operator and agree to the{' '}
                    <Link href="/legal/terms" target="_blank" className="text-[#0C626D] font-bold underline">
                      Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link href="/legal/disclaimer" target="_blank" className="text-[#0C626D] font-bold underline">
                      Regulatory Disclaimer
                    </Link>
                    . I warrant full compliance with state chit laws.
                  </div>
                </label>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    if (!legalAccepted) {
                      setError('Please check the statutory warranty confirmation to proceed.')
                      return
                    }
                    setError('')
                    setCurrentStep(2)
                  }}
                  className="px-8 py-3.5 rounded-2xl bg-[#107B88] hover:bg-[#0C626D] text-white font-semibold text-sm flex items-center gap-2 shadow-lg transition-colors cursor-pointer"
                >
                  <span>Accept & Configure By-Laws</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Firm By-Laws & Scheme Preferences */}
          {currentStep === 2 && (
            <div className="bg-white border border-[#107B88]/20 rounded-2xl p-6 p-6 shadow-xl space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#107B88]/10 text-[#0C626D] flex items-center justify-center">
                  <Gavel size={24} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                    Firm By-Laws & Auction Rules
                  </h2>
                  <p className="text-xs text-slate-500 font-medium">
                    Configure statutory ceiling defaults and enabled auction methodologies.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 tracking-normal mb-1.5">
                    State / Jurisdiction
                  </label>
                  <select
                    value={stateOfOperation}
                    onChange={e => setStateOfOperation(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-900 focus:outline-none focus:border-[#107B88]"
                  >
                    <option value="Tamil Nadu">Tamil Nadu (TN Chit Rules)</option>
                    <option value="Kerala">Kerala (Kerala Chit Funds Rules)</option>
                    <option value="Karnataka">Karnataka (Chit Fund Rules)</option>
                    <option value="Andhra Pradesh">Andhra Pradesh / Telangana</option>
                    <option value="Other">Other State / Pan-India</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 tracking-normal mb-1.5">
                    Statutory Auction Ceiling
                  </label>
                  <select
                    value={discountCeiling}
                    onChange={e => setDiscountCeiling(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-900 focus:outline-none focus:border-[#107B88]"
                  >
                    <option value={30}>30% Maximum Discount (Recommended Standard)</option>
                    <option value={40}>40% Maximum Discount (State Permitted)</option>
                    <option value={25}>25% Conservative Ceiling</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 tracking-normal mb-2">
                  Active Auction Methodologies
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { id: 'DIVIDEND_SHARE', label: 'Dividend Sharing Scheme', desc: 'Reverse auction; discount credited to next installment' },
                    { id: 'ACCUMULATION', label: 'Accumulation Scheme', desc: 'Fixed installment with cumulative prize surplus pool' },
                    { id: 'BOUNDED_AUCTION', label: 'Bounded Auction Scheme', desc: 'Enforces statutory minimum payout floor and bid cap' },
                    { id: 'LOTTERY', label: 'Lottery / Lucky Draw', desc: 'Equal monthly payout without discount bidding sacrifice' }
                  ].map(scheme => {
                    const isChecked = enabledSchemes.includes(scheme.id)
                    return (
                      <div
                        key={scheme.id}
                        onClick={() => toggleScheme(scheme.id)}
                        className={`p-3.5 rounded-2xl border transition-colors cursor-pointer ${
                          isChecked 
                            ? 'bg-[#107B88]/5 border-[#107B88] text-slate-900' 
                            : 'bg-slate-50 border-slate-200 text-slate-500 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold">{scheme.label}</span>
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => {}}
                            className="rounded border-slate-300 text-[#107B88] focus:ring-0 w-4 h-4"
                          />
                        </div>
                        <p className="text-xs text-slate-500 leading-snug">{scheme.desc}</p>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="px-5 py-3 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 transition-colors"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="px-8 py-3.5 rounded-2xl bg-[#107B88] hover:bg-[#0C626D] text-white font-semibold text-sm flex items-center gap-2 shadow-lg transition-colors cursor-pointer"
                >
                  <span>Select Subscription Plan</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Choose Plan & Subscription Path */}
          {currentStep === 3 && (
            <div className="bg-white border border-[#107B88]/20 rounded-2xl p-6 p-6 shadow-xl space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#107B88]/10 text-[#0C626D] flex items-center justify-center">
                  <Sparkles size={24} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                    Confirm Subscription Path
                  </h2>
                  <p className="text-xs text-slate-500 font-medium">
                    You are starting with our full-featured 30-day trial. Select your target commercial tier.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                {/* Option 1: 30-Day Free Trial */}
                <div 
                  onClick={() => setSelectedPlan('trial')}
                  className={`p-5 rounded-2xl border-2 flex flex-col justify-between transition-colors cursor-pointer ${
                    selectedPlan === 'trial'
                      ? 'border-[#107B88] bg-[#107B88]/5 shadow-md'
                      : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <span className="text-xs font-bold tracking-normal text-[#0C626D]">Current Mode</span>
                    <h4 className="text-base font-bold text-slate-900 mt-0.5">30-Day Free Trial</h4>
                    <p className="text-xs text-slate-500 mt-1">Explore all digital features with zero upfront payment.</p>
                    <div className="my-4 text-xl font-bold text-slate-900">₹0 <span className="text-xs font-normal text-slate-400">for 30 days</span></div>
                    <ul className="space-y-1.5 text-xs text-slate-600">
                      <li>• Up to 2 Chit Groups</li>
                      <li>• WhatsApp payment receipts</li>
                      <li>• Reversed auction engine</li>
                    </ul>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-200/60 text-center text-xs font-bold text-[#0C626D]">
                    {selectedPlan === 'trial' ? '✓ Selected Plan' : 'Select Trial'}
                  </div>
                </div>

                {/* Option 2: Standard Growth */}
                <div 
                  onClick={() => setSelectedPlan('basic')}
                  className={`p-5 rounded-2xl border-2 flex flex-col justify-between transition-colors cursor-pointer relative ${
                    selectedPlan === 'basic'
                      ? 'border-[#107B88] bg-[#107B88]/5 shadow-md'
                      : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                  }`}
                >
                  <div className="absolute -top-3 right-4 px-2.5 py-0.5 rounded-full bg-[#0C626D] text-white text-xs font-bold tracking-normal">
                    Recommended
                  </div>
                  <div>
                    <span className="text-xs font-bold tracking-normal text-[#107B88]">Small Firms</span>
                    <h4 className="text-base font-bold text-slate-900 mt-0.5">Standard Growth</h4>
                    <p className="text-xs text-slate-500 mt-1">For active family chit syndicates and registered operators.</p>
                    <div className="my-4 text-xl font-bold text-slate-900">₹2,000 <span className="text-xs font-normal text-slate-400">+ ₹1,000/yr</span></div>
                    <ul className="space-y-1.5 text-xs text-slate-600">
                      <li>• Up to 10 Active Groups</li>
                      <li>• Up to 200 Subscribers</li>
                      <li>• Owner & Cashier staff roles</li>
                    </ul>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-200/60 text-center text-xs font-bold text-[#0C626D]">
                    {selectedPlan === 'basic' ? '✓ Selected Plan' : 'Select Standard'}
                  </div>
                </div>

                {/* Option 3: Professional Scale */}
                <div 
                  onClick={() => setSelectedPlan('pro')}
                  className={`p-5 rounded-2xl border-2 flex flex-col justify-between transition-colors cursor-pointer ${
                    selectedPlan === 'pro'
                      ? 'border-[#107B88] bg-[#107B88]/5 shadow-md'
                      : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <span className="text-xs font-bold tracking-normal text-[#107B88]">Scale</span>
                    <h4 className="text-base font-bold text-slate-900 mt-0.5">Professional Scale</h4>
                    <p className="text-xs text-slate-500 mt-1">Unlimited groups and subscribers with multi-device staff sync.</p>
                    <div className="my-4 text-xl font-bold text-slate-900">₹5,000 <span className="text-xs font-normal text-slate-400">+ ₹2,500/yr</span></div>
                    <ul className="space-y-1.5 text-xs text-slate-600">
                      <li>• Unlimited Active Groups</li>
                      <li>• Unlimited Subscribers</li>
                      <li>• Handheld Thermal Printer sync</li>
                    </ul>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-200/60 text-center text-xs font-bold text-[#0C626D]">
                    {selectedPlan === 'pro' ? '✓ Selected Plan' : 'Select Pro'}
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                <span className="text-slate-600">
                  Prefer direct commercial assistance or annual perpetual license?
                </span>
                <a
                  href="https://wa.me/917397503761?text=Hi%20ChitVault,%20I%20am%20setting%20up%20my%20firm%20and%20want%20to%20discuss%20commercial%20plans"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0C626D] font-bold hover:underline flex items-center gap-1.5 shrink-0"
                >
                  <PhoneCall size={14} /> WhatsApp Concierge Desk
                </a>
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="px-5 py-3 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 transition-colors"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep(4)}
                  className="px-8 py-3.5 rounded-2xl bg-[#107B88] hover:bg-[#0C626D] text-white font-semibold text-sm flex items-center gap-2 shadow-lg transition-colors cursor-pointer"
                >
                  <span>Continue to Launch Summary</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Ready to Launch Summary */}
          {currentStep === 4 && (
            <div className="bg-white border border-[#107B88]/20 rounded-2xl p-6 p-6 shadow-xl space-y-6">
              <div className="text-center max-w-md mx-auto space-y-2">
                <div className="w-14 h-14 rounded-2xl bg-[#107B88]/10 text-[#0C626D] flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 size={32} />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                  Your Vault is Ready!
                </h2>
                <p className="text-xs text-slate-500 font-medium">
                  {firm?.name} is initialized with statutory warranty v1.0 and instant ledger synchronization.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3 text-xs">
                <div className="flex justify-between items-center py-1.5 border-b border-slate-200/60">
                  <span className="text-slate-500">Firm Name</span>
                  <span className="font-bold text-slate-900">{firm?.name}</span>
                </div>
                <div className="flex justify-between items-center py-1.5 border-b border-slate-200/60">
                  <span className="text-slate-500">Jurisdiction</span>
                  <span className="font-bold text-slate-900">{stateOfOperation}</span>
                </div>
                <div className="flex justify-between items-center py-1.5 border-b border-slate-200/60">
                  <span className="text-slate-500">Statutory Discount Ceiling</span>
                  <span className="font-bold text-slate-900">{discountCeiling}% Cap</span>
                </div>
                <div className="flex justify-between items-center py-1.5 border-b border-slate-200/60">
                  <span className="text-slate-500">Selected Plan Tier</span>
                  <span className="font-bold text-[#0C626D] uppercase">
                    {selectedPlan === 'trial' ? '30-Day Free Trial (Active)' : `${selectedPlan} Plan (Target)`}
                  </span>
                </div>
                <div className="flex justify-between items-center py-1.5">
                  <span className="text-slate-500">Legal Protection</span>
                  <span className="font-bold text-emerald-700 flex items-center gap-1">
                    <ShieldCheck size={14} /> Warranted under Act 1982
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#F0FDF4] border border-[#107B88]/20 text-xs text-slate-600 leading-relaxed">
                <strong>Next Step:</strong> Click below to enter your workspace. You can create your first Chit Group, enroll subscribers, and test a reverse auction.
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  disabled={submitting}
                  className="px-5 py-3 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 transition-colors"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleFinishOnboarding}
                  disabled={submitting}
                  className="px-8 py-3.5 rounded-2xl bg-[#107B88] hover:bg-[#0C626D] text-white font-semibold text-sm flex items-center gap-2 shadow-xl transition-colors cursor-pointer disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Finalizing Setup...
                    </>
                  ) : (
                    <>
                      <span>Enter ChitVault Dashboard</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white px-6 py-6 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-xs font-bold text-slate-500 tracking-normal leading-relaxed">
            &copy; {new Date().getFullYear()} <span translate="no">CHITVAULT</span>. Developed by <span translate="no">SEYON NEXA LABS</span> (A subsidiary of <Link href="https://nvisionsystems.in" target="_blank" rel="noopener noreferrer" className="hover:text-[#107B88] underline decoration-dotted text-slate-700 transition-colors" translate="no">NVISION SYSTEMS</Link>) &bull; v{APP_VERSION} ({APP_COMMIT_ID})
          </p>
          <div className="flex items-center gap-4 text-xs font-bold tracking-normal text-slate-400">
            <Link href="/plans" className="hover:text-[#107B88] transition-colors">Pricing</Link>
            <Link href="/legal/terms" className="hover:text-[#107B88] transition-colors">Terms of Service</Link>
            <Link href="/legal/disclaimer" className="hover:text-[#107B88] transition-colors">Disclaimer</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
