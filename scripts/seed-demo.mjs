import fs from 'node:fs'
import path from 'node:path'
import { createClient } from '@supabase/supabase-js'

// Load .env.local manually so we have zero extra dependencies
function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), '.env.local')
  if (!fs.existsSync(envPath)) {
    throw new Error('.env.local not found in project root.')
  }
  const content = fs.readFileSync(envPath, 'utf8')
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eqIdx = trimmed.indexOf('=')
    if (eqIdx === -1) continue
    const key = trimmed.slice(0, eqIdx).trim()
    let val = trimmed.slice(eqIdx + 1).trim()
    if ((val.startsWith("'") && val.endsWith("'")) || (val.startsWith('"') && val.endsWith('"'))) {
      val = val.slice(1, -1)
    }
    if (!process.env[key]) {
      process.env[key] = val
    }
  }
}

loadEnvLocal()

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
const PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!SUPABASE_URL || (!SERVICE_KEY && !PUBLISHABLE_KEY)) {
  throw new Error('Missing Supabase URL or API keys in .env.local')
}

let supabase = createClient(SUPABASE_URL, SERVICE_KEY || PUBLISHABLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false }
})

const DEMO_FIRM_ID = 'd0000000-0000-0000-0000-000000000001'
const DEMO_PASSWORD = 'DevPass123!'

const DEV_ACCOUNTS = [
  { email: 'admin@dev.chitvault.local', fullName: 'Arunachalam (Admin)', role: 'owner' },
  { email: 'manager@dev.chitvault.local', fullName: 'Senthil Kumar (Manager)', role: 'owner' },
  { email: 'staff@dev.chitvault.local', fullName: 'Prakash R. (Staff)', role: 'staff' }
]

const SUBSCRIBERS = [
  { name: 'Karthikeyan Subramanian', phone: '9840010001', address: '12 Anna Nagar, Salem' },
  { name: 'Meenakshi Sundaram', phone: '9840010002', address: '45 Fairlands Main Rd, Salem' },
  { name: 'Aravindhan Rajendran', phone: '9840010003', address: '8 Hasthampatti, Salem' },
  { name: 'Lakshmi Narayanan', phone: '9840010004', address: '22 Shevapet Bazaar, Salem' },
  { name: 'Balasubramanian V.', phone: '9840010005', address: '19 Five Roads, Salem' },
  { name: 'Priyadharshini K.', phone: '9840010006', address: '7 Alagapuram, Salem' },
  { name: 'Muruganandam P.', phone: '9840010007', address: '31 Ammapet Main Rd, Salem' },
  { name: 'Revathi Venkatesh', phone: '9840010008', address: '14 Suramangalam, Salem' },
  { name: 'Sivakumar Natarajan', phone: '9840010009', address: '55 Meyyanur, Salem' },
  { name: 'Anitha Jagadeesan', phone: '9840010010', address: '3 Kondalampatti, Salem' },
  { name: 'Dhanasekaran M.', phone: '9840010011', address: '91 Gugai Main Rd, Salem' },
  { name: 'Karpagam Thirumal', phone: '9840010012', address: '18 Seelanaickenpatti, Salem' },
  { name: 'Vigneshwaran S.', phone: '9840010013', address: '27 Attur Main Rd, Salem' },
  { name: 'Gayathri Ramasamy', phone: '9840010014', address: '64 Cherry Road, Salem' },
  { name: 'Saravanan Perumal', phone: '9840010015', address: '11 Omalur Main Rd, Salem' },
  { name: 'Deepalakshmi G.', phone: '9840010016', address: '39 Junction Rd, Salem' },
  { name: 'Nandhakumar R.', phone: '9840010017', address: '82 Yercaud Foothills, Salem' },
  { name: 'Hemalatha Krishnan', phone: '9840010018', address: '54 Kitchipalayam, Salem' },
  { name: 'Manikandan T.', phone: '9840010019', address: '29 Swarnapuri, Salem' },
  { name: 'Subashini Palani', phone: '9840010020', address: '71 Narasothipatti, Salem' }
]

function isoDateOffset(monthsAgo, dayOfMonth) {
  const now = new Date()
  const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - monthsAgo, dayOfMonth))
  return d.toISOString().slice(0, 10)
}

function todayIso() {
  return new Date().toISOString().slice(0, 10)
}

