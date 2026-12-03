'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { 
  ArrowLeft, CheckCircle2, ShieldCheck, Zap, Sparkles, Building2, 
  MessageCircle, Printer, Lock, ChevronRight, HelpCircle, PhoneCall
} from 'lucide-react'
import { ChitVaultLogo } from '@/components/ui/ChitVaultLogo'
import { PublicHeader } from '@/components/PublicHeader'
import { useI18n } from '@/lib/i18n/context'
import { APP_VERSION, APP_COMMIT_ID } from '@/lib/utils'

interface PricingTier {
  id: string
  name: string
  badge?: string
  popular?: boolean
  setupFee: string
  amc: string
  period: string
  description: string
  groupLimit: string
  memberLimit: string
  features: string[]
  ctaText: string
  ctaHref: string
  ctaVariant: 'primary' | 'secondary' | 'outline'
}

const TIERS: PricingTier[] = [
  {
    id: 'trial',
    name: '30-Day Free Trial',
    badge: 'No Credit Card Required',
    setupFee: '₹0',
    amc: 'Free for 30 Days',
    period: 'Instant Self-Serve Access',
    description: 'Perfect for exploring the digital ledger, conducting test auctions, and setting up member rosters.',
    groupLimit: 'Up to 2 Chit Groups',
    memberLimit: 'Up to 20 Subscribers',
    features: [
      'Automated Reverse Auction Engine',
      'Instant WhatsApp Payment Receipts',
      'Streak & Defaulter Aging Radar',
      'A4 & Thermal 80mm Receipt Prints',
      'Bilingual Tamil & English Mode',
      'Full Double-Entry Ledger Recalculation',
      'Encrypted Tenant Isolation'
    ],
    ctaText: 'Start Free Trial',
    ctaHref: '/start-trial',
    ctaVariant: 'secondary'
  },
  {
    id: 'basic',
    name: 'Standard Growth',
    badge: 'Most Popular for Small Firms',
    popular: true,
    setupFee: '₹2,000',
    amc: '₹1,000 / year',
    period: 'One-Time Onboarding + Yearly Maintenance',
    description: 'Engineered for registered proprietors, family chit operators, and local finance syndicates.',
    groupLimit: 'Up to 10 Active Chit Groups',
    memberLimit: 'Up to 200 Subscribers',
    features: [
      'Everything in Free Trial',
      'Higher Group Capacity (10 Groups)',
      'Up to 200 Managed Member Accounts',
      'Staff Role Permissions (Owner & Cashier)',
      'Automated Backup & Cloud Sync',
      'Historical Ledger Rescheduling Console',
      'Priority WhatsApp Operator Support'
    ],
    ctaText: 'Activate Standard Plan',
    ctaHref: 'https://wa.me/917397503761?text=Hi%20ChitVault,%20I%20would%20like%20to%20activate%20the%20Standard%20Growth%20Plan',
    ctaVariant: 'primary'
  },
  {
    id: 'pro',
    name: 'Professional Scale',
    badge: 'Unlimited Groups & Members',
    setupFee: '₹5,000',
    amc: '₹2,500 / year',
    period: 'Full Commercial Deployment',
    description: 'Ideal for established commercial chit fund companies operating multiple concurrent schemes.',
    groupLimit: 'Unlimited Chit Groups',
    memberLimit: 'Unlimited Subscribers',
    features: [
      'Everything in Standard Growth',
      'Unlimited Active Chit Groups & Cycles',
      'Unlimited Member Passbooks & Tickets',
      'Custom Firm Branding (Receipts & Logos)',
      'Multi-User Staff & Field Agent Logins',
      'Consolidated Auditor Year-End Reports',
      'Direct Phone & SLA Technical Support'
    ],
    ctaText: 'Upgrade to Pro Scale',
    ctaHref: 'https://wa.me/917397503761?text=Hi%20ChitVault,%20I%20would%20like%20to%20upgrade%20to%20the%20Pro%20Scale%20Plan',
    ctaVariant: 'secondary'
  },
  {
    id: 'perpetual',
    name: 'Perpetual Enterprise',
    badge: 'Lifetime Deployment License',
    setupFee: '₹29,999',
    amc: '₹10,000 / year (Optional AMC)',
    period: 'Perpetual License Guarantee',
    description: 'Tailored for large private financial enterprises desiring perpetual licensing and customized modules.',
    groupLimit: 'Unlimited Groups & Cycles',
    memberLimit: 'Unlimited Subscribers',
    features: [
      'Perpetual Enterprise Software License',
      'Self-Hosted or Dedicated Cloud Server Option',
      'Customized Scheme Calculation Rules',
      'White-Labeled Subdomain Setup',
      'Direct Database Access & Automated SQL Dumps',
      'Dedicated Account Manager'
    ],
    ctaText: 'Contact Enterprise Sales',
    ctaHref: 'https://wa.me/917397503761?text=Hi%20ChitVault,%20I%20am%20interested%20in%20the%20Perpetual%20Enterprise%20Plan',
    ctaVariant: 'outline'
  }
]

