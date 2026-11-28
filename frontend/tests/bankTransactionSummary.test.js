import assert from 'node:assert/strict';
import { test } from 'node:test';
import { summarizeBankTransactions } from '../src/utils/bankTransactionSummary.js';

test('the newest transaction on the same day determines the closing balance', () => {
 const date = '2026-11-04';
 const rows = [
  { Date: date, OpeningBalance: '494070.69', AmountOut: '52484.40', ClosingBalance: '441586.29' },
  { Date: date, OpeningBalance: '994070.69', AmountOut: '500000', ClosingBalance: '494070.69' },
 ];
 assert.deepEqual(summarizeBankTransactions(rows), {
  opening: 994070.69, receipts: 0, payments: 552484.40, closing: 441586.29,
 });
});

test('the oldest transaction determines opening even with a tie on the first date', () => {
 const rows = [
  { Date: '2026-11-05', OpeningBalance: 130, AmountOut: 3, ClosingBalance: 127 },
  { Date: '2026-11-04', OpeningBalance: 120, AmountIn: 10, ClosingBalance: 130 },
  { Date: '2026-11-04', OpeningBalance: 100, AmountIn: 20, ClosingBalance: 120 },
 ];
 assert.deepEqual(summarizeBankTransactions(rows), {
  opening: 100, receipts: 30, payments: 3, closing: 127,
 });
});

test('an empty list retains the account balance fallback', () => {
 assert.deepEqual(summarizeBankTransactions([], { OpeningBalance: 10, CurrentBalance: 20 }), {
  opening: 10, receipts: 0, payments: 0, closing: 20,
 });
});
