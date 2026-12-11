// ============================================================
// PI PRICING ENGINE — USD-pegged, Pi as payment rail
// Prices always stored in USD. Pi amount calculated at checkout.
// ============================================================

export interface PiRateResult {
  rate: number;          // 1 Pi = X USD
  source: string;
  timestamp: number;
  stale: boolean;        // true if rate is older than 5 minutes
}

export interface PriceBreakdown {
  usdAmount: number;
  platformFeeUsd: number;
  totalUsd: number;
  piRate: number;
  piAmount: number;
  platformFeePi: number;
  totalPi: number;
  lockedAt: number;      // timestamp — escrow locks this rate
  expiresAt: number;     // rate valid for 10 minutes
}

// Cache so we don't hammer the API
let rateCache: PiRateResult | null = null;

// Fetch live Pi rate — uses CoinGecko public API (no key needed)
// Falls back to a mock rate if network unavailable (Pi not yet on major exchanges)
export async function fetchPiRate(): Promise<PiRateResult> {
  const now = Date.now();

  // Return cached rate if fresh (< 5 min old)
  if (rateCache && now - rateCache.timestamp < 5 * 60 * 1000) {
    return { ...rateCache, stale: false };
  }

  try {
    const res = await fetch(
      "https://api.coingecko.com/api/v3/simple/price?ids=pi-network&vs_currencies=usd",
      { next: { revalidate: 300 } }
    );

    if (res.ok) {
      const data = await res.json();
      const rate = data?.["pi-network"]?.usd;

      if (rate && rate > 0) {
        rateCache = { rate, source: "CoinGecko", timestamp: now, stale: false };
        return rateCache;
      }
    }
  } catch (_) {}

  // Fallback: Pi mainnet beta rate (update this as Pi lists on exchanges)
  const fallbackRate = 0.80; // $0.80 per Pi — update when Pi lists officially
  rateCache = { rate: fallbackRate, source: "Fallback (Pi not yet listed)", timestamp: now, stale: false };
  return rateCache;
}

// Calculate full price breakdown — called at checkout
export function calculatePriceBreakdown(
  usdAmount: number,
  piRate: number,
  platformFeePercent = 5
): PriceBreakdown {
  const platformFeeUsd = parseFloat((usdAmount * platformFeePercent / 100).toFixed(2));
  const totalUsd = parseFloat((usdAmount + platformFeeUsd).toFixed(2));
  const piAmount = parseFloat((usdAmount / piRate).toFixed(4));
  const platformFeePi = parseFloat((platformFeeUsd / piRate).toFixed(4));
  const totalPi = parseFloat((totalUsd / piRate).toFixed(4));
  const now = Date.now();

  return {
    usdAmount,
    platformFeeUsd,
    totalUsd,
    piRate,
    piAmount,
    platformFeePi,
    totalPi,
    lockedAt: now,
    expiresAt: now + 10 * 60 * 1000, // rate locked for 10 minutes
  };
}

// Format Pi amount nicely
export function formatPi(amount: number): string {
  if (amount < 0.001) return `${amount.toFixed(6)}π`;
  if (amount < 1) return `${amount.toFixed(4)}π`;
  if (amount < 100) return `${amount.toFixed(2)}π`;
  return `${Math.round(amount).toLocaleString()}π`;
}

// Format USD nicely
export function formatUsd(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

// Price cap by category (prevents overpricing, TaskRabbit style)
export const CATEGORY_PRICE_CAPS_USD: Record<string, number> = {
  transportation_delivery: 800,
  home_maintenance_repairs: 500,
  professional_expert_consultations: 1500,
  academic_educational_support: 200,
  digital_creative_services: 1000,
  personal_household_support: 300,
  logistical_administrative_other: 1000,
};

// Escrow record — stored per transaction
export interface EscrowRecord {
  id: string;
  taskOrItemId: string;
  buyerUsername: string;
  sellerUsername: string;
  usdAmountLocked: number;      // USD value locked at payment time
  piAmountPaid: number;         // Pi actually transferred
  piRateAtPayment: number;      // 1π = X USD at time of payment
  platformFeeUsd: number;
  status: "held" | "released" | "refunded" | "disputed";
  createdAt: number;
  releasedAt?: number;
  cancellationFeeUsd?: number;  // auto-calculated on late cancellation
}

// Cancellation fee rules (TaskRabbit-inspired)
export function calculateCancellationFee(
  escrow: EscrowRecord,
  cancelledAt: number,
  taskStartTime: number
): number {
  const hoursUntilTask = (taskStartTime - cancelledAt) / (1000 * 60 * 60);

  if (hoursUntilTask > 24) return 0;                           // Free cancellation > 24h before
  if (hoursUntilTask > 4) return escrow.usdAmountLocked * 0.15; // 15% fee 4-24h before
  if (hoursUntilTask > 1) return escrow.usdAmountLocked * 0.30; // 30% fee 1-4h before
  return escrow.usdAmountLocked * 0.50;                         // 50% fee < 1h before (no-show)
}
