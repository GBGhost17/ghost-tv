import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { getStoredThemeMode, setThemeMode, type ThemeMode } from './theme';
import { ThemeContext } from './themeModeContext';

/** Keeps React in sync with the mutable token palette used by inline styles. */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>(getStoredThemeMode);
  const modeRef = useRef<ThemeMode>(mode);

  // Initial restore (also idempotent when the toggle already applied it).
  useEffect(() => {
    setThemeMode(mode);
  }, [mode]);

  const toggleMode = useCallback(() => {
    const next: ThemeMode = modeRef.current === 'dark' ? 'light' : 'dark';
    modeRef.current = next;
    // Apply the palette BEFORE the state update so the re-rendered tree
    // reads the new colors from theme.colors instead of the previous ones.
    setThemeMode(next);
    setMode(next);
  }, []);

  return (
    <ThemeContext.Provider value={{ mode, toggleMode }}>
      {children}
    </ThemeContext.Provider>
  );
}
