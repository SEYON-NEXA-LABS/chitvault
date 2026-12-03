'use client'

import Link from 'next/link'
import { ChitVaultLogo } from '@/components/ui/ChitVaultLogo'
import { PublicHeader } from '@/components/PublicHeader'
import { APP_VERSION, APP_COMMIT_ID } from '@/lib/utils'

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--pub-bg)] text-slate-900 flex flex-col justify-between selection:bg-[var(--pub-primary)] selection:text-white">
      <PublicHeader subtitle="Legal & Compliance" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex-1 w-full">
        {children}
      </main>

      <footer className="border-t border-slate-200 py-8 px-4 sm:px-6 text-xs text-slate-500 bg-white">
        <div className="max-w-6xl mx-auto space-y-5">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
            <div className="flex items-center gap-2.5">
              <ChitVaultLogo size={26} />
              <div>
                <span className="font-bold text-sm text-slate-800 block font-brand">CHITVAULT</span>
                <span className="text-xs text-slate-500">Digital ledger &amp; auction system for chit funds</span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-5 text-xs font-semibold">
              <Link href="/" className="hover:text-[var(--pub-primary)] transition-colors">Home</Link>
              <Link href="/schemes" className="hover:text-[var(--pub-primary)] transition-colors">Chit Schemes</Link>
              <Link href="/plans" className="hover:text-[var(--pub-primary)] transition-colors">Plans</Link>
              <Link href="/legal/terms" className="hover:text-[var(--pub-primary)] transition-colors">Terms of Service</Link>
              <Link href="/legal/disclaimer" className="hover:text-[var(--pub-primary)] transition-colors">Regulatory Disclaimer</Link>
              <Link href="/legal/privacy" className="hover:text-[var(--pub-primary)] transition-colors">Privacy Policy</Link>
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
