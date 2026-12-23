import React, { useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  BarChart3,
  Settings2,
  Maximize2,
  Minimize2,
  Flame,
  Volume2,
  Wind,
  Sliders,
  BookOpen,
  Disc3,
  Music2,
  Sun,
  Moon,
  Timer,
  Wallet,
  GraduationCap,
  Bot,
  ArrowLeftRight,
  Wand2,
  Library,
  Award,
} from 'lucide-react';
import { getTheme } from './constants/themes';
import { ZENAI_QUOTES, AI_LEARNING_LESSONS, calculateQuizStats } from './constants/aiLearning';
import { storageService } from './services/storageService';
import { audioService } from './services/audioService';
import { musicService } from './services/musicService';
import { usePomodoroTimer } from './hooks/usePomodoroTimer';
import BreathingTimerRing from './components/BreathingTimerRing';
import ZenTaskAndNotesCard from './components/ZenTaskAndNotesCard';
import FocusAnalyticsModal from './components/FocusAnalyticsModal';
import SettingsModal from './components/SettingsModal';
import AmbientSoundBar from './components/AmbientSoundBar';
import MultiTrackSoundMixerModal from './components/MultiTrackSoundMixerModal';
import MindfulBreathingModal from './components/MindfulBreathingModal';
import FeynmanReflectionModal from './components/FeynmanReflectionModal';
import KnowledgeLogModal from './components/KnowledgeLogModal';
import ZenMusicPlayerModal from './components/ZenMusicPlayerModal';
import FinanceManagerView from './components/FinanceManagerView';
import FinancialKnowledgeView from './components/FinancialKnowledgeView';
import AiLearningView from './components/AiLearningView';

const ZEN_QUOTES = [
  "Do one thing at a time, and do it with your whole heart.",
  "Smile, breathe and go slowly.",
  "Simplicity is the ultimate sophistication.",
  "Quiet the mind, and the soul will speak.",
  "Within you there is a stillness and a sanctuary.",
  "Wherever you are, be there totally.",
];

