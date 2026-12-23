import React, { useState, useMemo, useRef, useId, useEffect } from 'react';
import {
  Bot,
  Brain,
  MessageSquareCode,
  Workflow,
  ShieldCheck,
  Cpu,
  Sparkles,
  Search,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  Clock,
  Check,
  AlertTriangle,
  Copy,
  Wand2,
  Plus,
  Trash2,
  RotateCcw,
  XCircle,
  BookOpen,
  Save,
  ArrowRight,
  Target,
  ShieldAlert,
  Award,
  Library,
} from 'lucide-react';
import {
  AI_LEARNING_PILLARS,
  AI_LEARNING_PATHS,
  AI_LEARNING_LESSONS,
  PROMPT_PRESETS,
  READY_PROMPT_TEMPLATES,
  AI_PRACTICE_SCENARIOS,
  evaluatePromptDraft,
  buildStructuredPrompt,
  detectSensitiveInfo,
  calculateQuizStats,
} from '../constants/aiLearning';
import { audioService } from '../services/audioService';

const PILLAR_ICONS = {
  Sparkles,
  Brain,
  MessageSquareCode,
  Workflow,
  ShieldCheck,
  Cpu,
};

const EMPTY_LIST = [];
const EMPTY_OBJ = {};
const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

let lastClipboardAnnouncement = '';

function legacyCopyText(text) {
  const previousFocus = document.activeElement;
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0;pointer-events:none';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    field.remove();
    if (previousFocus && typeof previousFocus.focus === 'function') {
      previousFocus.focus({ preventScroll: true });
    }
  }
}

async function writeToClipboard(text) {
  if (!text) return false;
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below when Clipboard API permission is unavailable
  }
  return legacyCopyText(text);
}

function CopyPromptButton({ text, label, ariaLabel, theme, onSound, compact = false }) {
  const [status, setStatus] = useState('idle'); // 'idle' | 'copied' | 'failed'
  const [announcement, setAnnouncement] = useState('');
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    if (!text) return;
    if (onSound) onSound();
    if (timerRef.current) clearTimeout(timerRef.current);

    const ok = await writeToClipboard(text);
    let nextMessage = ok ? 'Đã sao chép' : 'Không thể sao chép';
    if (nextMessage === lastClipboardAnnouncement) {
      nextMessage += '\u00A0';
    }
    lastClipboardAnnouncement = nextMessage;

    setStatus(ok ? 'copied' : 'failed');
    setAnnouncement('');
    requestAnimationFrame(() => setAnnouncement(nextMessage));

    timerRef.current = setTimeout(() => {
      setStatus('idle');
      setAnnouncement('');
    }, 2000);
  };

  const buttonClasses =
    status === 'copied'
      ? `${theme.emeraldBadge} border`
      : status === 'failed'
        ? `${theme.amberBadge} border`
        : `${theme.iconButton} border`;

  return (
    <span className="relative inline-flex items-center">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={ariaLabel}
        data-copied={status === 'copied' ? '' : undefined}
        data-failed={status === 'failed' ? '' : undefined}
        className={`inline-flex items-center justify-center gap-1.5 min-h-[28px] min-w-[28px] ${
          compact ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-xs'
        } rounded-full font-medium transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${buttonClasses}`}
      >
        {status === 'copied' ? (
          <Check className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
        ) : (
          <Copy className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
        )}
        <span>
          {status === 'copied' ? 'Đã sao chép' : status === 'failed' ? 'Thử lại' : label || 'Sao chép'}
        </span>
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {announcement}
      </span>
    </span>
  );
}

