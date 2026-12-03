'use client'

import Link from 'next/link'
import { useI18n } from '@/lib/i18n/context'
import { APP_VERSION, APP_COMMIT_ID } from '@/lib/utils'
import { ChitVaultLogo } from '@/components/ui/ChitVaultLogo'
import { PublicHeader } from '@/components/PublicHeader'
import { 
  ArrowRight, ShieldCheck, CheckCircle2, Gavel, 
  TrendingUp, MessageCircle, FileText, Lock, 
  Calculator, Wallet, Banknote, Users
} from 'lucide-react'

const COPY = {
  en: {
    subtitle: 'Chit Fund Ledger',
    nav: {
      features: 'Capabilities',
      schemes: 'Schemes',
      plans: 'Pricing',
      workflow: 'Workflow',
      security: 'Compliance',
      faq: 'FAQ',
      signIn: 'Sign in',
      startTrial: 'Start free trial',
    },
    hero: {
      title: 'The digital ledger for auction chit funds',
      desc: 'Record monthly bids, split dividends to the rupee, track subscriber payment streaks, settle prize payouts with guarantor records, and send WhatsApp receipts from one isolated firm workspace.',
      ctaPrimary: 'Start 30-day free trial',
      ctaSecondary: 'View plans (from ₹2,000)',
      b1: '6 auction schemes supported',
      b2: '80mm thermal & A4 audit prints',
      b3: 'English & Tamil (தமிழ்) UI',
      b4: 'Zero transaction commissions',
    },
    preview: {
      title: 'Group A — 10L Monthly (20 Months)',
      sub: 'Auction dividend split • Cycle M7 (Apr 2026)',
      badgeRecorded: 'M7 Recorded',
      badgeFee: 'Foreman fee: 5% (₹50,000)',
      c1Label: 'Gross chit value',
      c1Sub: '20 tickets',
      c2Label: 'Winning auction discount',
      c2Sub: '28% bid (within 30% statutory cap)',
      c3Label: 'Net prize payout',
      c3Sub: 'Winner: Ticket #12 (M. Ramesh)',
      c4Label: 'Member net due',
      c4Sub: 'Dividend: ₹11,500 per member',
      streakTitle: '20-month cycle register',
      streakCount: '7 of 20 completed',
    },
    features: {
      heading: 'Everything required to run chit operations daily',
      sub: 'Built for firm owners, office cashiers, and field collection staff — without spreadsheets or paper carbon books.',
      items: [
        { title: 'Auction engine & 6 schemes', desc: 'Supports Dividend Sharing, Accumulation, Hybrid Split, Bounded Auction, Lottery, and Fixed Rotation with 5% commission and 30%/40% bid ceiling checks.' },
        { title: 'One-tap WhatsApp receipts', desc: 'Log cash, UPI, bank transfer, or cheque payments and send formatted receipts with ticket number, applied month, and remaining balance via WhatsApp.' },
        { title: 'Defaulter & streak radar', desc: 'Color-coded payment streaks highlight paid cycles vs. overdue installments, partial payments, and total arrears with direct WhatsApp or phone reminders.' },
        { title: 'Prize settlement & sureties', desc: 'Record winner disbursements with automatic deduction of pending arrears, guarantor details, promissory notes, and printable payout vouchers.' },
        { title: 'Daybook & cash denominations', desc: 'Track daily inflows, winner payouts, foreman commission, and physical cash note counts (₹500, ₹200, ₹100, ₹50) to catch counter variance immediately.' },
        { title: 'Historical ledger recalculation', desc: 'Reschedule auction dates or correct an earlier entry without breaking historical balances — recalculates dividends and member dues across cycles.' },
        { title: 'Thermal 80mm, A4 & CSV exports', desc: 'Print 80mm thermal receipts for field agents, blank auction sheets for monthly meetings, or A4 statements and CSV exports for your accountant.' },
        { title: 'Staff roles & counter PIN lock', desc: 'Invite office managers and collection staff with role-scoped permissions, activity audit logs, and an instant 4-digit PIN screen lock for counter hours.' },
        { title: 'Tenant isolation & bilingual UI', desc: 'Every firm operates in an isolated tenant schema with Row-Level Security, strict 10-digit mobile checks, and full English / Tamil (தமிழ்) switching.' },
      ],
    },
    workflow: {
      heading: 'Three-step monthly cycle',
      sub: 'From ticket allocation to auction dividend split and member receipt delivery.',
      steps: [
        { num: 'Step 01', title: 'Create group & assign tickets', desc: 'Set chit value, duration, scheme type, and foreman commission (5%). Enroll subscribers and assign ticket numbers.' },
        { num: 'Step 02', title: 'Record auction & auto-split', desc: 'Enter the winning discount. ChitVault deducts foreman commission, splits the net dividend across members, and updates net dues.' },
        { num: 'Step 03', title: 'Collect, settle & print', desc: 'Log installment collections, send WhatsApp receipts, record prize settlements with guarantor details, and close the daybook.' },
      ],
    },
    compliance: {
      heading: 'Your records stay private, isolated, and safe',
      desc: 'All firm ledgers, auctions, and subscriber details belong strictly to you. Data is encrypted in transit and at rest, isolated per firm via Row-Level Security, and never sold or shared with third parties.',
      p1: 'Encrypted & isolated per firm — no other operator or third party can view your records',
      p2: 'DPDP Act, 2023 compliant data handling & Chit Funds Act, 1982 calculation guardrails',
      p3: 'Automated cloud backups & immutable activity logs for every auction, receipt, and edit',
      formulaTitle: 'Ledger calculation formulas',
      f1Label: 'Dividend per member',
      f1Val: 'Dividend = (Auction Discount − Foreman Comm.) ÷ Total Members',
      f2Label: 'Subscriber net monthly due',
      f2Val: 'Net Due = Standard Installment − Individual Dividend',
      f3Label: 'Prize payout to auction winner',
      f3Val: 'Net Payout = Chit Gross Value − Auction Discount',
    },
    faq: {
      heading: 'Frequently asked questions',
      items: [
        { q: 'Can I edit auction dates if our monthly meeting moves?', a: 'Yes. You can update the start date or actual auction dates at any time. The ledger sync console aligns month badges with recorded dates while preserving balances.' },
        { q: 'Do subscribers need to install an app?', a: 'No. Cashiers record payments and send pre-formatted WhatsApp receipts detailing the amount, ticket number, firm name, and applied month in one tap.' },
        { q: 'Can multiple staff users access the system?', a: 'Yes. ChitVault supports role-based access for Firm Owners, Office Staff, and Field Collection Agents with real-time audit logging.' },
        { q: 'How is pricing structured after the 30-day trial?', a: 'Flat software pricing starting at ₹2,000 setup + ₹1,000/year AMC (up to 10 groups) or ₹5,000 + ₹2,500/year for unlimited groups — with zero commission on collections.' },
      ],
    },
    cta: {
      heading: 'Start a 30-day free trial for your chit firm',
      desc: 'Full auction engine, WhatsApp receipts, thermal/A4 printing, and isolated tenant data — no card required.',
      primary: 'Start free trial',
      secondary: 'Sign in',
    },
    footer: {
      tagline: 'Digital ledger & auction system for chit funds',
      schemes: 'Chit Schemes',
      plans: 'Pricing & Plans',
      terms: 'Terms of Service',
      disclaimer: 'Regulatory Disclaimer',
      privacy: 'Privacy Policy',
      signIn: 'Sign In',
      startTrial: 'Start Free Trial',
    },
  },
  ta: {
    subtitle: 'சீட்டு கணக்கு பதிவேடு',
    nav: {
      features: 'வசதிகள்',
      schemes: 'திட்டங்கள்',
      plans: 'கட்டணம்',
      workflow: 'செயல்முறை',
      security: 'சட்ட பாதுகாப்பு',
      faq: 'கேள்விகள்',
      signIn: 'உள்நுழைக',
      startTrial: 'இலவச சோதனை',
    },
    hero: {
      title: 'ஏலச் சீட்டு நிறுவனங்களுக்கான டிஜிட்டல் கணக்குப் பதிவேடு',
      desc: 'மாதாந்திர ஏலத் தொகைகளைப் பதிவுசெய்து, தள்ளுபடி பங்கீட்டைத் துல்லியமாகக் கணக்கிட்டு, சந்தாதாரர்களின் நிலுவையைக் கண்காணித்து, WhatsApp ரசீதுகளை உடனுக்குடன் அனுப்புங்கள்.',
      ctaPrimary: '30-நாள் இலவச சோதனையைத் தொடங்குங்கள்',
      ctaSecondary: 'திட்ட கட்டணங்கள் (₹2,000 முதல்)',
      b1: '6 சீட்டு ஏல முறைகள்',
      b2: '80mm தெர்மல் & A4 பிரிண்ட்',
      b3: 'தமிழ் & ஆங்கிலம் (EN/TA)',
      b4: 'வசூல் கமிஷன் 0%',
    },
    preview: {
      title: 'குழு A — 10 லட்சம் மாதாந்திரச் சீட்டு (20 மாதங்கள்)',
      sub: 'ஏல தள்ளுபடி பங்கீடு • சுழற்சி M7 (ஏப்ரல் 2026)',
      badgeRecorded: 'M7 பதிவு செய்யப்பட்டது',
      badgeFee: 'நடத்துநர் கமிஷன்: 5% (₹50,000)',
      c1Label: 'மொத்த சீட்டு மதிப்பு',
      c1Sub: '20 உறுப்பினர்கள்',
      c2Label: 'வெற்றி பெற்ற ஏலத் தள்ளுபடி',
      c2Sub: '28% ஏலம் (30% வரம்பிற்குள்)',
      c3Label: 'நிகர பட்டுவாடா தொகை',
      c3Sub: 'வெற்றியாளர்: சீட்டு #12 (M. ரமேஷ்)',
      c4Label: 'உறுப்பினர் செலுத்த வேண்டியது',
      c4Sub: 'தள்ளுபடி பங்கு: ₹11,500 / நபர்',
      streakTitle: '20-மாத சுழற்சி பதிவேடு',
      streakCount: '20-ல் 7 முடிந்தது',
    },
    features: {
      heading: 'தினசரி சீட்டு நிர்வாகத்திற்கான முழுமையான வசதிகள்',
      sub: 'உரிமையாளர்கள், காசாளர்கள் மற்றும் வசூல் முகவர்களுக்காக எளிமையாக உருவாக்கப்பட்டது.',
      items: [
        { title: 'ஏலக் கணக்கீடு & 6 சீட்டு முறைகள்', desc: 'தவணை தள்ளுபடி, சேமிப்பு முறை, கலப்பு பங்கீடு, வரம்பு ஏலம், குலுக்கல் மற்றும் சுழற்சி முறைகளுடன் 5% கமிஷன் & 30%/40% வரம்பு கண்காணிப்பு.' },
        { title: 'ஒரே கிளிக்கில் WhatsApp ரசீது', desc: 'ரொக்கம், UPI, வங்கிப் பரிமாற்றம் அல்லது காசோலை வசூல்களைப் பதிவுசெய்து, சீட்டு எண் மற்றும் மீதித் தொகையுடன் WhatsApp ரசீது அனுப்பலாம்.' },
        { title: 'நிலுவை & தவணைக் கண்காணிப்பு', desc: 'வண்ணக் குறியீடுகள் மூலம் கட்டிய மாதங்கள், பகுதி கட்டணங்கள் மற்றும் தாமதமான நிலுவைகளை உடனே கண்டறிந்து நினைவூட்டல் அனுப்பலாம்.' },
        { title: 'பட்டுவாடா & ஜாமீன் பதிவு', desc: 'வெற்றியாளர்களுக்குத் தொகை வழங்கும்போது நிலுவையைக் கழித்து, ஜாமீன்தாரர் விவரங்கள், உறுதிமொழிப் பத்திரம் மற்றும் வவுச்சர் அச்சிடலாம்.' },
        { title: 'தினசரி கையேடு & நோட்டு கணக்கு', desc: 'தினசரி வரவு, செலவு, கமிஷன் மற்றும் ₹500, ₹200, ₹100, ₹50 நோட்டு எண்ணிக்கையைச் சரிபார்த்து காசு வித்தியாசத்தைத் தவிர்க்கலாம்.' },
        { title: 'பழைய கணக்கு மறுசீரமைப்பு', desc: 'ஏலத் தேதியை மாற்றினாலோ அல்லது பழைய பதிவைத் திருத்தினாலோ அனைத்து மாதங்களின் இருப்பும் தானாகவே சரியாகக் கணக்கிடப்படும்.' },
        { title: '80mm தெர்மல், A4 & CSV ஏற்றுமதி', desc: 'வசூல் முகவர்களுக்கு 80mm தெர்மல் ரசீது, ஏலக் கூட்டங்களுக்கு வெற்றுப் படிவம், தணிக்கைக்கு A4 அறிக்கை மற்றும் CSV ஏற்றுமதி வசதி.' },
        { title: 'பணியாளர் அனுமதி & PIN பூட்டு', desc: 'மேலாளர்கள் மற்றும் வசூல் ஊழியர்களுக்குத் தனித்தனி அனுமதிகள், செயல்பாட்டுப் பதிவுகள் மற்றும் 4-இலக்க PIN திரைப் பூட்டு வசதி.' },
        { title: 'தனித்தனி தரவுப் பாதுகாப்பு', desc: 'ஒவ்வொரு நிறுவனத்திற்கும் தனித்தனி பாதுகாக்கப்பட்ட தரவுத்தளம், 10-இலக்க மொபைல் சரிபார்ப்பு மற்றும் தமிழ் / ஆங்கில மொழி மாற்றம்.' },
      ],
    },
    workflow: {
      heading: 'மூன்று-படி மாதாந்திர செயல்முறை',
      sub: 'உறுப்பினர் சேர்க்கை முதல் ஏலப் பங்கீடு மற்றும் ரசீது வழங்கல் வரை.',
      steps: [
        { num: 'படி 01', title: 'குழு தொடங்குதல் & சீட்டு ஒதுக்கீடு', desc: 'சீட்டு மதிப்பு, மாதங்கள், சீட்டு முறை மற்றும் 5% கமிஷனை நிர்ணயித்து உறுப்பினர்களுக்குச் சீட்டு எண்களை ஒதுக்குங்கள்.' },
        { num: 'படி 02', title: 'ஏலம் பதிவு & தானியங்கி பங்கீடு', desc: 'ஏலத் தள்ளுபடியை உள்ளிடுங்கள். கமிஷன் கழிக்கப்பட்டு அனைத்து உறுப்பினர்களுக்கும் தள்ளுபடி பங்கு தானாகப் பிரிக்கப்படும்.' },
        { num: 'படி 03', title: 'வசூல், பட்டுவாடா & பிரிண்ட்', desc: 'தவணைகளைப் பதிவுசெய்து WhatsApp ரசீது அனுப்பி, வெற்றியாளர் பட்டுவாடா மற்றும் தினசரி கணக்கை நிறைவு செய்யுங்கள்.' },
      ],
    },
    compliance: {
      heading: 'உங்கள் தரவுகளும் கணக்குப் பதிவுகளும் 100% பாதுகாப்பானவை',
      desc: 'உங்கள் நிறுவனத்தின் சீட்டு கணக்குகள், ஏலங்கள் மற்றும் உறுப்பினர் விவரங்கள் உங்களுக்கே உரியவை. அனைத்துத் தரவுகளும் குறியாக்கம் (Encryption) செய்யப்பட்டு, தனித்தனி நிறுவன அளவில் பாதுகாக்கப்படுகின்றன; மூன்றாம் தரப்பினருடன் ஒருபோதும் பகிரப்படாது.',
      p1: 'தனித்தனி நிறுவனத் தரவுப் பாதுகாப்பு — உங்கள் பதிவுகளை வேறு யாரும் பார்க்க முடியாது',
      p2: 'DPDP 2023 தரவுப் பாதுகாப்புச் சட்டம் & சீட்டு நிதிச் சட்டம் 1982 விதிகளுக்கு உட்பட்டது',
      p3: 'தானியங்கி கிளவுட் காப்புப்பிரதி (Backup) & ஒவ்வொரு பதிவுக்கும் மாற்ற முடியாத தணிக்கை வரலாறு',
      formulaTitle: 'கணக்கீட்டு சூத்திரங்கள்',
      f1Label: 'ஒரு உறுப்பினருக்கான தள்ளுபடி பங்கு',
      f1Val: 'பங்கு = (ஏலத் தள்ளுபடி − நடத்துநர் கமிஷன்) ÷ மொத்த உறுப்பினர்கள்',
      f2Label: 'உறுப்பினர் நிகர மாதாந்திர தவணை',
      f2Val: 'நிகர தவணை = மாதாந்திரத் தவணை − தள்ளுபடி பங்கு',
      f3Label: 'வெற்றியாளருக்கான நிகர பட்டுவாடா',
      f3Val: 'நிகர பட்டுவாடா = மொத்த சீட்டு மதிப்பு − ஏலத் தள்ளுபடி',
    },
    faq: {
      heading: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
      items: [
        { q: 'மாதாந்திர ஏலத் தேதி மாறினால் திருத்த முடியுமா?', a: 'ஆம். தொடக்கத் தேதி அல்லது உண்மையான ஏலத் தேதியை எப்போது வேண்டுமானாலும் மாற்றலாம். கணக்கு இருப்பு பாதுகாப்பாகச் சீரமைக்கப்படும்.' },
        { q: 'உறுப்பினர்கள் தனியாக செயலி (App) நிறுவ வேண்டுமா?', a: 'தேவையில்லை. காசாளர் பணத்தைப் பதிவுசெய்தவுடன் ஒரே கிளிக்கில் WhatsApp வழியாக ரசீது அனுப்பலாம்.' },
        { q: 'ஒரே நேரத்தில் பல பணியாளர்கள் பயன்படுத்தலாமா?', a: 'ஆம். உரிமையாளர், அலுவலகப் பணியாளர் மற்றும் வசூல் முகவர்கள் எனப் பல்வேறு நிலைகளில் அனுமதிகள் வழங்கிப் பயன்படுத்தலாம்.' },
        { q: '30-நாள் சோதனைக்குப் பிறகு கட்டணம் எவ்வளவு?', a: 'ஆண்டுக்கு ₹2,000 (+ ₹1,000 AMC) முதல் நிலையான மென்பொருள் கட்டணம் மட்டுமே. வசூல் தொகையில் எந்தக் கமிஷனும் கிடையாது.' },
      ],
    },
    cta: {
      heading: 'உங்கள் சீட்டு நிறுவனத்திற்கு 30-நாள் இலவச சோதனையைத் தொடங்குங்கள்',
      desc: 'முழு ஏலக் கணக்கீடு, WhatsApp ரசீது மற்றும் தெர்மல்/A4 பிரிண்ட் வசதிகள் — கிரெடிட் கார்டு தேவையில்லை.',
      primary: 'இலவச சோதனையைத் தொடங்குக',
      secondary: 'உள்நுழைக',
    },
    footer: {
      tagline: 'சீட்டு நிறுவனங்களுக்கான டிஜிட்டல் கணக்கு மற்றும் ஏலப் பதிவேடு',
      schemes: 'சீட்டு திட்டங்கள்',
      plans: 'கட்டணத் திட்டங்கள்',
      terms: 'சேவை விதிமுறைகள்',
      disclaimer: 'சட்ட அறிவிப்பு',
      privacy: 'தனியுரிமைக் கொள்கை',
      signIn: 'உள்நுழைக',
      startTrial: 'இலவச சோதனை',
    },
  },
} as const

