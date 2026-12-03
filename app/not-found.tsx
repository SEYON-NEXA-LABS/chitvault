'use client'
 
import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  AlertCircle, ChevronLeft, Home, 
  Search, LifeBuoy, Gavel, 
  UsersRound, Settings 
} from 'lucide-react'
 
export default function NotFound() {
  const pathname = usePathname()
 
  const QuickLink = ({ href, icon: Icon, label }: any) => (
    <Link href={href} className="group flex items-center gap-3 p-4 rounded-2xl bg-[var(--surface2)] border border-[var(--border)] hover:border-[var(--accent-border)] hover:bg-[var(--surface3)] transition-colors">
      <div className="w-10 h-10 rounded-xl bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center text-[var(--text2)] group-hover:text-[var(--accent)] group-hover:border-[var(--accent-border)] transition-colors">
        <Icon size={18} />
      </div>
      <span className="text-sm font-bold text-[var(--text2)] group-hover:text-[var(--text)] transition-colors">{label}</span>
      <ChevronLeft size={16} className="ml-auto opacity-0 group-hover:opacity-40 rotate-180 transition-colors" />
    </Link>
  )
 
  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden"
      style={{ background: 'var(--bg)' }}>
 
      <div className="relative z-10 w-full max-w-3xl">
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl shadow-xl overflow-hidden">
          <div className="flex flex-col md:flex-row">
            
            {/* Left: Branding & Message */}
            <div className="flex-1 p-5 md:p-8 border-b md:border-b-0 md:border-r border-[var(--border)] space-y-6">
              <div className="relative inline-block scale-110">
                <div className="w-20 h-20 rounded-[28px] bg-[var(--danger-dim)] flex items-center justify-center text-[var(--danger)] border border-[var(--danger-border)] shadow-xl relative z-10">
                  <AlertCircle size={40} strokeWidth={2.5} />
                </div>
                <div className="absolute inset-0 rounded-[28px] bg-[var(--danger)] opacity-20 blur-2xl" />
              </div>
 
              <div className="space-y-4">
                <h1 className="text-3xl md:text-3xl font-bold tracking-tighter leading-none" style={{ color: 'var(--text)' }}>
                  Lost in <br />
                  <span className="text-[#107B88]">ChitVault.</span>
                </h1>
                <p className="text-base md:text-lg font-medium opacity-50 max-w-sm leading-relaxed">
                  The resource at <span className="text-[var(--danger)] font-bold">{pathname}</span> could not be audited or found in our active workspace.
                </p>
              </div>
 
              <Link href="/dashboard"
                className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-[24px] bg-[var(--accent)] text-white font-bold text-sm transition-colors hover:shadow-[0_20px_40px_-12px_var(--accent-dim)]">
                <Home size={20} />
                Return to Command Center
              </Link>
            </div>
 
            {/* Right: Quick Navigation */}
            <div className="w-full md:w-80 p-5 md:p-6 bg-[var(--surface2)]/30 space-y-6">
               <div className="space-y-1">
                 <h3 className="text-xs font-bold tracking-normal opacity-40">Quick Audit</h3>
                 <p className="text-xs opacity-30">Alternative safe destinations</p>
               </div>
 
               <div className="space-y-3">
                 <QuickLink href="/dashboard" icon={Home} label="Dashboard" />
                 <QuickLink href="/groups" icon={UsersRound} label="Groups" />
                 <QuickLink href="/auctions" icon={Gavel} label="Auctions" />
                 <QuickLink href="/settings" icon={Settings} label="Settings" />
               </div>
 
               <div className="pt-8 space-y-4">
                  <div className="p-4 rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-sm">
                     <div className="flex items-center gap-2 text-xs font-bold tracking-normal text-[var(--accent)] mb-2">
                        <LifeBuoy size={12} /> Need Assistance?
                     </div>
                     <p className="text-xs opacity-40 leading-relaxed">
                        If you believe this is a system fault, please contact the audit layer.
                     </p>
                  </div>
                  
                  <div className="flex items-center justify-center gap-6 opacity-20 text-xs font-bold tracking-normal">
                     <span>ChitVault Core v2.5</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
 
        <div className="mt-8 flex justify-center items-center gap-4 text-xs font-bold opacity-30">
           <span>Secure Audit Active</span>
        </div>
      </div>
    </div>
  )
}
