export const DEMO_TRANSFER_APPROVAL_CODE = "5890";

export function isValidTransferApprovalCode(code: string) {
  return code === DEMO_TRANSFER_APPROVAL_CODE;
}