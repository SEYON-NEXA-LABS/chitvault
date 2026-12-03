'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { useI18n } from '@/lib/i18n/context'
import { ChitVaultLogo } from '@/components/ui/ChitVaultLogo'

const HEADER_COPY = {
  en: {
    subtitle: 'Chit Fund Ledger',
    home: 'Home',
    schemes: 'Chit Schemes',
    plans: 'Plans',
    signIn: 'Sign in',
    startTrial: 'Start free trial',
  },
  ta: {
    subtitle: 'சீட்டு கணக்கு பதிவேடு',
    home: 'முகப்பு',
    schemes: 'சீட்டு திட்டங்கள்',
    plans: 'கட்டணம்',
    signIn: 'உள்நுழைக',
    startTrial: 'இலவச சோதனை',
  },
} as const

export function PublicHeader({ subtitle }: { subtitle?: string }) {
  const pathname = usePathname()
  const { lang, setLang } = useI18n()
  const c = HEADER_COPY[lang] || HEADER_COPY.en
  const [mobileOpen, setMobileOpen] = useState(false)

  const isHome = pathname === '/'
  const isSchemes = pathname === '/schemes'
  const isPlans = pathname === '/plans'
  const isStartTrial = pathname === '/start-trial'

  return (
    <nav className="border-b border-slate-200 bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <Link href={`/?lang=${lang}`} className="flex items-center gap-2.5 shrink-0">
          <ChitVaultLogo size={34} showText subtitle={subtitle || c.subtitle} />
        </Link>

        {/* Desktop Links (Consistent Across All Public Pages) */}
        <div className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-600">
          <Link
            href={`/?lang=${lang}`}
            className={isHome ? 'text-[var(--pub-primary)] font-bold' : 'hover:text-[var(--pub-primary)] transition-colors'}
          >
            {c.home}
          </Link>
          <Link
            href={`/schemes?lang=${lang}`}
            className={isSchemes ? 'text-[var(--pub-primary)] font-bold' : 'hover:text-[var(--pub-primary)] transition-colors'}
          >
            {c.schemes}
          </Link>
          <Link
            href={`/plans?lang=${lang}`}
            className={isPlans ? 'text-[var(--pub-primary)] font-bold' : 'hover:text-[var(--pub-primary)] transition-colors'}
          >
            {c.plans}
          </Link>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="flex items-center p-0.5 rounded-lg bg-[var(--pub-tint-primary)] border border-[var(--pub-border-primary)]">
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2 py-1 rounded-md text-xs font-bold transition-colors ${
                lang === 'en' ? 'bg-white text-[var(--pub-primary)] shadow-sm' : 'text-slate-600 hover:text-[var(--pub-primary)]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('ta')}
              className={`px-2 py-1 rounded-md text-xs font-bold transition-colors ${
                lang === 'ta' ? 'bg-white text-[var(--pub-primary)] shadow-sm' : 'text-slate-600 hover:text-[var(--pub-primary)]'
              }`}
            >
              தமிழ்
            </button>
          </div>

          <Link
            href={`/login?lang=${lang}`}
            className="hidden sm:inline-block text-xs sm:text-sm font-semibold text-slate-700 hover:text-[var(--pub-secondary)] px-2.5 py-1.5 transition-colors"
          >
            {c.signIn}
          </Link>

          {!isStartTrial && (
            <Link
              href={`/start-trial?lang=${lang}`}
              className="px-3.5 sm:px-4 py-2 rounded-xl bg-[var(--pub-primary)] hover:bg-[var(--pub-primary-hover)] text-white font-semibold text-xs sm:text-sm transition-colors"
            >
              {c.startTrial}
            </Link>
          )}

          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen(prev => !prev)}
            className="md:hidden p-2 rounded-lg border border-[var(--pub-border-primary)] text-slate-700 hover:text-[var(--pub-primary)] min-h-[40px] min-w-[40px] flex items-center justify-center"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1 text-xs font-semibold text-slate-700">
          <Link href={`/?lang=${lang}`} onClick={() => setMobileOpen(false)} className="block py-2 hover:text-[var(--pub-primary)]">
            {c.home}
          </Link>
          <Link href={`/schemes?lang=${lang}`} onClick={() => setMobileOpen(false)} className="block py-2 hover:text-[var(--pub-primary)]">
            {c.schemes}
          </Link>
          <Link href={`/plans?lang=${lang}`} onClick={() => setMobileOpen(false)} className="block py-2 hover:text-[var(--pub-primary)]">
            {c.plans}
          </Link>
          <Link href={`/login?lang=${lang}`} onClick={() => setMobileOpen(false)} className="block py-2 hover:text-[var(--pub-secondary)]">
            {c.signIn}
          </Link>
        </div>
      )}
    </nav>
  )
}
