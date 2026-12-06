import { describe, it, expect } from 'vitest';
import { THEMES, LIGHT_THEMES, getTheme, AMBIENT_SOUNDS, TIMER_MODES } from './themes';

describe('Themes and Constants configuration', () => {
  it('should include all 4 calm aesthetic dark themes', () => {
    expect(THEMES).toHaveProperty('matcha');
    expect(THEMES).toHaveProperty('oat');
    expect(THEMES).toHaveProperty('indigo');
    expect(THEMES).toHaveProperty('rose');

    Object.values(THEMES).forEach((theme) => {
      expect(theme.accentColor).toBeDefined();
      expect(theme.bgClass).toBeDefined();
      expect(theme.ringProgress).toBeDefined();
      expect(theme.isLight).toBe(false);
    });
  });

  it('should include all 4 matching calm light themes and resolve via getTheme', () => {
    expect(LIGHT_THEMES).toHaveProperty('matcha');
    expect(LIGHT_THEMES).toHaveProperty('oat');
    expect(LIGHT_THEMES).toHaveProperty('indigo');
    expect(LIGHT_THEMES).toHaveProperty('rose');

    Object.values(LIGHT_THEMES).forEach((theme) => {
      expect(theme.accentColor).toBeDefined();
      expect(theme.bgClass).toBeDefined();
      expect(theme.ringProgress).toBeDefined();
      expect(theme.isLight).toBe(true);
    });

    expect(getTheme('matcha', 'light').isLight).toBe(true);
    expect(getTheme('matcha', 'dark').isLight).toBe(false);
    expect(getTheme('unknown', 'light').id).toBe('matcha');
  });

  it('should define all procedural ambient soundscapes', () => {
    const soundIds = AMBIENT_SOUNDS.map(s => s.id);
    expect(soundIds).toContain('none');
    expect(soundIds).toContain('rain');
    expect(soundIds).toContain('ocean');
    expect(soundIds).toContain('forest');
    expect(soundIds).toContain('campfire');
    expect(soundIds).toContain('white_noise');
  });

  it('should define all standard Pomodoro timer modes', () => {
    expect(TIMER_MODES).toHaveProperty('focus');
    expect(TIMER_MODES).toHaveProperty('shortBreak');
    expect(TIMER_MODES).toHaveProperty('longBreak');
  });
});
