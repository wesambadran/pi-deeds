import { prisma } from '@/lib/prisma'

export async function fetchPiUsdPrice() {
  const response = await fetch(
    'https://api.coingecko.com/api/v3/simple/price?ids=pi-network&vs_currencies=usd',
    {
      next: { revalidate: 60 },
    }
  )

  if (!response.ok) {
    throw new Error('Failed to fetch Pi price')
  }

  const data = await response.json()

  return data?.['pi-network']?.usd
}

export function calculateRequiredPi(priceUSD: number, piPrice: number) {
  return Number((priceUSD / piPrice).toFixed(6))
}

export async function lockItemPrice(itemId: string, priceUSD: number) {
  const piPrice = await fetchPiUsdPrice()
  const requiredPiTokens = calculateRequiredPi(priceUSD, piPrice)

  return prisma.item.update({
    where: { id: itemId },
    data: {
      lockedPiPrice: piPrice,
      requiredPiTokens,
      priceLockedUntil: new Date(Date.now() + 60 * 1000),
    },
  })
}
