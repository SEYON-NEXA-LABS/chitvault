'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { 
  BookOpen, Calculator, Gavel, Scale, ShieldCheck, Zap, 
  Layers, Shuffle, Lock, Clock, TrendingUp, HelpCircle, CheckCircle2,
  ChevronDown, ChevronRight, AlertCircle, Printer, Sparkles
} from 'lucide-react'
import { useFirm } from '@/lib/firm/context'
import { useI18n } from '@/lib/i18n/context'
import { Badge, Btn, Card } from '@/components/ui'
import { APP_NAME } from '@/lib/utils'

interface SchemeDetail {
  id: string
  name: string
  tamilName: string
  tag: string
  color: string
  badgeVariant: 'accent' | 'success' | 'gray' | 'danger'
  shortDesc: string
  fullDesc: string
  bestFor: string
  memberInstallmentType: 'Variable (Reduced by Dividend)' | 'Fixed' | 'Escalating'
  commissionMode: string
  howAuctionWorks: string
  formula: {
    winnerPayout: string
    memberNetDue: string
    commission: string
  }
  pros: string[]
  cons: string[]
  example: {
    pot: string
    discount: string
    commission: string
    netPayout: string
    memberDue: string
  }
}

const SCHEMES: SchemeDetail[] = [
  {
    id: 'DIVIDEND_SHARE',
    name: 'Dividend Sharing Scheme',
    tamilName: 'தவணை தள்ளுபடி முறை (Standard Reverse Auction)',
    tag: 'Industry Standard',
    color: '#004db8',
    badgeVariant: 'accent',
    shortDesc: 'The classic Indian reverse auction model governed by the Chit Funds Act, 1982. Auction discounts are distributed immediately back to subscribers as monthly savings.',
    fullDesc: 'Subscribers bid by sacrificing an auction discount. After deducting the statutory 5% foreman commission, the entire remaining discount is split equally across all members, reducing the next month installment payable.',
    bestFor: 'General commercial chits, small business syndicates, peer savings circles seeking instant monthly savings.',
    memberInstallmentType: 'Variable (Reduced by Dividend)',
    commissionMode: 'Standard 5% of Pot deducted from Auction Discount',
    howAuctionWorks: 'Bidders compete in open or sealed bids to offer the discount they are willing to forego. The member offering the highest discount wins the prize pool.',
    formula: {
      winnerPayout: 'Net Payout = Chit Gross Value − Auction Discount',
      memberNetDue: 'Net Monthly Due = Monthly Installment − (Net Discount ÷ Total Members)',
      commission: 'Foreman Commission = Min(5% of Pot, Statutory Ceiling)'
    },
    pros: [
      'Immediate monthly savings passed directly to every non-prized subscriber',
      'High member trust with transparent mathematical dividend distribution',
      'Zero manual guesswork; fully compliant with state chit registrar norms'
    ],
    cons: [
      'Monthly collections fluctuate based on discount volatility'
    ],
    example: {
      pot: '₹10,00,000 (20 Members × ₹50,000)',
      discount: '₹2,50,000 (25% Winning Bid)',
      commission: '₹50,000 (5% Foreman Commission)',
      netPayout: '₹7,50,000 to Auction Winner',
      memberDue: '₹40,000/member (₹10,000 Dividend Credited)'
    }
  },
  {
    id: 'ACCUMULATION',
    name: 'Accumulation / Early Closure Scheme',
    tamilName: 'சேமிப்பு இருப்பு முறை (Surplus Pool Model)',
    tag: 'Predictable Monthly Cashflow',
    color: '#059669',
    badgeVariant: 'success',
    shortDesc: 'Subscribers pay a fixed installment every month. Auction discounts accumulate into a secured Surplus Pool that triggers early group closure.',
    fullDesc: 'Instead of dividing the discount into tiny monthly dividends, discounts are held in a cumulative firm pool. Once the Total Accumulated Surplus covers all remaining member obligations, the group closes 3 to 6 months ahead of schedule without requiring further payments.',
    bestFor: 'Gold-backed chits, corporate groups, and disciplined savers who prefer predictable fixed bank-debit installments.',
    memberInstallmentType: 'Fixed',
    commissionMode: 'Deducted from Winner Payout or Pool',
    howAuctionWorks: 'Members bid discounts to claim the pool early. The sacrificed amount is credited into the group reserve rather than adjusting monthly dues.',
    formula: {
      winnerPayout: 'Net Payout = Chit Value − Auction Discount − Commission',
      memberNetDue: 'Monthly Installment = Fixed ₹ (Zero Monthly Fluctuation)',
      commission: 'Early Closure Trigger: Accumulated Surplus ≥ (Monthly Installment × Remaining Months)'
    },
    pros: [
      'Exact fixed monthly collection makes cashflow 100% predictable for staff and banks',
      'Subscribers enjoy 3 to 6 months of free waiver at the end of the term',
      'Simplifies collection receipts and eliminating dividend calculation confusion'
    ],
    cons: [
      'No immediate monthly cash relief until the early closure trigger is reached'
    ],
    example: {
      pot: '₹5,00,000 (20 Members × ₹25,000)',
      discount: '₹1,00,000 (20% Winning Bid)',
      commission: '₹25,000 (5% Foreman Commission)',
      netPayout: '₹3,75,000 to Winner',
      memberDue: 'Fixed ₹25,000 (Surplus Pool increases by ₹75,000)'
    }
  },
  {
    id: 'HYBRID_SPLIT',
    name: 'Hybrid Split Scheme',
    tamilName: 'இருவகை பகிர்வு முறை (Part Dividend, Part Surplus)',
    tag: 'Balanced Growth',
    color: '#d97706',
    badgeVariant: 'accent',
    shortDesc: 'A balanced model where a configured percentage (e.g. 50%) is distributed as monthly dividends, and the rest is saved in the surplus reserve.',
    fullDesc: 'Combines the best of both worlds: members receive an instant installment relief every month, while building a reserve pool that leads to early maturity or a year-end bonus.',
    bestFor: 'Community financing cooperatives and progressive operators wanting both low dues and safety reserves.',
    memberInstallmentType: 'Variable (Reduced by Dividend)',
    commissionMode: 'Standard Foreman Commission deducted before split',
    howAuctionWorks: 'Net discount after foreman commission is split according to the group ratio (e.g., 50% Dividend / 50% Surplus Pool).',
    formula: {
      winnerPayout: 'Net Payout = Chit Value − Auction Discount',
      memberNetDue: 'Net Due = Installment − ((Net Discount × DividendSplit%) ÷ Total Members)',
      commission: 'Surplus Added = Net Discount × (1 − DividendSplit%)'
    },
    pros: [
      'Flexible ratio configuration tailored to subscriber risk appetite',
      'Provides immediate discounts while cushioning against late-cycle defaults'
    ],
    cons: [
      'Requires subscribers to understand both dividend credits and pool reserves'
    ],
    example: {
      pot: '₹10,00,000 (20 Members × ₹50,000)',
      discount: '₹2,00,000 (Net Discount after 5% comm = ₹1,50,000)',
      commission: '₹50,000 Foreman Commission',
      netPayout: '₹8,00,000 to Winner',
      memberDue: '₹46,250/member (₹3,750 Dividend) + ₹75,000 added to Pool'
    }
  },
  {
    id: 'BOUNDED_AUCTION',
    name: 'Bounded Auction Scheme',
    tamilName: 'வரம்பிற்குட்பட்ட ஏல முறை (Floor & Ceiling Caps)',
    tag: 'Risk Controlled',
    color: '#7c3aed',
    badgeVariant: 'accent',
    shortDesc: 'Enforces statutory or firm-defined bid floors (e.g., minimum 7.5%) and ceilings (e.g., maximum 30% or 40%) to eliminate predatory bidding.',
    fullDesc: 'Under traditional open auctions, desperate borrowers might bid 45% or 50% discounts, causing future repayment defaults. Bounded auctions strictly limit bids between a safety floor and a legal cap. When multiple members bid the ceiling, lots are drawn.',
    bestFor: 'High-value chit funds, regulated institutional firms, and conservative syndicates.',
    memberInstallmentType: 'Variable (Reduced by Dividend)',
    commissionMode: 'Standard 5% of Pot',
    howAuctionWorks: 'Bids below the floor or above the ceiling are mathematically rejected. Tie-breaking draws lots among ceiling bidders.',
    formula: {
      winnerPayout: 'Net Payout = Chit Value − Clamped Auction Discount',
      memberNetDue: 'Net Due = Installment − (Net Clamped Discount ÷ Total Members)',
      commission: 'Enforced Constraint: Floor% ≤ Bid% ≤ Ceiling%'
    },
    pros: [
      'Protects borrowers from predatory discounts and unpayable monthly burdens',
      'Guarantees fair minimum returns for patient investor members',
      'Directly enforces the statutory 40% cap mandated by the Chit Funds Amendment Act'
    ],
    cons: [
      'Ceiling ties require lot-drawing protocol'
    ],
    example: {
      pot: '₹10,00,000 (Floor: 10%, Ceiling: 30%)',
      discount: 'Max Allowed Bid = ₹3,00,000 (Clamped if member bids ₹3.5L)',
      commission: '₹50,000 Foreman Commission',
      netPayout: 'Minimum ₹7,00,000 Payout Guaranteed to Winner',
      memberDue: 'Cap ensures dividends never exceed statutory guidelines'
    }
  },
  {
    id: 'LOTTERY',
    name: 'Lottery / Lucky Draw Scheme',
    tamilName: 'குலுக்கல் முறை (Zero Discount / Equal Payout)',
    tag: 'Zero Discount',
    color: '#2563eb',
    badgeVariant: 'gray',
    shortDesc: 'No bidding or discounts. Each month, the winner is determined by transparent lucky draw or token lottery, receiving the full prize pool.',
    fullDesc: 'Popular among welfare groups, merchant associations, and friends circles. Every subscriber receives the identical full prize pool once during the cycle with zero interest or discount sacrificed.',
    bestFor: 'Family circles, employee savings clubs, festival chits (Diwali/Pongal savings chits).',
    memberInstallmentType: 'Fixed',
    commissionMode: 'Nominal organizer fee or flat commission',
    howAuctionWorks: 'Names or tokens of non-prized members are drawn randomly every month in the presence of subscribers.',
    formula: {
      winnerPayout: 'Net Payout = Chit Gross Value − Organizer Fee',
      memberNetDue: 'Monthly Installment = Fixed ₹ Every Month',
      commission: 'No Dividends, No Interest Penalties'
    },
    pros: [
      '100% fair and egalitarian; every member receives the full chit pool',
      'Zero bidding stress or discount calculations',
      'Simple collection and recordkeeping'
    ],
    cons: [
      'Cannot be used by members seeking emergency funds via high bidding'
    ],
    example: {
      pot: '₹2,00,000 (20 Members × ₹10,000)',
      discount: '₹0 (No Discount Bid)',
      commission: '₹5,000 Flat Organizer Fee',
      netPayout: '₹1,95,000 to Drawn Winner',
      memberDue: 'Fixed ₹10,000 every month'
    }
  },
  {
    id: 'FIXED_ROTATION',
    name: 'Fixed Rotation / ROSCA Scheme',
    tamilName: 'சுழற்சி முறை (Pre-Agreed Order of Payout)',
    tag: 'Pre-Determined',
    color: '#0891b2',
    badgeVariant: 'gray',
    shortDesc: 'A rotating savings and credit association (ROSCA) where the order of monthly winners is mutually decided before the chit commences.',
    fullDesc: 'Members decide in advance who takes month 1, month 2, month 3, etc., based on individual capital requirements (e.g. planned construction, wedding expenses, or business purchase).',
    bestFor: 'Close business partners, trusted merchant syndicates, and project funding.',
    memberInstallmentType: 'Fixed',
    commissionMode: 'Fixed admin charge',
    howAuctionWorks: 'No auctions held. Payout sequence is pre-locked in the group settings.',
    formula: {
      winnerPayout: 'Net Payout = Pre-Assigned Pot Payout',
      memberNetDue: 'Monthly Installment = Fixed ₹',
      commission: 'Deterministic Schedule'
    },
    pros: [
      'Complete planning certainty for every member months in advance',
      'No auction coordination overhead'
    ],
    cons: [
      'Requires very high peer trust since early winners must continue paying till the end'
    ],
    example: {
      pot: '₹6,00,000 (12 Members × ₹50,000)',
      discount: '₹0 Discount',
      commission: 'Fixed Management Fee',
      netPayout: '₹6,00,000 to Scheduled Member of the Month',
      memberDue: 'Fixed ₹50,000 every month'
    }
  }
]

