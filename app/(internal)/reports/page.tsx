'use client'

import { useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { useFirm } from '@/lib/firm/context'
import { useI18n } from '@/lib/i18n/context'
import { useTerminology } from '@/lib/hooks/useTerminology'
import { GET_REPORTS } from './constants'

export default function ReportsHubPage() {
  const router = useRouter()
  const { firm } = useFirm()
  const { t } = useI18n()
  const term = useTerminology(firm)
  
  const reports = useMemo(() => GET_REPORTS(t, term), [t, term])
  const categories = Array.from(new Set(reports.map(r => r.category)))

  return (
    <div className="space-y-4 pb-4">
      <div className="flex justify-between items-center border-b pb-3" style={{ borderColor: 'var(--border)' }}>
        <h1 className="text-2xl font-bold tracking-tight">{t('reports_hub')}</h1>
      </div>

      <div className="space-y-5">
        {categories.map(category => (
          <div key={category}>
            <h2 className="text-xs font-bold tracking-normal mb-2.5 px-1 text-[var(--text3)]">
              {category}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {reports.filter(r => r.category === category).map(report => {
                const Icon = report.icon
                return (
                  <div 
                    key={report.id} 
                    onClick={() => router.push(`/reports/${report.id}`)}
                    className="p-4 rounded-xl border cursor-pointer hover:shadow-md hover:border-[var(--accent)]/40 transition-colors group border-[var(--border)] bg-[var(--surface)]"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 rounded-lg bg-[var(--accent-dim)] text-[var(--accent)] shrink-0">
                        <Icon size={18} />
                      </div>
                      <h3 className="font-bold text-base leading-tight text-[var(--text)]">{report.title}</h3>
                    </div>
                    <p className="text-xs text-[var(--text3)] leading-relaxed">{report.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