const TIERS_BY_LANG: Record<'en' | 'ta', PricingTier[]> = {
  en: TIERS,
  ta: [
    {
      id: 'trial',
      name: '30-நாள் இலவச சோதனை',
      badge: 'கிரெடிட் கார்டு தேவையில்லை',
      setupFee: '₹0',
      amc: '30 நாட்களுக்கு இலவசம்',
      period: 'உடனடி சுய-அமைப்பு அணுகல்',
      description: 'டிஜிட்டல் பேரேடு, சோதனை ஏலங்கள் மற்றும் உறுப்பினர் பட்டியலை அமைத்துப் பார்க்கச் சிறந்தது.',
      groupLimit: 'அதிகபட்சம் 2 சீட்டு குழுக்கள்',
      memberLimit: 'அதிகபட்சம் 20 உறுப்பினர்கள்',
      features: [
        'தானியங்கி ஏலக் கணக்கீட்டு இயந்திரம்',
        'உடனடி WhatsApp கட்டண ரசீதுகள்',
        'தவணை & நிலுவை கண்காணிப்பு ரேடார்',
        'A4 & 80mm தெர்மல் ரசீது பிரிண்ட்',
        'தமிழ் & ஆங்கிலம் இருமொழி வசதி',
        'முழுமையான இரட்டைப் பதிவு கணக்கு மறுசீரமைப்பு',
        'தனித்தனி பாதுகாக்கப்பட்ட தரவுத்தளம்'
      ],
      ctaText: 'இலவச சோதனையைத் தொடங்குக',
      ctaHref: '/start-trial?lang=ta',
      ctaVariant: 'secondary'
    },
    {
      id: 'basic',
      name: 'ஸ்டாண்டர்ட் வளர்ச்சித் திட்டம்',
      badge: 'சிறு நிறுவனங்களுக்குப் பிரபலமானது',
      popular: true,
      setupFee: '₹2,000',
      amc: '₹1,000 / ஆண்டு',
      period: 'ஒருமுறை அமைப்பு + வருடாந்திர பராமரிப்பு',
      description: 'பதிவுசெய்யப்பட்ட உரிமையாளர்கள், குடும்பச் சீட்டு நடத்துநர்கள் மற்றும் உள்ளூர் நிறுவனங்களுக்காக உருவாக்கப்பட்டது.',
      groupLimit: 'அதிகபட்சம் 10 செயலில் உள்ள குழுக்கள்',
      memberLimit: 'அதிகபட்சம் 200 உறுப்பினர்கள்',
      features: [
        'இலவச சோதனையில் உள்ள அனைத்தும்',
        'அதிக குழு திறன் (10 குழுக்கள்)',
        '200 உறுப்பினர் கணக்குகள் வரை நிர்வாகம்',
        'பணியாளர் அனுமதி நிலைகள் (உரிமையாளர் & காசாளர்)',
        'தானியங்கி கிளவுட் காப்புப்பிரதி & ஒத்திசைவு',
        'பழைய ஏலத் தேதி & கணக்கு மறுசீரமைப்பு',
        'முன்னுரிமை WhatsApp தொழில்நுட்ப உதவி'
      ],
      ctaText: 'ஸ்டாண்டர்ட் திட்டத்தைத் தொடங்குக',
      ctaHref: 'https://wa.me/917397503761?text=Hi%20ChitVault,%20I%20would%20like%20to%20activate%20the%20Standard%20Growth%20Plan',
      ctaVariant: 'primary'
    },
    {
      id: 'pro',
      name: 'ப்ரொஃபஷனல் ஸ்கேல்',
      badge: 'வரம்பற்ற குழுக்கள் & உறுப்பினர்கள்',
      setupFee: '₹5,000',
      amc: '₹2,500 / ஆண்டு',
      period: 'முழுமையான வணிகப் பயன்பாடு',
      description: 'ஒரே நேரத்தில் பல சீட்டுத் திட்டங்களை நடத்தும் வணிகச் சீட்டு நிறுவனங்களுக்கு ஏற்றது.',
      groupLimit: 'வரம்பற்ற சீட்டு குழுக்கள்',
      memberLimit: 'வரம்பற்ற உறுப்பினர்கள்',
      features: [
        'ஸ்டாண்டர்ட் திட்டத்தில் உள்ள அனைத்தும்',
        'வரம்பற்ற செயலில் உள்ள சீட்டு குழுக்கள்',
        'வரம்பற்ற உறுப்பினர் பாஸ்புக் & சீட்டு எண்கள்',
        'நிறுவனத்தின் தனிப்பட்ட லோகோ & ரசீது முத்திரை',
        'பல பணியாளர்கள் & வசூல் முகவர் உள்நுழைவுகள்',
        'ஆண்டு இறுதி தணிக்கை ஒருங்கிணைந்த அறிக்கைகள்',
        'நேரடி தொலைபேசி & SLA தொழில்நுட்ப உதவி'
      ],
      ctaText: 'ப்ரோ திட்டத்திற்கு மேம்படுத்துக',
      ctaHref: 'https://wa.me/917397503761?text=Hi%20ChitVault,%20I%20would%20like%20to%20upgrade%20to%20the%20Pro%20Scale%20Plan',
      ctaVariant: 'secondary'
    },
    {
      id: 'perpetual',
      name: 'நிரந்தர எண்டர்பிரைஸ்',
      badge: 'வாழ்நாள் மென்பொருள் உரிமம்',
      setupFee: '₹29,999',
      amc: '₹10,000 / ஆண்டு (விருப்பத் தேர்வு AMC)',
      period: 'நிரந்தர உரிம உத்தரவாதம்',
      description: 'நிரந்தர உரிமம் மற்றும் தனிப்பயனாக்கப்பட்ட வசதிகளை விரும்பும் பெரிய நிதி நிறுவனங்களுக்கானது.',
      groupLimit: 'வரம்பற்ற குழுக்கள் & சுழற்சிகள்',
      memberLimit: 'வரம்பற்ற உறுப்பினர்கள்',
      features: [
        'நிரந்தர எண்டர்பிரைஸ் மென்பொருள் உரிமம்',
        'தனி சர்வர் அல்லது சுய-ஹோஸ்டிங் வசதி',
        'நிறுவனத்திற்கேற்ற சிறப்பு சீட்டு கணக்கீட்டு விதிகள்',
        'நிறுவனப் பெயரில் தனி இணைய முகவரி (Subdomain)',
        'நேரடி தரவுத்தள அணுகல் & SQL காப்புப்பிரதி',
        'பிரத்யேக கணக்கு மேலாளர் (Dedicated Manager)'
      ],
      ctaText: 'எண்டர்பிரைஸ் விற்பனையுடன் பேசுக',
      ctaHref: 'https://wa.me/917397503761?text=Hi%20ChitVault,%20I%20am%20interested%20in%20the%20Perpetual%20Enterprise%20Plan',
      ctaVariant: 'outline'
    }
  ]
}

