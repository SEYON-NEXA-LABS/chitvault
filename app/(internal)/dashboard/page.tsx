'use client'

import { useEffect, useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { useFirm } from '@/lib/firm/context'
import { cn, fmt, fmtDate } from '@/lib/utils'
import { 
  Users, Layers, DollarSign, Wallet, 
  ArrowUpRight, BarChart3, Gavel, CheckCircle2, 
  Settings2, BookOpen, Activity, Plus
} from 'lucide-react'
import { StatCard, Card, Loading, Badge, LineAnalytics, TableCard, Table, Th, Td, Tr, Btn, Modal } from '@/components/ui'
import { ComplianceGateModal } from '@/components/ComplianceGateModal'
import { useI18n } from '@/lib/i18n/context'
import { withFirmScope } from '@/lib/supabase/firmQuery'
import type { Group, Auction, Payment } from '@/types'

export default function DashboardPage() {
  const router = useRouter()
  const supabase = useMemo(() => createClient(), [])
  const { firm, role, switchedFirmId } = useFirm()
  const { t } = useI18n()
  const [showHelpModal, setShowHelpModal] = useState(false)
  
  const [groups,   setGroups]   = useState<Group[]>([])
  const [auctions, setAuctions] = useState<Auction[]>([])
  const [payments, setPayments] = useState<Payment[]>([])
  const [loading,  setLoading]  = useState(true)
  const [dashboardStats, setDashboardStats] = useState<any>(null)
  const [trends, setTrends] = useState<any[]>([])
  const [winnerInsightsRpc, setWinnerInsightsRpc] = useState<any>(null)
  const [dailyTrends, setDailyTrends] = useState<any[]>([])
  const [ledgerStats, setLedgerStats] = useState<any>(null)
  const [totalCounts, setTotalCounts] = useState({ groups: 0, members: 0 })
  const [legalDismissed, setLegalDismissed] = useState(false)
  const isSuper = role === 'superadmin'

  useEffect(() => {
    async function load() {
      if (!dashboardStats) setLoading(true)
      const targetId = isSuper ? switchedFirmId : firm?.id
      if (!targetId) {
        setLoading(false)
        return
      }

      try {
        const firstDay = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0]
        const lastDay = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).toISOString().split('T')[0]

        const [g, a, p, dStats, collTrends, wInsights, dTrends, lStats, totalG, totalM] = await Promise.all([
          withFirmScope(supabase.from('groups').select('id, name, auction_scheme').neq('status','archived'), targetId).is('deleted_at', null),
          withFirmScope(supabase.from('auctions').select('id, group_id, month, auction_discount, dividend, winner_id, status, is_payout_settled, payout_amount, payout_date, members!winner_id(id, ticket_no, persons(id, name)), groups(name)').order('month', { ascending: false }).limit(6), targetId).is('deleted_at', null),
          withFirmScope(supabase.from('payments').select('id, amount, mode, payment_date, created_at, members!member_id(persons(id, name))'), targetId).is('deleted_at', null).order('payment_date', { ascending: false }).limit(6),
          supabase.rpc('get_firm_dashboard_stats', { p_firm_id: targetId }),
          supabase.rpc('get_firm_collection_trends', { p_firm_id: targetId }),
          supabase.rpc('get_firm_winner_insights', { p_firm_id: targetId }),
          supabase.rpc('get_firm_daily_trends', { p_firm_id: targetId }),
          supabase.rpc('get_firm_ledger_stats', { p_firm_id: targetId, p_start_date: firstDay, p_end_date: lastDay }),
          withFirmScope(supabase.from('groups').select('id', { count: 'exact', head: true }), targetId).is('deleted_at', null),
          withFirmScope(supabase.from('members').select('id', { count: 'exact', head: true }), targetId).is('deleted_at', null)
        ])

        setGroups(g.data || [])
        setAuctions(a.data || [])
        setPayments(p.data || [])
        setDashboardStats(dStats.data)
        setTrends(collTrends.data || [])
        setWinnerInsightsRpc(wInsights.data)
        setDailyTrends(dTrends.data || [])
        setLedgerStats(lStats.data)
        setTotalCounts({ 
          groups: totalG.count || 0, 
          members: totalM.count || 0 
        })
      } catch (err) {
        console.error('Dashboard load error:', err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [supabase, isSuper, switchedFirmId, firm?.id, dashboardStats === null])

  const { stats, chartData, groupSeries, onboardingSteps } = useMemo(() => {
    const s = dashboardStats || {}
    
    const stats = {
      totalChitValue: s.totalChitValue || 0,
      collectedToday: s.collectedToday || 0,
      totalReceivable: s.totalReceivable || 0,
      totalPayable: s.totalPayable || 0,
      todayVariance: s.todayVariance || 0,
      activeGroupsCount: s.activeGroups || groups.length,
      totalMembersCount: totalCounts.members || s.totalMembers || 0
    }

    const trendMap = new Map<string, any>()
    const groupSet = new Set<string>()

    ;(trends || []).forEach((item: any) => {
      const m = item.month
      if (!trendMap.has(m)) trendMap.set(m, { month: m })
      const entry = trendMap.get(m)
      entry[item.group_name] = Number(item.actual)
      groupSet.add(item.group_name)
    })

    const chartData = Array.from(trendMap.values()).sort((a, b) => a.month.localeCompare(b.month))
    const groupSeries = Array.from(groupSet)

    const onboardingSteps = [
      { id: '1', title: t('onboarding_step1_title'), desc: t('onboarding_step1_desc'), link: '/settings', completed: !!firm, icon: Settings2 },
      { id: '2', title: t('onboarding_step2_title'), desc: t('onboarding_step2_desc'), link: '/members', completed: stats.totalMembersCount > 0, icon: Users },
      { id: '3', title: t('onboarding_step3_title'), desc: t('onboarding_step3_desc'), link: '/groups', completed: stats.activeGroupsCount > 0, icon: Layers },
      { id: '4', title: t('onboarding_step4_title'), desc: t('onboarding_step4_desc'), link: '/groups', completed: auctions.length > 0, icon: Gavel },
      { id: '5', title: t('onboarding_step5_title'), desc: t('onboarding_step5_desc'), link: '/collection', completed: payments.length > 0, icon: Wallet },
      { id: '6', title: t('onboarding_step6_title'), desc: t('onboarding_step6_desc'), link: '/collection', completed: false, icon: DollarSign },
      { id: '7', title: t('onboarding_step7_title'), desc: t('onboarding_step7_desc'), link: '/reports', completed: false, icon: BarChart3 },
    ]

    return { stats, chartData, groupSeries, onboardingSteps }
  }, [groups, dashboardStats, trends, firm, t, totalCounts, auctions.length, payments.length])

  if (loading) return <Loading />

  const needsLegalAcceptance = !isSuper && firm && !firm.legal_accepted_at && !legalDismissed && (
    typeof window === 'undefined' || !localStorage.getItem(`cv_legal_accepted_${firm.id}`)
  )

  const weeklyActual = dailyTrends.reduce((sum, d) => sum + Number(d.actual), 0)
  const moneyIn = ledgerStats?.collectedInRange || 0
  const moneyOut = ledgerStats?.payoutsInRange || 0
  const netFlow = moneyIn - moneyOut

  return (
    <div className="space-y-6 pb-10">
      {needsLegalAcceptance && (
        <ComplianceGateModal 
          firm={firm} 
          onAccepted={() => setLegalDismissed(true)} 
        />
      )}

      {/* ── Crisp Page Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-bold text-[var(--text)] tracking-tight">{t('dash_overview')}</h1>
            {isSuper && <Badge variant="danger" className="text-xs font-bold">{t('dash_super_view')}</Badge>}
          </div>
          <p className="text-xs text-[var(--text3)] mt-1 flex items-center gap-2">
            <span className="font-semibold text-[var(--text2)]">{firm?.name || 'Vault'}</span>
            <span>•</span>
            <span>{stats.activeGroupsCount} Active Groups</span>
            <span>•</span>
            <span>{stats.totalMembersCount} Subscribers</span>
            <span>•</span>
            <span>{new Date().toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Btn variant="primary" size="sm" icon={Wallet} onClick={() => router.push('/collection')}>
            Record Collection
          </Btn>
          <Btn variant="secondary" size="sm" icon={Plus} onClick={() => router.push('/groups?add=true')}>
            New Group
          </Btn>
          <Btn variant="ghost" size="sm" icon={Activity} onClick={() => router.push('/reports/activity')}>
            Audit Logs
          </Btn>
          <Btn variant="ghost" size="sm" icon={BookOpen} onClick={() => setShowHelpModal(true)}>
            Guide
          </Btn>
        </div>
      </div>

      {/* ── 4 Core KPI Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label={t('report_today_title')} value={fmt(stats.collectedToday)} icon={DollarSign} sub={t('dash_today_collected')} color="success" compact />
        <StatCard label="Total Receivable" value={fmt(stats.totalReceivable)} icon={Wallet} sub="Pending from Members" color="danger" compact />
        <StatCard label="Pending Payouts" value={fmt(stats.totalPayable)} icon={Gavel} sub="Owed to Winners" color="warning" compact />
        <StatCard 
          label="Cash Variance" 
          value={fmt(Math.abs(stats.todayVariance))} 
          icon={Activity} 
          sub={stats.todayVariance === 0 ? 'Balanced' : (stats.todayVariance > 0 ? 'Surplus Cash' : 'Shortage')} 
          color={stats.todayVariance === 0 ? 'success' : 'danger'} 
          compact
        />
      </div>

      {/* ── Analytics & Cash Flow Row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7">
          <LineAnalytics 
            title={t('dash_collection_perf')}
            data={chartData} 
            series={groupSeries} 
            height={300} 
            xKey="month" 
          />
        </div>

        <div className="lg:col-span-5">
          <Card 
            title="Cash Flow & 7-Day Pulse" 
            subtitle={`Weekly Actual: ${fmt(weeklyActual)}`}
            headerAction={
              <Link href="/cashbook" className="text-xs font-semibold text-[var(--accent)] hover:underline flex items-center gap-1">
                Cashbook <ArrowUpRight size={14} />
              </Link>
            }
            className="flex flex-col h-full justify-between"
          >
            {/* Monthly Inflow / Outflow Strip */}
            <div className="grid grid-cols-3 gap-3 p-3.5 rounded-xl bg-[var(--surface2)] border border-[var(--border)] mb-5">
              <div>
                <div className="text-xs font-medium text-[var(--text3)]">Month In</div>
                <div className="text-sm font-bold text-emerald-700 mt-0.5 font-mono">{fmt(moneyIn)}</div>
              </div>
              <div className="border-x border-[var(--border)] px-3">
                <div className="text-xs font-medium text-[var(--text3)]">Month Out</div>
                <div className="text-sm font-bold text-rose-600 mt-0.5 font-mono">{fmt(moneyOut)}</div>
              </div>
              <div className="pl-1">
                <div className="text-xs font-medium text-[var(--text3)]">Net Flow</div>
                <div className={cn('text-sm font-bold mt-0.5 font-mono', netFlow >= 0 ? 'text-emerald-700' : 'text-rose-600')}>
                  {netFlow >= 0 ? '+' : '-'}{fmt(Math.abs(netFlow))}
                </div>
              </div>
            </div>

            {/* 7-Day Bar Pulse */}
            <div className="flex items-end justify-between h-32 gap-2 px-1 mb-4">
              {dailyTrends.map((d: any, i: number) => {
                const max = Math.max(...dailyTrends.map((x: any) => Math.max(Number(x.expected), Number(x.actual))), 100)
                const hExp = (Number(d.expected) / max) * 100
                const hAct = (Number(d.actual) / max) * 100
                return (
                  <div key={i} className="flex-1 h-full flex flex-col justify-end group" title={`${d.label}: ${fmt(d.actual)}`}>
                    <div className="flex items-end gap-1 h-full">
                      <div 
                        className="flex-1 bg-slate-200/80 rounded-t transition-colors"
                        style={{ height: `${Math.max(6, hExp)}%` }}
                      />
                      <div 
                        className="flex-1 bg-[var(--accent)] rounded-t transition-colors"
                        style={{ height: `${Math.max(6, hAct)}%` }}
                      />
                    </div>
                    <div className="mt-1.5 text-xs font-medium text-center text-[var(--text3)]">{d.label}</div>
                  </div>
                )
              })}
              {dailyTrends.length === 0 && (
                <div className="w-full h-full flex items-center justify-center text-xs text-[var(--text3)]">
                  No daily trend data yet
                </div>
              )}
            </div>

            {/* Compact Auction Highlights */}
            <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between text-xs">
              <div>
                <span className="text-[var(--text3)]">Peak Bid: </span>
                <span className="font-bold font-mono text-[var(--text)]">{fmt(winnerInsightsRpc?.highestSingleDiscount || 0)}</span>
              </div>
              <div>
                <span className="text-[var(--text3)]">Top Winner: </span>
                <span className="font-semibold text-[var(--text)]">{winnerInsightsRpc?.topBorrower?.name || '—'}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* ── Operational Tables Row: Recent Collections & Recent Auctions ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7">
          <TableCard 
            title={t('dash_recent_activity')} 
            subtitle="Latest subscriber receipts"
            actions={
              <Link href="/collection" className="text-xs font-semibold text-[var(--accent)] hover:underline flex items-center gap-1">
                All Collections <ArrowUpRight size={14} />
              </Link>
            }
          >
            <Table>
              <thead>
                <Tr className="bg-[var(--surface2)]/40">
                  <Th className="text-xs font-semibold py-2.5 px-3">{t('date')}</Th>
                  <Th className="text-xs font-semibold">{t('nav_members')}</Th>
                  <Th className="text-xs font-semibold">Mode</Th>
                  <Th right className="text-xs font-semibold px-3">{t('amount')}</Th>
                </Tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {payments.map(p => (
                  <Tr key={p.id} className="hover:bg-[var(--surface2)]/40">
                    <Td className="px-3 py-2.5 text-xs text-[var(--text2)] font-medium whitespace-nowrap">
                      {fmtDate(p.payment_date)}
                    </Td>
                    <Td className="py-2.5">
                      <div className="font-semibold text-sm text-[var(--text)]">{(p.members as any)?.persons?.name || 'Subscriber'}</div>
                    </Td>
                    <Td className="py-2.5">
                      <Badge variant="gray" className="text-xs font-medium">{p.mode || 'Cash'}</Badge>
                    </Td>
                    <Td right className="px-3 py-2.5">
                      <span className="text-emerald-700 font-bold text-sm font-mono">{fmt(p.amount)}</span>
                    </Td>
                  </Tr>
                ))}
                {payments.length === 0 && (
                  <Tr><Td colSpan={4} className="text-center py-12 text-[var(--text3)] text-sm">{t('dash_no_recent_payments')}</Td></Tr>
                )}
              </tbody>
            </Table>
          </TableCard>
        </div>

        <div className="lg:col-span-5">
          <TableCard 
            title="Recent Auctions" 
            subtitle="Latest cycle winners & payouts"
            actions={
              <Link href="/settlement" className="text-xs font-semibold text-[var(--accent)] hover:underline flex items-center gap-1">
                Settlements <ArrowUpRight size={14} />
              </Link>
            }
          >
            <Table>
              <thead>
                <Tr className="bg-[var(--surface2)]/40">
                  <Th className="text-xs font-semibold py-2.5 px-3">Group / Cycle</Th>
                  <Th className="text-xs font-semibold">Winner</Th>
                  <Th right className="text-xs font-semibold px-3">Status</Th>
                </Tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {auctions.map((a: any) => (
                  <Tr key={a.id} className="hover:bg-[var(--surface2)]/40">
                    <Td className="px-3 py-2.5">
                      <div className="font-semibold text-xs text-[var(--text)] truncate max-w-[140px]">
                        {a.groups?.name || `Group #${a.group_id}`}
                      </div>
                      <div className="text-xs text-[var(--text3)]">Month {a.month} • Bid {fmt(a.auction_discount)}</div>
                    </Td>
                    <Td className="py-2.5 text-xs font-medium text-[var(--text2)]">
                      {a.members?.persons?.name || `Ticket #${a.members?.ticket_no || '-'}`}
                    </Td>
                    <Td right className="px-3 py-2.5">
                      <Badge variant={a.is_payout_settled ? 'success' : 'accent'} className="text-xs font-bold">
                        {a.is_payout_settled ? 'Settled' : 'Pending'}
                      </Badge>
                    </Td>
                  </Tr>
                ))}
                {auctions.length === 0 && (
                  <Tr><Td colSpan={3} className="text-center py-12 text-[var(--text3)] text-sm">No auctions recorded yet</Td></Tr>
                )}
              </tbody>
            </Table>
          </TableCard>
        </div>
      </div>

      {/* ── Quickstart Setup Guide Modal ── */}
      <Modal 
        open={showHelpModal} 
        onClose={() => setShowHelpModal(false)}
        title={t('onboarding_steps_guide')}
      >
        <div className="space-y-4 py-2">
          <p className="text-xs text-[var(--text3)] px-1">{t('onboarding_subtitle')}</p>
          <div className="grid grid-cols-1 gap-2.5 max-h-[60vh] overflow-y-auto pr-1">
            {onboardingSteps.map((step) => {
              const Icon = step.icon
              return (
                <Link 
                  href={step.link} 
                  key={step.id} 
                  onClick={() => setShowHelpModal(false)}
                  className={cn(
                    'flex items-center gap-3.5 p-3.5 rounded-xl border transition-colors',
                    step.completed 
                      ? 'bg-emerald-50/70 border-emerald-200/70 opacity-75' 
                      : 'bg-[var(--surface2)] border-[var(--border)] hover:border-[var(--accent)] hover:bg-white'
                  )}
                >
                  <div className={cn(
                    'w-9 h-9 shrink-0 rounded-lg flex items-center justify-center',
                    step.completed ? 'bg-emerald-600 text-white' : 'bg-white border border-[var(--border)] text-[var(--text2)]'
                  )}>
                    {step.completed ? <CheckCircle2 size={18} /> : <Icon size={18} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className={cn('font-bold text-xs', step.completed ? 'text-emerald-800 line-through' : 'text-[var(--text)]')}>
                      {step.title}
                    </h4>
                    <p className="text-xs text-[var(--text3)] truncate">{step.desc}</p>
                  </div>
                  <ArrowUpRight size={15} className="text-[var(--text3)]" />
                </Link>
              )
            })}
          </div>
          <Btn variant="primary" className="w-full text-xs font-bold h-10" onClick={() => { setShowHelpModal(false); router.push('/help') }} icon={BookOpen}>
            {t('onboarding_knowledge_base')}
          </Btn>
        </div>
      </Modal>
    </div>
  )
}