export default function AiLearningView({
  activeTab = 'lessons', // 'lessons' | 'studio' | 'templates' | 'practice'
  onSelectTab,
  aiState,
  onUpdateAiState,
  theme,
  settings,
}) {
  const completedIds = aiState?.completedIds ?? EMPTY_LIST;
  const bookmarkedIds = aiState?.bookmarkedIds ?? EMPTY_LIST;
  const customPrompts = aiState?.customPrompts ?? EMPTY_LIST;
  const quizResults = aiState?.quizResults ?? EMPTY_OBJ;

  // Lessons state
  const [selectedStageId, setSelectedStageId] = useState('all');
  const [selectedPillar, setSelectedPillar] = useState('all');
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'bookmarked' | 'unread'
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState(() => [AI_LEARNING_LESSONS[0].id]);

  // Prompt Studio state
  const [activePresetId, setActivePresetId] = useState(PROMPT_PRESETS[0].id);
  const [draft, setDraft] = useState(() => ({
    role: PROMPT_PRESETS[0].role,
    context: PROMPT_PRESETS[0].context,
    task: PROMPT_PRESETS[0].task,
    format: PROMPT_PRESETS[0].format,
    constraints: PROMPT_PRESETS[0].constraints,
  }));
  const [savedNotice, setSavedNotice] = useState('');
  const savedNoticeTimerRef = useRef(null);

  // Templates & Personal Vault state
  const [templateCategory, setTemplateCategory] = useState('Tất cả');
  const [templateSearch, setTemplateSearch] = useState('');
  const [isAddingPrompt, setIsAddingPrompt] = useState(false);
  const [promptTitle, setPromptTitle] = useState('');
  const [promptContent, setPromptContent] = useState('');

  // Practice Quiz filter
  const [quizFilter, setQuizFilter] = useState('all'); // 'all' | 'unanswered'

  // Stable IDs for accessible labels
  const baseId = useId();
  const lessonSearchId = `${baseId}-lesson-search`;
  const templateSearchId = `${baseId}-template-search`;
  const roleInputId = `${baseId}-role`;
  const contextInputId = `${baseId}-context`;
  const taskInputId = `${baseId}-task`;
  const formatInputId = `${baseId}-format`;
  const constraintsInputId = `${baseId}-constraints`;
  const customTitleId = `${baseId}-custom-title`;
  const customContentId = `${baseId}-custom-content`;

  useEffect(() => {
    return () => {
      if (savedNoticeTimerRef.current) clearTimeout(savedNoticeTimerRef.current);
    };
  }, []);

  const playClick = () => {
    if (settings?.soundEffects) audioService.playClick();
  };

  const navigateTab = (tab) => {
    playClick();
    if (onSelectTab) onSelectTab(tab);
  };

  const toggleExpand = (lessonId) => {
    playClick();
    setExpandedIds((prev) =>
      prev.includes(lessonId) ? prev.filter((id) => id !== lessonId) : [...prev, lessonId]
    );
  };

  const toggleComplete = (lessonId) => {
    playClick();
    const exists = completedIds.includes(lessonId);
    const next = exists
      ? completedIds.filter((id) => id !== lessonId)
      : [...completedIds, lessonId];
    onUpdateAiState({ ...aiState, completedIds: next });
  };

  const toggleBookmark = (lessonId) => {
    playClick();
    const exists = bookmarkedIds.includes(lessonId);
    const next = exists
      ? bookmarkedIds.filter((id) => id !== lessonId)
      : [...bookmarkedIds, lessonId];
    onUpdateAiState({ ...aiState, bookmarkedIds: next });
  };

  const handleSelectPreset = (preset) => {
    playClick();
    setActivePresetId(preset.id);
    setDraft({
      role: preset.role,
      context: preset.context,
      task: preset.task,
      format: preset.format,
      constraints: preset.constraints,
    });
  };

  const handleOpenTemplateInStudio = (tpl) => {
    playClick();
    setActivePresetId(`tpl:${tpl.id}`);
    if (tpl.draft) {
      setDraft({ ...tpl.draft });
    } else {
      setDraft({
        role: '',
        context: tpl.description || '',
        task: tpl.prompt || '',
        format: '',
        constraints: '',
      });
    }
    if (onSelectTab) onSelectTab('studio');
  };

  const handleResetDraft = () => {
    playClick();
    setActivePresetId('custom');
    setDraft({ role: '', context: '', task: '', format: '', constraints: '' });
  };

  const handleDraftField = (field, value) => {
    setActivePresetId('custom');
    setDraft((prev) => ({ ...prev, [field]: value }));
  };

  const promptEvaluation = useMemo(() => evaluatePromptDraft(draft), [draft]);
  const assembledPrompt = useMemo(() => buildStructuredPrompt(draft), [draft]);
  const sensitiveWarnings = useMemo(() => detectSensitiveInfo(assembledPrompt), [assembledPrompt]);
  const quizStats = useMemo(() => calculateQuizStats(quizResults), [quizResults]);

  const handleSaveBuiltPrompt = () => {
    if (!assembledPrompt.trim()) return;
    playClick();
    const presetObj = PROMPT_PRESETS.find((p) => p.id === activePresetId);
    const derivedTitle =
      presetObj?.label ||
      (draft.task.trim() ? draft.task.trim().slice(0, 48) : 'Prompt thực chiến R-C-T-F-C');
    const newEntry = {
      id: `ai-prompt-${Date.now()}`,
      title: derivedTitle,
      content: assembledPrompt,
      createdAt: new Date().toISOString(),
    };
    onUpdateAiState({
      ...aiState,
      customPrompts: [newEntry, ...customPrompts],
    });
    if (savedNoticeTimerRef.current) clearTimeout(savedNoticeTimerRef.current);
    setSavedNotice('Đã lưu vào Kho Prompt cá nhân');
    savedNoticeTimerRef.current = setTimeout(() => setSavedNotice(''), 2200);
  };

  const handleAddCustomPrompt = (e) => {
    e.preventDefault();
    if (!promptTitle.trim() && !promptContent.trim()) return;
    playClick();
    const newEntry = {
      id: `ai-prompt-${Date.now()}`,
      title: promptTitle.trim() || 'Prompt AI cá nhân',
      content: promptContent.trim(),
      createdAt: new Date().toISOString(),
    };
    onUpdateAiState({
      ...aiState,
      customPrompts: [newEntry, ...customPrompts],
    });
    setPromptTitle('');
    setPromptContent('');
    setIsAddingPrompt(false);
  };

  const handleDeleteCustomPrompt = (promptId) => {
    playClick();
    onUpdateAiState({
      ...aiState,
      customPrompts: customPrompts.filter((item) => item.id !== promptId),
    });
  };

  const handleSelectQuizAnswer = (scenarioId, optionIndex) => {
    playClick();
    onUpdateAiState({
      ...aiState,
      quizResults: {
        ...quizResults,
        [scenarioId]: optionIndex,
      },
    });
  };

  const handleResetQuiz = () => {
    playClick();
    onUpdateAiState({
      ...aiState,
      quizResults: {},
    });
  };

  // Filtered Lessons
  const filteredLessons = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    const activeStage = AI_LEARNING_PATHS.find((s) => s.id === selectedStageId);

    return AI_LEARNING_LESSONS.filter((lesson) => {
      if (activeStage && !activeStage.lessonIds.includes(lesson.id)) return false;
      if (selectedPillar !== 'all' && lesson.pillar !== selectedPillar) return false;
      if (filterMode === 'bookmarked' && !bookmarkedIds.includes(lesson.id)) return false;
      if (filterMode === 'unread' && completedIds.includes(lesson.id)) return false;
      if (!query) return true;
      return (
        lesson.title.toLowerCase().includes(query) ||
        lesson.summary.toLowerCase().includes(query) ||
        lesson.framework.toLowerCase().includes(query) ||
        lesson.coreIdea.toLowerCase().includes(query)
      );
    });
  }, [selectedStageId, selectedPillar, filterMode, searchQuery, bookmarkedIds, completedIds]);

  const templateCategories = useMemo(
    () => ['Tất cả', ...Array.from(new Set(READY_PROMPT_TEMPLATES.map((t) => t.category)))],
    []
  );

  const filteredTemplates = useMemo(() => {
    const query = templateSearch.toLowerCase().trim();
    return READY_PROMPT_TEMPLATES.filter((tpl) => {
      if (templateCategory !== 'Tất cả' && tpl.category !== templateCategory) return false;
      if (!query) return true;
      return (
        tpl.title.toLowerCase().includes(query) ||
        tpl.description.toLowerCase().includes(query) ||
        tpl.prompt.toLowerCase().includes(query)
      );
    });
  }, [templateCategory, templateSearch]);

  const visibleScenarios = useMemo(() => {
    if (quizFilter === 'unanswered') {
      return AI_PRACTICE_SCENARIOS.filter((s) => typeof quizResults[s.id] !== 'number');
    }
    return AI_PRACTICE_SCENARIOS;
  }, [quizFilter, quizResults]);

  const totalLessons = AI_LEARNING_LESSONS.length;
  const completedCount = completedIds.filter((id) =>
    AI_LEARNING_LESSONS.some((lesson) => lesson.id === id)
  ).length;
  const masteryPercent = Math.round((completedCount / totalLessons) * 100);
  const nextUnreadLesson = useMemo(
    () => AI_LEARNING_LESSONS.find((l) => !completedIds.includes(l.id)) || AI_LEARNING_LESSONS[0],
    [completedIds]
  );

  // ============================================================================
  // VIEW 1: LỘ TRÌNH & BÀI HỌC ('lessons')
  // ============================================================================
  if (activeTab === 'lessons') {
    return (
      <div className="w-full max-w-5xl mx-auto space-y-5 animate-fade-in">
        {/* Top Banner & Mastery Summary */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-2xl flex items-center justify-center shadow-sm flex-shrink-0"
              style={{ backgroundColor: `${theme.accentColor}22`, color: theme.accentColor }}
            >
              <Bot className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className={`text-base sm:text-lg font-semibold tracking-tight ${theme.headingText}`}>
                Lộ trình học sử dụng AI hiệu quả
              </h2>
              <p className={`text-[11px] ${theme.textMuted}`}>
                {totalLessons} bài học cốt lõi về tư duy AI, Prompt R-C-T-F-C, quy trình làm việc & kiểm chứng an toàn
              </p>
            </div>
          </div>

          <div className={`flex items-center gap-3 px-3.5 py-2 rounded-2xl border ${theme.surfaceClass}`}>
            <div className="min-w-[145px]">
              <div className="flex items-center justify-between gap-3 text-[11px] mb-1">
                <span className={`${theme.textMuted} whitespace-nowrap`}>Tiến độ bài học</span>
                <span className={`font-mono font-semibold tabular-nums ${theme.headingText}`}>
                  {completedCount}/{totalLessons}
                </span>
              </div>
              <div
                role="progressbar"
                aria-label="Tiến độ hoàn thành bài học ZenAI"
                aria-valuenow={masteryPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                className={`h-1.5 w-full rounded-full overflow-hidden ${theme.rangeTrackBg}`}
              >
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${masteryPercent}%`, backgroundColor: theme.accentColor }}
                />
              </div>
            </div>
            <span className={`text-xs font-mono font-semibold tabular-nums ${theme.textAccent}`}>
              {masteryPercent}%
            </span>
          </div>
        </div>

        {/* 3-Stage Guided Roadmap Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {AI_LEARNING_PATHS.map((stage) => {
            const doneInStage = stage.lessonIds.filter((id) => completedIds.includes(id)).length;
            const stageTotal = stage.lessonIds.length;
            const stagePct = Math.round((doneInStage / stageTotal) * 100);
            const isSelected = selectedStageId === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  playClick();
                  setSelectedStageId(isSelected ? 'all' : stage.id);
                }}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isSelected ? theme.selectedCard : `${theme.surfaceClass} ${theme.borderHover}`
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span
                    className="text-[10px] font-semibold uppercase tracking-wider"
                    style={{ color: theme.accentColor }}
                  >
                    {stage.step}
                  </span>
                  <span className={`text-[11px] font-mono tabular-nums ${theme.textMuted}`}>
                    {doneInStage}/{stageTotal} bài
                  </span>
                </div>
                <div className={`text-xs sm:text-sm font-semibold ${theme.headingText}`}>
                  {stage.title}
                </div>
                <p className={`text-[11px] mt-1 leading-relaxed ${theme.textMuted}`}>
                  {stage.subtitle}
                </p>
                <div className={`h-1 w-full rounded-full overflow-hidden mt-2.5 ${theme.rangeTrackBg}`}>
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${stagePct}%`, backgroundColor: theme.accentColor }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Search, Status Filters & 5 Pillars */}
        <div className={`p-3.5 rounded-3xl border space-y-3 ${theme.surfaceClass}`}>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
            <div className="relative flex-1">
              <label htmlFor={lessonSearchId} className="sr-only">
                Tìm kiếm bài học ZenAI
              </label>
              <Search
                className={`w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none ${theme.textFaint}`}
                aria-hidden="true"
              />
              <input
                id={lessonSearchId}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm nhanh: R-C-T-F-C, Few-Shot, Socratic, ảo giác AI, bảo mật, Red-Team..."
                className={`w-full pl-8 pr-3 py-2 text-xs rounded-xl border focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 ${theme.inputBg}`}
              />
            </div>

            <div
              role="group"
              aria-label="Lọc trạng thái học tập"
              className={`flex items-center gap-1 p-1 rounded-full border self-start sm:self-auto ${theme.controlBgSoft}`}
            >
              <button
                type="button"
                aria-pressed={filterMode === 'all'}
                onClick={() => {
                  playClick();
                  setFilterMode('all');
                }}
                className={`px-2.5 py-1 min-h-[28px] rounded-full text-[11px] font-medium transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  filterMode === 'all' ? theme.pillActive : theme.pillMuted
                }`}
              >
                Tất cả
              </button>
              <button
                type="button"
                aria-pressed={filterMode === 'bookmarked'}
                onClick={() => {
                  playClick();
                  setFilterMode('bookmarked');
                }}
                className={`flex items-center gap-1 px-2.5 py-1 min-h-[28px] rounded-full text-[11px] font-medium transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  filterMode === 'bookmarked' ? theme.pillActive : theme.pillMuted
                }`}
              >
                <Bookmark className="w-3 h-3" aria-hidden="true" />
                <span>Đã lưu ({bookmarkedIds.length})</span>
              </button>
              <button
                type="button"
                aria-pressed={filterMode === 'unread'}
                onClick={() => {
                  playClick();
                  setFilterMode('unread');
                }}
                className={`px-2.5 py-1 min-h-[28px] rounded-full text-[11px] font-medium transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  filterMode === 'unread' ? theme.pillActive : theme.pillMuted
                }`}
              >
                Chưa học
              </button>
            </div>
          </div>

          <div
            role="group"
            aria-label="Lọc theo nhóm chủ đề AI"
            className="flex flex-wrap items-center gap-1.5"
          >
            {AI_LEARNING_PILLARS.map((pillar) => {
              const IconComp = PILLAR_ICONS[pillar.icon] || Sparkles;
              const isSelected = selectedPillar === pillar.id;
              const count =
                pillar.id === 'all'
                  ? totalLessons
                  : AI_LEARNING_LESSONS.filter((lesson) => lesson.pillar === pillar.id).length;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    playClick();
                    setSelectedPillar(pillar.id);
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 min-h-[32px] rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer border focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    isSelected ? theme.pillActive : `${theme.panelBgHover} ${theme.textMuted}`
                  }`}
                >
                  <IconComp
                    className="w-3.5 h-3.5"
                    style={{ color: isSelected ? 'currentColor' : pillar.color }}
                    aria-hidden="true"
                  />
                  <span>{pillar.label}</span>
                  <span className="text-[10px] opacity-65 font-mono">({count})</span>
                </button>
              );
            })}
            {selectedStageId !== 'all' && (
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setSelectedStageId('all');
                }}
                className={`px-2.5 py-1 min-h-[32px] rounded-full text-[11px] font-medium border cursor-pointer ${theme.amberBadge}`}
              >
                Đang lọc theo chặng ×
              </button>
            )}
          </div>
        </div>

        {/* Main 2-Column Lessons + Study Companion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left: Curated Lessons */}
          <div className="lg:col-span-8 space-y-3">
            {filteredLessons.length === 0 ? (
              <div className={`p-10 rounded-3xl border text-center text-xs italic ${theme.surfaceClass} ${theme.textFaint}`}>
                Không tìm thấy bài học nào khớp với bộ lọc hiện tại.
              </div>
            ) : (
              filteredLessons.map((lesson) => {
                const pillar =
                  AI_LEARNING_PILLARS.find((p) => p.id === lesson.pillar) || AI_LEARNING_PILLARS[0];
                const isExpanded = expandedIds.includes(lesson.id);
                const isCompleted = completedIds.includes(lesson.id);
                const isBookmarked = bookmarkedIds.includes(lesson.id);

                return (
                  <article
                    key={lesson.id}
                    className={`rounded-3xl border shadow-sm transition-all duration-200 overflow-hidden ${theme.surfaceClass}`}
                  >
                    <div className={`p-4 sm:p-5 transition-colors ${theme.hoverBg}`}>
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
                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${theme.pillChip}`}>
                              {lesson.level}
                            </span>
                            <span className={`inline-flex items-center gap-1 text-[10px] font-mono ${theme.textFaint}`}>
                              <Clock className="w-3 h-3" aria-hidden="true" />
                              {lesson.readMinutes} phút
                            </span>
                            {isCompleted && (
                              <span className={`inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full border ${theme.emeraldBadge}`}>
                                <Check className="w-2.5 h-2.5" aria-hidden="true" />
                                Đã nắm vững
                              </span>
                            )}
                          </div>

                          <h3 className={`text-sm sm:text-base font-semibold leading-snug ${theme.headingText}`}>
                            <button
                              type="button"
                              aria-expanded={isExpanded}
                              onClick={() => toggleExpand(lesson.id)}
                              className="w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 rounded-lg"
                            >
                              {lesson.title}
                            </button>
                          </h3>
                          <p className={`text-xs mt-1 leading-relaxed ${theme.textMuted}`}>
                            {lesson.summary}
                          </p>
                        </div>

                        <div className="flex items-center gap-1 flex-shrink-0">
                          <button
                            type="button"
                            aria-pressed={isBookmarked}
                            aria-label={`${isBookmarked ? 'Bỏ lưu' : 'Lưu'} bài học: ${lesson.title}`}
                            title={isBookmarked ? 'Bỏ lưu' : 'Lưu để xem lại'}
                            onClick={() => toggleBookmark(lesson.id)}
                            className={`p-1.5 min-w-[32px] min-h-[32px] flex items-center justify-center rounded-full transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                              isBookmarked ? theme.amberText : theme.iconMuted
                            } ${theme.hoverBg}`}
                          >
                            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            aria-pressed={isCompleted}
                            aria-label={`${isCompleted ? 'Bỏ đánh dấu đã học' : 'Đánh dấu đã nắm vững'}: ${lesson.title}`}
                            title={isCompleted ? 'Bỏ đánh dấu đã học' : 'Đánh dấu đã nắm vững'}
                            onClick={() => toggleComplete(lesson.id)}
                            className={`p-1.5 min-w-[32px] min-h-[32px] flex items-center justify-center rounded-full transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                              isCompleted ? `${theme.emeraldBadge} border` : `${theme.iconMuted} ${theme.hoverBg}`
                            }`}
                          >
                            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            aria-label={`${isExpanded ? 'Thu gọn' : 'Mở rộng'} chi tiết: ${lesson.title}`}
                            onClick={() => toggleExpand(lesson.id)}
                            className={`p-1.5 min-w-[32px] min-h-[32px] flex items-center justify-center rounded-full transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${theme.iconMuted} ${theme.hoverBg}`}
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className={`px-4 sm:px-5 pb-5 pt-3.5 border-t space-y-3.5 animate-fade-in ${theme.borderSubtle}`}>
                        <div className={`p-3 rounded-2xl border ${theme.panelBg}`}>
                          <div className={`text-[10px] font-semibold uppercase tracking-wider mb-1 ${theme.textMuted}`}>
                            Nguyên tắc / Công thức ghi nhớ
                          </div>
                          <div
                            className="text-xs sm:text-sm font-mono font-semibold"
                            style={{ color: theme.accentColor }}
                          >
                            {lesson.framework}
                          </div>
                        </div>

                        <div>
                          <h4 className={`text-xs font-semibold mb-1 ${theme.headingText}`}>
                            Bản chất cốt lõi
                          </h4>
                          <p className={`text-xs leading-relaxed ${theme.textSecondary}`}>
                            {lesson.coreIdea}
                          </p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className={`text-xs font-semibold ${theme.headingText}`}>
                              So sánh Prompt: Yếu vs. Hiệu quả
                            </h4>
                            <CopyPromptButton
                              text={lesson.promptCompare.strong}
                              label="Chép mẫu tốt"
                              ariaLabel={`Sao chép prompt hiệu quả cho bài ${lesson.title}`}
                              theme={theme}
                              onSound={playClick}
                              compact
                            />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <div className={`p-3 rounded-2xl border ${theme.panelBg}`}>
                              <div className={`flex items-center gap-1.5 text-[11px] font-semibold mb-1 ${theme.textMuted}`}>
                                <XCircle className="w-3.5 h-3.5 text-rose-400 flex-shrink-0" aria-hidden="true" />
                                <span>Prompt chung chung</span>
                              </div>
                              <p className={`text-xs italic leading-relaxed ${theme.textMuted}`}>
                                "{lesson.promptCompare.weak}"
                              </p>
                            </div>

                            <div className={`p-3 rounded-2xl border ${theme.panelBg}`}>
                              <div className={`flex items-center gap-1.5 text-[11px] font-semibold mb-1 ${theme.emeraldText}`}>
                                <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                                <span>Prompt hiệu quả</span>
                              </div>
                              <p className={`text-xs leading-relaxed whitespace-pre-line ${theme.textSecondary}`}>
                                {lesson.promptCompare.strong}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h4 className={`text-xs font-semibold mb-1.5 ${theme.headingText}`}>
                            Checklist áp dụng ngay
                          </h4>
                          <ul className="space-y-1.5">
                            {lesson.checklist.map((item, idx) => (
                              <li key={idx} className={`flex items-start gap-2 text-xs ${theme.textSecondary}`}>
                                <Check className={`w-3.5 h-3.5 flex-shrink-0 mt-0.5 ${theme.emeraldText}`} aria-hidden="true" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className={`p-3 rounded-2xl border flex items-start gap-2.5 ${theme.amberBadge}`}>
                          <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
                          <div className="text-xs leading-relaxed">
                            <span className="font-semibold mr-1">Sai lầm cần tránh:</span>
                            <span>{lesson.pitfall}</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => navigateTab('studio')}
                            className={`px-3 py-1.5 min-h-[34px] rounded-full text-xs font-medium border flex items-center gap-1.5 cursor-pointer transition-all focus-visible:outline-2 focus-visible:outline-offset-2 ${theme.iconButton}`}
                          >
                            <Wand2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Thực hành trong Xưởng Prompt</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleComplete(lesson.id)}
                            className={`px-3.5 py-1.5 min-h-[34px] rounded-full text-xs font-medium flex items-center gap-1.5 cursor-pointer transition-all focus-visible:outline-2 focus-visible:outline-offset-2 ${
                              isCompleted ? `${theme.emeraldBadge} border` : theme.buttonPrimary
                            }`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{isCompleted ? 'Đã nắm vững bài này' : 'Đánh dấu đã nắm vững'}</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })
            )}
          </div>

          {/* Right: ZenAI Learning Companion Sidebar */}
          <aside className="lg:col-span-4 space-y-4">
            {/* Suggested Next Lesson */}
            <div className={`p-4 rounded-3xl border space-y-3 ${theme.surfaceClass}`}>
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4" style={{ color: theme.accentColor }} aria-hidden="true" />
                <h3 className={`text-sm font-semibold ${theme.headingText}`}>Bước tiếp theo gợi ý</h3>
              </div>
              <div className={`p-3 rounded-2xl border space-y-1.5 ${theme.panelBg}`}>
                <div className={`text-[10px] font-semibold uppercase tracking-wider ${theme.textMuted}`}>
                  {completedCount >= totalLessons ? 'Hoàn thành xuất sắc' : 'Bài chưa học gần nhất'}
                </div>
                <div className={`text-xs font-semibold leading-snug ${theme.headingText}`}>
                  {nextUnreadLesson.title}
                </div>
                <p className={`text-[11px] leading-relaxed ${theme.textMuted}`}>
                  {nextUnreadLesson.summary}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setSelectedStageId('all');
                    setSelectedPillar('all');
                    setFilterMode('all');
                    setSearchQuery('');
                    setExpandedIds((prev) =>
                      prev.includes(nextUnreadLesson.id) ? prev : [nextUnreadLesson.id, ...prev]
                    );
                  }}
                  className={`mt-1 inline-flex items-center gap-1 text-[11px] font-semibold cursor-pointer ${theme.textAccent}`}
                >
                  <span>Mở bài học này</span>
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Quick Launchers into ZenAI Tools */}
            <div className={`p-4 rounded-3xl border space-y-2.5 ${theme.surfaceClass}`}>
              <h3 className={`text-sm font-semibold ${theme.headingText}`}>Công cụ thực hành ZenAI</h3>

              <button
                type="button"
                onClick={() => navigateTab('studio')}
                className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between gap-2 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${theme.panelBgHover}`}
              >
                <div className="min-w-0">
                  <div className={`text-xs font-semibold flex items-center gap-1.5 ${theme.headingText}`}>
                    <Wand2 className="w-3.5 h-3.5" style={{ color: theme.accentColor }} aria-hidden="true" />
                    <span>Xưởng ghép Prompt R-C-T-F-C</span>
                  </div>
                  <div className={`text-[11px] mt-0.5 ${theme.textMuted}`}>
                    Chấm điểm prompt 0–100 & cảnh báo rò rỉ dữ liệu mật
                  </div>
                </div>
                <ArrowRight className={`w-4 h-4 flex-shrink-0 ${theme.textFaint}`} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => navigateTab('templates')}
                className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between gap-2 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${theme.panelBgHover}`}
              >
                <div className="min-w-0">
                  <div className={`text-xs font-semibold flex items-center gap-1.5 ${theme.headingText}`}>
                    <Library className="w-3.5 h-3.5" style={{ color: theme.accentColor }} aria-hidden="true" />
                    <span>Thư viện {READY_PROMPT_TEMPLATES.length} mẫu & Kho cá nhân ({customPrompts.length})</span>
                  </div>
                  <div className={`text-[11px] mt-0.5 ${theme.textMuted}`}>
                    Sao chép nhanh hoặc nạp thẳng vào Xưởng tùy chỉnh
                  </div>
                </div>
                <ArrowRight className={`w-4 h-4 flex-shrink-0 ${theme.textFaint}`} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => navigateTab('practice')}
                className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between gap-2 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${theme.panelBgHover}`}
              >
                <div className="min-w-0">
                  <div className={`text-xs font-semibold flex items-center gap-1.5 ${theme.headingText}`}>
                    <Award className="w-3.5 h-3.5" style={{ color: theme.accentColor }} aria-hidden="true" />
                    <span>Luyện tập tình huống ({quizStats.correct}/{quizStats.total} đúng)</span>
                  </div>
                  <div className={`text-[11px] mt-0.5 ${theme.textMuted}`}>
                    {quizStats.total} bài tập phản xạ chống ảo giác, bảo mật & viết prompt
                  </div>
                </div>
                <ArrowRight className={`w-4 h-4 flex-shrink-0 ${theme.textFaint}`} aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // ============================================================================
  // VIEW 2: XƯỞNG PROMPT ('studio')
  // ============================================================================
  if (activeTab === 'studio') {
    return (
      <div className="w-full max-w-5xl mx-auto space-y-5 animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-2xl flex items-center justify-center shadow-sm flex-shrink-0"
              style={{ backgroundColor: `${theme.accentColor}22`, color: theme.accentColor }}
            >
              <Wand2 className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className={`text-base sm:text-lg font-semibold tracking-tight ${theme.headingText}`}>
                Xưởng ghép & Chấm điểm Prompt (R-C-T-F-C)
              </h2>
              <p className={`text-[11px] ${theme.textMuted}`}>
                Lắp ghép câu lệnh chuẩn 5 thành phần, kiểm tra độ rõ ràng 0–100 và phát hiện sớm thông tin nhạy cảm
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigateTab('templates')}
            className={`self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] rounded-full border text-xs font-medium cursor-pointer transition-all focus-visible:outline-2 focus-visible:outline-offset-2 ${theme.iconButton}`}
          >
            <Library className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Chọn từ Thư viện mẫu</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left: Structured R-C-T-F-C Composer */}
          <section className={`lg:col-span-7 p-4 sm:p-5 rounded-3xl border shadow-sm space-y-4 ${theme.surfaceClass}`}>
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className={`text-xs font-semibold uppercase tracking-wider ${theme.textMuted}`}>
                  Mẫu tình huống nhanh
                </h3>
                <button
                  type="button"
                  onClick={handleResetDraft}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 min-h-[28px] rounded-full border text-[11px] font-medium cursor-pointer transition-all focus-visible:outline-2 focus-visible:outline-offset-2 ${theme.iconButton}`}
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>Xóa trắng</span>
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {PROMPT_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset)}
                    className={`px-3 py-1.5 min-h-[30px] rounded-full border text-xs font-medium whitespace-nowrap cursor-pointer transition-all focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      activePresetId === preset.id
                        ? theme.pillActive
                        : `${theme.panelBgHover} ${theme.textMuted}`
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {sensitiveWarnings.length > 0 && (
              <div
                role="alert"
                className={`p-3.5 rounded-2xl border space-y-1.5 ${theme.amberBadge}`}
              >
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <ShieldAlert className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                  <span>Cảnh báo quyền riêng tư trước khi gửi cho AI</span>
                </div>
                <ul className="space-y-1 text-xs pl-6 list-disc">
                  {sensitiveWarnings.map((warning, idx) => (
                    <li key={idx}>{warning}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="space-y-3">
              <div>
                <label htmlFor={roleInputId} className={`text-xs font-medium block mb-1 ${theme.headingText}`}>
                  1. Vai trò (Role) <span className={`font-normal ${theme.textFaint}`}>— AI đứng ở góc nhìn chuyên môn nào?</span>
                </label>
                <input
                  id={roleInputId}
                  type="text"
                  value={draft.role}
                  onChange={(e) => handleDraftField('role', e.target.value)}
                  placeholder="VD: Gia sư Socratic, Senior Frontend Engineer, Biên tập viên súc tích..."
                  className={`w-full px-3.5 py-2 text-xs rounded-xl border focus:outline-none focus-visible:outline-2 ${theme.inputBg}`}
                />
              </div>

              <div>
                <label htmlFor={contextInputId} className={`text-xs font-medium block mb-1 ${theme.headingText}`}>
                  2. Bối cảnh (Context) <span className={`font-normal ${theme.textFaint}`}>— Đối tượng, trình độ, dữ liệu nền</span>
                </label>
                <textarea
                  id={contextInputId}
                  rows={2}
                  value={draft.context}
                  onChange={(e) => handleDraftField('context', e.target.value)}
                  placeholder="VD: Tôi là người mới bắt đầu, có 30 phút/ngày, cần áp dụng cho dự án cá nhân..."
                  className={`w-full px-3.5 py-2 text-xs rounded-xl border focus:outline-none focus-visible:outline-2 resize-none ${theme.inputBg}`}
                />
              </div>

              <div>
                <label htmlFor={taskInputId} className={`text-xs font-medium block mb-1 ${theme.headingText}`}>
                  3. Nhiệm vụ cụ thể (Task) <span className={`font-normal ${theme.textFaint}`}>— Kết quả bạn muốn nhận được</span>
                </label>
                <textarea
                  id={taskInputId}
                  rows={3}
                  value={draft.task}
                  onChange={(e) => handleDraftField('task', e.target.value)}
                  placeholder="VD: Phân tích 5 điểm yếu lớn nhất của kế hoạch và đề xuất 3 cách kiểm chứng chi phí thấp..."
                  className={`w-full px-3.5 py-2 text-xs rounded-xl border focus:outline-none focus-visible:outline-2 resize-none ${theme.inputBg}`}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor={formatInputId} className={`text-xs font-medium block mb-1 ${theme.headingText}`}>
                    4. Định dạng (Format)
                  </label>
                  <input
                    id={formatInputId}
                    type="text"
                    value={draft.format}
                    onChange={(e) => handleDraftField('format', e.target.value)}
                    placeholder="VD: Bảng 3 cột, checklist, dưới 200 từ"
                    className={`w-full px-3.5 py-2 text-xs rounded-xl border focus:outline-none focus-visible:outline-2 ${theme.inputBg}`}
                  />
                </div>
                <div>
                  <label htmlFor={constraintsInputId} className={`text-xs font-medium block mb-1 ${theme.headingText}`}>
                    5. Ràng buộc (Constraints)
                  </label>
                  <input
                    id={constraintsInputId}
                    type="text"
                    value={draft.constraints}
                    onChange={(e) => handleDraftField('constraints', e.target.value)}
                    placeholder="VD: Không suy đoán, không khen xã giao"
                    className={`w-full px-3.5 py-2 text-xs rounded-xl border focus:outline-none focus-visible:outline-2 ${theme.inputBg}`}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Right: Live Diagnostic Grader & Copy-Ready Output */}
          <aside className="lg:col-span-5 space-y-4">
            {/* Quality Diagnostic Card */}
            <div className={`p-4 sm:p-5 rounded-3xl border space-y-3 ${theme.surfaceClass}`}>
              <div className="flex items-center justify-between gap-2">
                <h3 className={`text-sm font-semibold ${theme.headingText}`}>
                  Chẩn đoán chất lượng Prompt
                </h3>
                <div className="flex items-center gap-1.5">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium border ${
                    promptEvaluation.score >= 85 ? theme.emeraldBadge : theme.amberBadge
                  }`}>
                    {promptEvaluation.tier}
                  </span>
                  <span
                    className="font-mono font-bold text-base tabular-nums"
                    style={{ color: theme.accentColor }}
                  >
                    {promptEvaluation.score}/100
                  </span>
                </div>
              </div>

              <div
                role="progressbar"
                aria-label="Điểm chất lượng prompt R-C-T-F-C"
                aria-valuenow={promptEvaluation.score}
                aria-valuemin={0}
                aria-valuemax={100}
                className={`h-2 w-full rounded-full overflow-hidden ${theme.rangeTrackBg}`}
              >
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{ width: `${promptEvaluation.score}%`, backgroundColor: theme.accentColor }}
                />
              </div>

              <ul className="space-y-1.5 pt-1">
                {promptEvaluation.checks.map((check) => (
                  <li key={check.id} className="text-xs flex items-start gap-2">
                    {check.passed ? (
                      <CheckCircle2 className={`w-3.5 h-3.5 flex-shrink-0 mt-0.5 ${theme.emeraldText}`} aria-hidden="true" />
                    ) : (
                      <AlertTriangle className={`w-3.5 h-3.5 flex-shrink-0 mt-0.5 ${theme.amberText}`} aria-hidden="true" />
                    )}
                    <div className="min-w-0">
                      <span className={`font-medium ${check.passed ? theme.headingText : theme.textSecondary}`}>
                        {check.label}
                      </span>
                      {!check.passed && (
                        <p className={`text-[11px] mt-0.5 ${theme.textMuted}`}>{check.tip}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Copy-Ready Prompt Output */}
            <div className={`p-4 sm:p-5 rounded-3xl border space-y-3 ${theme.surfaceClass}`}>
              <div className="flex items-center justify-between gap-2">
                <h3 className={`text-sm font-semibold ${theme.headingText}`}>
                  Bản Prompt hoàn chỉnh
                </h3>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleSaveBuiltPrompt}
                    aria-label="Lưu prompt vừa ghép vào kho cá nhân"
                    className={`inline-flex items-center gap-1 px-2.5 py-1 min-h-[28px] rounded-full border text-[11px] font-medium cursor-pointer transition-all focus-visible:outline-2 focus-visible:outline-offset-2 ${theme.iconButton}`}
                  >
                    <Save className="w-3 h-3" aria-hidden="true" />
                    <span>Lưu kho</span>
                  </button>
                  <CopyPromptButton
                    text={assembledPrompt}
                    label="Sao chép"
                    ariaLabel="Sao chép bản prompt hoàn chỉnh"
                    theme={theme}
                    onSound={playClick}
                    compact
                  />
                </div>
              </div>

              <pre
                className={`p-3.5 rounded-2xl border text-xs leading-relaxed whitespace-pre-wrap font-sans max-h-64 overflow-y-auto ${theme.panelBg} ${theme.textSecondary}`}
              >
                {assembledPrompt || 'Nhập ít nhất 1 mục bên trái để tạo prompt có cấu trúc rõ ràng...'}
              </pre>

              <div role="status" aria-live="polite" className={`text-xs min-h-[16px] ${theme.emeraldText}`}>
                {savedNotice}
              </div>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // ============================================================================
  // VIEW 3: THƯ VIỆN MẪU & KHO CÁ NHÂN ('templates')
  // ============================================================================
  if (activeTab === 'templates') {
    return (
      <div className="w-full max-w-5xl mx-auto space-y-5 animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-2xl flex items-center justify-center shadow-sm flex-shrink-0"
              style={{ backgroundColor: `${theme.accentColor}22`, color: theme.accentColor }}
            >
              <Library className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className={`text-base sm:text-lg font-semibold tracking-tight ${theme.headingText}`}>
                Thư viện Prompt Mẫu & Kho cá nhân
              </h2>
              <p className={`text-[11px] ${theme.textMuted}`}>
                {READY_PROMPT_TEMPLATES.length} mẫu thực chiến đã tối ưu sẵn — sao chép ngay hoặc nạp vào Xưởng Prompt để tùy chỉnh
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left: Curated Prompt Templates */}
          <div className="lg:col-span-7 space-y-3.5">
            <div className={`p-3.5 rounded-3xl border space-y-2.5 ${theme.surfaceClass}`}>
              <div className="relative">
                <label htmlFor={templateSearchId} className="sr-only">
                  Tìm kiếm mẫu prompt
                </label>
                <Search
                  className={`w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none ${theme.textFaint}`}
                  aria-hidden="true"
                />
                <input
                  id={templateSearchId}
                  type="search"
                  value={templateSearch}
                  onChange={(e) => setTemplateSearch(e.target.value)}
                  placeholder="Tìm mẫu prompt: Socratic, Feynman, Red-Team, gỡ lỗi, biên tập..."
                  className={`w-full pl-8 pr-3 py-2 text-xs rounded-xl border focus:outline-none focus-visible:outline-2 ${theme.inputBg}`}
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {templateCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={templateCategory === cat}
                    onClick={() => {
                      playClick();
                      setTemplateCategory(cat);
                    }}
                    className={`px-2.5 py-1 min-h-[28px] rounded-full border text-[11px] font-medium cursor-pointer transition-all focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      templateCategory === cat
                        ? theme.pillActive
                        : `${theme.panelBgHover} ${theme.textMuted}`
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {filteredTemplates.length === 0 ? (
              <div className={`p-8 rounded-3xl border text-center text-xs italic ${theme.surfaceClass} ${theme.textFaint}`}>
                Không có mẫu prompt nào khớp với từ khóa tìm kiếm.
              </div>
            ) : (
              filteredTemplates.map((tpl) => (
                <article
                  key={tpl.id}
                  className={`p-4 rounded-3xl border shadow-sm space-y-2.5 ${theme.surfaceClass}`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <span className={`inline-block text-[10px] px-2 py-0.5 rounded-full font-medium mb-1 ${theme.pillChip}`}>
                        {tpl.category}
                      </span>
                      <h3 className={`text-sm font-semibold ${theme.headingText}`}>{tpl.title}</h3>
                      <p className={`text-xs mt-0.5 ${theme.textMuted}`}>{tpl.description}</p>
                    </div>

                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => handleOpenTemplateInStudio(tpl)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 min-h-[28px] rounded-full border text-[11px] font-medium cursor-pointer transition-all focus-visible:outline-2 focus-visible:outline-offset-2 ${theme.iconButton}`}
                      >
                        <Wand2 className="w-3 h-3" aria-hidden="true" />
                        <span>Mở Xưởng</span>
                      </button>
                      <CopyPromptButton
                        text={tpl.prompt}
                        label="Sao chép"
                        ariaLabel={`Sao chép mẫu prompt: ${tpl.title}`}
                        theme={theme}
                        onSound={playClick}
                        compact
                      />
                    </div>
                  </div>

                  <pre
                    className={`text-xs leading-relaxed whitespace-pre-wrap font-sans p-3 rounded-2xl border ${theme.panelBg} ${theme.textSecondary}`}
                  >
                    {tpl.prompt}
                  </pre>
                </article>
              ))
            )}
          </div>

          {/* Right: Personal Prompt Vault */}
          <aside className={`lg:col-span-5 p-4 sm:p-5 rounded-3xl border shadow-sm ${theme.surfaceClass}`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" style={{ color: theme.accentColor }} aria-hidden="true" />
                <h3 className={`text-sm font-semibold ${theme.headingText}`}>
                  Kho Prompt cá nhân ({customPrompts.length})
                </h3>
              </div>
              {!isAddingPrompt && (
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setIsAddingPrompt(true);
                  }}
                  className={`flex items-center gap-1 px-2.5 py-1 min-h-[28px] rounded-full border text-[11px] font-medium cursor-pointer transition-all focus-visible:outline-2 focus-visible:outline-offset-2 ${theme.iconButton}`}
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Thêm mới</span>
                </button>
              )}
            </div>

            {isAddingPrompt && (
              <form onSubmit={handleAddCustomPrompt} className={`mb-3.5 p-3 rounded-2xl border space-y-2 ${theme.panelBg}`}>
                <div>
                  <label htmlFor={customTitleId} className={`text-[11px] block mb-1 ${theme.textMuted}`}>
                    Tên prompt hoặc quy tắc AI
                  </label>
                  <input
                    id={customTitleId}
                    type="text"
                    autoFocus
                    value={promptTitle}
                    onChange={(e) => setPromptTitle(e.target.value)}
                    placeholder="VD: Prompt tóm tắt cuộc họp 1 trang..."
                    className={`w-full px-3 py-1.5 text-xs rounded-xl border focus:outline-none focus-visible:outline-2 ${theme.inputBg}`}
                  />
                </div>
                <div>
                  <label htmlFor={customContentId} className={`text-[11px] block mb-1 ${theme.textMuted}`}>
                    Nội dung chi tiết
                  </label>
                  <textarea
                    id={customContentId}
                    rows={4}
                    value={promptContent}
                    onChange={(e) => setPromptContent(e.target.value)}
                    placeholder="Dán câu lệnh hiệu quả hoặc quy tắc dùng AI bạn muốn tái sử dụng..."
                    className={`w-full px-3 py-2 text-xs rounded-xl border focus:outline-none focus-visible:outline-2 resize-none ${theme.inputBg}`}
                  />
                </div>
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsAddingPrompt(false)}
                    className={`px-3 py-1 text-xs rounded-lg cursor-pointer ${theme.iconMuted}`}
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-lg cursor-pointer ${theme.buttonPrimary}`}
                  >
                    Lưu vào kho
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-2.5 max-h-[560px] overflow-y-auto pr-1">
              {customPrompts.length === 0 ? (
                <p className={`text-xs italic text-center py-8 ${theme.textFaint}`}>
                  Lưu lại các prompt dùng thường xuyên để tái sử dụng chỉ với 1 chạm.
                </p>
              ) : (
                customPrompts.map((item) => (
                  <div
                    key={item.id}
                    className={`p-3 rounded-2xl border transition-all ${theme.panelBg} ${theme.borderHover}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className={`text-xs font-semibold ${theme.headingText}`}>{item.title}</div>
                      <div className="flex items-center gap-1 flex-shrink-0">
                        {item.content && (
                          <CopyPromptButton
                            text={item.content}
                            label="Chép"
                            ariaLabel={`Sao chép prompt đã lưu: ${item.title}`}
                            theme={theme}
                            onSound={playClick}
                            compact
                          />
                        )}
                        <button
                          type="button"
                          onClick={() => handleDeleteCustomPrompt(item.id)}
                          aria-label={`Xóa prompt đã lưu: ${item.title}`}
                          title="Xóa prompt"
                          className={`p-1.5 min-w-[28px] min-h-[28px] flex items-center justify-center rounded-lg transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${theme.textMuted} hover:text-rose-500 ${theme.hoverBg}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    {item.content && (
                      <p className={`text-xs mt-1.5 leading-relaxed whitespace-pre-line ${theme.textSecondary}`}>
                        {item.content}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // ============================================================================
  // VIEW 4: LUYỆN TẬP & QUIZ THỰC CHIẾN ('practice')
  // ============================================================================
  return (
    <div className="w-full max-w-5xl mx-auto space-y-5 animate-fade-in">
      {/* Quiz Header & Score Summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div
            className="w-9 h-9 rounded-2xl flex items-center justify-center shadow-sm flex-shrink-0"
            style={{ backgroundColor: `${theme.accentColor}22`, color: theme.accentColor }}
          >
            <Award className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className={`text-base sm:text-lg font-semibold tracking-tight ${theme.headingText}`}>
              Luyện tập phản xạ sử dụng AI
            </h2>
            <p className={`text-[11px] ${theme.textMuted}`}>
              {quizStats.total} tình huống thực tế về viết prompt, kiểm chứng ảo giác, bảo mật dữ liệu & chọn mô hình
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className={`flex items-center gap-3 px-3.5 py-2 rounded-2xl border ${theme.surfaceClass}`}>
            <div className="text-xs">
              <span className={theme.textMuted}>Đúng: </span>
              <span className={`font-mono font-semibold tabular-nums ${theme.emeraldText}`}>
                {quizStats.correct}/{quizStats.total}
              </span>
            </div>
            <span className={theme.textFaint}>·</span>
            <div className="text-xs">
              <span className={theme.textMuted}>Chính xác: </span>
              <span className={`font-mono font-semibold tabular-nums ${theme.textAccent}`}>
                {quizStats.accuracy}%
              </span>
            </div>
          </div>

          {quizStats.answered > 0 && (
            <button
              type="button"
              onClick={handleResetQuiz}
              className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[36px] rounded-2xl border text-xs font-medium cursor-pointer transition-all focus-visible:outline-2 focus-visible:outline-offset-2 ${theme.iconButton}`}
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Làm lại</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter bar */}
      <div className="flex items-center justify-between gap-2">
        <div
          role="group"
          aria-label="Lọc câu hỏi luyện tập"
          className={`inline-flex items-center gap-1 p-1 rounded-full border ${theme.controlBgSoft}`}
        >
          <button
            type="button"
            aria-pressed={quizFilter === 'all'}
            onClick={() => {
              playClick();
              setQuizFilter('all');
            }}
            className={`px-3 py-1 min-h-[28px] rounded-full text-xs font-medium cursor-pointer transition-all ${
              quizFilter === 'all' ? theme.pillActive : theme.pillMuted
            }`}
          >
            Tất cả ({quizStats.total})
          </button>
          <button
            type="button"
            aria-pressed={quizFilter === 'unanswered'}
            onClick={() => {
              playClick();
              setQuizFilter('unanswered');
            }}
            className={`px-3 py-1 min-h-[28px] rounded-full text-xs font-medium cursor-pointer transition-all ${
              quizFilter === 'unanswered' ? theme.pillActive : theme.pillMuted
            }`}
          >
            Chưa làm ({quizStats.total - quizStats.answered})
          </button>
        </div>

        <span className={`text-xs ${theme.textMuted}`}>
          Đã trả lời {quizStats.answered}/{quizStats.total} tình huống
        </span>
      </div>

      {/* Scenario Cards */}
      {visibleScenarios.length === 0 ? (
        <div className={`p-10 rounded-3xl border text-center space-y-2 ${theme.surfaceClass}`}>
          <div className={`text-sm font-semibold ${theme.headingText}`}>
            Bạn đã hoàn thành toàn bộ {quizStats.total} tình huống thực chiến!
          </div>
          <p className={`text-xs ${theme.textMuted}`}>
            Tỷ lệ chính xác hiện tại: {quizStats.correct}/{quizStats.total} ({quizStats.accuracy}%).
          </p>
          <button
            type="button"
            onClick={() => {
              playClick();
              setQuizFilter('all');
            }}
            className={`mt-2 px-4 py-1.5 rounded-full text-xs font-medium cursor-pointer ${theme.buttonPrimary}`}
          >
            Xem lại toàn bộ lời giải
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleScenarios.map((item, idx) => {
            const pillar =
              AI_LEARNING_PILLARS.find((p) => p.id === item.pillar) || AI_LEARNING_PILLARS[0];
            const selectedOption = quizResults[item.id];
            const isAnswered = typeof selectedOption === 'number';
            const isCorrect = isAnswered && selectedOption === item.correctIndex;

            return (
              <article
                key={item.id}
                className={`p-4 sm:p-5 rounded-3xl border shadow-sm flex flex-col justify-between space-y-3.5 ${theme.surfaceClass}`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: `${pillar.color}1e`, color: pillar.color }}
                    >
                      {pillar.label}
                    </span>
                    <span className={`text-[10px] font-mono ${theme.textFaint}`}>
                      Tình huống #{idx + 1}
                    </span>
                  </div>

                  <h3 className={`text-sm font-semibold leading-snug ${theme.headingText}`}>
                    {item.title}
                  </h3>

                  <p className={`text-xs leading-relaxed p-3 rounded-2xl border ${theme.panelBg} ${theme.textSecondary}`}>
                    {item.scenario}
                  </p>

                  <div className={`text-xs font-semibold ${theme.headingText}`}>
                    {item.question}
                  </div>

                  <div className="space-y-2" role="group" aria-label={`Lựa chọn cho ${item.title}`}>
                    {item.options.map((optText, optIdx) => {
                      const isThisSelected = selectedOption === optIdx;
                      const isThisCorrect = optIdx === item.correctIndex;

                      let optionStyle = theme.unselectedCard;
                      if (isAnswered) {
                        if (isThisCorrect) {
                          optionStyle = `${theme.emeraldBadge} border`;
                        } else if (isThisSelected) {
                          optionStyle = `${theme.amberBadge} border`;
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          aria-pressed={isThisSelected}
                          onClick={() => handleSelectQuizAnswer(item.id, optIdx)}
                          className={`w-full p-2.5 rounded-2xl border text-left text-xs flex items-start gap-2.5 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${optionStyle}`}
                        >
                          <span
                            className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-semibold flex-shrink-0 mt-0.5 ${theme.pillChip}`}
                          >
                            {OPTION_LETTERS[optIdx]}
                          </span>
                          <span className="leading-relaxed flex-1">{optText}</span>
                          {isAnswered && isThisCorrect && (
                            <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
                          )}
                          {isAnswered && isThisSelected && !isThisCorrect && (
                            <XCircle className="w-4 h-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {isAnswered && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`p-3 rounded-2xl border space-y-1.5 text-xs animate-fade-in ${
                      isCorrect ? theme.emeraldBadge : theme.amberBadge
                    }`}
                  >
                    <div className="font-semibold">
                      {isCorrect ? 'Chính xác!' : `Chưa tối ưu — Đáp án đúng là ${OPTION_LETTERS[item.correctIndex]}`}
                    </div>
                    <p className="leading-relaxed opacity-95">{item.explanation}</p>
                    <div className="pt-1 text-[11px] font-mono font-semibold">
                      Ghi nhớ: {item.takeaway}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