export default function App() {
  const [settings, setSettings] = useState(() => storageService.loadSettings());
  const [tasks, setTasks] = useState(() => storageService.loadTasks());
  const [activeTaskId, setActiveTaskId] = useState(() => storageService.loadActiveTaskId());
  const [stats, setStats] = useState(() => storageService.loadStats());
  const [knowledgeLogs, setKnowledgeLogs] = useState(() => storageService.loadKnowledgeLogs());
  const [financeTransactions, setFinanceTransactions] = useState(() =>
    storageService.loadFinanceTransactions()
  );
  const [financeBudget, setFinanceBudget] = useState(() => storageService.loadFinanceBudget());
  const [financeKnowledgeState, setFinanceKnowledgeState] = useState(() =>
    storageService.loadFinanceKnowledgeState()
  );
  const [aiLearningState, setAiLearningState] = useState(() =>
    storageService.loadAiLearningState()
  );
  const [activeApp, setActiveApp] = useState(() =>
    typeof window !== 'undefined' && window.location.hash === '#zenai' ? 'zenai' : 'zenfocus'
  ); // 'zenfocus' | 'zenai'
  const [activeMenu, setActiveMenu] = useState('pomodoro'); // 'pomodoro' | 'finance' | 'knowledge'
  const [aiTab, setAiTab] = useState('lessons'); // 'lessons' | 'studio' | 'templates' | 'practice'

  // Modal open states
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isMixerOpen, setIsMixerOpen] = useState(false);
  const [isBreathingOpen, setIsBreathingOpen] = useState(false);
  const [isFeynmanOpen, setIsFeynmanOpen] = useState(false);
  const [isKnowledgeLogOpen, setIsKnowledgeLogOpen] = useState(false);
  const [isMusicOpen, setIsMusicOpen] = useState(false);
  const [isZenMode, setIsZenMode] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);

  // Music state subscription
  const [musicState, setMusicState] = useState(() => ({
    isPlaying: musicService.isPlaying,
    currentTrack: musicService.currentTrack,
  }));

  useEffect(() => {
    return musicService.subscribe((state) => {
      setMusicState({
        isPlaying: state.isPlaying,
        currentTrack: state.currentTrack,
      });
    });
  }, []);

  const colorMode = settings.colorMode || 'dark';
  const currentTheme = getTheme(settings.theme, colorMode);
  const activeTask = tasks.find((t) => t.id === activeTaskId && !t.isCompleted) || null;

  useEffect(() => {
    document.documentElement.dataset.colorMode = colorMode;
  }, [colorMode]);

  const handleUpdateSettings = useCallback((newSettings) => {
    setSettings(newSettings);
    storageService.saveSettings(newSettings);
    if (newSettings.ambientVolume !== undefined) {
      audioService.setMasterVolume(newSettings.ambientVolume);
    }
  }, []);

  const handleToggleColorMode = useCallback(() => {
    if (settings.soundEffects) {
      audioService.playClick();
    }
    const nextMode = colorMode === 'light' ? 'dark' : 'light';
    handleUpdateSettings({ ...settings, colorMode: nextMode });
  }, [colorMode, settings, handleUpdateSettings]);

  const handleFocusComplete = useCallback(
    (minutes) => {
      const taskTag = activeTask?.tag || '#code';

      if (activeTaskId) {
        setTasks((prevTasks) => {
          const updated = prevTasks.map((t) => {
            if (t.id === activeTaskId) {
              return { ...t, completedPomodoros: (t.completedPomodoros || 0) + 1 };
            }
            return t;
          });
          storageService.saveTasks(updated);
          return updated;
        });
      }

      setStats(storageService.loadStats());

      try {
        confetti({
          particleCount: 35,
          spread: 60,
          origin: { y: 0.75 },
          colors: [currentTheme.accentColor, currentTheme.confettiSecondary, '#e2ece6', '#fbbf24'],
          disableForReducedMotion: true,
        });
      } catch (_) {}

      if (settings.feynmanPromptEnabled !== false) {
        setTimeout(() => {
          setIsFeynmanOpen(true);
        }, 700);
      }
    },
    [activeTaskId, activeTask, currentTheme.accentColor, currentTheme.confettiSecondary, settings.feynmanPromptEnabled]
  );

  const isZenAi = activeApp === 'zenai';
  const timer = usePomodoroTimer(settings, handleFocusComplete, activeApp);

  const aiCompletedCount = (aiLearningState?.completedIds || []).filter((id) =>
    AI_LEARNING_LESSONS.some((lesson) => lesson.id === id)
  ).length;
  const aiQuizStats = calculateQuizStats(aiLearningState?.quizResults);

  useEffect(() => {
    const syncFromHash = () => {
      const next = window.location.hash === '#zenai' ? 'zenai' : 'zenfocus';
      setActiveApp(next);
      if (next === 'zenai') setIsZenMode(false);
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const activeQuotes = isZenAi ? ZENAI_QUOTES : ZEN_QUOTES;

  const rotateQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % activeQuotes.length);
  };

  const handleAddTask = (newTask) => {
    const updated = [newTask, ...tasks];
    setTasks(updated);
    storageService.saveTasks(updated);
    if (!activeTaskId) {
      setActiveTaskId(newTask.id);
      storageService.saveActiveTaskId(newTask.id);
    }
  };

  const handleToggleTask = (id) => {
    const updated = tasks.map((t) => (t.id === id ? { ...t, isCompleted: !t.isCompleted } : t));
    setTasks(updated);
    storageService.saveTasks(updated);
  };

  const handleDeleteTask = (id) => {
    const updated = tasks.filter((t) => t.id !== id);
    setTasks(updated);
    storageService.saveTasks(updated);
    if (activeTaskId === id) {
      const remaining = updated.find((t) => !t.isCompleted);
      const nextId = remaining ? remaining.id : null;
      setActiveTaskId(nextId);
      storageService.saveActiveTaskId(nextId);
    }
  };

  const handleClearCompleted = () => {
    const updated = tasks.filter((t) => !t.isCompleted);
    setTasks(updated);
    storageService.saveTasks(updated);
  };

  const handleSetActiveTask = (id) => {
    setActiveTaskId(id);
    storageService.saveActiveTaskId(id);
  };

  const handleAddFinanceTransaction = (tx) => {
    const updated = storageService.addFinanceTransaction(tx);
    setFinanceTransactions(updated);
  };

  const handleDeleteFinanceTransaction = (id) => {
    const updated = storageService.deleteFinanceTransaction(id);
    setFinanceTransactions(updated);
  };

  const handleUpdateFinanceBudget = (nextBudget) => {
    setFinanceBudget(nextBudget);
    storageService.saveFinanceBudget(nextBudget);
  };

  const handleUpdateFinanceKnowledgeState = (nextState) => {
    setFinanceKnowledgeState(nextState);
    storageService.saveFinanceKnowledgeState(nextState);
  };

  const handleUpdateAiLearningState = (nextState) => {
    setAiLearningState(nextState);
    storageService.saveAiLearningState(nextState);
  };

  const handleSwitchApp = useCallback(
    (nextApp) => {
      if (settings.soundEffects) {
        audioService.playClick();
      }
      setActiveApp(nextApp);
      setQuoteIndex(0);
      if (nextApp === 'zenai') {
        setIsZenMode(false);
      }
      try {
        const nextHash = nextApp === 'zenai' ? '#zenai' : '#zenfocus';
        if (window.location.hash !== nextHash) {
          window.history.replaceState(null, '', nextHash);
        }
      } catch (_) {}
    },
    [settings.soundEffects]
  );

  const handleToggleApp = useCallback(() => {
    handleSwitchApp(activeApp === 'zenai' ? 'zenfocus' : 'zenai');
  }, [activeApp, handleSwitchApp]);

  const handleSelectMenu = useCallback(
    (menu) => {
      if (settings.soundEffects) {
        audioService.playClick();
      }
      setActiveMenu(menu);
      if (menu !== 'pomodoro') {
        setIsZenMode(false);
      }
    },
    [settings.soundEffects]
  );

  const handleSelectAiTab = useCallback(
    (tab) => {
      if (settings.soundEffects) {
        audioService.playClick();
      }
      setAiTab(tab);
    },
    [settings.soundEffects]
  );

  // Global Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;

      const isFocusPomodoro = activeApp === 'zenfocus' && activeMenu === 'pomodoro';

      if (e.code === 'Space' && isFocusPomodoro) {
        e.preventDefault();
        timer.toggleTimer();
      } else if ((e.key === 'r' || e.key === 'R') && isFocusPomodoro) {
        timer.resetTimer();
      } else if ((e.key === 's' || e.key === 'S') && isFocusPomodoro) {
        timer.skipToNext();
      } else if (e.key === 'f' || e.key === 'F') {
        if (isFocusPomodoro) {
          setIsZenMode((prev) => !prev);
        }
      } else if (e.key === 'g' || e.key === 'G') {
        if (activeApp === 'zenai') {
          const aiOrder = ['lessons', 'studio', 'templates', 'practice'];
          setAiTab((prev) => aiOrder[(aiOrder.indexOf(prev) + 1) % aiOrder.length]);
        } else {
          const order = ['pomodoro', 'finance', 'knowledge'];
          setActiveMenu((prev) => order[(order.indexOf(prev) + 1) % order.length]);
          setIsZenMode(false);
        }
      } else if (e.key === 'a' || e.key === 'A') {
        handleToggleApp();
      } else if (e.key === 'b' || e.key === 'B') {
        setIsBreathingOpen((prev) => !prev);
      } else if (e.key === 'k' || e.key === 'K') {
        setIsKnowledgeLogOpen((prev) => !prev);
      } else if (e.key === 'm' || e.key === 'M') {
        setIsMusicOpen((prev) => !prev);
      } else if (e.key === 'l' || e.key === 'L') {
        handleToggleColorMode();
      } else if (e.key === 'Escape') {
        setIsAnalyticsOpen(false);
        setIsSettingsOpen(false);
        setIsMixerOpen(false);
        setIsBreathingOpen(false);
        setIsFeynmanOpen(false);
        setIsKnowledgeLogOpen(false);
        setIsMusicOpen(false);
        setIsZenMode(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [timer, activeApp, activeMenu, handleToggleColorMode, handleToggleApp]);

  return (
    <div
      className={`min-h-screen bg-gradient-to-br ${currentTheme.bgClass} ${currentTheme.textPrimary} transition-all duration-700 flex flex-col justify-between p-3 sm:p-6 pb-safe pt-safe relative overflow-x-hidden`}
    >
      {/* Background Ambient Glow Circles */}
      <div
        className={`fixed top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none filter blur-3xl transition-all duration-1000 ${
          currentTheme.isLight ? 'opacity-25' : 'opacity-20'
        }`}
        style={{ backgroundColor: currentTheme.accentColor }}
      />
      <div
        className={`fixed bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none filter blur-3xl transition-all duration-1000 ${
          currentTheme.isLight ? 'opacity-20' : 'opacity-15'
        }`}
        style={{ backgroundColor: currentTheme.glowColor }}
      />

      {/* TOP HEADER (Hidden in Zen Mode) */}
      {!isZenMode && (
        <header className={`relative z-10 w-full max-w-5xl mx-auto flex flex-col pb-3 sm:pb-4 border-b ${currentTheme.borderFaint} gap-2`}>
          {/* Main Top Row */}
          <div className="flex items-center justify-between w-full gap-2">
            {/* Dual-App Clickable Logo & Brand Switcher (ZenFocus ⇄ ZenAI) */}
            <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <h1 className="m-0 p-0 flex items-center min-w-0">
                    <button
                      type="button"
                      onClick={handleToggleApp}
                      aria-label={
                        isZenAi
                          ? 'ZenAI — Bấm để chuyển sang ZenFocus'
                          : 'ZenFocus — Bấm để chuyển sang ZenAI'
                      }
                      title={
                        isZenAi
                          ? 'Đang ở ZenAI · Bấm biểu tượng để chuyển sang ZenFocus (Phím A)'
                          : 'Đang ở ZenFocus · Bấm biểu tượng để chuyển sang ZenAI (Phím A)'
                      }
                      className="group inline-flex items-center gap-2 sm:gap-2.5 text-left rounded-full pr-1.5 py-0.5 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 min-w-0"
                    >
                      <span
                        className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-105 flex-shrink-0"
                        style={{ backgroundColor: currentTheme.accentColor }}
                      >
                        {isZenAi ? (
                          <Bot
                            className={`w-4 h-4 sm:w-[18px] sm:h-[18px] ${currentTheme.isLight ? 'text-white' : 'text-black'}`}
                            aria-hidden="true"
                          />
                        ) : (
                          <Sparkles
                            className={`w-4 h-4 sm:w-[18px] sm:h-[18px] ${currentTheme.isLight ? 'text-white' : 'text-black'}`}
                            aria-hidden="true"
                          />
                        )}
                        <span
                          className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full flex items-center justify-center border shadow-xs transition-transform duration-300 group-hover:rotate-180 ${
                            currentTheme.isLight
                              ? 'bg-white border-slate-900/15 text-slate-700'
                              : 'bg-neutral-900 border-white/25 text-white/85'
                          }`}
                          aria-hidden="true"
                        >
                          <ArrowLeftRight className="w-2 h-2" />
                        </span>
                      </span>

                      <span className="flex flex-col min-w-0">
                        <span className="flex items-center gap-1.5">
                          <span className={`text-sm sm:text-base font-semibold tracking-tight ${currentTheme.headingText} truncate`}>
                            {isZenAi ? 'ZenAI' : 'ZenFocus'}
                          </span>
                          <span
                            className={`hidden sm:inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full border font-medium transition-colors whitespace-nowrap ${currentTheme.iconButton}`}
                          >
                            <ArrowLeftRight className="w-2.5 h-2.5" aria-hidden="true" />
                            <span>{isZenAi ? 'ZenFocus' : 'ZenAI'}</span>
                          </span>
                        </span>
                        <span className={`text-[10px] sm:text-[11px] font-normal ${currentTheme.textMuted} hidden sm:block whitespace-nowrap`}>
                          {isZenAi
                            ? 'Phần mềm học & sử dụng AI hiệu quả'
                            : 'Aesthetic Pomodoro & Mindful Flow OS'}
                        </span>
                      </span>
                    </button>
                  </h1>

                  {timer.isOvertime && (
                    <span className={`text-[9px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 rounded-full font-semibold animate-pulse border whitespace-nowrap ${currentTheme.amberBadge}`}>
                      Flow
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Top Right Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
              {/* Desktop Ambient Sound Dock */}
              <div className="hidden md:block">
                <AmbientSoundBar
                  settings={settings}
                  onUpdateSettings={handleUpdateSettings}
                  onOpenMixer={() => setIsMixerOpen(true)}
                  theme={currentTheme}
                />
              </div>

              {/* Music Lounge Vinyl Button */}
              <button
                type="button"
                onClick={() => setIsMusicOpen(true)}
                title={
                  musicState.isPlaying
                    ? `Playing: ${musicState.currentTrack.title} (Press M)`
                    : 'Mindful Music Lounge (Press M)'
                }
                className={`flex items-center gap-1 px-2.5 sm:px-3 py-1.5 min-h-[36px] rounded-full border transition-all cursor-pointer shadow-sm ${
                  musicState.isPlaying
                    ? currentTheme.amberBadge
                    : currentTheme.iconButton
                }`}
              >
                <Disc3
                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${musicState.isPlaying ? 'animate-[spin_4s_linear_infinite]' : ''}`}
                  style={{ color: musicState.isPlaying ? (currentTheme.isLight ? '#b45309' : '#fbbf24') : 'currentColor' }}
                  aria-hidden="true"
                />
                <span className="text-[11px] sm:text-xs font-medium">
                  {musicState.isPlaying ? 'Music' : 'Lounge'}
                </span>
              </button>

              {isZenAi ? (
                <>
                  {/* ZenAI Mastery Progress Pill */}
                  <button
                    type="button"
                    onClick={() => handleSelectAiTab('lessons')}
                    title="Tiến độ bài học ZenAI"
                    className={`hidden md:flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] rounded-full border transition-all cursor-pointer ${currentTheme.iconButton}`}
                  >
                    <BookOpen className="w-3.5 h-3.5" style={{ color: currentTheme.accentColor }} aria-hidden="true" />
                    <span className="text-xs font-mono tabular-nums">
                      {aiCompletedCount}/{AI_LEARNING_LESSONS.length}
                    </span>
                  </button>

                  {/* ZenAI Quiz Score Pill */}
                  <button
                    type="button"
                    onClick={() => handleSelectAiTab('practice')}
                    title="Kết quả luyện tập tình huống ZenAI"
                    className={`hidden sm:flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] rounded-full border transition-all cursor-pointer ${currentTheme.iconButton}`}
                  >
                    <Award className={`w-3.5 h-3.5 ${currentTheme.amberText}`} aria-hidden="true" />
                    <span className="text-xs font-mono tabular-nums">
                      {aiQuizStats.correct}/{aiQuizStats.total}
                    </span>
                  </button>
                </>
              ) : (
                <>
                  {/* Desktop Knowledge Log button */}
                  <button
                    type="button"
                    onClick={() => setIsKnowledgeLogOpen(true)}
                    title="Knowledge Journal (Press K)"
                    className={`hidden md:flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] rounded-full border transition-all cursor-pointer ${currentTheme.iconButton}`}
                  >
                    <BookOpen className={`w-3.5 h-3.5 ${currentTheme.amberText}`} aria-hidden="true" />
                    <span className="text-xs font-mono">{knowledgeLogs.length}</span>
                  </button>

                  {/* Desktop Mindful Breathing Guide button */}
                  <button
                    type="button"
                    onClick={() => setIsBreathingOpen(true)}
                    title="Box Breathing Guide (Press B)"
                    className={`hidden md:flex p-2 min-w-[36px] min-h-[36px] items-center justify-center rounded-full border transition-all cursor-pointer ${currentTheme.iconButton}`}
                  >
                    <Wind className="w-4 h-4" aria-hidden="true" />
                  </button>

                  {/* Streak & Analytics button (Desktop) */}
                  <button
                    type="button"
                    onClick={() => setIsAnalyticsOpen(true)}
                    title="Focus Insights & Heatmap"
                    className={`hidden sm:flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] rounded-full border transition-all text-xs font-medium cursor-pointer ${currentTheme.iconButton}`}
                  >
                    <Flame className="w-3.5 h-3.5 text-orange-500" aria-hidden="true" />
                    <span className="font-mono text-xs">{stats.currentStreak || 0}d</span>
                  </button>
                </>
              )}

              {/* Light / Dark Mode Quick Toggle */}
              <button
                type="button"
                onClick={handleToggleColorMode}
                aria-label={currentTheme.isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
                title={currentTheme.isLight ? 'Chuyển sang giao diện tối (Press L)' : 'Chuyển sang giao diện sáng (Press L)'}
                className={`p-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full border transition-all cursor-pointer ${currentTheme.iconButton}`}
              >
                {currentTheme.isLight ? (
                  <Moon className="w-4 h-4 text-indigo-600" aria-hidden="true" />
                ) : (
                  <Sun className="w-4 h-4 text-amber-300" aria-hidden="true" />
                )}
              </button>

              {/* Settings button */}
              <button
                type="button"
                onClick={() => setIsSettingsOpen(true)}
                aria-label="Settings & Presets"
                title="Settings & Presets"
                className={`p-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full border transition-all cursor-pointer ${currentTheme.iconButton}`}
              >
                <Settings2 className="w-4 h-4" aria-hidden="true" />
              </button>

              {/* Zen Fullscreen Toggle (ZenFocus only) */}
              {!isZenAi && (
                <button
                  type="button"
                  onClick={() => setIsZenMode(true)}
                  aria-label="Zen Mode"
                  title="Zen Mode (Press F)"
                  className={`p-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full border transition-all cursor-pointer ${currentTheme.iconButton}`}
                >
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* App-Specific Navigation Bar + Right Dual-App Switch Button */}
          <div className="flex items-center justify-between gap-2 pt-1">
            {isZenAi ? (
              <nav
                aria-label="ZenAI Menu"
                className={`inline-flex items-center gap-1 p-1 rounded-full border overflow-x-auto min-w-0 max-w-full ${currentTheme.controlBg}`}
              >
                <button
                  type="button"
                  aria-current={aiTab === 'lessons' ? 'page' : undefined}
                  onClick={() => handleSelectAiTab('lessons')}
                  className={`flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer whitespace-nowrap flex-shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    aiTab === 'lessons' ? currentTheme.pillActive : currentTheme.pillInactive
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Lộ trình & Bài học</span>
                </button>

                <button
                  type="button"
                  aria-current={aiTab === 'studio' ? 'page' : undefined}
                  onClick={() => handleSelectAiTab('studio')}
                  className={`flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer whitespace-nowrap flex-shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    aiTab === 'studio' ? currentTheme.pillActive : currentTheme.pillInactive
                  }`}
                >
                  <Wand2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Xưởng Prompt</span>
                </button>

                <button
                  type="button"
                  aria-current={aiTab === 'templates' ? 'page' : undefined}
                  onClick={() => handleSelectAiTab('templates')}
                  className={`flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer whitespace-nowrap flex-shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    aiTab === 'templates' ? currentTheme.pillActive : currentTheme.pillInactive
                  }`}
                >
                  <Library className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Thư viện Mẫu</span>
                </button>

                <button
                  type="button"
                  aria-current={aiTab === 'practice' ? 'page' : undefined}
                  onClick={() => handleSelectAiTab('practice')}
                  className={`flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer whitespace-nowrap flex-shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    aiTab === 'practice' ? currentTheme.pillActive : currentTheme.pillInactive
                  }`}
                >
                  <Award className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Luyện tập & Quiz</span>
                </button>
              </nav>
            ) : (
              <nav
                aria-label="ZenFocus Menu"
                className={`inline-flex items-center gap-1 p-1 rounded-full border overflow-x-auto min-w-0 max-w-full ${currentTheme.controlBg}`}
              >
                <button
                  type="button"
                  aria-current={activeMenu === 'pomodoro' ? 'page' : undefined}
                  onClick={() => handleSelectMenu('pomodoro')}
                  className={`flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer whitespace-nowrap flex-shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    activeMenu === 'pomodoro' ? currentTheme.pillActive : currentTheme.pillInactive
                  }`}
                >
                  <Timer className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pomodoro</span>
                  {activeMenu !== 'pomodoro' && (timer.isRunning || timer.isOvertime) && (
                    <span className={`ml-0.5 px-1.5 py-0.2 rounded-full font-mono text-[10px] ${currentTheme.amberBadge} border`}>
                      {timer.formattedTime}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  aria-current={activeMenu === 'finance' ? 'page' : undefined}
                  onClick={() => handleSelectMenu('finance')}
                  className={`flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer whitespace-nowrap flex-shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    activeMenu === 'finance' ? currentTheme.pillActive : currentTheme.pillInactive
                  }`}
                >
                  <Wallet className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Quản lý tài chính</span>
                </button>

                <button
                  type="button"
                  aria-current={activeMenu === 'knowledge' ? 'page' : undefined}
                  onClick={() => handleSelectMenu('knowledge')}
                  className={`flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer whitespace-nowrap flex-shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    activeMenu === 'knowledge' ? currentTheme.pillActive : currentTheme.pillInactive
                  }`}
                >
                  <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Kiến thức tài chính</span>
                </button>
              </nav>
            )}

            {/* Top-Right Dual-App Switch Button */}
            <div className="flex items-center gap-2.5 flex-shrink-0">
              <span className={`hidden lg:inline text-[11px] whitespace-nowrap ${currentTheme.textFaint}`}>
                Nhấn <kbd className={`px-1.5 py-0.5 rounded font-mono text-[10px] ${currentTheme.kbdClass}`}>G</kbd> chuyển mục
              </span>

              <button
                type="button"
                onClick={handleToggleApp}
                title={
                  isZenAi
                    ? 'Quay lại ứng dụng ZenFocus (Phím A)'
                    : 'Chuyển sang phần mềm học AI ZenAI (Phím A)'
                }
                className={`flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 min-h-[36px] rounded-full text-xs font-medium border transition-all cursor-pointer whitespace-nowrap shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 ${currentTheme.buttonSecondary}`}
              >
                {isZenAi ? (
                  <>
                    <Sparkles
                      className="w-3.5 h-3.5 flex-shrink-0"
                      style={{ color: currentTheme.accentColor }}
                      aria-hidden="true"
                    />
                    <span>Về ZenFocus</span>
                    {(timer.isRunning || timer.isOvertime) && (
                      <span className={`px-1.5 py-0.2 rounded-full font-mono text-[10px] ${currentTheme.amberBadge} border`}>
                        {timer.formattedTime}
                      </span>
                    )}
                  </>
                ) : (
                  <>
                    <Bot
                      className="w-3.5 h-3.5 flex-shrink-0"
                      style={{ color: currentTheme.accentColor }}
                      aria-hidden="true"
                    />
                    <span>ZenAI</span>
                    <ArrowLeftRight className={`w-3 h-3 opacity-65 ${currentTheme.textMuted}`} aria-hidden="true" />
                  </>
                )}
                <kbd className={`hidden sm:inline-block ml-0.5 px-1.5 py-0.2 rounded font-mono text-[10px] opacity-80 ${currentTheme.kbdClass}`}>
                  A
                </kbd>
              </button>
            </div>
          </div>

          {/* Secondary Mobile Quick Toolbar (ZenFocus Pomodoro only) */}
          {!isZenAi && activeMenu === 'pomodoro' && (
            <div className="grid grid-cols-4 md:hidden gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => setIsMixerOpen(true)}
                className={`flex flex-col items-center justify-center gap-0.5 px-1 py-1.5 rounded-xl border text-[10px] whitespace-nowrap cursor-pointer transition-all ${currentTheme.iconButton}`}
              >
                <Volume2 className={`w-3.5 h-3.5 ${currentTheme.isLight ? 'text-emerald-600' : 'text-emerald-400'} flex-shrink-0`} aria-hidden="true" />
                <span>Âm thanh</span>
              </button>
              <button
                type="button"
                onClick={() => setIsBreathingOpen(true)}
                className={`flex flex-col items-center justify-center gap-0.5 px-1 py-1.5 rounded-xl border text-[10px] whitespace-nowrap cursor-pointer transition-all ${currentTheme.iconButton}`}
              >
                <Wind className={`w-3.5 h-3.5 ${currentTheme.isLight ? 'text-sky-600' : 'text-sky-400'} flex-shrink-0`} aria-hidden="true" />
                <span>Hơi thở</span>
              </button>
              <button
                type="button"
                onClick={() => setIsKnowledgeLogOpen(true)}
                className={`flex flex-col items-center justify-center gap-0.5 px-1 py-1.5 rounded-xl border text-[10px] whitespace-nowrap cursor-pointer transition-all ${currentTheme.iconButton}`}
              >
                <BookOpen className={`w-3.5 h-3.5 ${currentTheme.amberText} flex-shrink-0`} aria-hidden="true" />
                <span>Nhật ký ({knowledgeLogs.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setIsAnalyticsOpen(true)}
                className={`flex flex-col items-center justify-center gap-0.5 px-1 py-1.5 rounded-xl border text-[10px] whitespace-nowrap cursor-pointer transition-all ${currentTheme.iconButton}`}
              >
                <Flame className="w-3.5 h-3.5 text-orange-500 flex-shrink-0" aria-hidden="true" />
                <span>Thống kê ({stats.currentStreak || 0}d)</span>
              </button>
            </div>
          )}
        </header>
      )}

      {/* ZEN MODE EXIT BUTTON */}
      {isZenMode && !isZenAi && (
        <div className="fixed top-6 right-6 z-50">
          <button
            type="button"
            onClick={() => setIsZenMode(false)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full border backdrop-blur-md text-xs transition-all cursor-pointer shadow-lg ${currentTheme.zenExitBtn}`}
            title="Exit Zen Mode (Esc or F)"
          >
            <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Exit Zen</span>
          </button>
        </div>
      )}

      {/* MAIN WORKSPACE CONTENT */}
      {isZenAi ? (
        <main className="relative z-10 w-full max-w-5xl mx-auto flex-1 my-3 sm:my-5">
          <AiLearningView
            activeTab={aiTab}
            onSelectTab={handleSelectAiTab}
            aiState={aiLearningState}
            onUpdateAiState={handleUpdateAiLearningState}
            theme={currentTheme}
            settings={settings}
          />
        </main>
      ) : activeMenu === 'finance' && !isZenMode ? (
        <main className="relative z-10 w-full max-w-5xl mx-auto flex-1 my-3 sm:my-5">
          <FinanceManagerView
            transactions={financeTransactions}
            budget={financeBudget}
            onAddTransaction={handleAddFinanceTransaction}
            onDeleteTransaction={handleDeleteFinanceTransaction}
            onUpdateBudget={handleUpdateFinanceBudget}
            theme={currentTheme}
            settings={settings}
          />
        </main>
      ) : activeMenu === 'knowledge' && !isZenMode ? (
        <main className="relative z-10 w-full max-w-5xl mx-auto flex-1 my-3 sm:my-5">
          <FinancialKnowledgeView
            knowledgeState={financeKnowledgeState}
            onUpdateKnowledgeState={handleUpdateFinanceKnowledgeState}
            theme={currentTheme}
            settings={settings}
          />
        </main>
      ) : (
        <main
          className={`relative z-10 w-full mx-auto flex-1 my-2 sm:my-4 ${
            isZenMode
              ? 'max-w-4xl flex flex-col items-center justify-center'
              : 'max-w-5xl flex flex-col items-center justify-center lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center'
          }`}
        >
          {/* Left Column: Core Breathing Timer */}
          <div className={isZenMode ? 'w-full flex justify-center' : 'w-full lg:col-span-7 flex flex-col items-center justify-center'}>
            <BreathingTimerRing
              timer={timer}
              theme={currentTheme}
              settings={settings}
              activeTask={activeTask}
            />
          </div>

          {/* Right Column: Tasks & Mindful Scratchpad Dual Tab Card */}
          {!isZenMode && (
            <div className="w-full lg:col-span-5 mt-5 lg:mt-0">
              <ZenTaskAndNotesCard
                tasks={tasks}
                activeTaskId={activeTaskId}
                onSetActiveTask={handleSetActiveTask}
                onAddTask={handleAddTask}
                onToggleTask={handleToggleTask}
                onDeleteTask={handleDeleteTask}
                onClearCompleted={handleClearCompleted}
                onTriggerFeynman={() => setIsFeynmanOpen(true)}
                theme={currentTheme}
                settings={settings}
              />
            </div>
          )}
        </main>
      )}

      {/* FOOTER */}
      {!isZenMode && (
        <footer className={`relative z-10 w-full max-w-5xl mx-auto pt-3 sm:pt-4 border-t ${currentTheme.borderFaint} flex flex-col sm:flex-row items-center justify-between text-xs ${currentTheme.textMuted} gap-2`}>
          <div
            onClick={rotateQuote}
            className={`italic font-serif cursor-pointer transition-colors text-center sm:text-left select-none text-[11px] sm:text-xs ${
              currentTheme.isLight ? 'hover:text-slate-900' : 'hover:text-white/80'
            }`}
            title={isZenAi ? 'Bấm để xem nguyên tắc dùng AI khác' : 'Click for another mindful thought'}
          >
            "{activeQuotes[quoteIndex % activeQuotes.length]}"
          </div>

          <div className="flex items-center gap-2 sm:gap-3 text-[11px]">
            <span className="hidden sm:inline">
              {isZenAi ? (
                <>
                  Nhấn <kbd className={`px-1.5 py-0.5 rounded font-mono text-[10px] ${currentTheme.kbdClass}`}>A</kbd> về ZenFocus
                </>
              ) : activeMenu !== 'pomodoro' ? (
                <>
                  Press <kbd className={`px-1.5 py-0.5 rounded font-mono text-[10px] ${currentTheme.kbdClass}`}>G</kbd> to switch menu
                </>
              ) : (
                <>
                  Press <kbd className={`px-1.5 py-0.5 rounded font-mono text-[10px] ${currentTheme.kbdClass}`}>Space</kbd> to Begin
                </>
              )}
            </span>
            <span className="hidden sm:inline">•</span>
            <span>100% Offline & Private</span>
          </div>
        </footer>
      )}

      {/* MODALS */}
      <FocusAnalyticsModal
        isOpen={isAnalyticsOpen}
        onClose={() => setIsAnalyticsOpen(false)}
        stats={stats}
        theme={currentTheme}
        onDataImported={() => {
          setSettings(storageService.loadSettings());
          setTasks(storageService.loadTasks());
          setStats(storageService.loadStats());
          setKnowledgeLogs(storageService.loadKnowledgeLogs());
          setFinanceTransactions(storageService.loadFinanceTransactions());
          setFinanceBudget(storageService.loadFinanceBudget());
          setFinanceKnowledgeState(storageService.loadFinanceKnowledgeState());
          setAiLearningState(storageService.loadAiLearningState());
        }}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
        theme={currentTheme}
      />

      <MultiTrackSoundMixerModal
        isOpen={isMixerOpen}
        onClose={() => setIsMixerOpen(false)}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
        theme={currentTheme}
      />

      <MindfulBreathingModal
        isOpen={isBreathingOpen}
        onClose={() => setIsBreathingOpen(false)}
        theme={currentTheme}
      />

      <FeynmanReflectionModal
        isOpen={isFeynmanOpen}
        onClose={() => setIsFeynmanOpen(false)}
        activeTask={activeTask}
        onSaved={() => {
          setKnowledgeLogs(storageService.loadKnowledgeLogs());
        }}
        theme={currentTheme}
      />

      <KnowledgeLogModal
        isOpen={isKnowledgeLogOpen}
        onClose={() => setIsKnowledgeLogOpen(false)}
        knowledgeLogs={knowledgeLogs}
        onUpdateLogs={(updated) => setKnowledgeLogs(updated)}
        theme={currentTheme}
      />

      <ZenMusicPlayerModal
        isOpen={isMusicOpen}
        onClose={() => setIsMusicOpen(false)}
        theme={currentTheme}
      />
    </div>
  );
}
