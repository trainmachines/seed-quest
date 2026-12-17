import { describe, expect, it } from 'vitest';
import { parseTheme } from './theme';

describe('color scheme', () => {
  it('keeps amber as the default and accepts homebrew', () => {
    expect(parseTheme(null)).toBe('amber');
    expect(parseTheme('')).toBe('amber');
    expect(parseTheme('brown')).toBe('amber');
    expect(parseTheme('homebrew')).toBe('homebrew');
  });
});
