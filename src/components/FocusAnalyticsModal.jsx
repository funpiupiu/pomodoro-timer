import React, { useRef } from 'react';
import { X, Flame, Clock, Award, BarChart3, Download, Upload } from 'lucide-react';
import { storageService } from '../services/storageService';
import ProductivityHeatmap from './ProductivityHeatmap';

export default function FocusAnalyticsModal({
  isOpen,
  onClose,
  stats,
  theme,
  onDataImported,
}) {
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const totalHours = Math.floor((stats.totalFocusMinutes || 0) / 60);
  const totalRemainingMinutes = (stats.totalFocusMinutes || 0) % 60;

  // Generate last 7 days chart data
  const last7Days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    const dayLabel = d.toLocaleDateString('en-US', { weekday: 'short' });
    const dayData = stats.dailyHistory?.[dateStr] || { minutes: 0, sessions: 0 };
    last7Days.push({
      dateStr,
      dayLabel,
      minutes: dayData.minutes,
      sessions: dayData.sessions,
    });
  }

  const maxMinutesInWeek = Math.max(...last7Days.map(d => d.minutes), 60);

  const handleExport = () => {
    const json = storageService.exportData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `zenfocus_backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result;
      if (typeof content === 'string') {
        const success = storageService.importData(content);
        if (success) {
          alert('Data imported successfully!');
          if (onDataImported) onDataImported();
          onClose();
        } else {
          alert('Invalid backup file format.');
        }
      }
    };
    reader.readAsText(file);
  };

  return (
    <div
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
            <BarChart3 className="w-5 h-5" style={{ color: theme.accentColor }} />
            <h2 className={`text-base font-semibold ${theme.headingText}`}>Focus Insights & Analytics</h2>
          </div>
          <button
            onClick={onClose}
            className={`p-1 rounded-full ${theme.iconMuted} ${theme.hoverBg} transition-colors cursor-pointer`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 3 Metric Summary Cards */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3 my-4 sm:my-5">
          <div className={`p-2.5 sm:p-3.5 rounded-2xl border text-center ${theme.panelBg}`}>
            <div className={`flex items-center justify-center gap-1 text-[10px] sm:text-xs ${theme.textMuted} mb-1`}>
              <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 flex-shrink-0" style={{ color: theme.accentColor }} />
              <span className="truncate">Focused</span>
            </div>
            <div className={`text-sm sm:text-lg font-semibold ${theme.headingText}`}>
              {totalHours > 0 ? `${totalHours}h ` : ''}{totalRemainingMinutes}m
            </div>
          </div>

          <div className={`p-2.5 sm:p-3.5 rounded-2xl border text-center ${theme.panelBg}`}>
            <div className={`flex items-center justify-center gap-1 text-[10px] sm:text-xs ${theme.textMuted} mb-1`}>
              <Award className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${theme.amberText} flex-shrink-0`} />
              <span className="truncate">Sessions</span>
            </div>
            <div className={`text-sm sm:text-lg font-semibold ${theme.headingText}`}>
              {stats.totalSessionsCompleted || 0}
            </div>
          </div>

          <div className={`p-2.5 sm:p-3.5 rounded-2xl border text-center ${theme.panelBg}`}>
            <div className={`flex items-center justify-center gap-1 text-[10px] sm:text-xs ${theme.textMuted} mb-1`}>
              <Flame className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-orange-500 flex-shrink-0" />
              <span className="truncate">Streak</span>
            </div>
            <div className={`text-sm sm:text-lg font-semibold ${theme.headingText}`}>
              {stats.currentStreak || 0}d
            </div>
          </div>
        </div>

        {/* Consistency Heatmap */}
        <ProductivityHeatmap stats={stats} theme={theme} />

        {/* 7-Day Trend Chart */}
        <div className={`p-4 rounded-2xl border my-4 ${theme.panelBg}`}>
          <div className={`text-xs font-medium ${theme.textSecondary} mb-3 flex items-center justify-between`}>
            <span>Last 7 Days Breakdown</span>
            <span className={`text-[10px] ${theme.textFaint}`}>Minutes focused</span>
          </div>

          <div className="flex items-end justify-between h-28 pt-4 px-2 gap-2">
            {last7Days.map((day, idx) => {
              const heightPercent = Math.max(8, Math.round((day.minutes / maxMinutesInWeek) * 100));
              const isToday = idx === 6;
              return (
                <div key={day.dateStr} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                  <div className={`text-[10px] ${theme.textMuted} font-mono`}>
                    {day.minutes > 0 ? `${day.minutes}m` : '-'}
                  </div>
                  <div
                    className="w-full max-w-[28px] rounded-t-lg transition-all duration-500"
                    style={{
                      height: `${heightPercent}%`,
                      backgroundColor: isToday ? theme.accentColor : theme.chartBarInactive,
                      boxShadow: isToday ? `0 0 12px ${theme.glowColor}` : 'none',
                    }}
                  />
                  <span className={`text-[11px] font-medium ${isToday ? theme.headingText : theme.textFaint}`}>
                    {day.dayLabel}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mindful Note */}
        <div className={`p-3 rounded-xl border text-center text-xs italic ${theme.textMuted} font-serif ${theme.panelBg}`}>
          "Consistency is like water carving through stone — gentle, patient, and quietly unstoppable."
        </div>

        {/* Backup & Restore Data */}
        <div className={`flex items-center justify-between pt-4 mt-5 border-t ${theme.borderSubtle} text-xs`}>
          <span className={theme.textMuted}>Local-First Storage</span>
          <div className="flex items-center gap-2">
            <button
              onClick={handleExport}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer ${theme.panelBgHover} ${theme.textSecondary}`}
              title="Export JSON backup"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export</span>
            </button>

            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImportFile}
              accept=".json"
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer ${theme.panelBgHover} ${theme.textSecondary}`}
              title="Import JSON backup"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Import</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
