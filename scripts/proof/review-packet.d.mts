export function generateReviewPacket(
  language: string,
  options?: { root?: string; ledgerPath?: string; includeSpellcheck?: boolean }
): Promise<string>;
