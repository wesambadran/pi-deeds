import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getEffectiveStaking, stakingWeightForVote } from '@/lib/pi/staking'
import { tallyAndMaybeResolve } from '@/lib/jury/resolve-dispute'

interface VoteBody {
  disputeId: string
  jurorId: string
  vote: 'BUYER' | 'SELLER'
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as VoteBody

    const dispute = await prisma.dispute.findUnique({ where: { id: body.disputeId } })
    if (!dispute) throw new Error('Dispute not found')
    if (dispute.resolved) throw new Error('This dispute has already been resolved')
    if (!dispute.assignedJurors.includes(body.jurorId)) {
      throw new Error('This user is not an assigned juror for this dispute')
    }

    const { effectiveStakingAmount } = await getEffectiveStaking(body.jurorId)
    const weight = stakingWeightForVote(effectiveStakingAmount)

    await prisma.jurorVote.upsert({
      where: { disputeId_jurorId: { disputeId: body.disputeId, jurorId: body.jurorId } },
      create: {
        disputeId: body.disputeId,
        jurorId: body.jurorId,
        vote: body.vote,
        weight,
      },
      update: {
        vote: body.vote,
        weight,
      },
    })

    // Automated: re-tally after every vote and resolve + move escrowed
    // funds the moment a verdict is reached. No admin step exists.
    const result = await tallyAndMaybeResolve(body.disputeId)

    return NextResponse.json({ success: true, dispute: result })
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 })
  }
}
