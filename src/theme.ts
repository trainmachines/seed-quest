export const THEMES = ['amber', 'homebrew'] as const;
export type ThemeId = (typeof THEMES)[number];

const KEY = 'seed-quest-theme';

export function parseTheme(value: string | null | undefined): ThemeId {
  return value === 'homebrew' ? 'homebrew' : 'amber';
}

export function readTheme(): ThemeId {
  try {
    return parseTheme(localStorage.getItem(KEY));
  } catch {
    return 'amber';
  }
}

export function applyTheme(theme: ThemeId) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'homebrew' ? '#03150c' : '#1a1410');
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    /* private mode */
  }
}
