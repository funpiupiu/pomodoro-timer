/**
 * ZenFocus 2.0 Storage & State Persistence Service
 * Local-First architecture: 100% private and persistent in browser LocalStorage
 */

const STORAGE_KEYS = {
  SETTINGS: 'zen_pomodoro_settings',
  TASKS: 'zen_pomodoro_tasks',
  STATS: 'zen_pomodoro_stats',
  ACTIVE_TASK_ID: 'zen_pomodoro_active_task_id',
  KNOWLEDGE_LOGS: 'zen_pomodoro_knowledge_logs',
  SCRATCHPAD: 'zen_pomodoro_scratchpad',
  FINANCE_TRANSACTIONS: 'zen_pomodoro_finance_transactions',
  FINANCE_BUDGET: 'zen_pomodoro_finance_budget',
  FINANCE_KNOWLEDGE_STATE: 'zen_pomodoro_finance_knowledge_state',
  AI_LEARNING_STATE: 'zen_pomodoro_ai_learning_state',
};

export const DEFAULT_SETTINGS = {
  focusDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  longBreakInterval: 4,
  autoStartBreaks: false,
  autoStartPomodoros: false,
  flowMode: true,
  activePreset: 'classic',
  feynmanPromptEnabled: true,
  theme: 'matcha',
  colorMode: 'dark',
  ambientSound: 'none',
  ambientVolume: 0.45,
  mixerTracks: {
    rain: 0,
    ocean: 0,
    forest: 0,
    campfire: 0,
    white_noise: 0,
  },
  binauralMode: 'none',
  binauralVolume: 0.3,
  soundEffects: true,
  notifications: false,
};

export const DEFAULT_STATS = {
  totalFocusMinutes: 0,
  totalSessionsCompleted: 0,
  dailyHistory: {},
  tagBreakdown: {},
  currentStreak: 0,
  lastActiveDate: null,
};

export const TASK_TAGS = [
  { id: '#code', label: '#Code', color: '#818cf8' },
  { id: '#study', label: '#Study', color: '#34d399' },
  { id: '#write', label: '#Write', color: '#fbbf24' },
  { id: '#design', label: '#Design', color: '#f472b6' },
  { id: '#life', label: '#Life', color: '#38bdf8' },
];

