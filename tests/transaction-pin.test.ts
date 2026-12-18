import { describe, expect, test } from "bun:test";
import { isValidTransactionPin } from "../src/lib/transaction-pin";

describe("demo transaction PIN", () => {
  test("accepts an exact six-digit PIN with leading zeroes", () => {
    expect(isValidTransactionPin("000111", "000111")).toBe(true);
  });

  test("continues to accept an exact four-digit PIN", () => {
    expect(isValidTransactionPin("0806", "0806")).toBe(true);
  });

  test("rejects truncated or mismatched PINs", () => {
    expect(isValidTransactionPin("0111", "000111")).toBe(false);
    expect(isValidTransactionPin("000112", "000111")).toBe(false);
  });
});