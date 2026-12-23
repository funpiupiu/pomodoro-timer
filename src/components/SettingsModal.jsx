import React from 'react';
import { X, Settings2, Sliders, Palette, Volume2, Bell, Keyboard, Zap, Sparkles, BookOpen, Music, Sun, Moon } from 'lucide-react';
import { THEMES, LIGHT_THEMES } from '../constants/themes';
import { SESSION_PRESETS } from '../constants/presets';
import { audioService } from '../services/audioService';

export default function SettingsModal({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  theme,
}) {
  if (!isOpen) return null;

  const colorMode = settings.colorMode || 'dark';
  const activePalette = colorMode === 'light' ? LIGHT_THEMES : THEMES;

  const handleChange = (key, value) => {
    if (settings.soundEffects) audioService.playClick();
    onUpdateSettings({ ...settings, [key]: value });
  };

  const handleSelectPreset = (preset) => {
    if (settings.soundEffects) audioService.playClick();
    onUpdateSettings({
      ...settings,
      activePreset: preset.id,
      focusDuration: preset.focus,
      shortBreakDuration: preset.shortBreak,
      longBreakDuration: preset.longBreak,
      longBreakInterval: preset.interval,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className={`fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 ${theme.modalBackdrop} backdrop-blur-md animate-fade-in`}
      onClick={onClose}
    >
      <div
        className={`w-full max-w-lg p-5 sm:p-6 rounded-t-3xl sm:rounded-3xl ${theme.modalSurfaceClass || theme.surfaceClass} border ${theme.borderSubtle} shadow-2xl relative max-h-[88vh] sm:max-h-[90vh] overflow-y-auto pb-safe`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Drag Indicator */}
        <div className={`w-10 h-1 rounded-full ${theme.dragHandle} mx-auto mb-2.5 sm:hidden flex-shrink-0`} />
        {/* Header */}
        <div className={`flex items-center justify-between pb-4 border-b ${theme.borderSubtle}`}>
          <div className="flex items-center gap-2">
            <Settings2 className="w-5 h-5" style={{ color: theme.accentColor }} />
            <h2 className={`text-base font-semibold ${theme.headingText}`}>Mindful Preferences</h2>
          </div>
          <button
            onClick={onClose}
            className={`p-1 rounded-full ${theme.iconMuted} ${theme.hoverBg} transition-colors cursor-pointer`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 1. Session Presets */}
        <div className="my-5">
          <div className={`flex items-center gap-2 text-xs font-semibold uppercase ${theme.textMuted} mb-2.5 tracking-wider`}>
            <Sparkles className={`w-3.5 h-3.5 ${theme.amberText}`} />
            <span>Rhythm Presets</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {SESSION_PRESETS.map((p) => {
              const isSelected = settings.focusDuration === p.focus && settings.shortBreakDuration === p.shortBreak;
              return (
                <button
                  key={p.id}
                  onClick={() => handleSelectPreset(p)}
                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected ? theme.selectedCard : theme.unselectedCard
                  }`}
                >
                  <div className={`text-xs font-medium ${theme.headingText}`}>{p.name}</div>
                  <div className={`text-[10px] ${theme.textMuted}`}>{p.subtitle}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Custom Timer Durations */}
        <div className={`my-5 pt-4 border-t ${theme.borderSubtle}`}>
          <div className={`flex items-center gap-2 text-xs font-semibold uppercase ${theme.textMuted} mb-3 tracking-wider`}>
            <Sliders className="w-3.5 h-3.5" style={{ color: theme.accentColor }} />
            <span>Custom Durations (Minutes)</span>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            <div className={`p-2.5 sm:p-3 rounded-2xl border ${theme.panelBg}`}>
              <label className={`text-[10px] sm:text-[11px] ${theme.textMuted} block mb-1 truncate`}>Focus</label>
              <input
                type="number"
                min="1"
                max="120"
                value={settings.focusDuration}
                onChange={(e) => handleChange('focusDuration', Math.max(1, parseInt(e.target.value) || 25))}
                className={`w-full text-base sm:text-lg font-semibold bg-transparent ${theme.headingText} focus:outline-none`}
              />
            </div>
            <div className={`p-2.5 sm:p-3 rounded-2xl border ${theme.panelBg}`}>
              <label className={`text-[10px] sm:text-[11px] ${theme.textMuted} block mb-1 truncate`}>Short Break</label>
              <input
                type="number"
                min="1"
                max="30"
                value={settings.shortBreakDuration}
                onChange={(e) => handleChange('shortBreakDuration', Math.max(1, parseInt(e.target.value) || 5))}
                className={`w-full text-base sm:text-lg font-semibold bg-transparent ${theme.headingText} focus:outline-none`}
              />
            </div>
            <div className={`p-2.5 sm:p-3 rounded-2xl border ${theme.panelBg}`}>
              <label className={`text-[10px] sm:text-[11px] ${theme.textMuted} block mb-1 truncate`}>Long Break</label>
              <input
                type="number"
                min="1"
                max="60"
                value={settings.longBreakDuration}
                onChange={(e) => handleChange('longBreakDuration', Math.max(1, parseInt(e.target.value) || 15))}
                className={`w-full text-base sm:text-lg font-semibold bg-transparent ${theme.headingText} focus:outline-none`}
              />
            </div>
          </div>
        </div>

        {/* 3. Appearance & Theme Selection */}
        <div className={`my-5 pt-4 border-t ${theme.borderSubtle}`}>
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className={`flex items-center gap-2 text-xs font-semibold uppercase ${theme.textMuted} tracking-wider`}>
              <Palette className="w-3.5 h-3.5" style={{ color: theme.accentColor }} />
              <span>Zen Aesthetic Theme</span>
            </div>

            {/* Dark / Light Mode Segmented Switch */}
            <div className={`flex items-center gap-1 p-0.5 rounded-full border ${theme.controlBgSoft}`}>
              <button
                type="button"
                onClick={() => handleChange('colorMode', 'dark')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                  colorMode === 'dark' ? theme.pillActive : theme.pillMuted
                }`}
              >
                <Moon className="w-3 h-3" />
                <span>Dark</span>
              </button>
              <button
                type="button"
                onClick={() => handleChange('colorMode', 'light')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                  colorMode === 'light' ? theme.pillActive : theme.pillMuted
                }`}
              >
                <Sun className="w-3 h-3" />
                <span>Light</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {Object.values(activePalette).map((thm) => {
              const isSelected = settings.theme === thm.id;
              return (
                <button
                  key={thm.id}
                  onClick={() => handleChange('theme', thm.id)}
                  className={`flex items-center gap-3 p-3 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                    isSelected ? `${theme.selectedCard} shadow-md` : theme.unselectedCard
                  }`}
                >
                  <div
                    className="w-5 h-5 rounded-full shadow-inner flex-shrink-0 ring-2 ring-black/10"
                    style={{ backgroundColor: thm.accentColor }}
                  />
                  <div className="min-w-0">
                    <div className={`text-xs font-medium ${theme.headingText} truncate`}>{thm.name}</div>
                    <div className={`text-[10px] ${theme.textMuted} truncate`}>{thm.description}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. Automation & Deep Learning Toggles */}
        <div className={`my-5 pt-4 border-t ${theme.borderSubtle} space-y-3.5`}>
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className={`flex items-center gap-1.5 text-xs font-medium ${theme.headingText}`}>
                <BookOpen className={`w-3.5 h-3.5 ${theme.amberText} flex-shrink-0`} />
                <span>Post-Session Feynman Prompt</span>
              </div>
              <div className={`text-[11px] ${theme.textMuted}`}>Show 60s learning synthesis dialog after each focus session</div>
            </div>
            <input
              type="checkbox"
              checked={settings.feynmanPromptEnabled ?? true}
              onChange={(e) => handleChange('feynmanPromptEnabled', e.target.checked)}
              className="w-4 h-4 rounded accent-emerald-600 cursor-pointer flex-shrink-0"
            />
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className={`flex items-center gap-1.5 text-xs font-medium ${theme.headingText}`}>
                <Zap className={`w-3.5 h-3.5 ${theme.amberText} flex-shrink-0`} />
                <span>Flow Mode (Overtime Counting)</span>
              </div>
              <div className={`text-[11px] ${theme.textMuted}`}>Allow timer to keep counting positive when session ends</div>
            </div>
            <input
              type="checkbox"
              checked={settings.flowMode}
              onChange={(e) => handleChange('flowMode', e.target.checked)}
              className="w-4 h-4 rounded accent-emerald-600 cursor-pointer flex-shrink-0"
            />
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className={`text-xs font-medium ${theme.headingText}`}>Auto-start Breaks</div>
              <div className={`text-[11px] ${theme.textMuted}`}>Automatically begin rest when focus ends</div>
            </div>
            <input
              type="checkbox"
              checked={settings.autoStartBreaks}
              onChange={(e) => handleChange('autoStartBreaks', e.target.checked)}
              className="w-4 h-4 rounded accent-emerald-600 cursor-pointer flex-shrink-0"
            />
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className={`text-xs font-medium ${theme.headingText}`}>Auto-start Pomodoros</div>
              <div className={`text-[11px] ${theme.textMuted}`}>Automatically begin next focus when break ends</div>
            </div>
            <input
              type="checkbox"
              checked={settings.autoStartPomodoros}
              onChange={(e) => handleChange('autoStartPomodoros', e.target.checked)}
              className="w-4 h-4 rounded accent-emerald-600 cursor-pointer flex-shrink-0"
            />
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className={`text-xs font-medium ${theme.headingText}`}>Tibetan Bell & Chimes</div>
              <div className={`text-[11px] ${theme.textMuted}`}>Synthesized 432Hz singing bowl sound</div>
            </div>
            <input
              type="checkbox"
              checked={settings.soundEffects}
              onChange={(e) => handleChange('soundEffects', e.target.checked)}
              className="w-4 h-4 rounded accent-emerald-600 cursor-pointer flex-shrink-0"
            />
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className={`text-xs font-medium ${theme.headingText}`}>Browser Notifications</div>
              <div className={`text-[11px] ${theme.textMuted}`}>Alert when tab is minimized or hidden</div>
            </div>
            <input
              type="checkbox"
              checked={settings.notifications}
              onChange={(e) => handleChange('notifications', e.target.checked)}
              className="w-4 h-4 rounded accent-emerald-600 cursor-pointer flex-shrink-0"
            />
          </div>
        </div>

        {/* 5. Shortcuts Guide */}
        <div className={`pt-4 border-t ${theme.borderSubtle}`}>
          <div className={`flex items-center gap-2 text-xs font-semibold uppercase ${theme.textMuted} mb-2.5 tracking-wider`}>
            <Keyboard className="w-3.5 h-3.5" style={{ color: theme.accentColor }} />
            <span>Shortcuts</span>
          </div>
          <div className={`grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs ${theme.textSecondary}`}>
            <div className={`flex items-center justify-between p-2 rounded-xl border ${theme.panelBg}`}>
              <span>Start / Pause</span>
              <kbd className={`px-2 py-0.5 rounded font-mono text-[11px] ${theme.kbdClass}`}>Space</kbd>
            </div>
            <div className={`flex items-center justify-between p-2 rounded-xl border ${theme.panelBg}`}>
              <span>Light / Dark Mode</span>
              <kbd className={`px-2 py-0.5 rounded font-mono text-[11px] ${theme.kbdClass}`}>L</kbd>
            </div>
            <div className={`flex items-center justify-between p-2 rounded-xl border ${theme.panelBg}`}>
              <span>Music Lounge</span>
              <kbd className={`px-2 py-0.5 rounded font-mono text-[11px] ${theme.kbdClass}`}>M</kbd>
            </div>
            <div className={`flex items-center justify-between p-2 rounded-xl border ${theme.panelBg}`}>
              <span>Knowledge Log</span>
              <kbd className={`px-2 py-0.5 rounded font-mono text-[11px] ${theme.kbdClass}`}>K</kbd>
            </div>
            <div className={`flex items-center justify-between p-2 rounded-xl border ${theme.panelBg}`}>
              <span>Breathing Guide</span>
              <kbd className={`px-2 py-0.5 rounded font-mono text-[11px] ${theme.kbdClass}`}>B</kbd>
            </div>
            <div className={`flex items-center justify-between p-2 rounded-xl border ${theme.panelBg}`}>
              <span>Zen Fullscreen</span>
              <kbd className={`px-2 py-0.5 rounded font-mono text-[11px] ${theme.kbdClass}`}>F</kbd>
            </div>
            <div className={`flex items-center justify-between p-2 rounded-xl border ${theme.panelBg}`}>
              <span>Chuyển mục trong app</span>
              <kbd className={`px-2 py-0.5 rounded font-mono text-[11px] ${theme.kbdClass}`}>G</kbd>
            </div>
            <div className={`flex items-center justify-between p-2 rounded-xl border ${theme.panelBg}`}>
              <span>Đổi ZenFocus ⇄ ZenAI</span>
              <kbd className={`px-2 py-0.5 rounded font-mono text-[11px] ${theme.kbdClass}`}>A</kbd>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
