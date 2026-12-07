import React, { useState, useMemo } from 'react';
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
  Plus,
  Trash2,
  Download,
  Search,
  ChevronLeft,
  ChevronRight,
  Utensils,
  Car,
  Home,
  ShoppingBag,
  GraduationCap,
  HeartPulse,
  Gamepad2,
  MoreHorizontal,
  Briefcase,
  Laptop,
  Gift,
  PlusCircle,
  Edit3,
  Check,
  X,
  BarChart2,
  Calendar,
} from 'lucide-react';
import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  QUICK_AMOUNTS,
  getCategoryById,
  getMonthKey,
  formatMonthLabel,
  shiftMonthKey,
  formatVND,
  formatCompactVND,
  calculateMonthlySummary,
  calculateLast6MonthsTrend,
  exportTransactionsToCSV,
} from '../constants/finance';
import { audioService } from '../services/audioService';

const CATEGORY_ICONS = {
  Utensils,
  Car,
  Home,
  ShoppingBag,
  GraduationCap,
  HeartPulse,
  Gamepad2,
  MoreHorizontal,
  Briefcase,
  Laptop,
  TrendingUp,
  Gift,
  PlusCircle,
};

export default function FinanceManagerView({
  transactions,
  budget,
  onAddTransaction,
  onDeleteTransaction,
  onUpdateBudget,
  theme,
  settings,
}) {
  const [todayStr] = useState(() => new Date().toISOString().split('T')[0]);
  const currentMonthKey = getMonthKey(todayStr);

  const [selectedMonth, setSelectedMonth] = useState(currentMonthKey);
  const [txType, setTxType] = useState('expense'); // 'expense' | 'income'
  const [amountInput, setAmountInput] = useState('');
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0].id);
  const [txDate, setTxDate] = useState(todayStr);
  const [note, setNote] = useState('');

  // History filters
  const [filterType, setFilterType] = useState('all'); // 'all' | 'expense' | 'income'
  const [filterCategory, setFilterCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Inline budget editor
  const [isEditingBudget, setIsEditingBudget] = useState(false);
  const [budgetDraft, setBudgetDraft] = useState(String(budget?.monthlyLimit || 10000000));

  const summary = useMemo(
    () => calculateMonthlySummary(transactions, selectedMonth),
    [transactions, selectedMonth]
  );

  const trend6Months = useMemo(
    () => calculateLast6MonthsTrend(transactions, selectedMonth),
    [transactions, selectedMonth]
  );

  const maxTrendValue = useMemo(() => {
    const peak = Math.max(
      ...trend6Months.flatMap((m) => [m.income, m.expense]),
      1000000
    );
    return peak;
  }, [trend6Months]);

  const monthlyLimit = Math.max(1, Number(budget?.monthlyLimit) || 10000000);
  const budgetUsedPercent = Math.round((summary.expense / monthlyLimit) * 100);
  const budgetBarWidth = Math.min(100, budgetUsedPercent);
  const budgetStatusColor =
    budgetUsedPercent >= 95
      ? 'bg-rose-500'
      : budgetUsedPercent >= 75
      ? 'bg-amber-500'
      : 'bg-emerald-500';

  const activeCategories = txType === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const handleSwitchType = (nextType) => {
    setTxType(nextType);
    const defaults = nextType === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
    setCategory(defaults[0].id);
  };

  const handleQuickAmount = (val) => {
    const current = parseInt(amountInput.replace(/[^\d]/g, ''), 10) || 0;
    setAmountInput(String(current + val));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const numericAmount = parseInt(amountInput.replace(/[^\d]/g, ''), 10);
    if (!numericAmount || numericAmount <= 0) return;

    if (settings?.soundEffects) {
      audioService.playClick();
    }

    const chosenDate = txDate || todayStr;
    const newTx = {
      id: `fin-${Date.now()}`,
      type: txType,
      category,
      amount: numericAmount,
      date: chosenDate,
      note: note.trim(),
      createdAt: new Date().toISOString(),
    };

    onAddTransaction(newTx);
    setSelectedMonth(getMonthKey(chosenDate));
    setAmountInput('');
    setNote('');
  };

  const handleSaveBudget = (e) => {
    e.preventDefault();
    const parsed = parseInt(budgetDraft.replace(/[^\d]/g, ''), 10);
    if (parsed && parsed > 0) {
      onUpdateBudget({ ...budget, monthlyLimit: parsed });
    }
    setIsEditingBudget(false);
  };

  const handleExportCSV = () => {
    if (settings?.soundEffects) audioService.playClick();
    const csv = exportTransactionsToCSV(summary.transactions);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `zenfocus_finance_${selectedMonth}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Filtered transaction history for selected month
  const filteredTransactions = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return [...summary.transactions]
      .filter((tx) => {
        if (filterType !== 'all' && tx.type !== filterType) return false;
        if (filterCategory !== 'all' && tx.category !== filterCategory) return false;
        if (!query) return true;
        const cat = getCategoryById(tx.category, tx.type);
        return (
          (tx.note || '').toLowerCase().includes(query) ||
          cat.label.toLowerCase().includes(query) ||
          String(tx.amount).includes(query)
        );
      })
      .sort((a, b) => {
        const dateCmp = (b.date || '').localeCompare(a.date || '');
        if (dateCmp !== 0) return dateCmp;
        return (b.createdAt || '').localeCompare(a.createdAt || '');
      });
  }, [summary.transactions, filterType, filterCategory, searchQuery]);

  const parsedInputAmount = parseInt(amountInput.replace(/[^\d]/g, ''), 10) || 0;

  return (
    <div className="w-full max-w-5xl mx-auto space-y-5 animate-fade-in">
      {/* Top Toolbar: Heading, Month Navigator, CSV Export */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div
            className="w-9 h-9 rounded-2xl flex items-center justify-center shadow-sm flex-shrink-0"
            style={{ backgroundColor: `${theme.accentColor}22`, color: theme.accentColor }}
          >
            <Wallet className="w-5 h-5" />
          </div>
          <div>
            <h2 className={`text-base sm:text-lg font-semibold tracking-tight ${theme.headingText}`}>
              Quản lý tài chính
            </h2>
            <p className={`text-[11px] ${theme.textMuted}`}>
              Theo dõi thu chi, ngân sách & tỷ lệ tiết kiệm · 100% lưu cục bộ
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2">
          {/* Month Switcher */}
          <div className={`flex items-center gap-1 p-1 rounded-full border ${theme.controlBg}`}>
            <button
              type="button"
              onClick={() => setSelectedMonth((m) => shiftMonthKey(m, -1))}
              title="Tháng trước"
              className={`p-1.5 rounded-full transition-colors cursor-pointer ${theme.iconMuted} ${theme.hoverBg}`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className={`px-2.5 text-xs font-medium min-w-[106px] text-center ${theme.headingText}`}>
              {formatMonthLabel(selectedMonth)}
            </span>
            <button
              type="button"
              onClick={() => setSelectedMonth((m) => shiftMonthKey(m, 1))}
              title="Tháng sau"
              className={`p-1.5 rounded-full transition-colors cursor-pointer ${theme.iconMuted} ${theme.hoverBg}`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {selectedMonth !== currentMonthKey && (
            <button
              type="button"
              onClick={() => setSelectedMonth(currentMonthKey)}
              className={`px-2.5 py-1.5 rounded-full border text-[11px] font-medium cursor-pointer transition-all ${theme.iconButton}`}
            >
              Tháng này
            </button>
          )}

          <button
            type="button"
            onClick={handleExportCSV}
            title="Xuất dữ liệu tháng này ra file CSV"
            className={`flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-full border text-xs font-medium cursor-pointer transition-all ${theme.iconButton}`}
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Xuất CSV</span>
          </button>
        </div>
      </div>

      {/* 4 Summary Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Balance */}
        <div className={`p-4 rounded-3xl border shadow-sm transition-all ${theme.surfaceClass}`}>
          <div className={`flex items-center justify-between text-xs ${theme.textMuted} mb-1.5`}>
            <span>Số dư tháng</span>
            <Wallet className="w-4 h-4" style={{ color: theme.accentColor }} />
          </div>
          <div
            className={`text-base sm:text-xl font-semibold tabular-nums truncate ${
              summary.balance >= 0 ? theme.headingText : 'text-rose-500'
            }`}
          >
            {formatVND(summary.balance)}
          </div>
          <div className={`text-[10px] mt-1 font-mono ${summary.savingsRate >= 0 ? theme.emeraldText : 'text-rose-500'}`}>
            {summary.income > 0 ? `Tiết kiệm ${summary.savingsRate}% thu nhập` : 'Chưa có thu nhập'}
          </div>
        </div>

        {/* Income */}
        <div className={`p-4 rounded-3xl border shadow-sm transition-all ${theme.surfaceClass}`}>
          <div className={`flex items-center justify-between text-xs ${theme.textMuted} mb-1.5`}>
            <span>Tổng thu nhập</span>
            <TrendingUp className={`w-4 h-4 ${theme.isLight ? 'text-emerald-600' : 'text-emerald-400'}`} />
          </div>
          <div className={`text-base sm:text-xl font-semibold tabular-nums truncate ${theme.isLight ? 'text-emerald-700' : 'text-emerald-300'}`}>
            +{formatVND(summary.income)}
          </div>
          <div className={`text-[10px] mt-1 ${theme.textMuted}`}>
            {summary.transactions.filter((t) => t.type === 'income').length} khoản thu
          </div>
        </div>

        {/* Expense */}
        <div className={`p-4 rounded-3xl border shadow-sm transition-all ${theme.surfaceClass}`}>
          <div className={`flex items-center justify-between text-xs ${theme.textMuted} mb-1.5`}>
            <span>Tổng chi tiêu</span>
            <TrendingDown className={`w-4 h-4 ${theme.isLight ? 'text-rose-600' : 'text-rose-400'}`} />
          </div>
          <div className={`text-base sm:text-xl font-semibold tabular-nums truncate ${theme.isLight ? 'text-rose-600' : 'text-rose-300'}`}>
            -{formatVND(summary.expense)}
          </div>
          <div className={`text-[10px] mt-1 ${theme.textMuted}`}>
            {summary.transactions.filter((t) => t.type === 'expense').length} khoản chi
          </div>
        </div>

        {/* Budget */}
        <div className={`p-4 rounded-3xl border shadow-sm transition-all ${theme.surfaceClass}`}>
          <div className={`flex items-center justify-between text-xs ${theme.textMuted} mb-1.5`}>
            <span>Ngân sách chi</span>
            {!isEditingBudget && (
              <button
                type="button"
                onClick={() => {
                  setBudgetDraft(String(monthlyLimit));
                  setIsEditingBudget(true);
                }}
                title="Chỉnh hạn mức ngân sách tháng"
                className={`p-1 rounded-lg transition-colors cursor-pointer ${theme.iconMuted} ${theme.hoverBg}`}
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {isEditingBudget ? (
            <form onSubmit={handleSaveBudget} className="flex items-center gap-1 mt-1">
              <input
                type="number"
                min="100000"
                step="100000"
                autoFocus
                value={budgetDraft}
                onChange={(e) => setBudgetDraft(e.target.value)}
                className={`w-full px-2 py-1 text-xs rounded-lg border focus:outline-none ${theme.inputBg}`}
              />
              <button
                type="submit"
                className={`p-1.5 rounded-lg cursor-pointer ${theme.buttonPrimary}`}
                title="Lưu ngân sách"
              >
                <Check className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsEditingBudget(false)}
                className={`p-1.5 rounded-lg cursor-pointer ${theme.iconMuted} ${theme.hoverBg}`}
                title="Hủy"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </form>
          ) : (
            <>
              <div className={`text-base sm:text-xl font-semibold tabular-nums truncate ${theme.headingText}`}>
                {budgetUsedPercent}%
              </div>
              <div className={`text-[10px] mt-1 font-mono truncate ${theme.textMuted}`}>
                Hạn mức: {formatCompactVND(monthlyLimit)} ₫
              </div>
            </>
          )}
        </div>
      </div>

      {/* Main 2-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT COLUMN: Quick Add Form + Budget & Category Breakdown */}
        <div className="lg:col-span-5 space-y-5">
          {/* Quick Add Transaction Card */}
          <div className={`p-4 sm:p-5 rounded-3xl border shadow-xl ${theme.surfaceClass}`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-sm font-semibold ${theme.headingText}`}>Ghi chép giao dịch</h3>
              {/* Expense / Income Segmented Toggle */}
              <div className={`flex items-center gap-1 p-0.5 rounded-full border ${theme.controlBgSoft}`}>
                <button
                  type="button"
                  onClick={() => handleSwitchType('expense')}
                  className={`px-3 py-1 text-[11px] font-medium rounded-full transition-all cursor-pointer ${
                    txType === 'expense'
                      ? theme.isLight
                        ? 'bg-rose-500/15 text-rose-700 border border-rose-500/30'
                        : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                      : theme.pillMuted
                  }`}
                >
                  Chi tiêu
                </button>
                <button
                  type="button"
                  onClick={() => handleSwitchType('income')}
                  className={`px-3 py-1 text-[11px] font-medium rounded-full transition-all cursor-pointer ${
                    txType === 'income'
                      ? theme.emeraldBadge + ' border'
                      : theme.pillMuted
                  }`}
                >
                  Thu nhập
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              {/* Amount Input */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className={`text-[11px] font-medium ${theme.textMuted}`}>Số tiền (VND)</label>
                  {parsedInputAmount > 0 && (
                    <span className={`text-[11px] font-mono font-semibold ${txType === 'income' ? theme.emeraldText : 'text-rose-500'}`}>
                      {txType === 'income' ? '+' : '-'}{formatVND(parsedInputAmount)}
                    </span>
                  )}
                </div>
                <input
                  type="number"
                  min="1000"
                  step="1000"
                  required
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  placeholder="Nhập số tiền, ví dụ 50000"
                  className={`w-full px-3.5 py-2.5 text-sm font-semibold tabular-nums rounded-xl border focus:outline-none transition-all ${theme.inputBg}`}
                />
                {/* Quick amount pills */}
                <div className="flex flex-wrap items-center gap-1.5 mt-2">
                  {QUICK_AMOUNTS.map((qa) => (
                    <button
                      key={qa.value}
                      type="button"
                      onClick={() => handleQuickAmount(qa.value)}
                      className={`px-2 py-0.5 rounded-lg border text-[10px] font-mono transition-all cursor-pointer ${theme.panelBgHover} ${theme.textSecondary}`}
                    >
                      +{qa.label}
                    </button>
                  ))}
                  {amountInput && (
                    <button
                      type="button"
                      onClick={() => setAmountInput('')}
                      className={`px-2 py-0.5 rounded-lg text-[10px] cursor-pointer ${theme.textFaint} hover:text-rose-500`}
                    >
                      Xóa
                    </button>
                  )}
                </div>
              </div>

              {/* Category Grid */}
              <div>
                <label className={`text-[11px] font-medium ${theme.textMuted} block mb-1.5`}>
                  Danh mục
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {activeCategories.map((cat) => {
                    const IconComp = CATEGORY_ICONS[cat.icon] || MoreHorizontal;
                    const isSelected = category === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setCategory(cat.id)}
                        className={`flex flex-col items-center justify-center gap-1 p-2 rounded-xl border text-center transition-all cursor-pointer ${
                          isSelected ? theme.selectedCard : theme.unselectedCard
                        }`}
                      >
                        <IconComp className="w-4 h-4" style={{ color: cat.color }} />
                        <span className={`text-[10px] leading-tight line-clamp-1 ${isSelected ? `${theme.headingText} font-medium` : theme.textMuted}`}>
                          {cat.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Date & Note */}
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                <div className="sm:col-span-2">
                  <label className={`text-[11px] font-medium ${theme.textMuted} block mb-1`}>Ngày</label>
                  <input
                    type="date"
                    value={txDate}
                    onChange={(e) => setTxDate(e.target.value)}
                    className={`w-full px-2.5 py-2 text-xs rounded-xl border focus:outline-none ${theme.inputBg}`}
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className={`text-[11px] font-medium ${theme.textMuted} block mb-1`}>Ghi chú</label>
                  <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="VD: Cà phê, tiền nhà..."
                    className={`w-full px-3 py-2 text-xs rounded-xl border focus:outline-none ${theme.inputBg}`}
                  />
                </div>
              </div>

              <button
                type="submit"
                className={`w-full py-2.5 rounded-xl font-medium text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-md transition-all hover:opacity-95 active:scale-[0.99] ${theme.buttonPrimary}`}
              >
                <Plus className="w-4 h-4" />
                <span>{txType === 'income' ? 'Lưu khoản thu' : 'Lưu khoản chi'}</span>
              </button>
            </form>
          </div>

          {/* Budget Progress & Expense Breakdown Card */}
          <div className={`p-4 sm:p-5 rounded-3xl border shadow-xl space-y-4 ${theme.surfaceClass}`}>
            {/* Monthly Budget Bar */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className={`font-semibold flex items-center gap-1.5 ${theme.headingText}`}>
                  <PiggyBank className="w-4 h-4" style={{ color: theme.accentColor }} />
                  Tiến độ ngân sách tháng
                </span>
                <span className={`font-mono text-[11px] ${budgetUsedPercent > 100 ? 'text-rose-500 font-semibold' : theme.textMuted}`}>
                  {formatCompactVND(summary.expense)} / {formatCompactVND(monthlyLimit)} ₫
                </span>
              </div>
              <div className={`h-2.5 w-full rounded-full overflow-hidden ${theme.rangeTrackBg}`}>
                <div
                  className={`h-full rounded-full transition-all duration-500 ${budgetStatusColor}`}
                  style={{ width: `${budgetBarWidth}%` }}
                />
              </div>
              <div className={`text-[10px] mt-1.5 ${theme.textMuted}`}>
                {summary.expense <= monthlyLimit
                  ? `Còn lại ${formatVND(monthlyLimit - summary.expense)} trong hạn mức tháng này.`
                  : `Đã vượt hạn mức ${formatVND(summary.expense - monthlyLimit)}.`}
              </div>
            </div>

            {/* Category Breakdown */}
            <div className={`pt-3.5 border-t ${theme.borderSubtle}`}>
              <div className={`text-xs font-semibold mb-3 ${theme.headingText}`}>
                Phân bổ chi tiêu theo danh mục
              </div>
              {summary.categoryBreakdown.length === 0 ? (
                <p className={`text-xs italic text-center py-4 ${theme.textFaint}`}>
                  Chưa có khoản chi nào trong {formatMonthLabel(selectedMonth)}.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {summary.categoryBreakdown.map((cat) => {
                    const IconComp = CATEGORY_ICONS[cat.icon] || MoreHorizontal;
                    return (
                      <div key={cat.id} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2 min-w-0">
                            <IconComp className="w-3.5 h-3.5 flex-shrink-0" style={{ color: cat.color }} />
                            <span className={`truncate ${theme.textSecondary}`}>{cat.label}</span>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0 font-mono text-[11px]">
                            <span className={theme.headingText}>{formatVND(cat.total)}</span>
                            <span className={`w-8 text-right ${theme.textFaint}`}>{cat.percent}%</span>
                          </div>
                        </div>
                        <div className={`h-1.5 w-full rounded-full overflow-hidden ${theme.rangeTrackBg}`}>
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{ width: `${Math.max(4, cat.percent)}%`, backgroundColor: cat.color }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: 6-Month Cashflow Chart + Transaction History */}
        <div className="lg:col-span-7 space-y-5">
          {/* 6-Month Cashflow Trend Card */}
          <div className={`p-4 sm:p-5 rounded-3xl border shadow-xl ${theme.surfaceClass}`}>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <BarChart2 className="w-4 h-4" style={{ color: theme.accentColor }} />
                <h3 className={`text-sm font-semibold ${theme.headingText}`}>
                  Xu hướng Thu / Chi (6 tháng)
                </h3>
              </div>
              <div className={`flex items-center gap-3 text-[11px] ${theme.textMuted}`}>
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" />
                  Thu nhập
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-sm bg-rose-400 inline-block" />
                  Chi tiêu
                </span>
              </div>
            </div>

            <div className="grid grid-cols-6 gap-2 sm:gap-3 h-36 items-end pt-3">
              {trend6Months.map((m) => {
                const incomeH = m.income > 0 ? Math.max(8, Math.round((m.income / maxTrendValue) * 100)) : 3;
                const expenseH = m.expense > 0 ? Math.max(8, Math.round((m.expense / maxTrendValue) * 100)) : 3;
                const isSelected = m.monthKey === selectedMonth;
                return (
                  <button
                    key={m.monthKey}
                    type="button"
                    onClick={() => setSelectedMonth(m.monthKey)}
                    title={`${formatMonthLabel(m.monthKey)} — Thu: ${formatVND(m.income)} | Chi: ${formatVND(m.expense)}`}
                    className={`flex flex-col items-center h-full justify-end gap-1.5 p-1.5 rounded-2xl transition-all cursor-pointer ${
                      isSelected ? theme.panelBg + ' border' : 'hover:opacity-90'
                    }`}
                  >
                    <div className="flex items-end justify-center gap-1 sm:gap-1.5 w-full flex-1">
                      <div
                        className="w-2.5 sm:w-3.5 rounded-t-md bg-emerald-500/85 transition-all duration-500"
                        style={{ height: `${incomeH}%` }}
                      />
                      <div
                        className="w-2.5 sm:w-3.5 rounded-t-md bg-rose-400/85 transition-all duration-500"
                        style={{ height: `${expenseH}%` }}
                      />
                    </div>
                    <span className={`text-[11px] font-mono ${isSelected ? `${theme.headingText} font-semibold` : theme.textFaint}`}>
                      {m.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Transaction History Card */}
          <div className={`p-4 sm:p-5 rounded-3xl border shadow-xl ${theme.surfaceClass}`}>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className={`text-sm font-semibold ${theme.headingText}`}>
                Lịch sử giao dịch ({filteredTransactions.length})
              </h3>
              {/* Filter Pills: All / Expense / Income */}
              <div className={`flex items-center gap-1 p-0.5 rounded-full border ${theme.controlBgSoft}`}>
                {[
                  { id: 'all', label: 'Tất cả' },
                  { id: 'expense', label: 'Chi tiêu' },
                  { id: 'income', label: 'Thu nhập' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setFilterType(tab.id);
                      setFilterCategory('all');
                    }}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                      filterType === tab.id ? theme.pillActive : theme.pillMuted
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Search & Category Select */}
            <div className="flex flex-col sm:flex-row gap-2 mb-3">
              <div className="relative flex-1">
                <Search className={`w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 ${theme.textFaint}`} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm theo ghi chú, danh mục..."
                  className={`w-full pl-8 pr-3 py-1.5 text-xs rounded-xl border focus:outline-none ${theme.inputBg}`}
                />
              </div>

              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                aria-label="Lọc theo danh mục"
                className={`px-3 py-1.5 text-xs rounded-xl border focus:outline-none cursor-pointer ${theme.inputBg}`}
              >
                <option value="all">Tất cả danh mục</option>
                {(filterType === 'income'
                  ? INCOME_CATEGORIES
                  : filterType === 'expense'
                  ? EXPENSE_CATEGORIES
                  : [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES]
                ).map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            {/* List */}
            <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
              {filteredTransactions.length === 0 ? (
                <div className={`py-12 text-center text-xs italic ${theme.textFaint}`}>
                  Không có giao dịch nào trong {formatMonthLabel(selectedMonth)}.
                </div>
              ) : (
                filteredTransactions.map((tx) => {
                  const cat = getCategoryById(tx.category, tx.type);
                  const IconComp = CATEGORY_ICONS[cat.icon] || MoreHorizontal;
                  const isIncome = tx.type === 'income';

                  return (
                    <div
                      key={tx.id}
                      className={`group flex items-center justify-between gap-3 p-3 rounded-2xl border transition-all ${theme.panelBg} ${theme.borderHover}`}
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <div
                          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `${cat.color}20`, color: cat.color }}
                        >
                          <IconComp className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className={`text-xs sm:text-sm font-medium truncate ${theme.headingText}`}>
                            {tx.note || cat.label}
                          </div>
                          <div className={`flex items-center gap-2 text-[10px] mt-0.5 ${theme.textMuted}`}>
                            <span
                              className="px-1.5 py-0.2 rounded font-medium"
                              style={{ backgroundColor: `${cat.color}18`, color: cat.color }}
                            >
                              {cat.label}
                            </span>
                            <span className="flex items-center gap-1 font-mono">
                              <Calendar className="w-3 h-3" />
                              {tx.date}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span
                          className={`text-xs sm:text-sm font-semibold tabular-nums font-mono ${
                            isIncome
                              ? theme.isLight
                                ? 'text-emerald-700'
                                : 'text-emerald-300'
                              : theme.isLight
                              ? 'text-rose-600'
                              : 'text-rose-300'
                          }`}
                        >
                          {isIncome ? '+' : '-'}
                          {formatVND(tx.amount)}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            if (settings?.soundEffects) audioService.playClick();
                            onDeleteTransaction(tx.id);
                          }}
                          title="Xóa giao dịch"
                          className={`opacity-75 sm:opacity-0 sm:group-hover:opacity-100 p-1.5 rounded-lg transition-all cursor-pointer ${theme.textMuted} hover:text-rose-500 ${theme.hoverBg}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
