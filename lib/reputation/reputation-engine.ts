import { prisma } from '@/lib/prisma'

/**
 * ============================================================
 * AUTOMATED REPUTATION ENGINE
 * ============================================================
 * Every submitted review adjusts the reviewee's reputation
 * score algorithmically. Accounts that accumulate enough
 * negative flags are automatically restricted (reduced
 * visibility, blocked from posting "major" tasks) or banned
 * (blocked from all new listings) — entirely without a human
 * admin reviewing the case.
 */

export const REPUTATION_RULES = {
  RESTRICT_AT_NEGATIVE_FLAGS: 3,
  BAN_AT_NEGATIVE_FLAGS: 6,
  SCORE_DELTA_PER_STAR: {
    1: -15,
    2: -8,
    3: -1,
    4: 4,
    5: 8,
  } as Record<number, number>,
  MIN_SCORE: 0,
  MAX_SCORE: 100,
}

export interface SubmitReviewInput {
  itemId: string
  reviewerId: string
  revieweeId: string
  rating: number // 1-5
  comment?: string
}

export async function submitReviewAndRecalculate(input: SubmitReviewInput) {
  const { itemId, reviewerId, revieweeId, rating, comment } = input

  if (rating < 1 || rating > 5) {
    throw new Error('Rating must be between 1 and 5')
  }

  const isNegativeFlag = rating <= 2

  const review = await prisma.review.create({
    data: {
      itemId,
      reviewerId,
      revieweeId,
      rating,
      comment,
      isNegativeFlag,
    },
  })

  const reviewee = await prisma.user.findUnique({ where: { id: revieweeId } })
  if (!reviewee) throw new Error('Reviewee not found')

  const delta = REPUTATION_RULES.SCORE_DELTA_PER_STAR[rating] ?? 0
  const newScore = Math.max(
    REPUTATION_RULES.MIN_SCORE,
    Math.min(REPUTATION_RULES.MAX_SCORE, reviewee.reputationScore + delta)
  )
  const newNegativeFlags = reviewee.negativeFlags + (isNegativeFlag ? 1 : 0)

  const isRestricted = newNegativeFlags >= REPUTATION_RULES.RESTRICT_AT_NEGATIVE_FLAGS
  const isBanned = newNegativeFlags >= REPUTATION_RULES.BAN_AT_NEGATIVE_FLAGS

  const updatedUser = await prisma.user.update({
    where: { id: revieweeId },
    data: {
      reputationScore: newScore,
      negativeFlags: newNegativeFlags,
      isRestricted,
      isBanned,
      rating: await recomputeAverageStarRating(revieweeId, rating),
    },
  })

  return { review, updatedUser }
}

async function recomputeAverageStarRating(userId: string, latestRating: number): Promise<number> {
  const agg = await prisma.review.aggregate({
    where: { revieweeId: userId },
    _avg: { rating: true },
  })
  return Number((agg._avg.rating ?? latestRating).toFixed(2))
}
