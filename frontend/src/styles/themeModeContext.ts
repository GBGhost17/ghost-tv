import { createContext, useContext } from 'react';
import type { ThemeMode } from './theme';

export interface ThemeContextValue {
  mode: ThemeMode;
  toggleMode: () => void;
}

export const ThemeContext = createContext<ThemeContextValue>({
  mode: 'dark',
  toggleMode: () => undefined,
});

/** Current theme mode and a toggle handler for UI controls. */
export function useThemeMode(): ThemeContextValue {
  return useContext(ThemeContext);
}
