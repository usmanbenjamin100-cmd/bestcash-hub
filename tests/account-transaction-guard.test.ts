import { describe, expect, test } from "bun:test";
import { canPerformTransaction } from "../src/lib/account-transaction-guard";

describe("account transaction hold", () => {
  test("allows transactions when there is no hold notice", () => {
    expect(canPerformTransaction()).toBe(true);
    expect(canPerformTransaction(null)).toBe(true);
  });

  test("blocks transactions while a hold notice is present", () => {
    expect(canPerformTransaction("Account on hold. Contact support.")).toBe(false);
  });
});