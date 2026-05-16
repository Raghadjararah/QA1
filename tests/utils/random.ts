export function uniqueEmail(prefix = 'pst'): string {
  const stamp = Date.now();
  return `${prefix}_${stamp}@example.com`;
}

export function strongPassword(): string {
  const stamp = Date.now();
  return `Pw${stamp}A!`;
}