const FEATURE_ICONS = [Gavel, MessageCircle, TrendingUp, Wallet, Banknote, Calculator, FileText, Users, Lock]

export function LandingClient() {
  const { lang, setLang } = useI18n()
  const c = COPY[lang] || COPY.en

  return (
    <div className="min-h-screen bg-[var(--pub-bg)] text-slate-900 flex flex-col justify-between selection:bg-[var(--pub-primary)] selection:text-white">
      <PublicHeader />

      {/* ── Compact Split Hero & Live Ledger Preview ── */}
      <section className="py-8 sm:py-10 px-4 sm:px-6 bg-[var(--pub-bg)]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left: Value Prop & Actions */}
          <div className="lg:col-span-6">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 leading-tight mb-3">
              {c.hero.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed mb-5">
              {c.hero.desc}
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-5">
              <Link 
                href={`/start-trial?lang=${lang}`} 
                className="px-5 py-2.5 rounded-xl bg-[var(--pub-primary)] hover:bg-[var(--pub-primary-hover)] text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors"
              >
                <span>{c.hero.ctaPrimary}</span>
                <ArrowRight size={16} />
              </Link>
              <Link 
                href={`/plans?lang=${lang}`} 
                className="text-sm font-semibold text-[var(--pub-secondary)] hover:text-[var(--pub-primary)] hover:underline px-2 py-2 transition-colors"
              >
                {c.hero.ctaSecondary}
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-medium text-slate-700">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-[var(--pub-green)] shrink-0" /> {c.hero.b1}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-[var(--pub-green)] shrink-0" /> {c.hero.b2}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-[var(--pub-green)] shrink-0" /> {c.hero.b3}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-[var(--pub-green)] shrink-0" /> {c.hero.b4}
              </span>
            </div>
          </div>

          {/* Right: Compact Live Ledger Console Preview */}
          <div id="interactive-preview" className="lg:col-span-6 rounded-xl border border-[var(--pub-border-primary)] bg-white shadow-sm p-4 relative overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div>
                <div className="text-sm font-bold text-slate-900">{c.preview.title}</div>
                <div className="text-xs text-slate-500">{c.preview.sub}</div>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono tabular-nums">
                <span className="px-2 py-0.5 rounded-md bg-[var(--pub-tint-primary)] text-[var(--pub-primary)] font-semibold border border-[var(--pub-border-primary)]">{c.preview.badgeRecorded}</span>
                <span className="px-2 py-0.5 rounded-md bg-[var(--pub-tint-secondary)] text-[var(--pub-secondary)] font-medium">{c.preview.badgeFee}</span>
              </div>
            </div>

            {/* 2x2 Key Ledger Figures */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                <div className="text-xs font-medium text-slate-500">{c.preview.c1Label}</div>
                <div className="text-xl font-bold font-mono tabular-nums text-slate-900 mt-0.5">₹10,00,000</div>
                <div className="text-xs text-slate-500 mt-0.5"><span className="font-mono tabular-nums">₹50,000</span> × {c.preview.c1Sub}</div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                <div className="text-xs font-medium text-slate-500">{c.preview.c2Label}</div>
                <div className="text-xl font-bold font-mono tabular-nums text-rose-600 mt-0.5">₹2,80,000</div>
                <div className="text-xs text-slate-500 mt-0.5">{c.preview.c2Sub}</div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                <div className="text-xs font-medium text-slate-500">{c.preview.c3Label}</div>
                <div className="text-xl font-bold font-mono tabular-nums text-[var(--pub-secondary)] mt-0.5">₹7,20,000</div>
                <div className="text-xs text-[var(--pub-accent)] font-medium mt-0.5">{c.preview.c3Sub}</div>
              </div>

              <div className="p-3 rounded-xl bg-[var(--pub-tint-primary)] border border-[var(--pub-border-primary)]">
                <div className="text-xs font-medium text-[var(--pub-primary)]">{c.preview.c4Label}</div>
                <div className="text-xl font-bold font-mono tabular-nums text-[var(--pub-primary)] mt-0.5">₹38,500</div>
                <div className="text-xs text-[var(--pub-primary)] font-medium mt-0.5">{c.preview.c4Sub}</div>
              </div>
            </div>

            {/* 20-Month Stamped Cycle Strip */}
            <div className="mt-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="flex items-center justify-between text-xs font-semibold mb-2">
                <span className="text-slate-700">{c.preview.streakTitle}</span>
                <span className="text-[var(--pub-accent)] font-mono tabular-nums">{c.preview.streakCount}</span>
              </div>
              <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
                {[...Array(7)].map((_, i) => (
                  <div key={i} className="flex-1 min-w-[26px] h-7 rounded-md bg-[var(--pub-primary)] text-white flex items-center justify-center text-xs font-mono font-semibold">
                    M{i+1}
                  </div>
                ))}
                {[...Array(13)].map((_, i) => (
                  <div key={i} className="flex-1 min-w-[26px] h-7 rounded-md border border-dashed border-slate-300 text-slate-500 flex items-center justify-center text-xs font-mono font-medium">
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
              {c.features.heading}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              {c.features.sub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {c.features.items.map((item, idx) => {
              const Icon = FEATURE_ICONS[idx] || Gavel
              return (
                <div key={idx} className="p-4 rounded-xl bg-[var(--pub-bg)] border border-[var(--pub-border-primary)]">
                  <div className="flex items-center gap-2.5 mb-2">
                    <Icon size={18} strokeWidth={1.75} className="text-[var(--pub-primary)] shrink-0" />
                    <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── 3-Step Workflow ── */}
      <section id="how-it-works" className="py-10 px-4 sm:px-6 bg-[var(--pub-bg)]">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-6">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              {c.workflow.heading}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              {c.workflow.sub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {c.workflow.steps.map((s, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-white border border-[var(--pub-border-primary)]">
                <div className="text-xs font-mono font-bold text-[var(--pub-secondary)] mb-1.5">{s.num}</div>
                <h3 className="text-base font-bold text-slate-900 mb-1.5">{s.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Compliance & Mathematical Ground Truth ── */}
      <section id="security" className="py-10 px-4 sm:px-6 bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <ShieldCheck size={20} strokeWidth={1.75} className="text-[var(--pub-primary)] shrink-0" />
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                {c.compliance.heading}
              </h2>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              {c.compliance.desc}
            </p>
            <div className="space-y-2 text-xs font-medium text-slate-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[var(--pub-green)] shrink-0" />
                <span>{c.compliance.p1}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[var(--pub-green)] shrink-0" />
                <span>{c.compliance.p2}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[var(--pub-green)] shrink-0" />
                <span>{c.compliance.p3}</span>
              </div>
            </div>
          </div>

          <div className="bg-[var(--pub-bg)] p-4 rounded-xl border border-[var(--pub-border-primary)]">
            <h3 className="text-xs font-bold text-[var(--pub-secondary)] mb-3">{c.compliance.formulaTitle}</h3>
            <div className="space-y-2.5 font-mono text-xs">
              <div className="p-3 rounded-lg bg-white border border-slate-200">
                <div className="text-slate-500 mb-0.5">{c.compliance.f1Label}</div>
                <div className="font-semibold text-slate-900">{c.compliance.f1Val}</div>
              </div>
              <div className="p-3 rounded-lg bg-white border border-slate-200">
                <div className="text-slate-500 mb-0.5">{c.compliance.f2Label}</div>
                <div className="font-semibold text-slate-900">{c.compliance.f2Val}</div>
              </div>
              <div className="p-3 rounded-lg bg-[var(--pub-tint-secondary)] border border-[var(--pub-border-secondary)]">
                <div className="text-[var(--pub-secondary)] mb-0.5">{c.compliance.f3Label}</div>
                <div className="font-semibold text-[var(--pub-secondary)]">{c.compliance.f3Val}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ Section ── */}
      <section id="faq" className="py-10 px-4 sm:px-6 bg-[var(--pub-bg)]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl font-bold text-slate-900 tracking-tight mb-5">
            {c.faq.heading}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {c.faq.items.map((item, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-white border border-[var(--pub-border-primary)]">
                <h3 className="font-bold text-sm text-slate-900 mb-1.5">{item.q}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-8 px-4 sm:px-6 bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto rounded-xl bg-[var(--pub-tint-primary)] border border-[var(--pub-border-primary)] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">{c.cta.heading}</h2>
            <p className="text-xs text-slate-600 mt-1">{c.cta.desc}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href={`/start-trial?lang=${lang}`}
              className="px-5 py-2.5 rounded-xl bg-[var(--pub-primary)] hover:bg-[var(--pub-primary-hover)] text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
            >
              <span>{c.cta.primary}</span>
              <ArrowRight size={15} />
            </Link>
            <Link
              href={`/login?lang=${lang}`}
              className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-[var(--pub-secondary)] font-semibold text-xs sm:text-sm border border-[var(--pub-border-secondary)] transition-colors"
            >
              {c.cta.secondary}
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-slate-200 py-8 px-4 sm:px-6 text-xs text-slate-500 bg-[var(--pub-bg)]">
        <div className="max-w-6xl mx-auto space-y-5">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
            <div className="flex items-center gap-2.5">
              <ChitVaultLogo size={26} />
              <div>
                <span className="font-bold text-sm text-slate-800 block font-brand">CHITVAULT</span>
                <span className="text-xs text-slate-500">{c.footer.tagline}</span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-5 text-xs font-semibold">
              <Link href="/schemes" className="hover:text-[var(--pub-primary)] transition-colors">{c.footer.schemes}</Link>
              <Link href="/plans" className="hover:text-[var(--pub-primary)] transition-colors">{c.footer.plans}</Link>
              <Link href="/legal/terms" className="hover:text-[var(--pub-primary)] transition-colors">{c.footer.terms}</Link>
              <Link href="/legal/disclaimer" className="hover:text-[var(--pub-primary)] transition-colors">{c.footer.disclaimer}</Link>
              <Link href="/legal/privacy" className="hover:text-[var(--pub-primary)] transition-colors">{c.footer.privacy}</Link>
              <Link href="/login" className="hover:text-[var(--pub-secondary)] transition-colors">{c.footer.signIn}</Link>
              <Link href="/start-trial" className="text-[var(--pub-primary)] hover:underline font-bold">{c.footer.startTrial}</Link>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500">
            <p>
              &copy; {new Date().getFullYear()} <span className="font-bold text-slate-700" translate="no">CHITVAULT</span>. All rights reserved.
            </p>
            <p className="text-xs text-slate-500 font-medium">
              Developed by <span className="text-slate-700 font-semibold" translate="no">SEYON NEXA LABS</span> (A subsidiary of <Link href="https://nvisionsystems.in" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--pub-primary)] underline decoration-dotted text-slate-700 transition-colors" translate="no">NVISION SYSTEMS</Link>) &bull; v{APP_VERSION} ({APP_COMMIT_ID})
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
