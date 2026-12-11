import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { selectJurors } from '@/lib/jury/select-jurors'
import { freezeEscrowForDispute } from '@/lib/escrow/escrow'

interface CreateDisputeBody {
  itemId: string
  buyerId: string
  sellerId: string
  /** References returned by Pi.shareFile — no binary evidence is ever
   *  uploaded to or stored on Deeds' own servers. */
  evidenceFileRefs?: string[]
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as CreateDisputeBody

    const buyer = await prisma.user.findUnique({ where: { id: body.buyerId } })
    const seller = await prisma.user.findUnique({ where: { id: body.sellerId } })

    if (!buyer || !seller) {
      throw new Error('Buyer or seller not found')
    }

    // Fully automated — selection is randomized, staking-weighted, and
    // impartial by country; no admin picks or approves jurors.
    const jurors = await selectJurors(buyer.country, seller.country)

    const dispute = await prisma.dispute.create({
      data: {
        itemId: body.itemId,
        buyerId: body.buyerId,
        sellerId: body.sellerId,
        assignedJurors: jurors.map((j) => j.id),
        evidenceFileRefs: body.evidenceFileRefs ?? [],
      },
    })

    // Escrowed funds are frozen the instant a dispute opens — automatically,
    // with no manual fund handling by the platform.
    await freezeEscrowForDispute(body.itemId)

    return NextResponse.json({
      success: true,
      dispute,
      jurors: jurors.map((j) => ({ id: j.id, username: j.username, jurorWeight: j.jurorWeight })),
    })
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      {
        status: 400,
      }
    )
  }
}
