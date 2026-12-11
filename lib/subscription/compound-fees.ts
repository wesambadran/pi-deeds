export function calculateSubscriptionFee(
  registrationDate: Date,
  completedTransactions: number
) {
  if (completedTransactions <= 3) {
    return 0
  }

  const yearsSinceRegistration =
    (Date.now() - registrationDate.getTime()) /
    (1000 * 60 * 60 * 24 * 365)

  return Number((1.0 * Math.pow(1.5, yearsSinceRegistration)).toFixed(2))
}
