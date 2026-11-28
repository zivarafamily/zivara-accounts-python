const paise = value => Math.round((Number(value) || 0) * 100);

// The register is newest-first. The API supplies the order within each date;
// sorting only by date again keeps ties in descending rather than reversing them.
export function summarizeBankTransactions(newestFirst, account) {
 const newest = newestFirst[0];
 const oldest = newestFirst.at(-1);
 return {
  opening: paise(oldest ? oldest.OpeningBalance : account?.OpeningBalance) / 100,
  receipts: newestFirst.reduce((total, row) => total + paise(row.AmountIn), 0) / 100,
  payments: newestFirst.reduce((total, row) => total + paise(row.AmountOut), 0) / 100,
  closing: paise(newest ? newest.ClosingBalance : account?.CurrentBalance) / 100,
 };
}
