import { prisma } from '@/lib/prisma'
import { getEffectiveStaking, canJoinJuryPool, stakingWeightForVote, STAKING_THRESHOLDS } from '@/lib/pi/staking'

function fisherYatesShuffle<T>(array: T[]): T[] {
  const arr = [...array]

  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }

  return arr
}

/**
 * Fully automated decentralized jury selection.
 * Eligible jurors must:
 *   - be opted in as a juror,
 *   - not be banned or restricted (automated reputation engine),
 *   - not share a country with either party (impartiality),
 *   - meet the Pi Staking Data API's JURY_POOL_MIN_STAKE threshold
 *     (re-verified here, not just cached on the User row) — this
 *     prevents bot/sybil spam from diluting the jury pool.
 * No manual admin intervention is possible at any step.
 */
export async function selectJurors(
  buyerCountry: string,
  sellerCountry: string
) {
  const candidatePool = await prisma.user.findMany({
    where: {
      isJuror: true,
      isBanned: false,
      isRestricted: false,
      NOT: [{ country: buyerCountry }, { country: sellerCountry }],
    },
  })

  // Re-verify live staking eligibility (cached User.effectiveStakingAmount can go stale).
  const verifiedCandidates: (typeof candidatePool[number] & { jurorWeight: number })[] = []
  for (const candidate of candidatePool) {
    const eligible = await canJoinJuryPool(candidate.id)
    if (eligible) {
      const { effectiveStakingAmount } = await getEffectiveStaking(candidate.id)
      verifiedCandidates.push({ ...candidate, jurorWeight: stakingWeightForVote(effectiveStakingAmount) })
    }
  }

  if (verifiedCandidates.length < 3) {
    throw new Error(
      `Not enough staking-eligible jurors available (need >= 3 with >= ${STAKING_THRESHOLDS.JURY_POOL_MIN_STAKE} Pi effective stake).`
    )
  }

  const shuffled = fisherYatesShuffle(verifiedCandidates)
  const jurySize = Math.min(Math.max(3, Math.floor(Math.random() * 5) + 1), 5)

  return shuffled.slice(0, jurySize)
}
