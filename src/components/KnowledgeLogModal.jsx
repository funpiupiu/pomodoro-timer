import React, { useState, useMemo } from 'react';
import {
  X,
  BookOpen,
  Search,
  Download,
  Trash2,
  Lightbulb,
  Key,
  HelpCircle,
  Calendar,
  Tag,
} from 'lucide-react';
import { storageService, TASK_TAGS } from '../services/storageService';
import { audioService } from '../services/audioService';

export default function KnowledgeLogModal({
  isOpen,
  onClose,
  knowledgeLogs,
  onUpdateLogs,
  theme,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('all');

  if (!isOpen) return null;

  // Filter logs by search query and tag
  const filteredLogs = knowledgeLogs.filter((log) => {
    const matchesTag = selectedTag === 'all' || log.tag === selectedTag;
    const query = searchQuery.toLowerCase().trim();
    if (!query) return matchesTag;

    const matchesSearch =
      (log.taskTitle || '').toLowerCase().includes(query) ||
      (log.simpleExplanation || '').toLowerCase().includes(query) ||
      (log.keyTakeaway || '').toLowerCase().includes(query) ||
      (log.nextObstacle || '').toLowerCase().includes(query);

    return matchesTag && matchesSearch;
  });

  const handleDelete = (id) => {
    audioService.playClick();
    const updated = storageService.deleteKnowledgeLog(id);
    if (onUpdateLogs) onUpdateLogs(updated);
  };

  const handleExportMarkdown = () => {
    audioService.playClick();
    const md = storageService.exportKnowledgeAsMarkdown();
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `zenfocus_knowledge_${new Date().toISOString().split('T')[0]}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 ${theme.modalBackdrop} backdrop-blur-md animate-fade-in`}
      onClick={onClose}
    >
      <div
        className={`w-full max-w-2xl p-5 sm:p-6 rounded-t-3xl sm:rounded-3xl ${theme.modalSurfaceClass || theme.surfaceClass} border ${theme.borderSubtle} shadow-2xl relative max-h-[90vh] sm:max-h-[92vh] flex flex-col pb-safe`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Drag Indicator */}
        <div className={`w-10 h-1 rounded-full ${theme.dragHandle} mx-auto mb-2.5 sm:hidden flex-shrink-0`} />
        {/* Header */}
        <div className={`flex items-center justify-between pb-3 border-b ${theme.borderSubtle} flex-shrink-0`}>
          <div className="flex items-center gap-2">
            <BookOpen className={`w-5 h-5 ${theme.amberText}`} />
            <div>
              <h2 className={`text-base font-semibold ${theme.headingText}`}>Knowledge Log & Syntheses</h2>
              <p className={`text-[11px] ${theme.textMuted}`}>
                {knowledgeLogs.length} total learning reflections captured
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleExportMarkdown}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs transition-all cursor-pointer shadow-sm ${theme.panelBgHover} ${theme.textSecondary}`}
              title="Export all reflections as a clean Markdown (.md) file"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export .md</span>
            </button>
            <button
              onClick={onClose}
              className={`p-1 rounded-full ${theme.iconMuted} ${theme.hoverBg} transition-colors cursor-pointer`}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Filter Bar: Search + Tag pills */}
        <div className="my-3 flex flex-col sm:flex-row items-center gap-2 flex-shrink-0">
          {/* Search box */}
          <div className="relative w-full sm:w-64">
            <Search className={`w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 ${theme.textFaint}`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search concepts or notes..."
              className={`w-full pl-8 pr-3 py-1.5 text-xs rounded-xl border focus:outline-none ${theme.inputBg}`}
            />
          </div>

          {/* Tag filters */}
          <div className="flex items-center gap-1 overflow-x-auto w-full pb-1">
            <button
              onClick={() => setSelectedTag('all')}
              className={`px-2.5 py-1 text-xs rounded-lg transition-all cursor-pointer border ${
                selectedTag === 'all'
                  ? `${theme.selectedCard} ${theme.headingText} font-medium`
                  : `border-transparent ${theme.pillMuted} ${theme.hoverBg}`
              }`}
            >
              All
            </button>
            {TASK_TAGS.map((tag) => (
              <button
                key={tag.id}
                onClick={() => setSelectedTag(tag.id)}
                className={`px-2.5 py-1 text-xs rounded-lg transition-all cursor-pointer border ${
                  selectedTag === tag.id
                    ? `${theme.selectedCard} ${theme.headingText} font-medium`
                    : `border-transparent ${theme.pillMuted} ${theme.hoverBg}`
                }`}
                style={{
                  borderLeft: selectedTag === tag.id ? `3px solid ${tag.color}` : undefined,
                }}
              >
                {tag.label}
              </button>
            ))}
          </div>
        </div>

        {/* Log Entries List */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1 my-2">
          {filteredLogs.length === 0 ? (
            <div className={`py-16 text-center text-xs italic ${theme.textFaint} flex flex-col items-center gap-2`}>
              <BookOpen className="w-8 h-8 opacity-20" />
              <span>No reflection logs matching your criteria.</span>
            </div>
          ) : (
            filteredLogs.map((log) => {
              const tagObj = TASK_TAGS.find((t) => t.id === log.tag) || TASK_TAGS[0];
              const dateStr = log.createdAt
                ? new Date(log.createdAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })
                : 'Recent';

              return (
                <div
                  key={log.id}
                  className={`p-4 rounded-2xl border transition-all group relative ${theme.panelBg} ${theme.borderHover}`}
                >
                  {/* Top line: Task title, tag, date and delete */}
                  <div className={`flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b ${theme.borderFaint}`}>
                    <div className="flex items-center gap-2 min-w-0">
                      <span className={`text-xs font-semibold ${theme.headingText} truncate max-w-[200px] sm:max-w-sm`}>
                        {log.taskTitle || 'Focus Session'}
                      </span>
                      {log.tag && (
                        <span
                          className="text-[10px] px-2 py-0.5 rounded-md font-mono font-medium flex-shrink-0"
                          style={{
                            backgroundColor: `${tagObj.color}20`,
                            color: tagObj.color,
                          }}
                        >
                          {tagObj.label}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className={`text-[10px] ${theme.textFaint} font-mono flex items-center gap-1`}>
                        <Calendar className="w-3 h-3" />
                        <span>{dateStr}</span>
                      </span>
                      <button
                        onClick={() => handleDelete(log.id)}
                        className={`opacity-75 sm:opacity-0 sm:group-hover:opacity-100 p-1.5 ${theme.textMuted} hover:text-rose-500 ${theme.hoverBg} rounded transition-all cursor-pointer`}
                        title="Delete reflection"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="space-y-2 text-xs">
                    {log.simpleExplanation && (
                      <div className="flex items-start gap-2">
                        <Lightbulb className={`w-3.5 h-3.5 ${theme.amberText} flex-shrink-0 mt-0.5`} />
                        <div>
                          <span className={`font-semibold ${theme.headingText} mr-1.5`}>Simplified:</span>
                          <span className={`${theme.textSecondary} leading-relaxed font-sans`}>
                            {log.simpleExplanation}
                          </span>
                        </div>
                      </div>
                    )}

                    {log.keyTakeaway && (
                      <div className="flex items-start gap-2">
                        <Key className={`w-3.5 h-3.5 ${theme.emeraldText} flex-shrink-0 mt-0.5`} />
                        <div>
                          <span className={`font-semibold ${theme.headingText} mr-1.5`}>Key Takeaway:</span>
                          <span className={`${theme.textSecondary} leading-relaxed font-sans`}>
                            {log.keyTakeaway}
                          </span>
                        </div>
                      </div>
                    )}

                    {log.nextObstacle && (
                      <div className="flex items-start gap-2">
                        <HelpCircle className={`w-3.5 h-3.5 ${theme.skyText} flex-shrink-0 mt-0.5`} />
                        <div>
                          <span className={`font-semibold ${theme.headingText} mr-1.5`}>Next Challenge:</span>
                          <span className={`${theme.textSecondary} leading-relaxed font-sans`}>
                            {log.nextObstacle}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
