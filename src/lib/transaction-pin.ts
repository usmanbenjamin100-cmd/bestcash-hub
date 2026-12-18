export function isValidTransactionPin(candidate: string, expectedPin: string) {
  return /^\d{4,6}$/.test(expectedPin) && candidate === expectedPin;
}