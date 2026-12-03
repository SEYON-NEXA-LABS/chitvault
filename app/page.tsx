import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { LandingClient } from '@/components/LandingClient'

export const metadata = {
  title: 'ChitVault | Digital Ledger & Auction System for Chit Funds',
  description: 'Non-custodial double-entry ledger for Indian chit fund foremen. Automate auctions, dividend splits, prize settlements, cashbook denominations, and WhatsApp receipts.'
}

export default async function LandingPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (user) {
    redirect('/dashboard')
  }

  return <LandingClient />
}
