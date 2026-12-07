import { describe, it, expect } from 'vitest';
import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  formatVND,
  formatCompactVND,
  formatMonthLabel,
  shiftMonthKey,
  calculateMonthlySummary,
  calculateLast6MonthsTrend,
  exportTransactionsToCSV,
} from './finance';

describe('Personal Finance constants and helpers', () => {
  it('should define expense and income categories with colors and labels', () => {
    expect(EXPENSE_CATEGORIES.length).toBeGreaterThanOrEqual(6);
    expect(INCOME_CATEGORIES.length).toBeGreaterThanOrEqual(4);
    EXPENSE_CATEGORIES.forEach((cat) => {
      expect(cat.id).toBeTruthy();
      expect(cat.label).toBeTruthy();
      expect(cat.color).toMatch(/^#/);
    });
  });

  it('should format VND currency cleanly', () => {
    expect(formatVND(1250000)).toBe('1.250.000 ₫');
    expect(formatVND(-50000)).toBe('-50.000 ₫');
    expect(formatVND(0)).toBe('0 ₫');
    expect(formatCompactVND(1500000)).toBe('1.5M');
    expect(formatCompactVND(250000)).toBe('250k');
  });

  it('should shift and format month keys accurately across year boundaries', () => {
    expect(formatMonthLabel('2026-12')).toBe('Tháng 12/2026');
    expect(shiftMonthKey('2026-12', 1)).toBe('2027-01');
    expect(shiftMonthKey('2026-01', -1)).toBe('2025-12');
  });

  it('should calculate monthly summary, balance, savings rate and category breakdown', () => {
    const sample = [
      { id: '1', type: 'income', category: 'salary', amount: 20000000, date: '2026-12-01' },
      { id: '2', type: 'expense', category: 'food', amount: 3000000, date: '2026-12-03' },
      { id: '3', type: 'expense', category: 'bills', amount: 5000000, date: '2026-12-04' },
      { id: '4', type: 'expense', category: 'food', amount: 2000000, date: '2026-11-28' },
    ];

    const summary = calculateMonthlySummary(sample, '2026-12');
    expect(summary.income).toBe(20000000);
    expect(summary.expense).toBe(8000000);
    expect(summary.balance).toBe(12000000);
    expect(summary.savingsRate).toBe(60);
    expect(summary.count).toBe(3);
    expect(summary.categoryBreakdown[0].id).toBe('bills');
    expect(summary.categoryBreakdown[0].percent).toBe(63);
  });

  it('should generate 6-month cashflow trend and CSV export', () => {
    const sample = [
      { id: '1', type: 'income', category: 'salary', amount: 15000000, date: '2026-12-01', note: 'Lương' },
      { id: '2', type: 'expense', category: 'food', amount: 100000, date: '2026-10-15', note: 'Cơm trưa' },
    ];

    const trend = calculateLast6MonthsTrend(sample, '2026-12');
    expect(trend).toHaveLength(6);
    expect(trend[5].monthKey).toBe('2026-12');
    expect(trend[5].income).toBe(15000000);
    expect(trend[3].monthKey).toBe('2026-10');
    expect(trend[3].expense).toBe(100000);

    const csv = exportTransactionsToCSV(sample);
    expect(csv).toContain('Ngày');
    expect(csv).toContain('Thu nhập');
    expect(csv).toContain('Chi tiêu');
    expect(csv).toContain('15000000');
  });
});
