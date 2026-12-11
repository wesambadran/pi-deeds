import { NextRequest, NextResponse } from 'next/server'
import { lockEscrow } from '@/lib/escrow/escrow'

interface LockBody {
  itemId: string
}

/**
 * Called the moment a task is accepted or a marketplace item is purchased.
 * Funds are locked automatically; no manual escrow handling.
 */
export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as LockBody
    const item = await lockEscrow(body.itemId)
    return NextResponse.json({ success: true, item })
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 })
  }
}