const PLANS_COPY = {
  en: {
    headerSub: 'Transparent Pricing',
    home: 'Home',
    breadcrumb: 'Pricing & Plans',
    title: 'Predictable plans for every chit firm',
    subtitle: 'Start with our 30-day free trial. Scale into commercial tiers with zero hidden transaction commissions.',
    recommended: 'Recommended',
    setup: 'setup',
    groups: 'Groups:',
    members: 'Members:',
    included: 'Included Capabilities',
    faqHeading: 'Frequently Asked Subscription Questions',
    faqSub: 'Need assistance selecting a tier? Our support team is available on WhatsApp.',
    faqs: [
      {
        q: 'What happens when the 30-day trial expires?',
        a: 'Your data remains 100% safe. You can upgrade to the Standard or Pro plan at any time without losing any recorded auctions or collection receipts.'
      },
      {
        q: 'Are there any transaction fees on collections?',
        a: "Zero. ChitVault never charges any percentage on your members' chit collections, prize money, or dividends. You only pay the flat software fee."
      },
      {
        q: 'Can I upgrade my tier later as my firm expands?',
        a: 'Yes. You can seamlessly upgrade from Standard to Pro or Perpetual with one click. Your group limits expand instantly.'
      },
      {
        q: 'How do I renew my annual maintenance (AMC)?',
        a: 'Your superadmin dashboard provides live renewal alerts 30 days before expiration with direct UPI and invoice payment options.'
      }
    ],
    security: 'Full Data Ownership & Bank-Grade Security',
    talkSales: 'Talk to Sales on WhatsApp',
    footerTagline: 'Smart Ledger & Auction Engine for Chit Funds',
    schemes: 'Chit Schemes',
    terms: 'Terms of Service',
    privacy: 'Privacy Policy',
    signIn: 'Sign In',
  },
  ta: {
    headerSub: 'வெளிப்படையான கட்டணங்கள்',
    home: 'முகப்பு',
    breadcrumb: 'கட்டணத் திட்டங்கள்',
    title: 'ஒவ்வொரு சீட்டு நிறுவனத்திற்கும் தெளிவான கட்டணத் திட்டங்கள்',
    subtitle: '30-நாள் இலவச சோதனையுடன் தொடங்குங்கள். வசூல் தொகையில் எந்தக் கமிஷனும் இல்லாமல் எளிதாக வளருங்கள்.',
    recommended: 'பரிந்துரைக்கப்பட்டது',
    setup: 'அமைப்பு',
    groups: 'குழுக்கள்:',
    members: 'உறுப்பினர்கள்:',
    included: 'உள்ளடக்கிய வசதிகள்',
    faqHeading: 'கட்டணத் திட்டங்கள் குறித்த அடிக்கடி கேட்கப்படும் கேள்விகள்',
    faqSub: 'திட்டத்தைத் தேர்ந்தெடுக்க உதவி தேவையா? எங்கள் குழு WhatsApp-இல் உதவத் தயாராக உள்ளது.',
    faqs: [
      {
        q: '30-நாள் இலவச சோதனை முடிந்த பிறகு என்ன ஆகும்?',
        a: 'உங்கள் தரவுகள் 100% பாதுகாப்பாக இருக்கும். பதிவு செய்த ஏலங்கள் அல்லது ரசீதுகளை இழக்காமல் எப்போது வேண்டுமானாலும் ஸ்டாண்டர்ட் அல்லது ப்ரோ திட்டத்திற்கு மாறலாம்.'
      },
      {
        q: 'வசூல் தொகையில் ஏதேனும் பரிவர்த்தனைக் கட்டணம் உண்டா?',
        a: 'கிடையாது. உறுப்பினர் வசூல், பட்டுவாடா அல்லது தள்ளுபடியில் ChitVault எந்த சதவீதக் கட்டணமும் வசூலிப்பதில்லை. நிலையான மென்பொருள் கட்டணம் மட்டுமே.'
      },
      {
        q: 'நிறுவனம் வளரும்போது திட்டத்தை மேம்படுத்த முடியுமா?',
        a: 'ஆம். ஸ்டாண்டர்ட் திட்டத்திலிருந்து ப்ரோ அல்லது நிரந்தரத் திட்டத்திற்கு எளிதாக மேம்படுத்தலாம். குழு வரம்புகள் உடனடியாக அதிகரிக்கும்.'
      },
      {
        q: 'வருடாந்திர பராமரிப்புக் கட்டணத்தை (AMC) எவ்வாறு புதுப்பிப்பது?',
        a: 'காலாவதியாகும் 30 நாட்களுக்கு முன்பே உங்கள் டாஷ்போர்டில் நேரடி UPI மற்றும் இன்வாய்ஸ் கட்டண வசதியுடன் நினைவூட்டல் காட்டப்படும்.'
      }
    ],
    security: 'முழுமையான தரவு உரிமை & வங்கித் தர பாதுகாப்பு',
    talkSales: 'WhatsApp-இல் விற்பனைக் குழுவுடன் பேசுக',
    footerTagline: 'சீட்டு நிறுவனங்களுக்கான டிஜிட்டல் கணக்கு மற்றும் ஏலப் பதிவேடு',
    schemes: 'சீட்டு திட்டங்கள்',
    terms: 'சேவை விதிமுறைகள்',
    privacy: 'தனியுரிமைக் கொள்கை',
    signIn: 'உள்நுழைக',
  }
} as const

