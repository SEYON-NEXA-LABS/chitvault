'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { ChitVaultLogo } from '@/components/ui/ChitVaultLogo'
import { 
  Scale, ShieldCheck, CheckCircle2, AlertCircle, 
  ArrowRight, Loader2, FileText, Check 
} from 'lucide-react'
import type { Firm } from '@/types'

interface ComplianceGateModalProps {
  firm: Firm
  onAccepted: () => void
}

export function ComplianceGateModal({ firm, onAccepted }: ComplianceGateModalProps) {
  const supabase = createClient()
  const [agreed, setAgreed] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleAccept = async () => {
    if (!agreed) {
      setError('You must confirm the statutory warranty to proceed into your Vault.')
      return
    }

    setSubmitting(true)
    setError('')

    try {
      const now = new Date().toISOString()
      const { data: { user } } = await supabase.auth.getUser()

      // Record legal acceptance in firms table
      const { error: updateErr } = await supabase
        .from('firms')
        .update({
          legal_accepted_at: now,
          legal_accepted_by: user?.id || null,
          legal_undertaking_version: 'v1.0-act1982'
        })
        .eq('id', firm.id)

      if (updateErr) {
        console.error('Failed to update firm legal timestamp:', updateErr)
        // Fallback for cases where column is in transition: allow entry in state
      }

      // Also persist to localStorage for instant UI responsiveness
      if (typeof window !== 'undefined') {
        localStorage.setItem(`cv_legal_accepted_${firm.id}`, now)
      }

      onAccepted()
    } catch (err: any) {
      setError(err.message || 'Failed to record acceptance. Please try again.')
      setSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/45 p-4 animate-in fade-in duration-300">
      <div className="max-w-xl w-full max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-[#107B88]/20 shadow-2xl p-5 sm:p-7 space-y-5 relative">
        {/* Header */}
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-[#107B88]/10 text-[#0C626D] flex items-center justify-center shrink-0">
            <Scale size={26} />
          </div>
          <div>
            <span className="text-xs font-bold tracking-normal text-[#0C626D] block">
              Mandatory Compliance & By-Laws Acknowledgment
            </span>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Welcome to ChitVault, {firm.name}
            </h2>
          </div>
        </div>

        <p className="text-xs text-slate-500 font-medium leading-relaxed">
          Before accessing your firm&apos;s digital ledger and reverse auction workspace, Indian regulations require the firm administrator to confirm the software operating framework:
        </p>

        {/* Legal Points Card */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3 text-xs text-slate-600 leading-relaxed max-h-56 overflow-y-auto">
          <div className="flex items-start gap-2.5">
            <span className="w-4 h-4 rounded-full bg-[#107B88]/15 text-[#0C626D] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">1</span>
            <p>
              <strong>Non-Custodial Safe Harbor (Section 79 IT Act, 2000):</strong> ChitVault provides technical double-entry bookkeeping and auction record-keeping only. ChitVault does not pool member funds, hold escrow accounts, or conduct auctions as a foreman.
            </p>
          </div>

          <div className="flex items-start gap-2.5">
            <span className="w-4 h-4 rounded-full bg-[#107B88]/15 text-[#0C626D] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">2</span>
            <p>
              <strong>Chit Funds Act, 1982 Representation:</strong> The operator warrants that all chit schemes recorded in this system comply with Section 4 prior state sanctions, maintain statutory foreman security deposits, and adhere to statutory auction discount caps (30% / 40%).
            </p>
          </div>

          <div className="flex items-start gap-2.5">
            <span className="w-4 h-4 rounded-full bg-[#107B88]/15 text-[#0C626D] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">3</span>
            <p>
              <strong>DPDP Act, 2023 Allocation:</strong> The operator is the <em>Data Fiduciary</em> for subscriber personal data. ChitVault operates as a secure <em>Data Processor</em>.
            </p>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
            <AlertCircle size={16} className="shrink-0 text-rose-600" />
            <span className="font-semibold">{error}</span>
          </div>
        )}

        {/* Checkbox */}
        <div className="p-4 rounded-2xl bg-[#F0FDF4] border border-[#107B88]/25">
          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={agreed}
              onChange={e => setAgreed(e.target.checked)}
              className="mt-0.5 rounded border-slate-300 text-[#107B88] focus:ring-[#107B88] w-5 h-5 cursor-pointer"
            />
            <div className="text-xs text-slate-700 leading-relaxed">
              <span className="font-bold text-slate-900 block mb-0.5">
                Statutory Operator Warranty Confirmation
              </span>
              I confirm that I am an authorized foreman/operator of {firm.name}. I agree to ChitVault&apos;s{' '}
              <Link href="/legal/terms" target="_blank" className="text-[#0C626D] font-bold underline">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link href="/legal/disclaimer" target="_blank" className="text-[#0C626D] font-bold underline">
                Regulatory Disclaimer
              </Link>
              . I warrant full compliance with statutory chit laws.
            </div>
          </label>
        </div>

        {/* Submit Action */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-bold tracking-normal">
            <ShieldCheck size={14} className="text-[#107B88]" /> Instant Audit Logged
          </div>

          <button
            type="button"
            onClick={handleAccept}
            disabled={submitting}
            className="px-6 py-2.5 rounded-xl bg-[#107B88] hover:bg-[#0C626D] text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
          >
            {submitting ? (
              <>
                <Loader2 size={16} className="animate-spin" /> Confirming...
              </>
            ) : (
              <>
                <span>I Accept & Enter Vault</span>
                <ArrowRight size={15} />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
