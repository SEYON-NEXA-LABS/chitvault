'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  Compass, 
  Layers, 
  Wallet, 
  Users, 
  Menu 
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useI18n } from '@/lib/i18n/context'
import { haptics } from '@/lib/utils/haptics'

interface BottomNavProps {
  onMenuClick: () => void
}

const ITEMS = [
  { href: '/dashboard', label: 'nav_dashboard', icon: Compass },
  { href: '/groups', label: 'nav_groups', icon: Layers },
  { href: '/collection', label: 'nav_collection', icon: Wallet },
  { href: '/members', label: 'nav_members', icon: Users },
]

export function BottomNav({ onMenuClick }: BottomNavProps) {
  const pathname = usePathname()
  const { t } = useI18n()

  return (
    <div className="fixed left-0 right-0 z-40 lg:hidden px-4 no-print pointer-events-none"
         style={{ bottom: 'calc(1rem + env(safe-area-inset-bottom))' }}>
      <nav className="mx-auto max-w-md h-16 rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-xl flex items-center justify-between px-2 overflow-hidden pointer-events-auto transition-colors">
        {ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href))
          
          return (
            <Link 
              key={item.href} 
              href={item.href}
              onClick={() => haptics.light()}
              className={cn(
                "flex items-center justify-center transition-colors relative rounded-full min-h-[44px] min-w-[44px]",
                isActive ? "bg-[var(--accent)] text-white px-4 shadow-sm" : "text-[var(--text2)] opacity-75 px-3"
              )}
            >
              <Icon size={isActive ? 18 : 20} strokeWidth={isActive ? 2.5 : 2} />
              {isActive && (
                <span className="text-xs font-bold tracking-normal ml-2">
                  {t(item.label).split(' ')[0]}
                </span>
              )}
            </Link>
          )
        })}

        {/* Menu Toggle / More */}
        <button 
          onClick={() => { haptics.light(); onMenuClick() }}
          className="flex items-center justify-center min-h-[44px] min-w-[44px] text-[var(--text2)] opacity-75 hover:opacity-100 transition-opacity"
        >
          <Menu size={20} />
        </button>
      </nav>
    </div>
  )
}
