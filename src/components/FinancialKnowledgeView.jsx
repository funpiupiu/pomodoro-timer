import React, { useState, useMemo } from 'react';
import {
  GraduationCap,
  Search,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Wallet,
  ShieldCheck,
  TrendingUp,
  Calculator,
  Brain,
  AlertTriangle,
  Lightbulb,
  Check,
  Clock,
  Plus,
  Trash2,
  NotebookPen,
  Flame,
} from 'lucide-react';
import {
  KNOWLEDGE_PILLARS,
  CORE_FINANCIAL_TOPICS,
  calculateCompoundInterest,
  calculateRuleOf72,
  calculateFireNumber,
} from '../constants/financialKnowledge';
import { formatVND, formatCompactVND } from '../constants/finance';
import { audioService } from '../services/audioService';

const PILLAR_ICONS = {
  Sparkles,
  Wallet,
  ShieldCheck,
  TrendingUp,
  Calculator,
  Brain,
};

export default function FinancialKnowledgeView({
  knowledgeState,
  onUpdateKnowledgeState,
  theme,
  settings,
}) {
  const completedIds = knowledgeState?.completedIds || [];
  const bookmarkedIds = knowledgeState?.bookmarkedIds || [];
  const customNotes = knowledgeState?.customNotes || [];

  const [selectedPillar, setSelectedPillar] = useState('all');
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'bookmarked' | 'unread'
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState(CORE_FINANCIAL_TOPICS[0].id);

  // Interactive Calculator State
  const [calcTab, setCalcTab] = useState('compound'); // 'compound' | 'fire'
  const [principalMil, setPrincipalMil] = useState(50); // 50M VND
  const [monthlyMil, setMonthlyMil] = useState(3); // 3M VND / month
  const [annualRate, setAnnualRate] = useState(10); // 10% / year
  const [years, setYears] = useState(15); // 15 years
  const [monthlyExpenseMil, setMonthlyExpenseMil] = useState(15); // 15M VND / month
  const [safeRate, setSafeRate] = useState(4); // 4% SWR

  // Custom Personal Playbook Note State
  const [isAddingNote, setIsAddingNote] = useState(false);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');

  const playClick = () => {
    if (settings?.soundEffects) audioService.playClick();
  };

  const toggleComplete = (topicId) => {
    playClick();
    const exists = completedIds.includes(topicId);
    const next = exists
      ? completedIds.filter((id) => id !== topicId)
      : [...completedIds, topicId];
    onUpdateKnowledgeState({ ...knowledgeState, completedIds: next });
  };

  const toggleBookmark = (topicId) => {
    playClick();
    const exists = bookmarkedIds.includes(topicId);
    const next = exists
      ? bookmarkedIds.filter((id) => id !== topicId)
      : [...bookmarkedIds, topicId];
    onUpdateKnowledgeState({ ...knowledgeState, bookmarkedIds: next });
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!noteTitle.trim() && !noteContent.trim()) return;
    playClick();
    const newNote = {
      id: `fn-note-${Date.now()}`,
      title: noteTitle.trim() || 'Nguyên tắc tài chính',
      content: noteContent.trim(),
      createdAt: new Date().toISOString(),
    };
    onUpdateKnowledgeState({
      ...knowledgeState,
      customNotes: [newNote, ...customNotes],
    });
    setNoteTitle('');
    setNoteContent('');
    setIsAddingNote(false);
  };

  const handleDeleteNote = (noteId) => {
    playClick();
    onUpdateKnowledgeState({
      ...knowledgeState,
      customNotes: customNotes.filter((n) => n.id !== noteId),
    });
  };

  // Filtered Topics
  const filteredTopics = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return CORE_FINANCIAL_TOPICS.filter((topic) => {
      if (selectedPillar !== 'all' && topic.pillar !== selectedPillar) return false;
      if (filterMode === 'bookmarked' && !bookmarkedIds.includes(topic.id)) return false;
      if (filterMode === 'unread' && completedIds.includes(topic.id)) return false;
      if (!query) return true;
      return (
        topic.title.toLowerCase().includes(query) ||
        topic.summary.toLowerCase().includes(query) ||
        topic.formula.toLowerCase().includes(query) ||
        topic.coreIdea.toLowerCase().includes(query)
      );
    });
  }, [selectedPillar, filterMode, searchQuery, bookmarkedIds, completedIds]);

  // Mastery progress
  const totalTopics = CORE_FINANCIAL_TOPICS.length;
  const completedCount = completedIds.filter((id) =>
    CORE_FINANCIAL_TOPICS.some((t) => t.id === id)
  ).length;
  const masteryPercent = Math.round((completedCount / totalTopics) * 100);

  // Calculator results
  const compoundResult = useMemo(
    () =>
      calculateCompoundInterest({
        principal: Number(principalMil) * 1_000_000,
        monthlyContribution: Number(monthlyMil) * 1_000_000,
        annualRate: Number(annualRate),
        years: Number(years),
      }),
    [principalMil, monthlyMil, annualRate, years]
  );

  const yearsToDouble = calculateRuleOf72(annualRate);
  const interestSharePercent =
    compoundResult.finalAmount > 0
      ? Math.round((compoundResult.totalInterest / compoundResult.finalAmount) * 100)
      : 0;

  const fireResult = useMemo(
    () => calculateFireNumber(Number(monthlyExpenseMil) * 1_000_000, Number(safeRate)),
    [monthlyExpenseMil, safeRate]
  );

  return (
    <div className="w-full max-w-5xl mx-auto space-y-5 animate-fade-in">
      {/* Top Header & Mastery Progress */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div
            className="w-9 h-9 rounded-2xl flex items-center justify-center shadow-sm flex-shrink-0"
            style={{ backgroundColor: `${theme.accentColor}22`, color: theme.accentColor }}
          >
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <h2 className={`text-base sm:text-lg font-semibold tracking-tight ${theme.headingText}`}>
              Kiến thức tài chính cốt lõi
            </h2>
            <p className={`text-[11px] ${theme.textMuted}`}>
              {totalTopics} nguyên tắc nền tảng về dòng tiền, phòng thủ, lãi kép, chỉ số & tâm lý tiền bạc
            </p>
          </div>
        </div>

        {/* Mastery Progress Pill */}
        <div className={`flex items-center gap-3 px-3.5 py-2 rounded-2xl border ${theme.surfaceClass}`}>
          <div className="min-w-[145px]">
            <div className="flex items-center justify-between gap-3 text-[11px] mb-1">
              <span className={`${theme.textMuted} whitespace-nowrap`}>Tiến độ nắm vững</span>
              <span className={`font-mono font-semibold ${theme.headingText}`}>
                {completedCount}/{totalTopics}
              </span>
            </div>
            <div className={`h-1.5 w-full rounded-full overflow-hidden ${theme.rangeTrackBg}`}>
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${masteryPercent}%`, backgroundColor: theme.accentColor }}
              />
            </div>
          </div>
          <span className={`text-xs font-mono font-semibold ${theme.textAccent}`}>
            {masteryPercent}%
          </span>
        </div>
      </div>

      {/* Pillar Category Tabs + Search & Filter */}
      <div className={`p-3.5 rounded-3xl border space-y-3 ${theme.surfaceClass}`}>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
          {/* Search box */}
          <div className="relative flex-1">
            <Search className={`w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 ${theme.textFaint}`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm nhanh: 50/30/20, lãi kép, quỹ dự phòng, DCA, FIRE, FOMO..."
              className={`w-full pl-8 pr-3 py-2 text-xs rounded-xl border focus:outline-none ${theme.inputBg}`}
            />
          </div>

          {/* Filter pills */}
          <div className={`flex items-center gap-1 p-1 rounded-full border self-start sm:self-auto ${theme.controlBgSoft}`}>
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                filterMode === 'all' ? theme.pillActive : theme.pillMuted
              }`}
            >
              Tất cả
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('bookmarked')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                filterMode === 'bookmarked' ? theme.pillActive : theme.pillMuted
              }`}
            >
              <Bookmark className="w-3 h-3" />
              <span>Đã lưu ({bookmarkedIds.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('unread')}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                filterMode === 'unread' ? theme.pillActive : theme.pillMuted
              }`}
            >
              Chưa học
            </button>
          </div>
        </div>

        {/* 5 Core Pillars */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {KNOWLEDGE_PILLARS.map((pillar) => {
            const IconComp = PILLAR_ICONS[pillar.icon] || Sparkles;
            const isSelected = selectedPillar === pillar.id;
            const count =
              pillar.id === 'all'
                ? totalTopics
                : CORE_FINANCIAL_TOPICS.filter((t) => t.pillar === pillar.id).length;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setSelectedPillar(pillar.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer border ${
                  isSelected ? theme.pillActive : `${theme.panelBgHover} ${theme.textMuted}`
                }`}
              >
                <IconComp
                  className="w-3.5 h-3.5"
                  style={{ color: isSelected ? 'currentColor' : pillar.color }}
                />
                <span>{pillar.label}</span>
                <span className="text-[10px] opacity-65 font-mono">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 2-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT COLUMN: Curated Core Knowledge Cards */}
        <div className="lg:col-span-7 space-y-3">
          {filteredTopics.length === 0 ? (
            <div className={`p-10 rounded-3xl border text-center text-xs italic ${theme.surfaceClass} ${theme.textFaint}`}>
              Không tìm thấy chủ đề nào khớp với bộ lọc hiện tại.
            </div>
          ) : (
            filteredTopics.map((topic) => {
              const pillar = KNOWLEDGE_PILLARS.find((p) => p.id === topic.pillar) || KNOWLEDGE_PILLARS[0];
              const isExpanded = expandedId === topic.id;
              const isCompleted = completedIds.includes(topic.id);
              const isBookmarked = bookmarkedIds.includes(topic.id);

              return (
                <article
                  key={topic.id}
                  className={`rounded-3xl border shadow-sm transition-all duration-200 overflow-hidden ${theme.surfaceClass}`}
                >
                  {/* Card Header Row */}
                  <div
                    onClick={() => setExpandedId(isExpanded ? null : topic.id)}
                    className={`p-4 sm:p-5 cursor-pointer transition-colors ${theme.hoverBg}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span
                            className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                            style={{
                              backgroundColor: `${pillar.color}1e`,
                              color: pillar.color,
                            }}
                          >
                            {pillar.label}
                          </span>
                          <span className={`inline-flex items-center gap-1 text-[10px] font-mono ${theme.textFaint}`}>
                            <Clock className="w-3 h-3" />
                            {topic.readMinutes} phút
                          </span>
                          {isCompleted && (
                            <span className={`inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full border ${theme.emeraldBadge}`}>
                              <Check className="w-2.5 h-2.5" />
                              Đã nắm vững
                            </span>
                          )}
                        </div>

                        <h3 className={`text-sm sm:text-base font-semibold leading-snug ${theme.headingText}`}>
                          {topic.title}
                        </h3>
                        <p className={`text-xs mt-1 leading-relaxed ${theme.textMuted}`}>
                          {topic.summary}
                        </p>
                      </div>

                      {/* Quick Action Buttons */}
                      <div className="flex items-center gap-1 flex-shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleBookmark(topic.id);
                          }}
                          title={isBookmarked ? 'Bỏ lưu' : 'Lưu để xem lại'}
                          className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                            isBookmarked ? theme.amberText : theme.iconMuted
                          } ${theme.hoverBg}`}
                        >
                          <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleComplete(topic.id);
                          }}
                          title={isCompleted ? 'Bỏ đánh dấu đã học' : 'Đánh dấu đã nắm vững'}
                          className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                            isCompleted ? `${theme.emeraldBadge} border` : `${theme.iconMuted} ${theme.hoverBg}`
                          }`}
                        >
                          <CheckCircle2 className="w-4 h-4" />
                        </button>
                        <span className={`p-1 ${theme.textFaint}`}>
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Expanded Deep Content */}
                  {isExpanded && (
                    <div className={`px-4 sm:px-5 pb-5 pt-3 border-t space-y-3.5 animate-fade-in ${theme.borderSubtle}`}>
                      {/* Formula / Rule Highlight */}
                      <div className={`p-3 rounded-2xl border ${theme.panelBg}`}>
                        <div className={`text-[10px] font-semibold uppercase tracking-wider mb-1 ${theme.textMuted}`}>
                          Công thức / Quy tắc ghi nhớ
                        </div>
                        <div
                          className="text-xs sm:text-sm font-mono font-semibold"
                          style={{ color: theme.accentColor }}
                        >
                          {topic.formula}
                        </div>
                      </div>

                      {/* Core Explanation */}
                      <div>
                        <div className={`text-xs font-semibold mb-1 ${theme.headingText}`}>
                          Bản chất cốt lõi
                        </div>
                        <p className={`text-xs leading-relaxed ${theme.textSecondary}`}>
                          {topic.coreIdea}
                        </p>
                      </div>

                      {/* Real-world Example */}
                      <div className={`p-3 rounded-2xl border flex items-start gap-2.5 ${theme.panelBg}`}>
                        <Lightbulb className={`w-4 h-4 flex-shrink-0 mt-0.5 ${theme.amberText}`} />
                        <div className="text-xs leading-relaxed">
                          <span className={`font-semibold mr-1 ${theme.headingText}`}>Ví dụ thực tế:</span>
                          <span className={theme.textSecondary}>{topic.example}</span>
                        </div>
                      </div>

                      {/* Actionable Checklist */}
                      <div>
                        <div className={`text-xs font-semibold mb-1.5 ${theme.headingText}`}>
                          Checklist áp dụng ngay
                        </div>
                        <ul className="space-y-1.5">
                          {topic.checklist.map((item, idx) => (
                            <li key={idx} className={`flex items-start gap-2 text-xs ${theme.textSecondary}`}>
                              <Check className={`w-3.5 h-3.5 flex-shrink-0 mt-0.5 ${theme.emeraldText}`} />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Common Pitfall */}
                      <div className={`p-3 rounded-2xl border flex items-start gap-2.5 ${theme.amberBadge}`}>
                        <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                        <div className="text-xs leading-relaxed">
                          <span className="font-semibold mr-1">Sai lầm cần tránh:</span>
                          <span>{topic.pitfall}</span>
                        </div>
                      </div>

                      {/* Bottom Complete Toggle */}
                      <div className="flex items-center justify-end pt-1">
                        <button
                          type="button"
                          onClick={() => toggleComplete(topic.id)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 cursor-pointer transition-all ${
                            isCompleted ? `${theme.emeraldBadge} border` : theme.buttonPrimary
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{isCompleted ? 'Đã nắm vững chủ đề này' : 'Đánh dấu đã nắm vững'}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>

        {/* RIGHT COLUMN: Interactive Calculators + Personal Playbook Notes */}
        <div className="lg:col-span-5 space-y-5">
          {/* Interactive Calculator Suite */}
          <div className={`p-4 sm:p-5 rounded-3xl border shadow-xl ${theme.surfaceClass}`}>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <Calculator className="w-4 h-4" style={{ color: theme.accentColor }} />
                <h3 className={`text-sm font-semibold ${theme.headingText}`}>Mô phỏng nhanh</h3>
              </div>

              <div className={`flex items-center gap-1 p-0.5 rounded-full border ${theme.controlBgSoft}`}>
                <button
                  type="button"
                  onClick={() => setCalcTab('compound')}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-full transition-all cursor-pointer ${
                    calcTab === 'compound' ? theme.pillActive : theme.pillMuted
                  }`}
                >
                  Lãi kép
                </button>
                <button
                  type="button"
                  onClick={() => setCalcTab('fire')}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-full transition-all cursor-pointer ${
                    calcTab === 'fire' ? theme.pillActive : theme.pillMuted
                  }`}
                >
                  FIRE 4%
                </button>
              </div>
            </div>

            {calcTab === 'compound' ? (
              <div className="space-y-3.5">
                <div className="grid grid-cols-2 gap-2.5">
                  <div className={`p-2.5 rounded-2xl border ${theme.panelBg}`}>
                    <label className={`text-[10px] block mb-1 ${theme.textMuted}`}>
                      Vốn ban đầu (triệu ₫)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="10000"
                      value={principalMil}
                      onChange={(e) => setPrincipalMil(Math.max(0, Number(e.target.value) || 0))}
                      className={`w-full text-sm font-semibold bg-transparent focus:outline-none tabular-nums ${theme.headingText}`}
                    />
                  </div>
                  <div className={`p-2.5 rounded-2xl border ${theme.panelBg}`}>
                    <label className={`text-[10px] block mb-1 ${theme.textMuted}`}>
                      Góp hàng tháng (triệu ₫)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="1000"
                      value={monthlyMil}
                      onChange={(e) => setMonthlyMil(Math.max(0, Number(e.target.value) || 0))}
                      className={`w-full text-sm font-semibold bg-transparent focus:outline-none tabular-nums ${theme.headingText}`}
                    />
                  </div>
                  <div className={`p-2.5 rounded-2xl border ${theme.panelBg}`}>
                    <label className={`text-[10px] block mb-1 ${theme.textMuted}`}>
                      Lãi suất (%/năm)
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="30"
                      step="0.5"
                      value={annualRate}
                      onChange={(e) => setAnnualRate(Math.max(0.5, Number(e.target.value) || 1))}
                      className={`w-full text-sm font-semibold bg-transparent focus:outline-none tabular-nums ${theme.headingText}`}
                    />
                  </div>
                  <div className={`p-2.5 rounded-2xl border ${theme.panelBg}`}>
                    <label className={`text-[10px] block mb-1 ${theme.textMuted}`}>
                      Thời gian (năm)
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="50"
                      value={years}
                      onChange={(e) => setYears(Math.max(1, Math.min(50, Number(e.target.value) || 1)))}
                      className={`w-full text-sm font-semibold bg-transparent focus:outline-none tabular-nums ${theme.headingText}`}
                    />
                  </div>
                </div>

                {/* Result Box */}
                <div className={`p-4 rounded-2xl border space-y-2.5 ${theme.panelBg}`}>
                  <div className={`text-[11px] ${theme.textMuted}`}>
                    Tổng giá trị dự kiến sau {years} năm
                  </div>
                  <div
                    className="text-xl sm:text-2xl font-bold tabular-nums tracking-tight"
                    style={{ color: theme.accentColor }}
                  >
                    {formatVND(compoundResult.finalAmount)}
                  </div>

                  {/* Stacked Principal vs Compound Interest Bar */}
                  <div className={`h-2.5 w-full rounded-full overflow-hidden flex ${theme.rangeTrackBg}`}>
                    <div
                      className="h-full bg-sky-500/80 transition-all duration-500"
                      style={{ width: `${Math.max(2, 100 - interestSharePercent)}%` }}
                    />
                    <div
                      className="h-full bg-emerald-500 transition-all duration-500"
                      style={{ width: `${interestSharePercent}%` }}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
                    <div>
                      <div className={`text-[10px] flex items-center gap-1 ${theme.textMuted}`}>
                        <span className="w-2 h-2 rounded-full bg-sky-500" />
                        Tổng tiền gốc
                      </div>
                      <div className={`font-mono font-semibold mt-0.5 ${theme.headingText}`}>
                        {formatCompactVND(compoundResult.totalContributed)} ₫
                      </div>
                    </div>
                    <div>
                      <div className={`text-[10px] flex items-center gap-1 ${theme.textMuted}`}>
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        Lãi kép ({interestSharePercent}%)
                      </div>
                      <div className={`font-mono font-semibold mt-0.5 ${theme.emeraldText}`}>
                        +{formatCompactVND(compoundResult.totalInterest)} ₫
                      </div>
                    </div>
                  </div>

                  {yearsToDouble && (
                    <div className={`pt-2 border-t text-[11px] flex items-center justify-between ${theme.borderFaint} ${theme.textMuted}`}>
                      <span>Quy tắc 72 ({annualRate}%/năm)</span>
                      <span className={`font-mono font-semibold ${theme.amberText}`}>
                        Nhân đôi sau ~{yearsToDouble} năm
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-3.5">
                <div className={`p-3 rounded-2xl border ${theme.panelBg}`}>
                  <label className={`text-[11px] block mb-1 ${theme.textMuted}`}>
                    Chi tiêu sống thoải mái mỗi tháng (triệu ₫)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="500"
                    value={monthlyExpenseMil}
                    onChange={(e) => setMonthlyExpenseMil(Math.max(1, Number(e.target.value) || 1))}
                    className={`w-full text-base font-semibold bg-transparent focus:outline-none tabular-nums ${theme.headingText}`}
                  />
                </div>

                <div>
                  <div className={`text-[11px] mb-1.5 ${theme.textMuted}`}>Tỷ lệ rút an toàn (SWR)</div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { rate: 3.5, label: '3.5% (An toàn cao)' },
                      { rate: 4, label: '4% (Chuẩn FIRE)' },
                      { rate: 4.5, label: '4.5% (Linh hoạt)' },
                    ].map((opt) => (
                      <button
                        key={opt.rate}
                        type="button"
                        onClick={() => setSafeRate(opt.rate)}
                        className={`p-2 rounded-xl border text-[10px] font-medium cursor-pointer transition-all ${
                          safeRate === opt.rate ? theme.selectedCard : theme.unselectedCard
                        } ${safeRate === opt.rate ? theme.headingText : theme.textMuted}`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className={`p-4 rounded-2xl border space-y-3 ${theme.panelBg}`}>
                  <div>
                    <div className={`flex items-center gap-1.5 text-[11px] ${theme.textMuted}`}>
                      <Flame className="w-3.5 h-3.5 text-orange-500" />
                      <span>Con số Tự do Tài chính ({fireResult.multiplier}× chi phí năm)</span>
                    </div>
                    <div
                      className="text-xl sm:text-2xl font-bold tabular-nums mt-1"
                      style={{ color: theme.accentColor }}
                    >
                      {formatVND(fireResult.fireTarget)}
                    </div>
                  </div>

                  <div className={`grid grid-cols-2 gap-2 pt-2.5 border-t text-xs ${theme.borderFaint}`}>
                    <div>
                      <div className={`text-[10px] ${theme.textMuted}`}>Chi phí 1 năm</div>
                      <div className={`font-mono font-semibold mt-0.5 ${theme.headingText}`}>
                        {formatCompactVND(fireResult.annualExpense)} ₫
                      </div>
                    </div>
                    <div>
                      <div className={`text-[10px] ${theme.textMuted}`}>Quỹ khẩn cấp 6 tháng</div>
                      <div className={`font-mono font-semibold mt-0.5 ${theme.emeraldText}`}>
                        {formatCompactVND(fireResult.emergencyFund6m)} ₫
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Personal Financial Playbook Notes */}
          <div className={`p-4 sm:p-5 rounded-3xl border shadow-xl ${theme.surfaceClass}`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <NotebookPen className="w-4 h-4" style={{ color: theme.accentColor }} />
                <h3 className={`text-sm font-semibold ${theme.headingText}`}>
                  Sổ tay nguyên tắc cá nhân ({customNotes.length})
                </h3>
              </div>
              {!isAddingNote && (
                <button
                  type="button"
                  onClick={() => setIsAddingNote(true)}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-full border text-[11px] font-medium cursor-pointer transition-all ${theme.iconButton}`}
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Thêm</span>
                </button>
              )}
            </div>

            {isAddingNote && (
              <form onSubmit={handleAddNote} className={`mb-3.5 p-3 rounded-2xl border space-y-2 ${theme.panelBg}`}>
                <input
                  type="text"
                  autoFocus
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  placeholder="Tiêu đề quy tắc / bài học tài chính..."
                  className={`w-full px-3 py-1.5 text-xs rounded-xl border focus:outline-none ${theme.inputBg}`}
                />
                <textarea
                  rows={3}
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  placeholder="Ghi lại nguyên tắc đầu tư, kỷ luật chi tiêu hoặc bài học rút ra..."
                  className={`w-full px-3 py-2 text-xs rounded-xl border focus:outline-none resize-none ${theme.inputBg}`}
                />
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsAddingNote(false)}
                    className={`px-3 py-1 text-xs rounded-lg cursor-pointer ${theme.iconMuted}`}
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-lg cursor-pointer ${theme.buttonPrimary}`}
                  >
                    Lưu nguyên tắc
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {customNotes.length === 0 ? (
                <p className={`text-xs italic text-center py-6 ${theme.textFaint}`}>
                  Ghi lại các quy tắc chi tiêu & đầu tư của riêng bạn để luôn giữ kỷ luật.
                </p>
              ) : (
                customNotes.map((n) => (
                  <div
                    key={n.id}
                    className={`group p-3 rounded-2xl border transition-all ${theme.panelBg} ${theme.borderHover}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className={`text-xs font-semibold ${theme.headingText}`}>{n.title}</div>
                      <button
                        type="button"
                        onClick={() => handleDeleteNote(n.id)}
                        title="Xóa ghi chú"
                        className={`opacity-75 sm:opacity-0 sm:group-hover:opacity-100 p-1 rounded-lg transition-all cursor-pointer ${theme.textMuted} hover:text-rose-500 ${theme.hoverBg}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    {n.content && (
                      <p className={`text-xs mt-1 leading-relaxed whitespace-pre-line ${theme.textSecondary}`}>
                        {n.content}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
