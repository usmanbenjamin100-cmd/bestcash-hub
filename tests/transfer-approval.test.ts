import { describe, expect, test } from "bun:test";
import { isValidTransferApprovalCode } from "../src/lib/transfer-approval";

describe("demo transfer approval code", () => {
  test("accepts the configured code 5890", () => {
    expect(isValidTransferApprovalCode("5890")).toBe(true);
  });

  test("rejects other codes", () => {
    expect(isValidTransferApprovalCode("0000")).toBe(false);
  });
});