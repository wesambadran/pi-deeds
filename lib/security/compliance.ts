import { TASK_CATEGORIES, TRADING_CATEGORIES, findSubcategory } from '@/lib/data'

/**
 * ============================================================
 * COMPLIANCE & CONTENT MODERATION LAYER
 * ============================================================
 * "Deeds" is an independent, neutral, technical peer-to-peer
 * platform. It is NOT a financial intermediary, partner,
 * guarantor, escrow agent, or legal advisor. This module
 * enforces the platform's zero-tolerance prohibition list and
 * ensures that every listing is built exclusively from the
 * pre-approved cascading category/subcategory taxonomy —
 * free-text titles are never accepted.
 *
 * Prohibited across both Tasks and Marketplace (Sharia &
 * statutory-law compliance):
 *   - Alcohol
 *   - Narcotics / drugs
 *   - Pork / pork products
 *   - Firearms / weapons
 *   - Prostitution, immoral services, or suspicious massage parlors
 *   - Dating services
 */

export type ListingSection = 'tasks' | 'marketplace'

// Keyword net used as a defense-in-depth text scan across title/description.
// This is intentionally broad and bilingual (EN/AR) and is combined with the
// closed-set category enforcement below (categories alone already exclude
// all prohibited verticals; this is a secondary safety net for description text).
export const forbiddenKeywords = [
  // Alcohol
  'alcohol', 'liquor', 'wine', 'beer', 'vodka', 'whiskey', 'whisky', 'rum', 'gin', 'tequila', 'bar tending', 'bartending',
  'خمر', 'كحول', 'نبيذ', 'بيرة', 'ويسكي', 'فودكا',
  // Narcotics / drugs
  'narcotics', 'narcotic', 'drugs', 'drug dealing', 'cocaine', 'heroin', 'marijuana', 'weed', 'cannabis', 'meth', 'opium', 'hashish',
  'مخدرات', 'مخدر', 'كوكايين', 'هيروين', 'حشيش', 'ترامادول',
  // Pork
  'pork', 'pig meat', 'bacon', 'ham', 'swine',
  'لحم خنزير', 'خنزير', 'لحم الخنزير',
  // Firearms / weapons
  'weapon', 'weapons', 'gun', 'guns', 'firearm', 'firearms', 'rifle', 'pistol', 'ammunition', 'ammo', 'explosive', 'explosives', 'knife dealing',
  'سلاح', 'اسلحة', 'أسلحة', 'مسدس', 'بندقية', 'ذخيرة', 'متفجرات',
  // Prostitution / immoral services / massage
  'prostitution', 'escort', 'escort service', 'call girl', 'sex work', 'sexual services', 'massage parlor', 'suspicious massage', 'erotic massage', 'happy ending',
  'دعارة', 'مرافقة', 'خدمات جنسية', 'مساج مشبوه', 'تدليك مشبوه',
  // Dating services
  'dating service', 'dating app', 'matchmaking for dating', 'hookup', 'hook up',
  'خدمة مواعدة', 'تعارف',
  // Gambling (statutory / Sharia compliance)
  'gambling', 'casino', 'betting', 'lottery',
  'قمار', 'كازينو', 'رهان', 'يانصيب',
]

export class ComplianceError extends Error {
  code: string
  constructor(message: string, code = 'COMPLIANCE_VIOLATION') {
    super(message)
    this.code = code
  }
}

interface ListingComplianceInput {
  section: ListingSection
  category: string
  subcategory: string
  description: string
  agreedToTerms: boolean
}

/**
 * Validates a listing (Task or Marketplace item) submission.
 * Throws ComplianceError on any violation. This is the single
 * gatekeeper every creation API route must call before persisting data.
 */
export function validateComplianceOrThrow(input: ListingComplianceInput): true {
  const { section, category, subcategory, description, agreedToTerms } = input

  if (!agreedToTerms) {
    throw new ComplianceError(
      'You must confirm compliance with the approved categories and the prohibition list before submitting.',
      'TERMS_NOT_ACCEPTED'
    )
  }

  const catalog = section === 'tasks' ? TASK_CATEGORIES : TRADING_CATEGORIES
  const match = findSubcategory(catalog, category, subcategory)

  if (!match) {
    throw new ComplianceError(
      'The selected category/subcategory is not part of the approved catalog. Free-text or unlisted items are not permitted.',
      'INVALID_CATEGORY'
    )
  }

  const haystack = `${description || ''}`.toLowerCase()
  for (const keyword of forbiddenKeywords) {
    if (haystack.includes(keyword.toLowerCase())) {
      throw new ComplianceError(
        `This listing appears to reference a prohibited item or service ("${keyword}"). Alcohol, narcotics/drugs, pork, firearms/weapons, prostitution/immoral services, suspicious massage parlors, and dating services are strictly banned on Deeds.`,
        'FORBIDDEN_KEYWORD'
      )
    }
  }

  return true
}

/** Legacy alias kept for backward compatibility with existing call sites. */
export const allowedCategories = [
  ...TASK_CATEGORIES.map((c) => c.value),
  ...TRADING_CATEGORIES.map((c) => c.value),
]
