/**
 * ============================================================
 * PI STAKING DATA API INTEGRATION
 * ============================================================
 * Ties user permissions — posting "major" (higher-value) tasks,
 * and joining the decentralized jury pool — to their effective
 * Pi staking amount. This boosts ecosystem security and
 * discourages bot/sybil spam without any manual admin review.
 *
 * NOTE: `PI_STAKING_API_BASE` must be configured to Pi Network's
 * official Staking Data API endpoint for the target network
 * (testnet during App Studio preview, mainnet at launch). This
 * module is written against the documented shape of that API;
 * wire the real base URL via environment variable before
 * Mainnet deployment.
 */

const PI_STAKING_API_BASE = process.env.PI_STAKING_API_BASE || "https://api.mainnet.minepi.com/staking"

// Thresholds are effective-staking amounts (in Pi) — tune per Anthropic/Pi guidance before launch.
export const STAKING_THRESHOLDS = {
  MAJOR_TASK_MIN_STAKE: 50,
  JURY_POOL_MIN_STAKE: 100,
} as const

export interface StakingSnapshot {
  uid: string
  effectiveStakingAmount: number
  fetchedAt: string
}

const cache = new Map<string, { data: StakingSnapshot; expiresAt: number }>()
const CACHE_TTL_MS = 5 * 60 * 1000

/**
 * Fetches a user's effective staking amount from the Pi Staking Data API.
 * Cached for 5 minutes per uid to avoid hammering the API on every action.
 */
export async function getEffectiveStaking(piUid: string): Promise<StakingSnapshot> {
  const cached = cache.get(piUid)
  if (cached && cached.expiresAt > Date.now()) {
    return cached.data
  }

  try {
    const res = await fetch(`${PI_STAKING_API_BASE}/v1/users/${piUid}/effective-stake`, {
      next: { revalidate: 300 },
    })

    if (!res.ok) throw new Error(`Staking API responded ${res.status}`)

    const body = await res.json()
    const snapshot: StakingSnapshot = {
      uid: piUid,
      effectiveStakingAmount: Number(body?.effectiveStakingAmount ?? 0),
      fetchedAt: new Date().toISOString(),
    }

    cache.set(piUid, { data: snapshot, expiresAt: Date.now() + CACHE_TTL_MS })
    return snapshot
  } catch (err) {
    // Fail closed but non-fatally: treat as zero stake rather than throwing,
    // so a transient API outage degrades permissions gracefully instead of
    // crashing listing/jury flows.
    console.error("Pi Staking Data API unavailable, defaulting to 0 stake:", err)
    const snapshot: StakingSnapshot = { uid: piUid, effectiveStakingAmount: 0, fetchedAt: new Date().toISOString() }
    cache.set(piUid, { data: snapshot, expiresAt: Date.now() + 30_000 })
    return snapshot
  }
}

export async function canPostMajorTask(piUid: string): Promise<boolean> {
  const { effectiveStakingAmount } = await getEffectiveStaking(piUid)
  return effectiveStakingAmount >= STAKING_THRESHOLDS.MAJOR_TASK_MIN_STAKE
}

export async function canJoinJuryPool(piUid: string): Promise<boolean> {
  const { effectiveStakingAmount } = await getEffectiveStaking(piUid)
  return effectiveStakingAmount >= STAKING_THRESHOLDS.JURY_POOL_MIN_STAKE
}

/** Jury voting weight scales with stake so higher-stake jurors carry
 *  proportionally more (but capped) influence over automated verdicts. */
export function stakingWeightForVote(effectiveStakingAmount: number): number {
  return Math.min(3, 1 + Math.floor(effectiveStakingAmount / 200))
}
