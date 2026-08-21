import { useCallback, useEffect, useState } from 'react';
import { THEMES, THEME_STORAGE_KEY } from '../utils/constants';

const readStoredTheme = () => {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return stored === THEMES.light || stored === THEMES.dark ? stored : null;
  } catch {
    return null;
  }
};

const systemTheme = () =>
  window.matchMedia('(prefers-color-scheme: dark)').matches ? THEMES.dark : THEMES.light;

/**
 * Light/dark theme state, persisted to localStorage and mirrored onto
 * `<html data-theme>`. The initial value is read from the attribute set by the
 * anti-flash script in public/index.html so the first render always matches
 * what is already on screen.
 */
export const useTheme = () => {
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute('data-theme') || readStoredTheme() || systemTheme()
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);

    // Keep the browser chrome (mobile address bar) in step with the page.
    // These two must track --background in styles/variables.css.
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === THEMES.dark ? '#100e0b' : '#f2efe7');
    }

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      /* storage unavailable (private mode) — the in-memory theme still works */
    }
  }, [theme]);

  // Follow the OS preference until the visitor makes an explicit choice.
  useEffect(() => {
    if (readStoredTheme()) return undefined;

    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event) => setTheme(event.matches ? THEMES.dark : THEMES.light);

    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === THEMES.dark ? THEMES.light : THEMES.dark));
  }, []);

  return { theme, toggleTheme, isDark: theme === THEMES.dark };
};

export default useTheme;
