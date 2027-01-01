export function canPerformTransaction(holdMessage?: string | null): boolean {
  return !holdMessage?.trim();
}