const SCHEMES_TA: Record<string, Partial<SchemeDetail>> = {
  DIVIDEND_SHARE: {
    name: 'தவணை தள்ளுபடி முறை',
    tag: 'தொழில்முறை நிலையானது',
    shortDesc: '1982 சீட்டு நிதிச் சட்டத்தின்படி செயல்படும் பாரம்பரிய ஏல முறை. ஏலத் தள்ளுபடி உறுப்பினர்களுக்கு மாதாந்திரச் சேமிப்பாகப் பிரித்து வழங்கப்படும்.',
    memberInstallmentType: 'மாறுபடும் (தள்ளுபடி கழிக்கப்படும்)' as any,
    commissionMode: 'மொத்த சீட்டில் 5% நடத்துநர் கமிஷன்',
    formula: {
      winnerPayout: 'நிகர பட்டுவாடா = மொத்த சீட்டு − ஏலத் தள்ளுபடி',
      memberNetDue: 'நிகர தவணை = மாதாந்திரத் தவணை − (நிகர தள்ளுபடி ÷ மொத்த உறுப்பினர்கள்)',
      commission: 'நடத்துநர் கமிஷன் = அதிகபட்சம் 5% (சட்ட வரம்பிற்குள்)'
    },
    pros: [
      'வெற்றி பெறாத அனைத்து உறுப்பினர்களுக்கும் உடனடி மாதாந்திரத் தவணைச் சேமிப்பு',
      'வெளிப்படையான கணிதப் பங்கீடு மூலம் அதிக நம்பிக்கை',
      'மாநில சீட்டுப் பதிவாளர் விதிகளுக்கு முழுமையாக உட்பட்டது'
    ],
    cons: [
      'ஏலத் தள்ளுபடிக்கு ஏற்ப மாதாந்திர வசூல் தொகை மாறுபடும்'
    ],
    example: {
      pot: '₹10,00,000 (20 உறுப்பினர்கள் × ₹50,000)',
      discount: '₹2,50,000 (25% வெற்றி ஏலம்)',
      commission: '₹50,000 (5% கமிஷன்)',
      netPayout: '₹7,50,000 வெற்றியாளருக்கு',
      memberDue: '₹40,000/நபர் (₹10,000 தள்ளுபடி பங்கு)'
    }
  },
  ACCUMULATION: {
    name: 'சேமிப்பு இருப்பு / முன்கூட்டிய நிறைவு முறை',
    tag: 'நிலையான மாதாந்திர தவணை',
    shortDesc: 'உறுப்பினர்கள் ஒவ்வொரு மாதமும் நிலையான தவணை செலுத்துவார்கள். ஏலத் தள்ளுபடிகள் உபரி நிதியில் சேர்ந்து குழு முன்கூட்டியே நிறைவடையும்.',
    memberInstallmentType: 'நிலையானது' as any,
    commissionMode: 'பட்டுவாடா அல்லது உபரி நிதியிலிருந்து கழிக்கப்படும்',
    formula: {
      winnerPayout: 'நிகர பட்டுவாடா = சீட்டு மதிப்பு − ஏலத் தள்ளுபடி − கமிஷன்',
      memberNetDue: 'மாதாந்திரத் தவணை = நிலையான ₹ (மாற்றமில்லை)',
      commission: 'முன்கூட்டிய நிறைவு: உபரி நிதி ≥ (மாத தவணை × மீதமுள்ள மாதங்கள்)'
    },
    pros: [
      'நிலையான மாதாந்திர வசூல் பணப்புழக்கத்தை 100% கணிக்கக்கூடியதாக்குகிறது',
      'இறுதி 3 முதல் 6 மாதத் தவணைகள் தள்ளுபடி செய்யப்படும்',
      'ரசீது மற்றும் வசூல் கணக்கீடு மிகவும் எளிமையானது'
    ],
    cons: [
      'குழு நிறைவடையும் வரை உடனடி மாதாந்திரத் தள்ளுபடி கிடைக்காது'
    ],
    example: {
      pot: '₹5,00,000 (20 உறுப்பினர்கள் × ₹25,000)',
      discount: '₹1,00,000 (20% வெற்றி ஏலம்)',
      commission: '₹25,000 (5% கமிஷன்)',
      netPayout: '₹3,75,000 வெற்றியாளருக்கு',
      memberDue: 'நிலையான ₹25,000 (₹75,000 உபரி நிதியில் சேரும்)'
    }
  },
  HYBRID_SPLIT: {
    name: 'இருவகை பகிர்வு முறை',
    tag: 'சமச்சீர் வளர்ச்சி',
    shortDesc: 'ஒரு பகுதி (எ.கா. 50%) மாதாந்திரத் தள்ளுபடியாகவும், மீதிப் பகுதி உபரி சேமிப்பு நிதியாகவும் பிரிக்கப்படும் சமச்சீர் முறை.',
    memberInstallmentType: 'மாறுபடும் (தள்ளுபடி கழிக்கப்படும்)' as any,
    commissionMode: 'பிரிப்பதற்கு முன் 5% கமிஷன் கழிக்கப்படும்',
    formula: {
      winnerPayout: 'நிகர பட்டுவாடா = சீட்டு மதிப்பு − ஏலத் தள்ளுபடி',
      memberNetDue: 'நிகர தவணை = தவணை − ((நிகர தள்ளுபடி × பங்கு%) ÷ உறுப்பினர்கள்)',
      commission: 'உபரி சேமிப்பு = நிகர தள்ளுபடி × (1 − பங்கு%)'
    },
    pros: [
      'உறுப்பினர் விருப்பத்திற்கு ஏற்ப விகிதத்தை அமைக்கலாம்',
      'உடனடித் தள்ளுபடியுடன் எதிர்காலப் பாதுகாப்பும் கிடைக்கும்'
    ],
    cons: [
      'தள்ளுபடி மற்றும் உபரி நிதி இரண்டையும் உறுப்பினர்களுக்கு விளக்க வேண்டும்'
    ],
    example: {
      pot: '₹10,00,000 (20 உறுப்பினர்கள் × ₹50,000)',
      discount: '₹2,00,000 (கமிஷன் போக நிகரம் ₹1,50,000)',
      commission: '₹50,000 கமிஷன்',
      netPayout: '₹8,00,000 வெற்றியாளருக்கு',
      memberDue: '₹46,250/நபர் (₹3,750 தள்ளுபடி) + ₹75,000 உபரி நிதி'
    }
  },
  BOUNDED_AUCTION: {
    name: 'வரம்பிற்குட்பட்ட ஏல முறை',
    tag: 'பாதுகாப்பு வரம்பு',
    shortDesc: 'அதிகபட்ச (30%–40%) மற்றும் குறைந்தபட்ச ஏல வரம்புகளை நிர்ணயித்து, அதிகத் தள்ளுபடி அபாயத்தைத் தடுக்கும் முறை.',
    memberInstallmentType: 'மாறுபடும் (தள்ளுபடி கழிக்கப்படும்)' as any,
    commissionMode: 'மொத்த சீட்டில் 5%',
    formula: {
      winnerPayout: 'நிகர பட்டுவாடா = சீட்டு மதிப்பு − வரம்புக்குட்பட்ட தள்ளுபடி',
      memberNetDue: 'நிகர தவணை = தவணை − (நிகர தள்ளுபடி ÷ உறுப்பினர்கள்)',
      commission: 'கட்டுப்பாடு: குறைந்தபட்ச% ≤ ஏலம்% ≤ அதிகபட்ச%'
    },
    pros: [
      'அதிகத் தள்ளுபடியால் ஏற்படும் கடன் சுமையிலிருந்து பாதுகாக்கிறது',
      'முதலீட்டாளர்களுக்கு நியாயமான குறைந்தபட்ச லாபம் உறுதி',
      'சீட்டு நிதித் திருத்தச் சட்டத்தின் 40% வரம்பைச் செயல்படுத்துகிறது'
    ],
    cons: [
      'பலர் உச்ச வரம்பில் ஏலம் கேட்டால் குலுக்கல் தேவைப்படும்'
    ],
    example: {
      pot: '₹10,00,000 (குறைந்தது 10%, உச்சம் 30%)',
      discount: 'அதிகபட்ச ஏலம் = ₹3,00,000 (30% வரம்பு)',
      commission: '₹50,000 கமிஷன்',
      netPayout: 'குறைந்தபட்சம் ₹7,00,000 பட்டுவாடா உறுதி',
      memberDue: 'சட்ட வரம்பிற்குள் தள்ளுபடி பங்கீடு'
    }
  },
  LOTTERY: {
    name: 'குலுக்கல் முறை (சம பட்டுவாடா)',
    tag: 'தள்ளுபடி 0%',
    shortDesc: 'ஏலம் அல்லது தள்ளுபடி இல்லை. ஒவ்வொரு மாதமும் வெளிப்படையான குலுக்கல் மூலம் வெற்றியாளர் தேர்வு செய்யப்பட்டு முழுத் தொகையும் வழங்கப்படும்.',
    memberInstallmentType: 'நிலையானது' as any,
    commissionMode: 'குறைந்தபட்ச நிர்வாகக் கட்டணம்',
    formula: {
      winnerPayout: 'நிகர பட்டுவாடா = மொத்த சீட்டு − நிர்வாகக் கட்டணம்',
      memberNetDue: 'மாதாந்திரத் தவணை = நிலையான ₹',
      commission: 'தள்ளுபடி அல்லது வட்டி இல்லை'
    },
    pros: [
      '100% சமமானது; அனைவருக்கும் முழுத் தொகையும் கிடைக்கும்',
      'ஏல மன அழுத்தம் அல்லது சிக்கலான கணக்கீடு இல்லை',
      'எளிமையான வசூல் & பதிவேடு'
    ],
    cons: [
      'அவசரத் தேவைக்காக அதிகத் தள்ளுபடி கொடுத்து எடுக்க முடியாது'
    ],
    example: {
      pot: '₹2,00,000 (20 உறுப்பினர்கள் × ₹10,000)',
      discount: '₹0 (ஏலத் தள்ளுபடி இல்லை)',
      commission: '₹5,000 நிர்வாகக் கட்டணம்',
      netPayout: '₹1,95,000 குலுக்கல் வெற்றியாளருக்கு',
      memberDue: 'மாதம் தோறும் நிலையான ₹10,000'
    }
  },
  FIXED_ROTATION: {
    name: 'சுழற்சி முறை (முன் கூட்டிய வரிசை)',
    tag: 'முன்கூட்டிய வரிசை',
    shortDesc: 'சீட்டு தொடங்குவதற்கு முன்பே ஒவ்வொரு மாதமும் யார் தொகை பெறுவது என்பது பரஸ்பரம் முடிவு செய்யப்படும் முறை.',
    memberInstallmentType: 'நிலையானது' as any,
    commissionMode: 'நிலையான நிர்வாகக் கட்டணம்',
    formula: {
      winnerPayout: 'நிகர பட்டுவாடா = முன்-நிர்ணயிக்கப்பட்ட சீட்டுத் தொகை',
      memberNetDue: 'மாதாந்திரத் தவணை = நிலையான ₹',
      commission: 'முன்கூட்டிய கால அட்டவணை'
    },
    pros: [
      'அனைத்து உறுப்பினர்களுக்கும் முன்கூட்டியே தெளிவான திட்டமிடல்',
      'மாதாந்திர ஏல ஏற்பாடு தேவையில்லை'
    ],
    cons: [
      'முதலில் தொகை எடுப்பவர்கள் இறுதி வரை செலுத்த அதிக நம்பிக்கை தேவை'
    ],
    example: {
      pot: '₹6,00,000 (12 உறுப்பினர்கள் × ₹50,000)',
      discount: '₹0 தள்ளுபடி',
      commission: 'நிலையான நிர்வாகக் கட்டணம்',
      netPayout: '₹6,00,000 அட்டவணை உறுப்பினருக்கு',
      memberDue: 'மாதம் தோறும் நிலையான ₹50,000'
    }
  }
}

