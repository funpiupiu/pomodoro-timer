import { describe, it, expect } from 'vitest';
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
} from './aiLearning';

describe('ZenAI learning curriculum, safety checks, and practice drills', () => {
  it('should provide complete curated lessons across all 5 AI pillars and 3 learning stages', () => {
    const pillarIds = AI_LEARNING_PILLARS.map((p) => p.id);
    expect(pillarIds).toEqual(['all', 'mindset', 'prompting', 'workflow', 'verification', 'tools']);
    expect(AI_LEARNING_LESSONS.length).toBeGreaterThanOrEqual(12);

    const uniqueIds = new Set();
    AI_LEARNING_LESSONS.forEach((lesson) => {
      expect(uniqueIds.has(lesson.id)).toBe(false);
      uniqueIds.add(lesson.id);
      expect(pillarIds).toContain(lesson.pillar);
      expect(lesson.title).toBeTruthy();
      expect(lesson.framework).toBeTruthy();
      expect(lesson.promptCompare.weak).toBeTruthy();
      expect(lesson.promptCompare.strong).toBeTruthy();
      expect(lesson.checklist.length).toBeGreaterThanOrEqual(2);
      expect(lesson.pitfall).toBeTruthy();
    });

    expect(AI_LEARNING_PATHS).toHaveLength(3);
    AI_LEARNING_PATHS.forEach((stage) => {
      stage.lessonIds.forEach((id) => expect(uniqueIds.has(id)).toBe(true));
    });
  });

  it('should provide non-empty prompt presets and ready templates with structured R-C-T-F-C drafts', () => {
    expect(PROMPT_PRESETS.length).toBeGreaterThanOrEqual(5);
    expect(READY_PROMPT_TEMPLATES.length).toBeGreaterThanOrEqual(8);

    READY_PROMPT_TEMPLATES.forEach((tpl) => {
      expect(tpl.id).toBeTruthy();
      expect(tpl.title).toBeTruthy();
      expect(tpl.prompt.length).toBeGreaterThan(30);
      expect(tpl.draft?.task).toBeTruthy();
      expect(evaluatePromptDraft(tpl.draft).score).toBe(100);
    });
  });

  it('should evaluate empty and complete R-C-T-F-C prompt drafts accurately', () => {
    const emptyEval = evaluatePromptDraft({});
    expect(emptyEval.score).toBe(0);
    expect(emptyEval.passedCount).toBe(0);
    expect(emptyEval.tier).toBe('Cần bổ sung');

    const fullEval = evaluatePromptDraft(PROMPT_PRESETS[0]);
    expect(fullEval.score).toBe(100);
    expect(fullEval.passedCount).toBe(5);
    expect(fullEval.tier).toBe('Sẵn sàng thực chiến');
  });

  it('should build structured markdown prompt omitting empty sections', () => {
    const prompt = buildStructuredPrompt({
      role: 'Senior Frontend Engineer',
      context: '',
      task: 'Review accessibility of the tabs widget.',
      format: 'Bullet list with severity tags.',
      constraints: 'Do not invent unsupported attributes.',
    });

    expect(prompt).toContain('### Vai trò (Role)\nSenior Frontend Engineer');
    expect(prompt).not.toContain('### Bối cảnh (Context)');
    expect(prompt).toContain('### Nhiệm vụ (Task)\nReview accessibility of the tabs widget.');
    expect(prompt).toContain('### Định dạng đầu ra (Format)\nBullet list with severity tags.');
    expect(prompt).toContain('### Ràng buộc & Tiêu chuẩn (Constraints)\nDo not invent unsupported attributes.');
  });

  it('should detect accidental API keys, passwords, real emails, and phone numbers in prompts', () => {
    expect(detectSensitiveInfo('Sử dụng placeholder [API_KEY] và user_a@example.com')).toEqual([]);

    const warnings = detectSensitiveInfo(
      'Kiểm tra giúp sk-live1234567890abcdef, email minh@company.vn và số 0912345678'
    );
    expect(warnings.length).toBe(3);
  });

  it('should provide valid practice scenarios and compute quiz accuracy accurately', () => {
    expect(AI_PRACTICE_SCENARIOS.length).toBeGreaterThanOrEqual(8);
    AI_PRACTICE_SCENARIOS.forEach((s) => {
      expect(s.options.length).toBeGreaterThanOrEqual(3);
      expect(s.correctIndex).toBeGreaterThanOrEqual(0);
      expect(s.correctIndex).toBeLessThan(s.options.length);
      expect(s.explanation).toBeTruthy();
    });

    const stats = calculateQuizStats({
      [AI_PRACTICE_SCENARIOS[0].id]: AI_PRACTICE_SCENARIOS[0].correctIndex,
      [AI_PRACTICE_SCENARIOS[1].id]: (AI_PRACTICE_SCENARIOS[1].correctIndex + 1) % 3,
    });
    expect(stats.total).toBe(AI_PRACTICE_SCENARIOS.length);
    expect(stats.answered).toBe(2);
    expect(stats.correct).toBe(1);
    expect(stats.accuracy).toBe(50);
  });
});
