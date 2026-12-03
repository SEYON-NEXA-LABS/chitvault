'use client'

import Link from 'next/link'
import { ChitVaultLogo } from '@/components/ui/ChitVaultLogo'
import { PublicHeader } from '@/components/PublicHeader'
import { useI18n } from '@/lib/i18n/context'
import { APP_VERSION, APP_COMMIT_ID } from '@/lib/utils'

const LAYOUT_COPY = {
  en: {
    subtitle: 'Digital ledger & auction system for chit funds',
    home: 'Home',
    schemes: 'Chit Schemes',
    plans: 'Pricing & Plans',
    terms: 'Terms of Service',
    disclaimer: 'Regulatory Disclaimer',
    privacy: 'Privacy Policy',
  },
  ta: {
    subtitle: 'சீட்டு நிறுவனங்களுக்கான டிஜிட்டல் கணக்கு மற்றும் ஏலப் பதிவேடு',
    home: 'முகப்பு',
    schemes: 'சீட்டு திட்டங்கள்',
    plans: 'கட்டணத் திட்டங்கள்',
    terms: 'சேவை விதிமுறைகள்',
    disclaimer: 'சட்ட அறிவிப்பு',
    privacy: 'தனியுரிமைக் கொள்கை',
  },
} as const

export default function SchemesLayout({ children }: { children: React.ReactNode }) {
  const { lang } = useI18n()
  const c = LAYOUT_COPY[lang] || LAYOUT_COPY.en

  return (
    <div className="min-h-screen bg-[var(--pub-bg)] text-slate-900 flex flex-col justify-between selection:bg-[var(--pub-primary)] selection:text-white">
      <PublicHeader />

      <main className="flex-1">
        {children}
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-slate-200 py-8 px-4 sm:px-6 text-xs text-slate-500 bg-white">
        <div className="max-w-6xl mx-auto space-y-5">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
            <div className="flex items-center gap-2.5">
              <ChitVaultLogo size={26} />
              <div>
                <span className="font-bold text-sm text-slate-800 block font-brand">CHITVAULT</span>
                <span className="text-xs text-slate-500">{c.subtitle}</span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-5 text-xs font-semibold">
              <Link href={`/?lang=${lang}`} className="hover:text-[var(--pub-primary)] transition-colors">{c.home}</Link>
              <Link href={`/schemes?lang=${lang}`} className="hover:text-[var(--pub-primary)] transition-colors">{c.schemes}</Link>
              <Link href={`/plans?lang=${lang}`} className="hover:text-[var(--pub-primary)] transition-colors">{c.plans}</Link>
              <Link href={`/legal/terms?lang=${lang}`} className="hover:text-[var(--pub-primary)] transition-colors">{c.terms}</Link>
              <Link href={`/legal/disclaimer?lang=${lang}`} className="hover:text-[var(--pub-primary)] transition-colors">{c.disclaimer}</Link>
              <Link href={`/legal/privacy?lang=${lang}`} className="hover:text-[var(--pub-primary)] transition-colors">{c.privacy}</Link>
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
