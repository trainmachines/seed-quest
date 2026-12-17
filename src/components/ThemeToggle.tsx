import { useState } from 'react';
import { applyTheme, readTheme, type ThemeId } from '../theme';

export function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeId>(() => readTheme());

  function select(next: ThemeId) {
    applyTheme(next);
    setTheme(next);
  }

  return (
    <div className="theme-toggle" role="group" aria-label="Color scheme">
      <span>Color</span>
      <button type="button" className={theme === 'amber' ? 'on' : ''} aria-pressed={theme === 'amber'} onClick={() => select('amber')}>
        <i className="swatch swatch-amber" aria-hidden="true" />
        Amber
      </button>
      <button
        type="button"
        className={theme === 'homebrew' ? 'on' : ''}
        aria-pressed={theme === 'homebrew'}
        onClick={() => select('homebrew')}
      >
        <i className="swatch swatch-homebrew" aria-hidden="true" />
        Homebrew
      </button>
    </div>
  );
}