const SCHEMES_UI = {
  en: {
    home: 'Home',
    dashboard: 'Dashboard',
    breadcrumb: 'Chit Schemes',
    badge: 'Chit Fund OS Documentation',
    actRef: 'Act 1982 Reference',
    title: 'Chit Schemes & Mathematical Models',
    print: 'Print Guide',
    truthTitle: 'Operational Ground Truth',
    truthDesc: "ChitVault supports multiple operational chit methodologies to match your firm's commercial, regulatory, and member profile. All calculations are executed with double-entry precision and immutable audit trails.",
    selectLabel: 'Select Scheme Methodology',
    subInstallment: 'Subscriber Installment',
    foremanComm: 'Foreman Commission',
    formulasTitle: 'Calculation Formulas & Logic',
    winnerPayout: 'Auction Winner Payout',
    subNetDue: 'Subscriber Net Due',
    commTrigger: 'Foreman Commission / Trigger',
    calcTitle: 'Interactive Sample Calculation',
    membersUnit: 'Members',
    bidDiscount: 'Auction Bid Discount:',
    capped30: '(capped at 30%)',
    baseInst: 'Base Installment',
    bidDiscCol: 'Bid Discount',
    foremanFee: 'Foreman Fee (5%)',
    winnerNet: 'Winner Net Payout',
    surplusRes: 'Surplus Reserve',
    divMember: 'Dividend / Member',
    memberNetDue: 'Member Net Due',
    exampleTitle: 'Real-World Ledger Example',
    exPot: 'Chit Pot',
    exDisc: 'Auction Discount',
    exComm: 'Commission',
    exPayout: 'Prize Payout',
    exDue: 'Subscriber Due',
    prosTitle: 'Key Operational Advantages',
    consTitle: 'Operational Considerations',
    compTitle: 'Statutory Chit Funds Act Compliance',
    compSub: 'Central Chit Funds Act, 1982 & State Rules (Tamil Nadu, Kerala, Karnataka, AP)',
    compDesc: 'ChitVault enforces statutory guardrails across all schemes. Foreman commission cannot exceed the statutory 5% of the gross pot value, and bidding is protected against negative payouts or invalid dividend distributions.',
  },
  ta: {
    home: 'முகப்பு',
    dashboard: 'டாஷ்போர்டு',
    breadcrumb: 'சீட்டு திட்டங்கள்',
    badge: 'சீட்டு மென்பொருள் ஆவணம்',
    actRef: 'சீட்டு சட்டம் 1982 குறிப்பு',
    title: 'சீட்டு திட்டங்கள் & கணித மாதிரிகள்',
    print: 'வழிகாட்டியை அச்சிடுக',
    truthTitle: 'செயல்பாட்டு அடிப்படை உண்மை',
    truthDesc: 'உங்கள் நிறுவனத்தின் வணிக, சட்ட மற்றும் உறுப்பினர் தேவைகளுக்கு ஏற்ப ChitVault பல்வேறு சீட்டு முறைகளை ஆதரிக்கிறது. அனைத்துக் கணக்கீடுகளும் இரட்டைப் பதிவு துல்லியத்துடனும் மாற்ற முடியாத தணிக்கை வரலாற்றுடனும் செயல்படுகின்றன.',
    selectLabel: 'சீட்டு முறையைத் தேர்ந்தெடுக்கவும்',
    subInstallment: 'உறுப்பினர் தவணை வகை',
    foremanComm: 'நடத்துநர் கமிஷன்',
    formulasTitle: 'கணக்கீட்டு சூத்திரங்கள் & தர்க்கம்',
    winnerPayout: 'வெற்றியாளர் பட்டுவாடா',
    subNetDue: 'உறுப்பினர் நிகர தவணை',
    commTrigger: 'நடத்துநர் கமிஷன் / விதி',
    calcTitle: 'நேரடி மாதிரி கணக்கீடு',
    membersUnit: 'உறுப்பினர்கள்',
    bidDiscount: 'ஏலத் தள்ளுபடி:',
    capped30: '(30% உச்ச வரம்பு)',
    baseInst: 'அடிப்படைத் தவணை',
    bidDiscCol: 'ஏலத் தள்ளுபடி',
    foremanFee: 'நடத்துநர் கட்டணம் (5%)',
    winnerNet: 'வெற்றியாளர் நிகர தொகை',
    surplusRes: 'உபரி சேமிப்பு',
    divMember: 'தள்ளுபடி / நபர்',
    memberNetDue: 'உறுப்பினர் நிகர தவணை',
    exampleTitle: 'நடைமுறை பேரேடு உதாரணம்',
    exPot: 'சீட்டு மதிப்பு',
    exDisc: 'ஏலத் தள்ளுபடி',
    exComm: 'கமிஷன்',
    exPayout: 'பட்டுவாடா',
    exDue: 'உறுப்பினர் தவணை',
    prosTitle: 'முக்கிய நன்மைகள்',
    consTitle: 'கவனிக்க வேண்டியவை',
    compTitle: 'சீட்டு நிதிச் சட்ட இணக்கம்',
    compSub: 'மத்திய சீட்டு நிதிச் சட்டம், 1982 & மாநில விதிகள் (தமிழ்நாடு, கேரளா, கர்நாடகா, ஆந்திரா)',
    compDesc: 'ChitVault அனைத்து முறைகளிலும் சட்டப் பாதுகாப்பு வரம்புகளைச் செயல்படுத்துகிறது. நடத்துநர் கமிஷன் 5%-க்கு மிகாமலும், தவறான தள்ளுபடிப் பங்கீடு ஏற்படாமலும் கணக்கிடப்படுகிறது.',
  }
} as const