export default function PlansPage() {
  const router = useRouter()
  const { lang } = useI18n()
  const c = PLANS_COPY[lang] || PLANS_COPY.en
  const tiers = TIERS_BY_LANG[lang] || TIERS_BY_LANG.en

  return (
    <div className="min-h-screen bg-[var(--pub-bg)] text-slate-900 flex flex-col justify-between selection:bg-[var(--pub-primary)] selection:text-white">
      <PublicHeader subtitle={c.headerSub} />

      {/* ── Hero Heading ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex-1 w-full">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-5">
          <Link href={`/?lang=${lang}`} className="hover:text-[var(--pub-primary)] transition-colors">{c.home}</Link>
          <ChevronRight size={14} className="text-slate-400" />
          <span className="text-[var(--pub-primary)] font-semibold">{c.breadcrumb}</span>
        </nav>

        <div className="max-w-3xl mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-2">
            {c.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
            {c.subtitle}
          </p>
        </div>

        {/* ── 4-Tier Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {tiers.map(tier => {
            const isPopular = tier.popular

            return (
              <div 
                key={tier.id}
                className={`p-7 rounded-2xl flex flex-col justify-between transition-colors relative ${
                  isPopular 
                    ? 'bg-white border-2 border-[var(--pub-primary)] shadow-xl lg:scale-[1.02] z-10' 
                    : 'bg-white border border-[var(--pub-border-primary)] shadow-sm hover:shadow-md'
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[var(--pub-secondary)] text-white text-xs font-bold tracking-normal shadow-md">
                    {c.recommended}
                  </div>
                )}

                <div>
                  <div className="mb-4">
                    <span className="text-xs font-semibold text-slate-400 tracking-normal block mb-1">
                      {tier.badge}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                      {tier.name}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium mt-1 leading-relaxed min-h-[36px]">
                      {tier.description}
                    </p>
                  </div>

                  {/* Price Block */}
                  <div className="py-5 border-y border-slate-100 my-5">
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-slate-900">{tier.setupFee}</span>
                      <span className="text-xs text-slate-400 font-bold">{c.setup}</span>
                    </div>
                    <div className="text-xs font-bold text-[var(--pub-secondary)] mt-1">
                      + {tier.amc}
                    </div>
                    <div className="text-xs text-slate-400 font-mono mt-0.5">
                      {tier.period}
                    </div>
                  </div>

                  {/* Limits Badge */}
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 mb-6 space-y-1 text-xs font-semibold">
                    <div className="text-slate-700 flex items-center justify-between">
                      <span className="text-xs uppercase text-slate-400 font-bold">{c.groups}</span>
                      <span>{tier.groupLimit}</span>
                    </div>
                    <div className="text-slate-700 flex items-center justify-between">
                      <span className="text-xs uppercase text-slate-400 font-bold">{c.members}</span>
                      <span>{tier.memberLimit}</span>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 mb-8">
                    <div className="text-xs font-bold tracking-normal text-slate-400">
                      {c.included}
                    </div>
                    <ul className="space-y-2.5">
                      {tier.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs font-medium text-slate-600">
                          <CheckCircle2 size={15} className="text-[var(--pub-green)] shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Action CTA */}
                <div>
                  <a
                    href={tier.ctaHref}
                    target={tier.ctaHref.startsWith('http') ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    className={`w-full py-3.5 rounded-2xl text-xs font-semibold tracking-normal flex items-center justify-center transition-colors ${
                      isPopular
                        ? 'bg-[var(--pub-primary)] hover:bg-[var(--pub-primary-hover)] text-white shadow-lg'
                        : 'bg-[var(--pub-tint-primary)] hover:bg-[var(--pub-tint-secondary)] text-[var(--pub-primary)] hover:text-[var(--pub-secondary)] border border-[var(--pub-border-primary)]'
                    }`}
                  >
                    {tier.ctaText}
                  </a>
                </div>
              </div>
            )
          })}
        </div>

        {/* ── FAQ & Guarantee ── */}
        <div className="mt-20 max-w-4xl mx-auto rounded-2xl bg-white border border-slate-200 p-5 p-6 shadow-sm space-y-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
              {c.faqHeading}
            </h2>
            <p className="text-xs text-slate-500 font-medium mt-1">
              {c.faqSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed">
            {c.faqs.map((faq, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <h4 className="font-bold text-slate-900 mb-1">{faq.q}</h4>
                <p className="text-slate-600">{faq.a}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-100 text-xs">
            <div className="flex items-center gap-2 text-slate-600 font-semibold">
              <ShieldCheck size={18} className="text-[var(--pub-green)]" />
              <span>{c.security}</span>
            </div>
            <a 
              href="https://wa.me/917397503761?text=Hi%20ChitVault,%20I%20have%20a%20question%20about%20pricing%20plans" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[var(--pub-primary)] hover:text-[var(--pub-secondary)] font-bold hover:underline flex items-center gap-1.5"
            >
              <PhoneCall size={14} /> {c.talkSales}
            </a>
          </div>
        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-slate-200 py-10 px-6 text-xs text-slate-500 bg-white">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Top Row: Logo & Navigation Links */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <ChitVaultLogo size={28} />
              <div className="text-left">
                <span className="font-semibold text-sm text-slate-800 tracking-tight block">CHITVAULT</span>
                <span className="text-xs text-slate-400 font-medium">{c.footerTagline}</span>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-bold tracking-normal">
              <Link href={`/?lang=${lang}`} className="hover:text-[var(--pub-primary)] transition-colors">{c.home}</Link>
              <Link href={`/schemes?lang=${lang}`} className="hover:text-[var(--pub-primary)] transition-colors">{c.schemes}</Link>
              <Link href={`/legal/terms?lang=${lang}`} className="hover:text-[var(--pub-primary)] transition-colors">{c.terms}</Link>
              <Link href={`/legal/privacy?lang=${lang}`} className="hover:text-[var(--pub-primary)] transition-colors">{c.privacy}</Link>
              <Link href={`/login?lang=${lang}`} className="hover:text-[var(--pub-secondary)] transition-colors">{c.signIn}</Link>
            </div>
          </div>

          {/* Separate Last Row: Copyright & Developer Credit */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-xs text-slate-500 font-medium">
            <p>
              &copy; {new Date().getFullYear()} <span className="font-bold text-slate-700" translate="no">CHITVAULT</span>. All rights reserved.
            </p>
            <p className="tracking-normal text-xs text-slate-400 font-bold">
              Developed by <span className="text-slate-700" translate="no">SEYON NEXA LABS</span> (A subsidiary of <Link href="https://nvisionsystems.in" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--pub-primary)] underline decoration-dotted text-slate-600 transition-colors" translate="no">NVISION SYSTEMS</Link>) &bull; v{APP_VERSION} ({APP_COMMIT_ID})
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
