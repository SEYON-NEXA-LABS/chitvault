import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { APP_VERSION, APP_COMMIT_ID } from '@/lib/utils'
import { ChitVaultLogo } from '@/components/ui/ChitVaultLogo'
import { 
  ArrowRight, ShieldCheck, CheckCircle2, Gavel, 
  TrendingUp, MessageCircle, FileText, Lock, 
  Calculator, Wallet, Banknote, Users
} from 'lucide-react'

export const metadata = {
  title: 'ChitVault | Digital Ledger & Reverse Auction System for Chit Funds',
  description: 'Non-custodial double-entry ledger for Indian chit fund foremen. Automate reverse auctions, dividend splits, prize settlements, cashbook denominations, and WhatsApp receipts.'
}

export default async function LandingPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (user) {
    redirect('/dashboard')
  }

  return (
    <div className="min-h-screen bg-[#F8FBFA] text-slate-900 flex flex-col justify-between selection:bg-[#107B88] selection:text-white">
      {/* ── Top Navigation Bar ── */}
      <nav className="border-b border-slate-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <ChitVaultLogo size={34} showText subtitle="Chit Fund Ledger" />
          </Link>

          <div className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-600">
            <a href="#features" className="hover:text-[#107B88] transition-colors">Capabilities</a>
            <Link href="/schemes" className="hover:text-[#107B88] text-[#107B88] font-bold transition-colors">Schemes</Link>
            <Link href="/plans" className="hover:text-[#107B88] transition-colors">Pricing</Link>
            <a href="#how-it-works" className="hover:text-[#107B88] transition-colors">Workflow</a>
            <a href="#security" className="hover:text-[#107B88] transition-colors">Compliance</a>
            <a href="#faq" className="hover:text-[#107B88] transition-colors">FAQ</a>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link 
              href="/login" 
              className="text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#107B88] px-2.5 py-1.5 transition-colors"
            >
              Sign in
            </Link>
            <Link 
              href="/start-trial" 
              className="px-4 py-2 rounded-xl bg-[#107B88] hover:bg-[#0C626D] text-white font-semibold text-xs sm:text-sm transition-colors"
            >
              Start free trial
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Hero & Live Ledger Preview ── */}
      <section className="pt-10 pb-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 leading-tight mb-3">
              The digital ledger for reverse-auction chit funds
            </h1>
            <p className="text-base text-slate-600 font-normal leading-relaxed mb-6">
              Record monthly bids, split dividends to the rupee, track subscriber payment streaks, settle prize payouts with guarantor records, and send WhatsApp receipts from one isolated firm workspace.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-6">
              <Link 
                href="/start-trial" 
                className="px-6 py-3 rounded-xl bg-[#107B88] hover:bg-[#0C626D] text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors"
              >
                <span>Start 30-day free trial</span>
                <ArrowRight size={16} />
              </Link>
              <Link 
                href="/plans" 
                className="text-sm font-semibold text-[#0C626D] hover:underline px-2 py-2 transition-colors"
              >
                View plans (from ₹2,000)
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600 mb-8">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-[#107B88]" /> 6 auction schemes supported
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-[#107B88]" /> 80mm thermal &amp; A4 audit prints
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-[#107B88]" /> English &amp; Tamil (தமிழ்) UI
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-[#107B88]" /> Zero transaction commissions
              </span>
            </div>
          </div>

          {/* Live Ledger Console Preview */}
          <div id="interactive-preview" className="rounded-xl border border-slate-200 bg-white shadow-sm p-5 relative overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div>
                <div className="text-sm font-bold text-slate-900">Group A — 10L Monthly (20 Months)</div>
                <div className="text-xs text-slate-500">Reverse auction dividend split • Cycle M7 (Apr 2026)</div>
              </div>
              <div className="flex items-center gap-3 text-xs font-mono tabular-nums text-slate-600">
                <span className="px-2.5 py-1 rounded-lg bg-[#107B88]/10 text-[#0C626D] font-semibold">M7 Recorded</span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-medium">Foreman fee: 5% (₹50,000)</span>
              </div>
            </div>

            {/* 4 Key Ledger Figures */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                <div className="text-xs font-medium text-slate-500">Gross chit value</div>
                <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1">₹10,00,000</div>
                <div className="text-xs text-slate-500 mt-1"><span className="font-mono tabular-nums">₹50,000</span> × 20 tickets</div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                <div className="text-xs font-medium text-slate-500">Winning auction discount</div>
                <div className="text-2xl font-bold font-mono tabular-nums text-rose-600 mt-1">₹2,80,000</div>
                <div className="text-xs text-slate-500 mt-1">28% bid (within 30% statutory cap)</div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                <div className="text-xs font-medium text-slate-500">Net prize payout</div>
                <div className="text-2xl font-bold font-mono tabular-nums text-[#0C626D] mt-1">₹7,20,000</div>
                <div className="text-xs text-[#107B88] font-medium mt-1">Winner: Ticket #12 (M. Ramesh)</div>
              </div>

              <div className="p-4 rounded-xl bg-[#107B88]/8 border border-[#107B88]/25">
                <div className="text-xs font-medium text-[#0C626D]">Member net due</div>
                <div className="text-2xl font-bold font-mono tabular-nums text-[#08424A] mt-1">₹38,500</div>
                <div className="text-xs text-[#0C626D] font-medium mt-1">Dividend: <span className="font-mono tabular-nums">₹11,500</span> per member</div>
              </div>
            </div>

            {/* 20-Month Stamped Cycle Strip */}
            <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="flex items-center justify-between text-xs font-semibold mb-2.5">
                <span className="text-slate-700">20-month cycle register</span>
                <span className="text-slate-500 font-mono tabular-nums">7 of 20 completed</span>
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {[...Array(7)].map((_, i) => (
                  <div key={i} className="flex-1 min-w-[30px] h-8 rounded-lg bg-[#107B88] text-white flex items-center justify-center text-xs font-mono font-semibold" title={`Month M${i+1} recorded`}>
                    M{i+1}
                  </div>
                ))}
                {[...Array(13)].map((_, i) => (
                  <div key={i} className="flex-1 min-w-[30px] h-8 rounded-lg border border-dashed border-slate-300 text-slate-500 flex items-center justify-center text-xs font-mono font-medium" title={`Upcoming cycle M${i+8}`}>
                    M{i+8}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Complete Capabilities Matrix ── */}
      <section id="features" className="py-10 px-4 sm:px-6 border-y border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-6">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Everything required to run chit operations daily
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Built for firm owners, office cashiers, and field collection staff — without spreadsheets or paper carbon books.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[#F8FBFA] border border-slate-200">
              <div className="flex items-center gap-2.5 mb-2">
                <Gavel size={18} strokeWidth={1.75} className="text-[#107B88]" />
                <h3 className="text-base font-bold text-slate-900">Reverse auction &amp; 6 schemes</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Supports Dividend Sharing, Accumulation, Hybrid Split, Bounded Auction, Lottery, and Fixed Rotation with 5% foreman commission and 30%/40% bid ceiling checks.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F8FBFA] border border-slate-200">
              <div className="flex items-center gap-2.5 mb-2">
                <MessageCircle size={18} strokeWidth={1.75} className="text-[#107B88]" />
                <h3 className="text-base font-bold text-slate-900">One-tap WhatsApp receipts</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Log cash, UPI, bank transfer, or cheque payments and send formatted receipts with ticket number, applied month, and remaining balance via WhatsApp.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F8FBFA] border border-slate-200">
              <div className="flex items-center gap-2.5 mb-2">
                <TrendingUp size={18} strokeWidth={1.75} className="text-[#107B88]" />
                <h3 className="text-base font-bold text-slate-900">Defaulter &amp; streak radar</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Color-coded payment streaks highlight paid cycles vs. overdue installments, partial payments, and total arrears with direct WhatsApp or phone reminders.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F8FBFA] border border-slate-200">
              <div className="flex items-center gap-2.5 mb-2">
                <Wallet size={18} strokeWidth={1.75} className="text-[#107B88]" />
                <h3 className="text-base font-bold text-slate-900">Prize settlement &amp; sureties</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Record winner disbursements with automatic deduction of pending arrears, guarantor details, promissory notes, and printable payout vouchers.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F8FBFA] border border-slate-200">
              <div className="flex items-center gap-2.5 mb-2">
                <Banknote size={18} strokeWidth={1.75} className="text-[#107B88]" />
                <h3 className="text-base font-bold text-slate-900">Daybook &amp; cash denominations</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Track daily inflows, winner payouts, foreman commission, and physical cash note counts (₹500, ₹200, ₹100, ₹50) to catch counter variance immediately.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F8FBFA] border border-slate-200">
              <div className="flex items-center gap-2.5 mb-2">
                <Calculator size={18} strokeWidth={1.75} className="text-[#107B88]" />
                <h3 className="text-base font-bold text-slate-900">Historical ledger recalculation</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Reschedule auction dates or correct an earlier entry without breaking historical balances — recalculates dividends and member dues across cycles.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F8FBFA] border border-slate-200">
              <div className="flex items-center gap-2.5 mb-2">
                <FileText size={18} strokeWidth={1.75} className="text-[#107B88]" />
                <h3 className="text-base font-bold text-slate-900">Thermal 80mm, A4 &amp; CSV exports</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Print 80mm thermal receipts for field agents, blank auction sheets for monthly meetings, or A4 statements and CSV exports for your accountant.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F8FBFA] border border-slate-200">
              <div className="flex items-center gap-2.5 mb-2">
                <Users size={18} strokeWidth={1.75} className="text-[#107B88]" />
                <h3 className="text-base font-bold text-slate-900">Staff roles &amp; counter PIN lock</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Invite office managers and collection staff with role-scoped permissions, activity audit logs, and an instant 4-digit PIN screen lock for counter hours.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F8FBFA] border border-slate-200">
              <div className="flex items-center gap-2.5 mb-2">
                <Lock size={18} strokeWidth={1.75} className="text-[#107B88]" />
                <h3 className="text-base font-bold text-slate-900">Tenant isolation &amp; bilingual UI</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Every firm operates in an isolated tenant schema with Row-Level Security, strict 10-digit mobile checks, and full English / Tamil (தமிழ்) switching.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3-Step Workflow ── */}
      <section id="how-it-works" className="py-10 px-4 sm:px-6 bg-[#F8FBFA]">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-6">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Three-step monthly cycle
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              From ticket allocation to auction dividend split and member receipt delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-white border border-slate-200">
              <div className="text-xs font-mono font-bold text-[#107B88] mb-1.5">Step 01</div>
              <h3 className="text-base font-bold text-slate-900 mb-1.5">Create group &amp; assign tickets</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Set chit value, duration, scheme type, and foreman commission (5%). Enroll subscribers and assign ticket numbers.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white border border-slate-200">
              <div className="text-xs font-mono font-bold text-[#107B88] mb-1.5">Step 02</div>
              <h3 className="text-base font-bold text-slate-900 mb-1.5">Record auction &amp; auto-split</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Enter the winning discount. ChitVault deducts foreman commission, splits the net dividend across members, and updates net dues.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white border border-slate-200">
              <div className="text-xs font-mono font-bold text-[#107B88] mb-1.5">Step 03</div>
              <h3 className="text-base font-bold text-slate-900 mb-1.5">Collect, settle &amp; print</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Log installment collections, send WhatsApp receipts, record prize settlements with guarantor details, and close the daybook.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Compliance & Mathematical Ground Truth ── */}
      <section id="security" className="py-10 px-4 sm:px-6 bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <ShieldCheck size={20} strokeWidth={1.75} className="text-[#107B88]" />
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                Non-custodial ledger &amp; statutory guardrails
              </h2>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              ChitVault is strictly a bookkeeping and dividend-calculation utility. It never pools funds, processes payments, or acts as a foreman — keeping your firm&apos;s operations under your direct control.
            </p>
            <div className="space-y-2 text-xs font-medium text-slate-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#107B88] shrink-0" />
                <span>Aligned with Chit Funds Act, 1982 (5% commission &amp; 30%/40% discount caps)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#107B88] shrink-0" />
                <span>Section 79 IT Act, 2000 passive intermediary &amp; DPDP Act, 2023 data isolation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#107B88] shrink-0" />
                <span>Immutable user activity logs for every auction, receipt, and settlement edit</span>
              </div>
            </div>
          </div>

          <div className="bg-[#F8FBFA] p-4 rounded-xl border border-slate-200">
            <h3 className="text-xs font-bold text-[#0C626D] mb-3">Ledger calculation formulas</h3>
            <div className="space-y-2.5 font-mono text-xs">
              <div className="p-3 rounded-lg bg-white border border-slate-200">
                <div className="text-slate-500 mb-0.5">Dividend per member</div>
                <div className="font-semibold text-slate-900">Dividend = (Auction Discount − Foreman Comm.) ÷ Total Members</div>
              </div>
              <div className="p-3 rounded-lg bg-white border border-slate-200">
                <div className="text-slate-500 mb-0.5">Subscriber net monthly due</div>
                <div className="font-semibold text-slate-900">Net Due = Standard Installment − Individual Dividend</div>
              </div>
              <div className="p-3 rounded-lg bg-white border border-slate-200">
                <div className="text-slate-500 mb-0.5">Prize payout to auction winner</div>
                <div className="font-semibold text-[#0C626D]">Net Payout = Chit Gross Value − Auction Discount</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ Section ── */}
      <section id="faq" className="py-10 px-4 sm:px-6 bg-[#F8FBFA]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl font-bold text-slate-900 tracking-tight mb-5">
            Frequently asked questions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-white border border-slate-200">
              <h3 className="font-bold text-sm text-slate-900 mb-1.5">Can I edit auction dates if our monthly meeting moves?</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Yes. You can update the start date or actual auction dates at any time. The ledger sync console aligns month badges with recorded dates while preserving balances.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white border border-slate-200">
              <h3 className="font-bold text-sm text-slate-900 mb-1.5">Do subscribers need to install an app?</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                No. Cashiers record payments and send pre-formatted WhatsApp receipts detailing the amount, ticket number, firm name, and applied month in one tap.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white border border-slate-200">
              <h3 className="font-bold text-sm text-slate-900 mb-1.5">Can multiple staff users access the system?</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Yes. ChitVault supports role-based access for Firm Owners, Office Staff, and Field Collection Agents with real-time audit logging.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white border border-slate-200">
              <h3 className="font-bold text-sm text-slate-900 mb-1.5">How is pricing structured after the 30-day trial?</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Flat software pricing starting at ₹2,000 setup + ₹1,000/year AMC (up to 10 groups) or ₹5,000 + ₹2,500/year for unlimited groups — with zero commission on collections.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-8 px-4 sm:px-6 bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto rounded-xl bg-[#F8FBFA] border border-[#107B88]/25 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Start a 30-day free trial for your chit firm
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              Full auction engine, WhatsApp receipts, thermal/A4 printing, and isolated tenant data — no card required.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/start-trial"
              className="px-5 py-2.5 rounded-xl bg-[#107B88] hover:bg-[#0C626D] text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
            >
              <span>Start free trial</span>
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/login"
              className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-[#0C626D] font-semibold text-xs sm:text-sm border border-slate-200 transition-colors"
            >
              Sign in
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-slate-200 py-8 px-4 sm:px-6 text-xs text-slate-500 bg-[#F8FBFA]">
        <div className="max-w-6xl mx-auto space-y-5">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
            <div className="flex items-center gap-2.5">
              <ChitVaultLogo size={26} />
              <div>
                <span className="font-bold text-sm text-slate-800 block font-brand">CHITVAULT</span>
                <span className="text-xs text-slate-500">Digital ledger &amp; reverse-auction system for chit funds</span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-5 text-xs font-semibold">
              <Link href="/schemes" className="hover:text-[#107B88] transition-colors">Auction Schemes</Link>
              <Link href="/plans" className="hover:text-[#107B88] transition-colors">Pricing &amp; Plans</Link>
              <Link href="/legal/terms" className="hover:text-[#107B88] transition-colors">Terms of Service</Link>
              <Link href="/legal/disclaimer" className="hover:text-[#107B88] transition-colors">Regulatory Disclaimer</Link>
              <Link href="/legal/privacy" className="hover:text-[#107B88] transition-colors">Privacy Policy</Link>
              <Link href="/login" className="hover:text-[#107B88] transition-colors">Sign In</Link>
              <Link href="/start-trial" className="text-[#107B88] hover:underline font-bold">Start Free Trial</Link>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500">
            <p>
              &copy; {new Date().getFullYear()} <span className="font-bold text-slate-700" translate="no">CHITVAULT</span>. All rights reserved.
            </p>
            <p className="text-xs text-slate-500 font-medium">
              Developed by <span className="text-slate-700 font-semibold" translate="no">SEYON NEXA LABS</span> (A subsidiary of <Link href="https://nvisionsystems.in" target="_blank" rel="noopener noreferrer" className="hover:text-[#107B88] underline decoration-dotted text-slate-700 transition-colors" translate="no">NVISION SYSTEMS</Link>) &bull; v{APP_VERSION} ({APP_COMMIT_ID})
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
