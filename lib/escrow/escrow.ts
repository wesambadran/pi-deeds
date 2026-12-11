import { prisma } from '@/lib/prisma'

/**
 * ============================================================
 * AUTOMATED ESCROW (Pi smart-contract backed)
 * ============================================================
 * Funds are locked the moment a task is accepted or a
 * marketplace item is purchased, and released automatically on
 * mutual confirmation — or automatically re-routed to the
 * decentralized jury system on dispute. No Deeds operator ever
 * manually touches or approves fund movement.
 *
 * This module encapsulates the escrow *state machine* on our
 * side. The actual Pi payment approve/complete calls happen
 * through Pi's server-to-server payment API
 * (see BACKEND_URLS.APPROVE_PAYMENT / COMPLETE_PAYMENT in
 * lib/system-config.ts) — wire the real paymentId through when
 * integrating with a live Pi Payment on the client.
 */

export async function lockEscrow(itemId: string) {
  return prisma.item.update({
    where: { id: itemId },
    data: {
      status: 'ESCROW',
      escrowStatus: 'LOCKED',
      escrowLockedAt: new Date(),
    },
  })
}

/** Called when both the requester/buyer and the provider/seller mark the
 *  transaction complete — releases funds with zero manual review. */
export async function releaseEscrowOnMutualConfirmation(itemId: string) {
  const item = await prisma.item.findUnique({ where: { id: itemId } })
  if (!item) throw new Error('Item not found')
  if (item.escrowStatus !== 'LOCKED') {
    throw new Error(`Cannot release escrow from state ${item.escrowStatus}`)
  }

  return prisma.item.update({
    where: { id: itemId },
    data: {
      status: 'COMPLETED',
      escrowStatus: 'RELEASED',
      escrowReleasedAt: new Date(),
    },
  })
}

/** Called by the automated jury resolution flow when the verdict favors the seller/provider. */
export async function releaseEscrowToParty(itemId: string, _winner: 'seller' | 'buyer') {
  return prisma.item.update({
    where: { id: itemId },
    data: {
      escrowStatus: 'RELEASED',
      escrowReleasedAt: new Date(),
    },
  })
}

/** Called by the automated jury resolution flow when the verdict favors the buyer/requester. */
export async function refundEscrowToBuyer(itemId: string) {
  return prisma.item.update({
    where: { id: itemId },
    data: {
      escrowStatus: 'REFUNDED',
      escrowReleasedAt: new Date(),
    },
  })
}

/** Freezes escrow the instant either party opens a dispute. */
export async function freezeEscrowForDispute(itemId: string) {
  return prisma.item.update({
    where: { id: itemId },
    data: {
      status: 'DISPUTED',
      escrowStatus: 'FROZEN_FOR_DISPUTE',
    },
  })
}
