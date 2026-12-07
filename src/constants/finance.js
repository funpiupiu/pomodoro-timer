/**
 * ZenFocus Personal Finance Module Constants & Pure Helpers
 * 100% Offline, Local-First Personal Finance Tracking
 */

export const EXPENSE_CATEGORIES = [
  { id: 'food', label: 'Ăn uống', color: '#f59e0b', icon: 'Utensils' },
  { id: 'transport', label: 'Di chuyển', color: '#0ea5e9', icon: 'Car' },
  { id: 'bills', label: 'Hóa đơn & Nhà', color: '#6366f1', icon: 'Home' },
  { id: 'shopping', label: 'Mua sắm', color: '#ec4899', icon: 'ShoppingBag' },
  { id: 'education', label: 'Học tập', color: '#10b981', icon: 'GraduationCap' },
  { id: 'health', label: 'Sức khỏe', color: '#f43f5e', icon: 'HeartPulse' },
  { id: 'entertainment', label: 'Giải trí', color: '#8b5cf6', icon: 'Gamepad2' },
  { id: 'other_expense', label: 'Chi khác', color: '#64748b', icon: 'MoreHorizontal' },
];

export const INCOME_CATEGORIES = [
  { id: 'salary', label: 'Lương', color: '#10b981', icon: 'Briefcase' },
  { id: 'freelance', label: 'Freelance', color: '#06b6d4', icon: 'Laptop' },
  { id: 'investment', label: 'Đầu tư', color: '#f59e0b', icon: 'TrendingUp' },
  { id: 'bonus', label: 'Thưởng / Quà', color: '#ec4899', icon: 'Gift' },
  { id: 'other_income', label: 'Thu khác', color: '#64748b', icon: 'PlusCircle' },
];

export const ALL_FINANCE_CATEGORIES = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];

export const QUICK_AMOUNTS = [
  { label: '20k', value: 20000 },
  { label: '50k', value: 50000 },
  { label: '100k', value: 100000 },
  { label: '200k', value: 200000 },
  { label: '500k', value: 500000 },
];

export function getCategoryById(categoryId, type = 'expense') {
  const pool = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  return (
    pool.find((c) => c.id === categoryId) ||
    ALL_FINANCE_CATEGORIES.find((c) => c.id === categoryId) ||
    pool[pool.length - 1]
  );
}

export function getMonthKey(dateInput = new Date()) {
  if (typeof dateInput === 'string' && /^\d{4}-\d{2}/.test(dateInput)) {
    return dateInput.slice(0, 7);
  }
  const d = dateInput instanceof Date ? dateInput : new Date(dateInput);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

export function formatMonthLabel(monthKey) {
  if (!monthKey || !/^\d{4}-\d{2}$/.test(monthKey)) return monthKey || '';
  const [year, month] = monthKey.split('-');
  return `Tháng ${Number(month)}/${year}`;
}

export function shiftMonthKey(monthKey, deltaMonths) {
  const [yearStr, monthStr] = monthKey.split('-');
  const d = new Date(Number(yearStr), Number(monthStr) - 1 + deltaMonths, 1);
  return getMonthKey(d);
}

export function formatVND(amount) {
  const safeNum = Number.isFinite(Number(amount)) ? Math.round(Number(amount)) : 0;
  const formatted = Math.abs(safeNum)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${safeNum < 0 ? '-' : ''}${formatted} ₫`;
}

export function formatCompactVND(amount) {
  const abs = Math.abs(Number(amount) || 0);
  const sign = Number(amount) < 0 ? '-' : '';
  if (abs >= 1_000_000_000) {
    return `${sign}${(abs / 1_000_000_000).toFixed(1).replace(/\.0$/, '')}B`;
  }
  if (abs >= 1_000_000) {
    return `${sign}${(abs / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  }
  if (abs >= 1_000) {
    return `${sign}${Math.round(abs / 1_000)}k`;
  }
  return `${sign}${Math.round(abs)}`;
}

export function calculateMonthlySummary(transactions = [], monthKey = getMonthKey()) {
  const monthTx = transactions.filter((tx) => getMonthKey(tx.date) === monthKey);

  let income = 0;
  let expense = 0;
  const expenseByCategory = {};

  monthTx.forEach((tx) => {
    const amt = Math.max(0, Number(tx.amount) || 0);
    if (tx.type === 'income') {
      income += amt;
    } else {
      expense += amt;
      const catId = tx.category || 'other_expense';
      expenseByCategory[catId] = (expenseByCategory[catId] || 0) + amt;
    }
  });

  const balance = income - expense;
  const savingsRate = income > 0 ? Math.round(((income - expense) / income) * 100) : 0;

  const categoryBreakdown = Object.entries(expenseByCategory)
    .map(([categoryId, total]) => {
      const meta = getCategoryById(categoryId, 'expense');
      return {
        ...meta,
        total,
        percent: expense > 0 ? Math.round((total / expense) * 100) : 0,
      };
    })
    .sort((a, b) => b.total - a.total);

  return {
    monthKey,
    income,
    expense,
    balance,
    savingsRate,
    categoryBreakdown,
    transactions: monthTx,
    count: monthTx.length,
  };
}

export function calculateLast6MonthsTrend(transactions = [], referenceMonthKey = getMonthKey()) {
  const months = [];
  for (let i = -5; i <= 0; i++) {
    const key = shiftMonthKey(referenceMonthKey, i);
    const [, monthStr] = key.split('-');
    const summary = calculateMonthlySummary(transactions, key);
    months.push({
      monthKey: key,
      label: `T${Number(monthStr)}`,
      income: summary.income,
      expense: summary.expense,
    });
  }
  return months;
}

export function exportTransactionsToCSV(transactions = []) {
  const headers = ['Ngày', 'Loại', 'Danh mục', 'Số tiền (VND)', 'Ghi chú'];
  const escapeCell = (val) => {
    const str = String(val ?? '').replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = [...transactions]
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    .map((tx) => {
      const cat = getCategoryById(tx.category, tx.type);
      const typeLabel = tx.type === 'income' ? 'Thu nhập' : 'Chi tiêu';
      return [
        escapeCell(tx.date || ''),
        escapeCell(typeLabel),
        escapeCell(cat.label),
        Number(tx.amount) || 0,
        escapeCell(tx.note || ''),
      ].join(',');
    });

  return '\uFEFF' + [headers.map(escapeCell).join(','), ...rows].join('\n');
}
