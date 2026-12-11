import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { getStoredThemeMode, setThemeMode, type ThemeMode } from './theme';
import { ThemeContext } from './themeModeContext';

/** Keeps React in sync with the mutable token palette used by inline styles. */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>(getStoredThemeMode);

  useEffect(() => {
    setThemeMode(mode);
  }, [mode]);

  const toggleMode = useCallback(() => {
    setMode((previous) => (previous === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <ThemeContext.Provider value={{ mode, toggleMode }}>
      {children}
    </ThemeContext.Provider>
  );
}
