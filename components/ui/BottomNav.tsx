'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Layers, Wallet, Menu } from 'lucide-react'
import { cn } from '@/lib/utils'
import { haptics } from '@/lib/utils/haptics'
import { useI18n } from '@/lib/i18n/context'

interface BottomNavProps {
  onMenuClick: () => void
}

const ITEMS = [
  { href: '/dashboard', label: 'nav_dashboard', short: 'Home', icon: LayoutDashboard },
  { href: '/collection', label: 'nav_collection', short: 'Collect', icon: Wallet },
  { href: '/groups', label: 'nav_groups', short: 'Groups', icon: Layers },
]

export function BottomNav({ onMenuClick }: BottomNavProps) {
  const pathname = usePathname()
  const { t, lang } = useI18n()

  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-[var(--surface)] border-t border-[var(--border)] pb-[env(safe-area-inset-bottom)] no-print"
    >
      <div className="flex items-stretch justify-around max-w-md mx-auto">
        {ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href))
          const label = lang === 'ta' ? t(item.label).split(' ')[0] : item.short

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => haptics.light()}
              className={cn(
                'flex flex-col items-center justify-center gap-0.5 py-2 px-3 min-h-[52px] min-w-[64px] touch-manipulation transition-colors',
                isActive
                  ? 'text-[#107B88] font-bold'
                  : 'text-[var(--text3)] hover:text-[var(--text)] font-medium'
              )}
            >
              <Icon size={20} strokeWidth={isActive ? 2.25 : 1.75} />
              <span className="text-xs leading-none">{label}</span>
            </Link>
          )
        })}

        <button
          type="button"
          onClick={() => { haptics.light(); onMenuClick() }}
          className="flex flex-col items-center justify-center gap-0.5 py-2 px-3 min-h-[52px] min-w-[64px] touch-manipulation text-[var(--text3)] hover:text-[var(--text)] font-medium transition-colors"
        >
          <Menu size={20} strokeWidth={1.75} />
          <span className="text-xs leading-none">{lang === 'ta' ? 'பட்டியல்' : 'Menu'}</span>
        </button>
      </div>
    </nav>
  )
}
