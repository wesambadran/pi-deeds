import { NextRequest, NextResponse } from 'next/server'
import { releaseEscrowOnMutualConfirmation } from '@/lib/escrow/escrow'

interface ReleaseBody {
  itemId: string
  buyerConfirmed: boolean
  sellerConfirmed: boolean
}

/**
 * Called once both parties have confirmed completion. Deeds never manually
 * approves or withholds this release — it is a pure function of both
 * confirmation flags.
 */
export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ReleaseBody

    if (!body.buyerConfirmed || !body.sellerConfirmed) {
      throw new Error('Escrow can only release automatically once both parties have confirmed completion.')
    }

    const item = await releaseEscrowOnMutualConfirmation(body.itemId)
    return NextResponse.json({ success: true, item })
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 })
  }
}
