'use server'

import { createAdminClient } from '@/lib/supabase/server'

interface CompleteOnboardingParams {
  firmId: string
  legalAccepted: boolean
  undertakingVersion: string
  selectedPlan: 'trial' | 'basic' | 'pro' | 'perpetual'
  stateOfOperation?: string
  discountCeiling?: number
  foremanCommission?: number
  enabledSchemes?: string[]
}

export async function completeOnboardingAction(data: CompleteOnboardingParams) {
  const adminClient = createAdminClient()

  if (!data.firmId) throw new Error('Firm ID is required.')
  if (!data.legalAccepted) {
    throw new Error('Statutory compliance and non-custodial software warranty must be accepted to proceed.')
  }

  // Update firm record with legal compliance timestamp and initial by-laws
  const { data: updatedFirm, error } = await adminClient
    .from('firms')
    .update({
      plan: data.selectedPlan || 'trial',
      enabled_schemes: data.enabledSchemes || ['DIVIDEND_SHARE', 'ACCUMULATION'],
      updated_at: new Date().toISOString()
    })
    .eq('id', data.firmId)
    .select('id, name, slug, plan')
    .single()

  if (error) {
    console.error('Error updating firm onboarding details:', error)
    throw new Error(`Failed to save onboarding configuration: ${error.message}`)
  }

  return {
    success: true,
    firmId: updatedFirm.id,
    plan: updatedFirm.plan
  }
}