export default function SchemesGuidePage() {
  const { profile } = useFirm()
  const { lang } = useI18n()
  const u = SCHEMES_UI[lang] || SCHEMES_UI.en
  const [selectedScheme, setSelectedScheme] = useState<string>('DIVIDEND_SHARE')
  const [samplePot, setSamplePot] = useState<number>(1000000)
  const [sampleMembers, setSampleMembers] = useState<number>(20)
  const [sampleBidPct, setSampleBidPct] = useState<number>(25)

  const effectiveBidPct =
    selectedScheme === 'LOTTERY' || selectedScheme === 'FIXED_ROTATION'
      ? 0
      : selectedScheme === 'BOUNDED_AUCTION'
        ? Math.min(sampleBidPct, 30)
        : sampleBidPct

  const standardInstallment = Math.round(samplePot / sampleMembers)
  const commissionAmt = Math.round(samplePot * 0.05)
  const discountAmt = Math.round(samplePot * (effectiveBidPct / 100))
  const netPrizePayout = samplePot - discountAmt
  const netPoolAfterComm = Math.max(0, discountAmt - commissionAmt)

  const perMemberDividend =
    selectedScheme === 'DIVIDEND_SHARE' || selectedScheme === 'BOUNDED_AUCTION'
      ? Math.round(netPoolAfterComm / sampleMembers)
      : selectedScheme === 'HYBRID_SPLIT'
        ? Math.round((netPoolAfterComm * 0.5) / sampleMembers)
        : 0

  const surplusAdded =
    selectedScheme === 'ACCUMULATION'
      ? netPoolAfterComm
      : selectedScheme === 'HYBRID_SPLIT'
        ? Math.round(netPoolAfterComm * 0.5)
        : 0

  const memberNetDue = Math.max(0, standardInstallment - perMemberDividend)

  const baseScheme = SCHEMES.find(s => s.id === selectedScheme) || SCHEMES[0]
  const taOverride = lang === 'ta' ? SCHEMES_TA[baseScheme.id] : undefined
  const activeScheme: SchemeDetail = taOverride
    ? {
        ...baseScheme,
        ...taOverride,
        formula: { ...baseScheme.formula, ...(taOverride.formula || {}) },
        example: { ...baseScheme.example, ...(taOverride.example || {}) },
      }
    : baseScheme

  return (
    <div className="max-w-6xl mx-auto space-y-6 py-6 px-4 sm:px-6">
      {/* ── Breadcrumbs ── */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-slate-500">
        <Link href={`/?lang=${lang}`} className="hover:text-[var(--pub-primary)] transition-colors">{u.home}</Link>
        <ChevronRight size={14} className="text-slate-400" />
        {profile && (
          <>
            <Link href="/dashboard" className="hover:text-[var(--pub-primary)] transition-colors">{u.dashboard}</Link>
            <ChevronRight size={14} className="text-slate-400" />
          </>
        )}
        <span className="text-[var(--pub-primary)] font-semibold">{u.breadcrumb}</span>
      </nav>

      {/* ── Top Header Bar ── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="accent" className="text-xs font-bold tracking-normal px-2 py-0.5">
              {u.badge}
            </Badge>
            <span className="text-xs text-slate-500 font-semibold">{u.actRef}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            {u.title}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Btn 
            variant="secondary" 
            onClick={() => window.print()} 
            className="text-xs font-bold tracking-normal px-5 h-11 rounded-2xl shadow-sm border-slate-200 bg-white"
          >
            <Printer size={15} className="mr-2" />
            {u.print}
          </Btn>
        </div>
      </div>

      {/* ── Introduction Card ── */}
      <div className="p-5 rounded-2xl bg-white border border-[var(--pub-border-primary)] shadow-sm relative overflow-hidden">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-normal text-[var(--pub-primary)]">
            <BookOpen size={16} /> {u.truthTitle}
          </div>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
            {u.truthDesc}
          </p>
        </div>
      </div>

      {/* ── Scheme Selection Tabs ── */}
      <div className="space-y-4">
        <div className="text-xs font-bold tracking-normal text-slate-400">{u.selectLabel}</div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {SCHEMES.map(scheme => {
            const isSelected = scheme.id === selectedScheme
            const sTa = lang === 'ta' ? SCHEMES_TA[scheme.id] : undefined
            const tabTag = sTa?.tag || scheme.tag
            const tabName = sTa?.name || scheme.name.split(' ')[0]
            return (
              <button
                key={scheme.id}
                onClick={() => setSelectedScheme(scheme.id)}
                className={`p-3.5 rounded-2xl border text-left transition-colors ${
                  isSelected 
                    ? 'bg-[var(--pub-primary)] text-white border-[var(--pub-primary)] shadow-lg scale-[1.02]' 
                    : 'bg-white hover:bg-[var(--pub-tint-primary)] text-slate-700 border-[var(--pub-border-primary)] shadow-sm'
                }`}
              >
                <div className="text-xs font-bold tracking-normal opacity-75 mb-1 line-clamp-1">{tabTag}</div>
                <div className="font-semibold text-xs sm:text-sm tracking-tight leading-snug line-clamp-1">{tabName}</div>
              </button>
            )
          })}
        </div>
      </div>

      {/* ── Selected Scheme Deep Dive ── */}
      <div className="p-5 p-6 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-10">
        {/* Title Block */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-8 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold tracking-normal bg-[var(--pub-tint-primary)] text-[var(--pub-primary)]">
                {activeScheme.tag}
              </span>
              <span className="text-xs font-bold text-slate-400">{activeScheme.tamilName}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              {activeScheme.name}
            </h2>
            <p className="text-slate-600 text-sm mt-2 max-w-2xl leading-relaxed">
              {activeScheme.shortDesc}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1.5 shrink-0 min-w-[240px]">
            <div className="text-slate-400 font-bold tracking-normal text-xs">{u.subInstallment}</div>
            <div className="font-semibold text-slate-900">{activeScheme.memberInstallmentType}</div>
            <div className="text-slate-400 font-bold tracking-normal text-xs pt-1">{u.foremanComm}</div>
            <div className="font-semibold text-slate-700">{activeScheme.commissionMode}</div>
          </div>
        </div>

        {/* Mathematical Formulas */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold tracking-normal text-[var(--pub-primary)] flex items-center gap-2">
            <Calculator size={15} /> {u.formulasTitle}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-400 font-bold uppercase mb-1.5">{u.winnerPayout}</div>
              <div className="font-bold text-slate-900 leading-relaxed">{activeScheme.formula.winnerPayout}</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-400 font-bold uppercase mb-1.5">{u.subNetDue}</div>
              <div className="font-bold text-slate-900 leading-relaxed">{activeScheme.formula.memberNetDue}</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-400 font-bold uppercase mb-1.5">{u.commTrigger}</div>
              <div className="font-bold text-slate-900 leading-relaxed">{activeScheme.formula.commission}</div>
            </div>
          </div>
        </div>

        {/* Interactive Sample Calculator */}
        <div className="p-5 rounded-2xl bg-[var(--pub-bg)] border border-[var(--pub-border-primary)] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--pub-primary)]">
              <Calculator size={15} /> {u.calcTitle}
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {[100000, 500000, 1000000].map(val => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setSamplePot(val)}
                  className={`px-2.5 py-1 rounded-lg font-mono font-semibold border transition-colors ${
                    samplePot === val
                      ? 'bg-[var(--pub-primary)] text-white border-[var(--pub-primary)]'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-[var(--pub-primary)]'
                  }`}
                >
                  ₹{val.toLocaleString('en-IN')}
                </button>
              ))}
              {[10, 20].map(cnt => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => setSampleMembers(cnt)}
                  className={`px-2.5 py-1 rounded-lg font-semibold border transition-colors ${
                    sampleMembers === cnt
                      ? 'bg-[var(--pub-secondary)] text-white border-[var(--pub-secondary)]'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-[var(--pub-secondary)]'
                  }`}
                >
                  {cnt} {u.membersUnit}
                </button>
              ))}
            </div>
          </div>

          {selectedScheme !== 'LOTTERY' && selectedScheme !== 'FIXED_ROTATION' && (
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 bg-white p-3 rounded-xl border border-slate-200">
              <div className="text-xs font-semibold text-slate-700 shrink-0">
                {u.bidDiscount} <span className="font-mono tabular-nums text-[var(--pub-primary)] font-bold">{effectiveBidPct}%</span>
                {selectedScheme === 'BOUNDED_AUCTION' && <span className="text-slate-400 ml-1">{u.capped30}</span>}
              </div>
              <input
                type="range"
                min={5}
                max={selectedScheme === 'BOUNDED_AUCTION' ? 30 : 40}
                step={1}
                value={effectiveBidPct}
                onChange={e => setSampleBidPct(Number(e.target.value))}
                className="flex-1 accent-[var(--pub-primary)] cursor-pointer"
              />
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-white border border-slate-200">
              <div className="text-slate-500 font-medium">{u.baseInst}</div>
              <div className="font-bold font-mono tabular-nums text-slate-900 mt-1 text-sm">
                ₹{standardInstallment.toLocaleString('en-IN')}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-white border border-slate-200">
              <div className="text-slate-500 font-medium">{u.bidDiscCol} ({effectiveBidPct}%)</div>
              <div className="font-bold font-mono tabular-nums text-rose-600 mt-1 text-sm">
                ₹{discountAmt.toLocaleString('en-IN')}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-white border border-slate-200">
              <div className="text-slate-500 font-medium">{u.foremanFee}</div>
              <div className="font-bold font-mono tabular-nums text-slate-700 mt-1 text-sm">
                ₹{commissionAmt.toLocaleString('en-IN')}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-white border border-slate-200">
              <div className="text-slate-500 font-medium">{u.winnerNet}</div>
              <div className="font-bold font-mono tabular-nums text-[var(--pub-primary)] mt-1 text-sm">
                ₹{netPrizePayout.toLocaleString('en-IN')}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-white border border-slate-200">
              <div className="text-slate-500 font-medium">
                {selectedScheme === 'ACCUMULATION' ? u.surplusRes : u.divMember}
              </div>
              <div className="font-bold font-mono tabular-nums text-[var(--pub-secondary)] mt-1 text-sm">
                {selectedScheme === 'ACCUMULATION'
                  ? `₹${surplusAdded.toLocaleString('en-IN')}`
                  : `₹${perMemberDividend.toLocaleString('en-IN')}`}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[var(--pub-tint-primary)] border border-[var(--pub-border-primary)]">
              <div className="text-[var(--pub-primary)] font-semibold">{u.memberNetDue}</div>
              <div className="font-bold font-mono tabular-nums text-[var(--pub-primary)] mt-1 text-sm">
                ₹{memberNetDue.toLocaleString('en-IN')}
              </div>
            </div>
          </div>

          {selectedScheme === 'HYBRID_SPLIT' && (
            <div className="text-xs text-slate-600">
              {lang === 'ta' ? (
                <>நிகரத் தள்ளுபடியில் 50% (<span className="font-mono tabular-nums font-semibold">₹{surplusAdded.toLocaleString('en-IN')}</span>) உபரி நிதியாகச் சேமிக்கப்படுகிறது; மீதி 50% (<span className="font-mono tabular-nums font-semibold">₹{perMemberDividend.toLocaleString('en-IN')}</span>/நபர்) மாதாந்திரத் தவணையைக் குறைக்கிறது.</>
              ) : (
                <>50% of net pool (<span className="font-mono tabular-nums font-semibold">₹{surplusAdded.toLocaleString('en-IN')}</span>) is retained as group surplus; remaining 50% (<span className="font-mono tabular-nums font-semibold">₹{perMemberDividend.toLocaleString('en-IN')}</span>/member) reduces monthly dues.</>
              )}
            </div>
          )}
        </div>

        {/* Live Concrete Example Breakdown */}
        <div className="p-6 rounded-2xl bg-[var(--pub-tint-primary)] border border-[var(--pub-border-primary)]">
          <div className="flex items-center gap-2 text-xs font-bold tracking-normal text-[var(--pub-primary)] mb-4">
            <Sparkles size={15} /> {u.exampleTitle}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-xs font-medium">
            <div>
              <div className="text-slate-400 text-xs font-bold uppercase">{u.exPot}</div>
              <div className="font-bold text-slate-900 mt-0.5">{activeScheme.example.pot}</div>
            </div>
            <div>
              <div className="text-slate-400 text-xs font-bold uppercase">{u.exDisc}</div>
              <div className="font-bold text-rose-600 mt-0.5">{activeScheme.example.discount}</div>
            </div>
            <div>
              <div className="text-slate-400 text-xs font-bold uppercase">{u.exComm}</div>
              <div className="font-bold text-slate-700 mt-0.5">{activeScheme.example.commission}</div>
            </div>
            <div>
              <div className="text-slate-400 text-xs font-bold uppercase">{u.exPayout}</div>
              <div className="font-bold text-[var(--pub-primary)] mt-0.5">{activeScheme.example.netPayout}</div>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <div className="text-slate-400 text-xs font-bold uppercase">{u.exDue}</div>
              <div className="font-bold text-[var(--pub-secondary)] mt-0.5">{activeScheme.example.memberDue}</div>
            </div>
          </div>
        </div>

        {/* Pros & Cons / Operator Considerations */}
        <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
          <div>
            <h4 className="text-xs font-bold tracking-normal text-[var(--pub-secondary)] flex items-center gap-1.5 mb-3">
              <CheckCircle2 size={15} className="text-[var(--pub-green)]" /> {u.prosTitle}
            </h4>
            <ul className="space-y-2">
              {activeScheme.pros.map((pro, i) => (
                <li key={i} className="text-xs text-slate-600 font-medium flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--pub-green)] mt-1.5 shrink-0" />
                  <span>{pro}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-normal text-slate-500 flex items-center gap-1.5 mb-3">
              <AlertCircle size={15} /> {u.consTitle}
            </h4>
            <ul className="space-y-2">
              {activeScheme.cons.map((con, i) => (
                <li key={i} className="text-xs text-slate-500 font-medium flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 shrink-0" />
                  <span>{con}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ── Statutory & Audit Compliance (Clean Seyon Light Card) ── */}
      <section className="p-5 p-6 rounded-2xl bg-white border-2 border-[var(--pub-border-primary)] shadow-md space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[var(--pub-tint-primary)] text-[var(--pub-primary)] flex items-center justify-center">
            <ShieldCheck size={22} />
          </div>
          <div>
            <h3 className="text-xl font-bold tracking-tight text-slate-900">{u.compTitle}</h3>
            <p className="text-xs text-slate-500 font-medium">{u.compSub}</p>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
          {u.compDesc}
        </p>
      </section>
    </div>
  )
}
