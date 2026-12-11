import { NextRequest, NextResponse } from 'next/server'
import { submitReviewAndRecalculate } from '@/lib/reputation/reputation-engine'

interface SubmitReviewBody {
  itemId: string
  reviewerId: string
  revieweeId: string
  rating: number
  comment?: string
}

/**
 * Every review flows through the purely algorithmic reputation engine.
 * There is no admin queue — negative-flag thresholds automatically
 * restrict or ban accounts the instant they are crossed.
 */
export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as SubmitReviewBody
    const { review, updatedUser } = await submitReviewAndRecalculate(body)

    return NextResponse.json({
      success: true,
      review,
      revieweeStatus: {
        reputationScore: updatedUser.reputationScore,
        negativeFlags: updatedUser.negativeFlags,
        isRestricted: updatedUser.isRestricted,
        isBanned: updatedUser.isBanned,
      },
    })
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 })
  }
}
