'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Building2, Mail, Lock, User, MapPin, Loader2, CheckCircle2, AlertCircle, ArrowLeft, Palette, Type, Eye, EyeOff } from 'lucide-react'
import { onboardFirmAction } from '@/app/actions/onboard'
import { AVAILABLE_FONTS, COLOR_PROFILES } from '@/lib/branding/context'

export default function SuperadminOnboardPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<any>(null)
  const [showPassword, setShowPassword] = useState(false)

  const [form, setForm] = useState({
    name: '',
    slug: '',
    city: '',
    ownerEmail: '',
    ownerName: '',
    password: '',
    plan: 'trial' as 'trial' | 'basic' | 'pro' | 'perpetual',
    font: 'Noto Sans',
    color_profile: 'indigo'
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const result = await onboardFirmAction({
      name: form.name,
      slug: form.slug,
      city: form.city,
      ownerEmail: form.ownerEmail,
      ownerName: form.ownerName,
      initialPassword: form.password || undefined,
      plan: form.plan,
      font: form.font,
      color_profile: form.color_profile
    })

    if (result.success) {
      setSuccess(result)
    } else {
      setError(result.error || 'Failed to onboard firm')
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-[var(--surface)] border border-[var(--border)] rounded-xl p-5 text-center space-y-8 animate-in fade-in zoom-in duration-500 shadow-xl shadow-black/5">
           <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto ring-8 ring-emerald-50/50">
              <CheckCircle2 size={40} />
           </div>
           <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight">Onboarding Complete</h1>
              <p className="opacity-50 text-sm leading-relaxed">
                 Firm <strong className="text-indigo-600">{form.name}</strong> has been successfully created.
              </p>
           </div>
           
           <div className="p-6 rounded-2xl bg-[var(--surface2)] border border-[var(--border)] text-left space-y-3 font-mono text-xs">
              <div className="flex justify-between border-b border-[var(--border)] pb-2">
                 <span className="opacity-40 uppercase">Owner Email:</span>
                 <span className="font-bold">{form.ownerEmail}</span>
              </div>
              <div className="flex justify-between border-b border-[var(--border)] pb-2">
                 <span className="opacity-40 uppercase">Initial PASS:</span>
                 <span className="font-bold">{form.password}</span>
              </div>
              <div className="flex justify-between border-b border-[var(--border)] pb-2">
                 <span className="opacity-40 uppercase">Assigned Plan:</span>
                 <span className="text-emerald-600 font-bold uppercase">{form.plan}</span>
              </div>
              <div className="flex justify-between pt-1">
                 <span className="opacity-40 uppercase">Login Path:</span>
                 <span className="text-indigo-600 font-bold">/login</span>
              </div>
           </div>

           <div className="grid grid-cols-1 gap-3">
              <button 
                onClick={() => router.push('/superadmin/dashboard')}
                className="w-full py-4 rounded-2xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-colors shadow-lg"
              >
                Go to Dashboard
              </button>
              <button 
                onClick={() => window.location.reload()}
                className="w-full py-2 rounded-xl text-[var(--text)] opacity-40 hover:opacity-100 font-bold transition-colors"
              >
                Onboard Another Firm
              </button>
           </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <div className="max-w-3xl mx-auto px-6 py-12 md:py-24 space-y-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[var(--border)]">
           <div className="space-y-2">
              <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs tracking-normal">
                 <div className="w-1.5 h-1.5 rounded-full bg-indigo-600" /> 
                 Control Plane
              </div>
              <h1 className="text-2xl font-bold tracking-tight">Firm Onboarding</h1>
              <p className="opacity-50 text-sm">Industrial Deployment & Managed Onboarding</p>
           </div>
           <button 
             onClick={() => router.push('/superadmin/dashboard')}
             className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-xs font-bold hover:bg-[var(--surface2)] transition-colors w-fit shadow-sm"
           >
             <ArrowLeft size={14} /> Back to Control Plane
           </button>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
           
           {/* Section 1: Firm Identity */}
           <div className="space-y-6">
              <div className="flex items-center gap-3 text-xs font-bold opacity-30 tracking-normal">
                 <Building2 size={14} /> Organization Details
              </div>
              
              <div className="space-y-4">
                 <div className="relative group">
                    <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 opacity-30 group-focus-within:opacity-100 transition-opacity" size={18} />
                    <input 
                      required
                      placeholder="Organization Name"
                      className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 outline-none transition-colors placeholder:opacity-40"
                      value={form.name}
                      onChange={e => setForm({...form, name: e.target.value})}
                    />
                 </div>

                 <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 opacity-30 font-bold text-sm">/</div>
                    <input 
                      required
                      placeholder="Subdomain / Slug"
                      className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 outline-none transition-colors placeholder:opacity-40 font-mono text-sm"
                      value={form.slug}
                      onChange={e => setForm({...form, slug: e.target.value.toLowerCase().replace(/\s+/g, '-')})}
                    />
                 </div>

                 <div className="relative group">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 opacity-30" size={18} />
                    <input 
                      placeholder="Operating City"
                      className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 outline-none transition-colors placeholder:opacity-40"
                      value={form.city}
                      onChange={e => setForm({...form, city: e.target.value})}
                    />
                 </div>
              </div>
           </div>

           {/* Section 2: Account Authority */}
           <div className="space-y-6">
              <div className="flex items-center gap-3 text-xs font-bold opacity-30 tracking-normal">
                 <User size={14} /> Account Authority
              </div>

              <div className="space-y-4">
                 <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 opacity-30" size={18} />
                    <input 
                      required
                      placeholder="Owner Full Name"
                      className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 outline-none transition-colors placeholder:opacity-40"
                      value={form.ownerName}
                      onChange={e => setForm({...form, ownerName: e.target.value})}
                    />
                 </div>

                 <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 opacity-30" size={18} />
                    <input 
                      required
                      type="email"
                      placeholder="Registered Email"
                      className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 outline-none transition-colors placeholder:opacity-40"
                      value={form.ownerEmail}
                      onChange={e => setForm({...form, ownerEmail: e.target.value})}
                    />
                 </div>

                  <div className="relative group">
                     <Lock className="absolute left-4 top-1/2 -translate-y-1/2 opacity-30 group-focus-within:opacity-100 transition-opacity" size={18} />
                     <input 
                       required
                       type={showPassword ? "text" : "password"}
                       placeholder="Initial Access Password"
                       className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-2xl py-4 pl-12 pr-12 focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 outline-none transition-colors placeholder:opacity-40"
                       value={form.password}
                       onChange={e => setForm({...form, password: e.target.value})}
                     />
                     <button
                       type="button"
                       onClick={() => setShowPassword(!showPassword)}
                       className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text)] opacity-30 hover:opacity-100 transition-opacity"
                     >
                       {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                     </button>
                  </div>

                  <div className="space-y-1.5 pt-1">
                     <label className="text-xs font-bold opacity-60 tracking-normal block">
                        Assigned Subscription Plan
                     </label>
                     <select
                       value={form.plan}
                       onChange={e => setForm({...form, plan: e.target.value as any})}
                       className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-2xl py-3.5 px-4 font-bold text-xs focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 outline-none transition-colors"
                     >
                        <option value="trial">30-Day Free Trial (Active)</option>
                        <option value="basic">Standard Growth (₹2,000 + ₹1,000/yr AMC)</option>
                        <option value="pro">Professional Scale (₹5,000 + ₹2,500/yr AMC)</option>
                        <option value="perpetual">Perpetual Enterprise (₹29,999 One-Time)</option>
                     </select>
                  </div>
              </div>
           </div>

           {/* Section 3: Platform Aesthetics */}
           <div className="md:col-span-2 space-y-8 pt-8 border-t border-[var(--border)]">
              <div className="flex items-center gap-3 text-xs font-bold opacity-30 tracking-normal">
                 <Palette size={14} /> Platform Aesthetics
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                 {/* Color Profile Selector */}
                 <div className="space-y-4">
                    <label className="text-sm font-bold opacity-60 flex items-center gap-2">
                       <Palette size={14} className="text-indigo-600" /> Primary Brand Accent
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                       {COLOR_PROFILES.map(cp => (
                          <button
                            key={cp.id}
                            type="button"
                            onClick={() => setForm({...form, color_profile: cp.id})}
                            className={`group relative p-4 rounded-2xl border-2 transition-colors text-left overflow-hidden ${
                              form.color_profile === cp.id 
                              ? 'border-indigo-600 bg-indigo-50/50' 
                              : 'border-[var(--border)] bg-[var(--surface)] hover:border-indigo-200'
                            }`}
                          >
                             <div 
                               className="w-6 h-6 rounded-full mb-3 shadow-inner ring-2 ring-white" 
                               style={{ backgroundColor: cp.color }} 
                             />
                             <div className="text-xs font-bold uppercase tracking-tighter leading-tight">{cp.name}</div>
                             {form.color_profile === cp.id && (
                                <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-indigo-600" />
                             )}
                          </button>
                       ))}
                    </div>
                 </div>

                 {/* Font Selector */}
                 <div className="space-y-4">
                    <label className="text-sm font-bold opacity-60 flex items-center gap-2">
                       <Type size={14} className="text-indigo-600" /> Corporate Typography
                    </label>
                    <div className="space-y-2">
                       {AVAILABLE_FONTS.map(f => (
                          <button
                            key={f.value}
                            type="button"
                            onClick={() => setForm({...form, font: f.value})}
                            className={`w-full p-4 rounded-2xl border-2 transition-colors text-left flex items-center justify-between ${
                              form.font === f.value 
                              ? 'border-indigo-600 bg-indigo-50/50' 
                              : 'border-[var(--border)] bg-[var(--surface)] hover:border-indigo-200'
                            }`}
                          >
                             <div className="space-y-0.5">
                                <div className="text-sm font-bold" style={{ fontFamily: f.value }}>{f.label.split('(')[0]}</div>
                                <div className="text-xs opacity-40 uppercase font-bold tracking-widest">{f.value}</div>
                             </div>
                             {form.font === f.value && (
                                <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-lg">
                                   <CheckCircle2 size={16} />
                                </div>
                             )}
                          </button>
                       ))}
                    </div>
                 </div>
              </div>
           </div>

           {/* Feedback & Submit */}
           <div className="md:col-span-2 pt-8">
              {error && (
                <div className="mb-6 p-4 bg-rose-50 border border-rose-100 text-rose-600 rounded-2xl flex items-center gap-3 animate-in slide-in-from-top-2">
                   <AlertCircle size={20} />
                   <span className="text-sm font-bold">{error}</span>
                </div>
              )}

              <button 
                disabled={loading}
                className="w-full py-5 rounded-[1.5rem] bg-indigo-600 text-white font-bold text-lg hover:bg-indigo-700 transition-colors shadow-xl flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" /> : 'Authorize Organization Deployment'}
              </button>
             
              <div className="mt-8 p-6 rounded-2xl bg-indigo-50 border border-indigo-100 space-y-4">
                 <div className="text-xs font-bold text-indigo-600 tracking-normal">Platform Deployment Note</div>
                 <p className="text-xs text-indigo-900/60 leading-relaxed font-medium">
                    This action creates a new isolated workspace. The owner will be automatically verified and a temporary password will be assigned. System-level audits can be managed from the Supabase controller.
                 </p>
              </div>
           </div>
        </form>

      </div>
    </div>
  )
}
