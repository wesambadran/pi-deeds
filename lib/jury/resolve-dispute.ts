import { prisma } from '@/lib/prisma'
import { releaseEscrowToParty, refundEscrowToBuyer } from '@/lib/escrow/escrow'

/**
 * Fully automated dispute resolution. Called after every juror
 * vote is recorded. Once every assigned juror has voted (or a
 * clear staking-weighted majority is mathematically settled),
 * the dispute is resolved and the escrowed funds are moved
 * automatically — no admin action is ever required.
 */
export async function tallyAndMaybeResolve(disputeId: string) {
  const dispute = await prisma.dispute.findUnique({
    where: { id: disputeId },
    include: { votes: true, item: true },
  })

  if (!dispute || dispute.resolved) return dispute

  const totalJurors = dispute.assignedJurors.length
  const votesIn = dispute.votes.length

  const buyerWeight = dispute.votes
    .filter((v) => v.vote === 'BUYER')
    .reduce((sum, v) => sum + v.weight, 0)
  const sellerWeight = dispute.votes
    .filter((v) => v.vote === 'SELLER')
    .reduce((sum, v) => sum + v.weight, 0)
  const totalCastWeight = buyerWeight + sellerWeight
  const maxPossibleRemainingWeight = 3 * (totalJurors - votesIn) // worst case each remaining juror has max weight (3)

  const allVoted = votesIn >= totalJurors
  // Early automated resolution: if one side's weight already exceeds anything
  // the remaining jurors could possibly overturn, resolve immediately.
  const mathematicallyDecided =
    buyerWeight > sellerWeight + maxPossibleRemainingWeight ||
    sellerWeight > buyerWeight + maxPossibleRemainingWeight

  if (!allVoted && !mathematicallyDecided) {
    return dispute // still waiting on more jurors
  }

  const outcome: 'BUYER' | 'SELLER' = buyerWeight >= sellerWeight ? 'BUYER' : 'SELLER'

  const resolved = await prisma.dispute.update({
    where: { id: disputeId },
    data: {
      resolved: true,
      outcome,
      resolvedAt: new Date(),
    },
  })

  // Automated fund movement based on the jury's verdict — no manual payout step.
  if (outcome === 'BUYER') {
    await refundEscrowToBuyer(dispute.itemId)
  } else {
    await releaseEscrowToParty(dispute.itemId, 'seller')
  }

  await prisma.item.update({
    where: { id: dispute.itemId },
    data: { status: 'COMPLETED' },
  })

  return resolved
}