async function ensureAuthUser(email, password, fullName) {
  // List users and find by email
  const { data: listData, error: listErr } = await supabase.auth.admin.listUsers({ perPage: 1000 })
  if (listErr) throw listErr

  const existing = listData.users.find(u => u.email?.toLowerCase() === email.toLowerCase())
  if (existing) {
    const { data: updated, error: updErr } = await supabase.auth.admin.updateUserById(existing.id, {
      password,
      email_confirm: true,
      user_metadata: { full_name: fullName }
    })
    if (updErr) throw updErr
    return updated.user.id
  }

  const { data: created, error: createErr } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name: fullName }
  })
  if (createErr) throw createErr
  return created.user.id
}

async function main() {
  console.log('1. Checking Supabase connection & dev.chitvault.local auth users...')
  const userIds = {}
  let useServiceRole = Boolean(SERVICE_KEY)
  let targetFirmId = DEMO_FIRM_ID

  if (useServiceRole) {
    try {
      for (const acc of DEV_ACCOUNTS) {
        userIds[acc.email] = await ensureAuthUser(acc.email, DEMO_PASSWORD, acc.fullName)
        console.log(`   - ${acc.email} -> ${userIds[acc.email]}`)
      }
    } catch (err) {
      if (err?.status === 401 || String(err?.message).includes('Unregistered API key')) {
        console.log('   - Service key rejected (401); falling back to authenticated owner session...')
        useServiceRole = false
      } else {
        throw err
      }
    }
  }

  if (!useServiceRole) {
    supabase = createClient(SUPABASE_URL, PUBLISHABLE_KEY, {
      auth: { autoRefreshToken: false, persistSession: false }
    })
    const { data: authData, error: signInErr } = await supabase.auth.signInWithPassword({
      email: 'admin@dev.chitvault.local',
      password: DEMO_PASSWORD
    })
    if (signInErr || !authData.user) {
      throw new Error(`Failed signing in as admin@dev.chitvault.local: ${signInErr?.message}`)
    }
    userIds['admin@dev.chitvault.local'] = authData.user.id
    userIds['staff@dev.chitvault.local'] = authData.user.id

    const { data: prof, error: profErr } = await supabase
      .from('profiles')
      .select('firm_id, role')
      .eq('id', authData.user.id)
      .single()
    if (profErr || !prof?.firm_id) {
      throw new Error(`Could not resolve firm_id for admin@dev.chitvault.local: ${profErr?.message}`)
    }
    targetFirmId = prof.firm_id
    console.log(`   - Signed in as admin@dev.chitvault.local (${authData.user.id}) | Firm: ${targetFirmId}`)
  }

  const adminId = userIds['admin@dev.chitvault.local']
  const staffId = userIds['staff@dev.chitvault.local']

  console.log('2. Upserting/Updating Demo Firm (Diamond Finance)...')
  if (useServiceRole) {
    const baseFirmPayload = {
      id: targetFirmId,
      name: 'Diamond Finance',
      slug: 'diamond-fin',
      owner_id: adminId,
      plan: 'pro',
      plan_status: 'active',
      city: 'Salem',
      phone: '9840010000',
      theme_id: 'theme2',
      color_profile: 'indigo',
      font: 'Noto Sans'
    }

    let { error: firmErr } = await supabase
      .from('firms')
      .upsert({
        ...baseFirmPayload,
        legal_accepted_at: new Date().toISOString(),
        legal_accepted_by: adminId,
        legal_undertaking_version: 'v1.0-act1982'
      }, { onConflict: 'id' })

    if (firmErr && firmErr.message?.includes('legal_accepted')) {
      const retry = await supabase.from('firms').upsert(baseFirmPayload, { onConflict: 'id' })
      firmErr = retry.error
    }
    if (firmErr) throw firmErr

    console.log('3. Syncing profiles for dev users...')
    for (const acc of DEV_ACCOUNTS) {
      const { error: profErr } = await supabase
        .from('profiles')
        .upsert({
          id: userIds[acc.email],
          firm_id: targetFirmId,
          full_name: acc.fullName,
          role: acc.role
        }, { onConflict: 'id' })
      if (profErr) throw profErr
    }
  } else {
    let { error: updErr } = await supabase
      .from('firms')
      .update({
        name: 'Diamond Finance',
        city: 'Salem',
        phone: '9840010000',
        legal_accepted_at: new Date().toISOString(),
        legal_accepted_by: adminId,
        legal_undertaking_version: 'v1.0-act1982'
      })
      .eq('id', targetFirmId)
    if (updErr && updErr.message?.includes('legal_accepted')) {
      const retry = await supabase
        .from('firms')
        .update({ name: 'Diamond Finance', city: 'Salem', phone: '9840010000' })
        .eq('id', targetFirmId)
      updErr = retry.error
    }
    if (updErr) console.log('   - Firm update skipped/restricted by RLS:', updErr.message)
  }

  console.log('4. Cleaning existing data for Diamond Finance only...')
  const tablesToClean = [
    'activity_logs',
    'denominations',
    'foreman_commissions',
    'payments',
    'auctions',
    'members',
    'persons',
    'groups'
  ]
  for (const tbl of tablesToClean) {
    const { error } = await supabase.from(tbl).delete().eq('firm_id', targetFirmId)
    if (error) throw new Error(`Failed cleaning ${tbl}: ${error.message}`)
  }

  console.log('5. Creating 3 realistic Chit Groups...')
  const groupsToInsert = [
    {
      firm_id: targetFirmId,
      name: 'Gold 5L Monthly (DIV-20x25K)',
      chit_value: 500000,
      num_members: 20,
      duration: 20,
      monthly_contribution: 25000,
      start_date: isoDateOffset(4, 1),
      status: 'active',
      auction_scheme: 'DIVIDEND_SHARE',
      commission_type: 'percent_of_chit',
      commission_value: 5
    },
    {
      firm_id: targetFirmId,
      name: 'Silver 1L Express (DIV-10x10K)',
      chit_value: 100000,
      num_members: 10,
      duration: 10,
      monthly_contribution: 10000,
      start_date: isoDateOffset(4, 1),
      status: 'active',
      auction_scheme: 'DIVIDEND_SHARE',
      commission_type: 'percent_of_chit',
      commission_value: 5
    },
    {
      firm_id: targetFirmId,
      name: 'Business Surplus (ACC-10x5K)',
      chit_value: 50000,
      num_members: 10,
      duration: 10,
      monthly_contribution: 5000,
      start_date: isoDateOffset(4, 1),
      status: 'active',
      auction_scheme: 'ACCUMULATION',
      commission_type: 'percent_of_chit',
      commission_value: 5,
      accumulated_surplus: 20500
    }
  ]

  const { data: createdGroups, error: grpErr } = await supabase
    .from('groups')
    .insert(groupsToInsert)
    .select('*')
  if (grpErr) throw grpErr

  const gGold = createdGroups[0]
  const gSilver = createdGroups[1]
  const gAcc = createdGroups[2]

  console.log('6. Creating 20 Subscribers & enrolling tickets across groups...')
  const { data: createdPersons, error: perErr } = await supabase
    .from('persons')
    .insert(SUBSCRIBERS.map(s => ({ firm_id: targetFirmId, ...s })))
    .select('*')
  if (perErr) throw perErr

  const memberRows = []
  // All 20 in Gold 5L
  createdPersons.forEach((p, idx) => {
    memberRows.push({ firm_id: targetFirmId, person_id: p.id, group_id: gGold.id, ticket_no: idx + 1, status: 'active' })
  })
  // First 10 in Silver 1L
  createdPersons.slice(0, 10).forEach((p, idx) => {
    memberRows.push({ firm_id: targetFirmId, person_id: p.id, group_id: gSilver.id, ticket_no: idx + 1, status: 'active' })
  })
  // Next 10 in Accumulation 50K
  createdPersons.slice(10, 20).forEach((p, idx) => {
    memberRows.push({ firm_id: targetFirmId, person_id: p.id, group_id: gAcc.id, ticket_no: idx + 1, status: 'active' })
  })

  const { data: createdMembers, error: memErr } = await supabase
    .from('members')
    .insert(memberRows)
    .select('*')
  if (memErr) throw memErr

  const membersByGroup = {
    [gGold.id]: createdMembers.filter(m => m.group_id === gGold.id),
    [gSilver.id]: createdMembers.filter(m => m.group_id === gSilver.id),
    [gAcc.id]: createdMembers.filter(m => m.group_id === gAcc.id)
  }

  console.log('7. Seeding 4 months of Auctions & Foreman Commissions per group...')
  const auctionSpecs = [
    // Gold 5L (20 members, 5% = 25,000 commission)
    { group: gGold, month: 1, mAgo: 4, discount: 145000, winnerTicket: 3, settled: true },
    { group: gGold, month: 2, mAgo: 3, discount: 125000, winnerTicket: 7, settled: true },
    { group: gGold, month: 3, mAgo: 2, discount: 105000, winnerTicket: 12, settled: true },
    { group: gGold, month: 4, mAgo: 1, discount: 95000, winnerTicket: 15, settled: false },
    // Silver 1L (10 members, 5% = 5,000 commission)
    { group: gSilver, month: 1, mAgo: 4, discount: 28000, winnerTicket: 2, settled: true },
    { group: gSilver, month: 2, mAgo: 3, discount: 24000, winnerTicket: 5, settled: true },
    { group: gSilver, month: 3, mAgo: 2, discount: 20000, winnerTicket: 8, settled: true },
    { group: gSilver, month: 4, mAgo: 1, discount: 18000, winnerTicket: 4, settled: false },
    // Business Surplus ACC (10 members, 5% = 2,500 commission)
    { group: gAcc, month: 1, mAgo: 4, discount: 6000, winnerTicket: 1, settled: true },
    { group: gAcc, month: 2, mAgo: 3, discount: 5500, winnerTicket: 6, settled: true },
    { group: gAcc, month: 3, mAgo: 2, discount: 5000, winnerTicket: 9, settled: true },
    { group: gAcc, month: 4, mAgo: 1, discount: 4000, winnerTicket: 3, settled: false }
  ]

  const dividendMap = {} // `${groupId}-${month}` => perMemberDiv

  for (const spec of auctionSpecs) {
    const g = spec.group
    const winner = membersByGroup[g.id].find(m => m.ticket_no === spec.winnerTicket)
    const commAmt = Number(g.chit_value) * 0.05
    const netDivPool = Math.max(0, spec.discount - commAmt)
    const perMemberDiv = g.auction_scheme === 'DIVIDEND_SHARE' ? Math.round(netDivPool / g.num_members) : 0
    const netPayout = Number(g.chit_value) - spec.discount
    dividendMap[`${g.id}-${spec.month}`] = perMemberDiv

    const aucDate = isoDateOffset(spec.mAgo, 10)
    const payDate = spec.settled ? isoDateOffset(spec.mAgo, 15) : null

    const { data: aucRow, error: aucErr } = await supabase
      .from('auctions')
      .insert({
        firm_id: targetFirmId,
        group_id: g.id,
        month: spec.month,
        auction_date: aucDate,
        winner_id: winner.id,
        auction_discount: spec.discount,
        total_pot: g.chit_value,
        dividend: perMemberDiv,
        net_payout: netPayout,
        is_payout_settled: spec.settled,
        payout_date: payDate,
        payout_amount: spec.settled ? netPayout : null,
        payout_note: spec.settled ? `Settled via RTGS/Cheque for Month ${spec.month}` : null
      })
      .select('*')
      .single()
    if (aucErr) throw aucErr

    const { error: commErr } = await supabase
      .from('foreman_commissions')
      .insert({
        firm_id: targetFirmId,
        group_id: g.id,
        auction_id: aucRow.id,
        month: spec.month,
        chit_value: g.chit_value,
        auction_discount: spec.discount,
        discount: spec.discount,
        commission_type: 'percent_of_chit',
        commission_rate: 5,
        commission_amt: commAmt,
        net_dividend: netDivPool,
        per_member_div: perMemberDiv,
        notes: `Demo Month ${spec.month} Commission`
      })
    if (commErr) throw commErr
  }

  console.log('8. Seeding Payments (Full, Partial, Today & Defaulters)...')
  const paymentRows = []
  const modes = ['Cash', 'UPI', 'Bank Transfer']

  for (const g of [gGold, gSilver, gAcc]) {
    const gMembers = membersByGroup[g.id]
    for (let month = 1; month <= 4; month++) {
      const prevDiv = month > 1 ? (dividendMap[`${g.id}-${month - 1}`] || 0) : 0
      const due = Math.max(0, Number(g.monthly_contribution) - prevDiv)

      gMembers.forEach((m, idx) => {
        const ticket = m.ticket_no
        const mode = modes[(ticket + month) % modes.length]

        // Month 1 & 2: Everyone paid in full
        if (month <= 2) {
          paymentRows.push({
            firm_id: targetFirmId,
            member_id: m.id,
            group_id: g.id,
            month,
            amount: due,
            payment_date: isoDateOffset(5 - month, 5 + (idx % 5)),
            mode,
            status: 'paid',
            payment_type: 'full',
            amount_due: due,
            balance_due: 0,
            collected_by: staffId
          })
        } else if (month === 3) {
          // Month 3: Last 2 tickets unpaid (Defaulters), 3rd-last partial
          if (ticket === g.num_members - 2) {
            const half = Math.round(due / 2)
            paymentRows.push({
              firm_id: targetFirmId,
              member_id: m.id,
              group_id: g.id,
              month,
              amount: half,
              payment_date: isoDateOffset(2, 8),
              mode: 'UPI',
              status: 'paid',
              payment_type: 'partial',
              amount_due: due,
              balance_due: due - half,
              collected_by: staffId
            })
          } else if (ticket < g.num_members - 1) {
            paymentRows.push({
              firm_id: targetFirmId,
              member_id: m.id,
              group_id: g.id,
              month,
              amount: due,
              payment_date: isoDateOffset(2, 5 + (idx % 6)),
              mode,
              status: 'paid',
              payment_type: 'full',
              amount_due: due,
              balance_due: 0,
              collected_by: staffId
            })
          }
        } else if (month === 4) {
          // Month 4: Half paid earlier this month, 2 paid TODAY for live dashboard stats
          if (ticket <= Math.floor(g.num_members * 0.5)) {
            const isToday = ticket <= 2
            paymentRows.push({
              firm_id: targetFirmId,
              member_id: m.id,
              group_id: g.id,
              month,
              amount: due,
              payment_date: isToday ? todayIso() : isoDateOffset(0, 2 + (idx % 3)),
              mode: isToday ? 'UPI' : mode,
              status: 'paid',
              payment_type: 'full',
              amount_due: due,
              balance_due: 0,
              collected_by: staffId
            })
          }
        }
      })
    }
  }

  // Batch insert payments
  for (let i = 0; i < paymentRows.length; i += 100) {
    const chunk = paymentRows.slice(i, i + 100)
    const { error: payErr } = await supabase.from('payments').insert(chunk)
    if (payErr) throw payErr
  }

  console.log('9. Seeding Cash Denominations & Activity Logs...')
  const { error: denErr } = await supabase.from('denominations').insert([
    {
      firm_id: targetFirmId,
      entry_date: todayIso(),
      collected_by: staffId,
      note_500: 120,
      note_200: 45,
      note_100: 60,
      note_50: 30,
      notes: 'Today Counter Cash Closing'
    },
    {
      firm_id: targetFirmId,
      entry_date: isoDateOffset(1, 10),
      collected_by: staffId,
      note_500: 210,
      note_200: 80,
      note_100: 50,
      note_50: 20,
      notes: 'Monthly Auction Day Cash Reconciliation'
    }
  ])
  if (denErr) throw denErr

  const { error: logErr } = await supabase.from('activity_logs').insert([
    {
      firm_id: targetFirmId,
      user_id: adminId,
      action: 'FIRM_SEEDED',
      entity_type: 'firms',
      entity_id: targetFirmId,
      metadata: { firm: 'Diamond Finance', groups: 3, subscribers: 20 }
    },
    {
      firm_id: targetFirmId,
      user_id: adminId,
      action: 'GROUP_CREATED',
      entity_type: 'groups',
      entity_id: String(gGold.id),
      metadata: { name: gGold.name }
    }
  ])
  if (logErr) throw logErr

  console.log('\n✅ Demo data seeded successfully for Diamond Finance!')
  console.log(`   - Groups: 3 (Gold 5L, Silver 1L, Business Surplus 50K)`)
  console.log(`   - Subscribers: ${createdPersons.length} | Group Tickets: ${createdMembers.length}`)
  console.log(`   - Auctions: ${auctionSpecs.length} (9 settled, 3 pending settlement)`)
  console.log(`   - Payments: ${paymentRows.length} (including today's collections & defaulters)`)
  console.log(`   - Login: admin@dev.chitvault.local / ${DEMO_PASSWORD}`)
}

main().catch(err => {
  console.error('❌ Seed failed:', err)
  process.exit(1)
})
