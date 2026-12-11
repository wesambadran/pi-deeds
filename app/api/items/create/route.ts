import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { validateComplianceOrThrow, ComplianceError } from '@/lib/security/compliance'
import { lockItemPrice } from '@/lib/pricing/pi-pricing-engine'
import { TASK_CATEGORIES, TRADING_CATEGORIES, buildListingTitle } from '@/lib/data'
import { resolveTemplateForListing } from '@/lib/legal/smart-contract-templates'
import { canPostMajorTask, STAKING_THRESHOLDS } from '@/lib/pi/staking'

interface CreateItemBody {
  section: 'tasks' | 'marketplace'
  category: string
  subcategory: string
  description: string
  priceUSD: number
  userId: string
  agreedToTerms: boolean
  isRecurring?: boolean
  evidenceFileRefs?: string[]
}

// Above this USD amount a listing is considered a "major task" and requires
// the poster to meet the Pi Staking Data API threshold (spam/bot deterrent).
const MAJOR_TASK_USD_THRESHOLD = 200

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as CreateItemBody

    const user = await prisma.user.findUnique({ where: { id: body.userId } })
    if (!user) throw new Error('User not found')
    if (user.isBanned) throw new Error('This account has been automatically suspended due to accumulated compliance/reputation flags.')

    validateComplianceOrThrow({
      section: body.section,
      category: body.category,
      subcategory: body.subcategory,
      description: body.description,
      agreedToTerms: body.agreedToTerms,
    })

    const catalog = body.section === 'tasks' ? TASK_CATEGORIES : TRADING_CATEGORIES
    const title = buildListingTitle(catalog, body.category, body.subcategory)
    if (!title) throw new ComplianceError('Unable to resolve an approved title from the selected category.', 'INVALID_CATEGORY')

    if (body.section === 'tasks' && body.priceUSD >= MAJOR_TASK_USD_THRESHOLD) {
      const eligible = await canPostMajorTask(body.userId)
      if (!eligible) {
        throw new ComplianceError(
          `Posting tasks at or above $${MAJOR_TASK_USD_THRESHOLD} requires an effective Pi stake of at least ${STAKING_THRESHOLDS.MAJOR_TASK_MIN_STAKE}π to prevent spam.`,
          'INSUFFICIENT_STAKE'
        )
      }
    }

    const template = resolveTemplateForListing(body.section, body.isRecurring)

    const item = await prisma.item.create({
      data: {
        section: body.section === 'tasks' ? 'TASKS' : 'MARKETPLACE',
        title,
        category: body.category,
        subcategory: body.subcategory,
        description: body.description,
        priceUSD: body.priceUSD,
        userId: body.userId,
        agreedToTerms: body.agreedToTerms,
        smartContractTemplateId: template.id,
        evidenceFileRefs: body.evidenceFileRefs ?? [],
      },
    })

    const lockedItem = await lockItemPrice(item.id, body.priceUSD)

    return NextResponse.json({ success: true, item: lockedItem, smartContractTemplate: template })
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message,
        code: error.code ?? 'UNKNOWN_ERROR',
      },
      {
        status: 400,
      }
    )
  }
}