export const storageService = {
  // Settings
  loadSettings() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return data ? { ...DEFAULT_SETTINGS, ...JSON.parse(data) } : DEFAULT_SETTINGS;
    } catch (e) {
      console.warn('Failed to load settings', e);
      return DEFAULT_SETTINGS;
    }
  },

  saveSettings(settings) {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch (e) {
      console.warn('Failed to save settings', e);
    }
  },

  // Tasks
  loadTasks() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.TASKS);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.warn('Failed to load tasks', e);
    }
    return [
      {
        id: '1',
        title: 'Deep Work: Read research paper or write code',
        tag: '#code',
        estimatedPomodoros: 3,
        completedPomodoros: 1,
        isCompleted: false,
        createdAt: new Date().toISOString(),
      },
      {
        id: '2',
        title: 'Mindful review & clean workspace desk',
        tag: '#life',
        estimatedPomodoros: 1,
        completedPomodoros: 0,
        isCompleted: false,
        createdAt: new Date().toISOString(),
      },
    ];
  },

  saveTasks(tasks) {
    try {
      localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
    } catch (e) {
      console.warn('Failed to save tasks', e);
    }
  },

  // Active Task
  loadActiveTaskId() {
    try {
      return localStorage.getItem(STORAGE_KEYS.ACTIVE_TASK_ID) || '1';
    } catch (e) {
      return null;
    }
  },

  saveActiveTaskId(id) {
    try {
      if (id) {
        localStorage.setItem(STORAGE_KEYS.ACTIVE_TASK_ID, id);
      } else {
        localStorage.removeItem(STORAGE_KEYS.ACTIVE_TASK_ID);
      }
    } catch (e) {}
  },

  // Scratchpad
  loadScratchpads() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SCRATCHPAD);
      return data ? JSON.parse(data) : {};
    } catch (e) {
      return {};
    }
  },

  loadScratchpad(taskId = 'general') {
    const pads = this.loadScratchpads();
    return pads[taskId] || '';
  },

  saveScratchpad(taskId = 'general', content) {
    try {
      const pads = this.loadScratchpads();
      pads[taskId] = content;
      localStorage.setItem(STORAGE_KEYS.SCRATCHPAD, JSON.stringify(pads));
    } catch (e) {}
  },

  // Knowledge Logs (Feynman Reflections)
  loadKnowledgeLogs() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.KNOWLEDGE_LOGS);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.warn('Failed to load knowledge logs', e);
    }
    return [
      {
        id: 'demo-log-1',
        taskTitle: 'Master Web Audio DSP filters',
        tag: '#code',
        simpleExplanation: 'Digital filters are like kitchen strainers for sound frequencies: lowpass lets deep bass through, highpass lets crisp highs pass.',
        keyTakeaway: 'Using BiquadFilterNode with LFO modulation creates organic ocean wave motion effortlessly without audio files.',
        nextObstacle: 'Explore stereo panning phase shifts for 3D spatial audio.',
        createdAt: new Date().toISOString(),
      },
    ];
  },

  saveKnowledgeLogs(logs) {
    try {
      localStorage.setItem(STORAGE_KEYS.KNOWLEDGE_LOGS, JSON.stringify(logs));
    } catch (e) {
      console.warn('Failed to save knowledge logs', e);
    }
  },

  addKnowledgeLog(entry) {
    const logs = this.loadKnowledgeLogs();
    const updated = [entry, ...logs];
    this.saveKnowledgeLogs(updated);
    return updated;
  },

  deleteKnowledgeLog(id) {
    const logs = this.loadKnowledgeLogs();
    const updated = logs.filter(l => l.id !== id);
    this.saveKnowledgeLogs(updated);
    return updated;
  },

  // Export Knowledge Journal to Markdown
  exportKnowledgeAsMarkdown() {
    const logs = this.loadKnowledgeLogs();
    const today = new Date().toISOString().split('T')[0];

    let md = `# 🌿 ZenFocus Knowledge Journal\n\n`;
    md += `*Exported on: ${today} · Mindful Deep Work & Feynman Synthesis*\n\n`;
    md += `---\n\n`;

    if (logs.length === 0) {
      md += `*No reflection entries recorded yet.*\n`;
      return md;
    }

    logs.forEach((log) => {
      const dateStr = log.createdAt ? new Date(log.createdAt).toLocaleString() : today;
      md += `## 📌 ${log.taskTitle || 'Untitled Focus Session'} \`${log.tag || '#general'}\`\n`;
      md += `*Captured on ${dateStr}*\n\n`;

      if (log.simpleExplanation) {
        md += `### 💡 Simple Explanation (For a Beginner)\n${log.simpleExplanation}\n\n`;
      }
      if (log.keyTakeaway) {
        md += `### 🔑 Key Takeaway & Breakthrough\n${log.keyTakeaway}\n\n`;
      }
      if (log.nextObstacle) {
        md += `### 🚧 Next Obstacle to Solve\n${log.nextObstacle}\n\n`;
      }
      md += `---\n\n`;
    });

    return md;
  },

  // Statistics
  loadStats() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.STATS);
      return data ? { ...DEFAULT_STATS, ...JSON.parse(data) } : DEFAULT_STATS;
    } catch (e) {
      return DEFAULT_STATS;
    }
  },

  saveStats(stats) {
    try {
      localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats));
    } catch (e) {}
  },

  recordCompletedSession(durationMinutes, tag = '#code') {
    const stats = this.loadStats();
    const today = new Date().toISOString().split('T')[0];
    
    stats.totalFocusMinutes = (stats.totalFocusMinutes || 0) + durationMinutes;
    stats.totalSessionsCompleted = (stats.totalSessionsCompleted || 0) + 1;

    if (!stats.dailyHistory) stats.dailyHistory = {};
    if (!stats.dailyHistory[today]) {
      stats.dailyHistory[today] = { minutes: 0, sessions: 0, tags: {} };
    }
    stats.dailyHistory[today].minutes += durationMinutes;
    stats.dailyHistory[today].sessions += 1;
    if (!stats.dailyHistory[today].tags) stats.dailyHistory[today].tags = {};
    stats.dailyHistory[today].tags[tag] = (stats.dailyHistory[today].tags[tag] || 0) + durationMinutes;

    if (!stats.tagBreakdown) stats.tagBreakdown = {};
    stats.tagBreakdown[tag] = (stats.tagBreakdown[tag] || 0) + durationMinutes;

    if (!stats.lastActiveDate) {
      stats.currentStreak = 1;
    } else if (stats.lastActiveDate !== today) {
      const lastDate = new Date(stats.lastActiveDate);
      const currDate = new Date(today);
      const diffDays = Math.round((currDate - lastDate) / (1000 * 60 * 60 * 24));
      
      if (diffDays === 1) {
        stats.currentStreak = (stats.currentStreak || 0) + 1;
      } else if (diffDays > 1) {
        stats.currentStreak = 1;
      }
    }
    stats.lastActiveDate = today;

    this.saveStats(stats);
    return stats;
  },

  // Personal Finance (Transactions & Monthly Budget)
  loadFinanceTransactions() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.FINANCE_TRANSACTIONS);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.warn('Failed to load finance transactions', e);
    }
    const now = new Date();
    const ym = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const todayDay = String(Math.min(now.getDate(), 28)).padStart(2, '0');
    const day1 = '01';
    const day2 = String(Math.max(1, Math.min(now.getDate() - 1, 28))).padStart(2, '0');

    return [
      {
        id: 'fin-demo-1',
        type: 'income',
        category: 'salary',
        amount: 18000000,
        date: `${ym}-${day1}`,
        note: 'Lương tháng này',
        createdAt: now.toISOString(),
      },
      {
        id: 'fin-demo-2',
        type: 'expense',
        category: 'bills',
        amount: 4500000,
        date: `${ym}-${day1}`,
        note: 'Tiền nhà & điện nước',
        createdAt: now.toISOString(),
      },
      {
        id: 'fin-demo-3',
        type: 'expense',
        category: 'food',
        amount: 120000,
        date: `${ym}-${day2}`,
        note: 'Cơm trưa & cà phê làm việc',
        createdAt: now.toISOString(),
      },
      {
        id: 'fin-demo-4',
        type: 'expense',
        category: 'education',
        amount: 350000,
        date: `${ym}-${todayDay}`,
        note: 'Mua sách chuyên môn',
        createdAt: now.toISOString(),
      },
    ];
  },

  saveFinanceTransactions(transactions) {
    try {
      localStorage.setItem(STORAGE_KEYS.FINANCE_TRANSACTIONS, JSON.stringify(transactions));
    } catch (e) {
      console.warn('Failed to save finance transactions', e);
    }
  },

  addFinanceTransaction(transaction) {
    const list = this.loadFinanceTransactions();
    const updated = [transaction, ...list];
    this.saveFinanceTransactions(updated);
    return updated;
  },

  deleteFinanceTransaction(id) {
    const list = this.loadFinanceTransactions();
    const updated = list.filter((tx) => tx.id !== id);
    this.saveFinanceTransactions(updated);
    return updated;
  },

  loadFinanceBudget() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.FINANCE_BUDGET);
      if (data) {
        return { monthlyLimit: 10000000, ...JSON.parse(data) };
      }
    } catch (e) {
      console.warn('Failed to load finance budget', e);
    }
    return { monthlyLimit: 10000000 };
  },

  saveFinanceBudget(budget) {
    try {
      localStorage.setItem(STORAGE_KEYS.FINANCE_BUDGET, JSON.stringify(budget));
    } catch (e) {
      console.warn('Failed to save finance budget', e);
    }
  },

  // Financial Knowledge Progress, Bookmarks & Custom Notes
  loadFinanceKnowledgeState() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.FINANCE_KNOWLEDGE_STATE);
      if (data) {
        const parsed = JSON.parse(data);
        return {
          completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
          bookmarkedIds: Array.isArray(parsed.bookmarkedIds) ? parsed.bookmarkedIds : [],
          customNotes: Array.isArray(parsed.customNotes) ? parsed.customNotes : [],
        };
      }
    } catch (e) {
      console.warn('Failed to load finance knowledge state', e);
    }
    return {
      completedIds: [],
      bookmarkedIds: ['rule-50-30-20', 'compound-interest-rule-72'],
      customNotes: [
        {
          id: 'fn-note-demo-1',
          title: 'Quy tắc chờ 72 giờ của mình',
          content: 'Mọi khoản mua sắm không thiết yếu trên 1 triệu đều đợi 3 ngày trước khi bấm thanh toán.',
          createdAt: new Date().toISOString(),
        },
      ],
    };
  },

  saveFinanceKnowledgeState(state) {
    try {
      localStorage.setItem(STORAGE_KEYS.FINANCE_KNOWLEDGE_STATE, JSON.stringify(state));
    } catch (e) {
      console.warn('Failed to save finance knowledge state', e);
    }
  },

  // AI Learning Progress, Bookmarks, Quiz Results & Personal Prompt Library
  loadAiLearningState() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.AI_LEARNING_STATE);
      if (data) {
        const parsed = JSON.parse(data);
        return {
          completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
          bookmarkedIds: Array.isArray(parsed.bookmarkedIds) ? parsed.bookmarkedIds : [],
          customPrompts: Array.isArray(parsed.customPrompts) ? parsed.customPrompts : [],
          quizResults:
            parsed.quizResults && typeof parsed.quizResults === 'object' ? parsed.quizResults : {},
        };
      }
    } catch (e) {
      console.warn('Failed to load AI learning state', e);
    }
    return {
      completedIds: [],
      bookmarkedIds: ['rctfc-prompt-framework', 'reverse-prompting-interview'],
      customPrompts: [
        {
          id: 'ai-prompt-demo-1',
          title: 'Kiểm chứng trước khi tin',
          content:
            'Nếu có thông tin nào chưa chắc chắn hoặc cần dữ liệu mới, hãy nêu rõ thay vì suy đoán. Trình bày ngắn gọn bằng bảng hoặc checklist.',
          createdAt: new Date().toISOString(),
        },
      ],
      quizResults: {},
    };
  },

  saveAiLearningState(state) {
    try {
      localStorage.setItem(STORAGE_KEYS.AI_LEARNING_STATE, JSON.stringify(state));
    } catch (e) {
      console.warn('Failed to save AI learning state', e);
    }
  },

  exportData() {
    return JSON.stringify({
      version: '2.8',
      exportedAt: new Date().toISOString(),
      settings: this.loadSettings(),
      tasks: this.loadTasks(),
      scratchpads: this.loadScratchpads(),
      knowledgeLogs: this.loadKnowledgeLogs(),
      stats: this.loadStats(),
      financeTransactions: this.loadFinanceTransactions(),
      financeBudget: this.loadFinanceBudget(),
      financeKnowledgeState: this.loadFinanceKnowledgeState(),
      aiLearningState: this.loadAiLearningState(),
    }, null, 2);
  },

  importData(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.settings) this.saveSettings(parsed.settings);
      if (parsed.tasks) this.saveTasks(parsed.tasks);
      if (parsed.scratchpads) {
        localStorage.setItem(STORAGE_KEYS.SCRATCHPAD, JSON.stringify(parsed.scratchpads));
      }
      if (parsed.knowledgeLogs) {
        this.saveKnowledgeLogs(parsed.knowledgeLogs);
      }
      if (parsed.stats) this.saveStats(parsed.stats);
      if (parsed.financeTransactions) {
        this.saveFinanceTransactions(parsed.financeTransactions);
      }
      if (parsed.financeBudget) {
        this.saveFinanceBudget(parsed.financeBudget);
      }
      if (parsed.financeKnowledgeState) {
        this.saveFinanceKnowledgeState(parsed.financeKnowledgeState);
      }
      if (parsed.aiLearningState) {
        this.saveAiLearningState(parsed.aiLearningState);
      }
      return true;
    } catch (e) {
      console.error('Import error', e);
      return false;
    }
  },
};
