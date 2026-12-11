/**
 * Ghost-TV design tokens.
 *
 * Two palettes share the same token keys. Components consume colors through
 * CSS custom properties (`var(--gt-*)`), so switching the active palette on
 * `:root` updates every element instantly without re-rendering or remounting
 * any React tree. The palette object here is the source for those properties.
 */

export type ThemeMode = 'dark' | 'light';

export const darkColors = {
  bgDeep: '#070b14',
  bgPrimary: '#0d1524',
  bgSecondary: '#131e33',
  bgElevated: '#1a2842',
  bgHover: '#1e2f4d',
  bgHoverLight: '#273c5e',

  accent: '#38bdf8',
  accentStrong: '#7dd3fc',
  accentSoft: 'rgba(56, 189, 248, 0.14)',
  accentHover: 'rgba(56, 189, 248, 0.22)',
  accentMuted: 'rgba(56, 189, 248, 0.08)',
  onAccent: '#04121f',

  textPrimary: '#f1f5f9',
  textSecondary: '#a7b6cc',
  textMuted: '#8294ae',
  textDim: '#5f718c',

  overlay: 'rgba(7, 11, 20, 0.8)',
  cardOverlay: 'rgba(4, 10, 22, 0.88)',
  border: '#1f2d47',
  borderLight: '#31445f',

  error: '#fb7185',
  errorSoft: 'rgba(251, 113, 133, 0.14)',
  warning: '#fbbf24',
  success: '#34d399',
  favorite: '#fb7185',
  favoriteSoft: 'rgba(251, 113, 133, 0.14)',
  favoriteText: '#fda4af',
  violet: '#c4b5fd',
  violetSoft: 'rgba(196, 181, 253, 0.14)',
} as const;

/** Light palette: deeper text/accent tones keep contrast on white surfaces. */
export const lightColors = {
  bgDeep: '#eef2f7',
  bgPrimary: '#ffffff',
  bgSecondary: '#f1f5f9',
  bgElevated: '#ffffff',
  bgHover: '#e8eef5',
  bgHoverLight: '#dde7f2',

  accent: '#0369a1',
  accentStrong: '#075985',
  accentSoft: 'rgba(3, 105, 161, 0.12)',
  accentHover: 'rgba(3, 105, 161, 0.2)',
  accentMuted: 'rgba(3, 105, 161, 0.08)',
  onAccent: '#ffffff',

  textPrimary: '#0f172a',
  textSecondary: '#334155',
  textMuted: '#64748b',
  textDim: '#94a3b8',

  overlay: 'rgba(15, 23, 42, 0.55)',
  cardOverlay: 'rgba(255, 255, 255, 0.9)',
  border: '#e2e8f0',
  borderLight: '#cbd5e1',

  error: '#e11d48',
  errorSoft: 'rgba(225, 29, 72, 0.12)',
  warning: '#b45309',
  success: '#047857',
  favorite: '#e11d48',
  favoriteSoft: 'rgba(225, 29, 72, 0.12)',
  favoriteText: '#be123c',
  violet: '#7c3aed',
  violetSoft: 'rgba(124, 58, 237, 0.12)',
} as const;

export type ThemeColors = { [K in keyof typeof darkColors]: string };

let currentMode: ThemeMode = 'dark';

/** Mutable color object consumed by every component; swapped by `setThemeMode`. */
export const theme = {
  colors: { ...darkColors } as ThemeColors,
  spacing: {
    xs: '6px',
    sm: '12px',
    md: '20px',
    lg: '30px',
    xl: '40px',
  } as const,
  radius: {
    sm: '10px',
    md: '14px',
    lg: '18px',
    xl: '22px',
    full: '9999px',
  } as const,
  shadow: {
    sm: '0 2px 10px rgba(2, 6, 23, 0.28)',
    md: '0 10px 26px rgba(2, 6, 23, 0.38)',
    lg: '0 18px 44px rgba(2, 6, 23, 0.5)',
    glow: '0 0 22px rgba(56, 189, 248, 0.18)',
  } as const,
  transition: {
    fast: '0.15s cubic-bezier(0.4, 0, 0.2, 1)',
    normal: '0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    smooth: '0.35s cubic-bezier(0.22, 1, 0.36, 1)',
  } as const,
  sidebar: {
    width: '220px',
  } as const,
  font: {
    family: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  } as const,
};

export type HoverStyle = {
  transform?: string;
  boxShadow?: string;
  borderColor?: string;
  backgroundColor?: string;
  color?: string;
};

/** Shared hover-lift helper used by interactive cards. */
export function hoverLift(isHovered: boolean, intensity: 'sm' | 'md' | 'lg' = 'md'): HoverStyle {
  const lifts = { sm: '-2px', md: '-4px', lg: '-6px' };
  return {
    transform: isHovered ? `translateY(${lifts[intensity]})` : 'translateY(0)',
    boxShadow: isHovered ? theme.shadow.md : 'none',
  };
}

const STORAGE_KEY = 'ghost-tv-theme';

/** Reads the saved mode; falls back to dark when storage is unavailable. */
export function getStoredThemeMode(): ThemeMode {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

/** Mirrors design tokens into CSS custom properties on the document root. */
export function applyThemeVariables(target?: HTMLElement): void {
  const root = target ?? document.documentElement;
  const colors = theme.colors;
  const variables: Record<string, string> = {
    '--gt-bg-deep': colors.bgDeep,
    '--gt-bg-primary': colors.bgPrimary,
    '--gt-bg-secondary': colors.bgSecondary,
    '--gt-bg-elevated': colors.bgElevated,
    '--gt-bg-hover': colors.bgHover,
    '--gt-bg-hover-light': colors.bgHoverLight,
    '--gt-accent': colors.accent,
    '--gt-accent-strong': colors.accentStrong,
    '--gt-accent-soft': colors.accentSoft,
    '--gt-accent-hover': colors.accentHover,
    '--gt-accent-muted': colors.accentMuted,
    '--gt-on-accent': colors.onAccent,
    '--gt-text-primary': colors.textPrimary,
    '--gt-text-secondary': colors.textSecondary,
    '--gt-text-muted': colors.textMuted,
    '--gt-text-dim': colors.textDim,
    '--gt-overlay': colors.overlay,
    '--gt-card-overlay': colors.cardOverlay,
    '--gt-border': colors.border,
    '--gt-border-light': colors.borderLight,
    '--gt-error': colors.error,
    '--gt-error-soft': colors.errorSoft,
    '--gt-warning': colors.warning,
    '--gt-success': colors.success,
    '--gt-favorite': colors.favorite,
    '--gt-favorite-soft': colors.favoriteSoft,
    '--gt-favorite-text': colors.favoriteText,
    '--gt-violet': colors.violet,
    '--gt-violet-soft': colors.violetSoft,
    '--gt-radius-sm': theme.radius.sm,
    '--gt-radius-md': theme.radius.md,
    '--gt-radius-lg': theme.radius.lg,
    '--gt-radius-full': theme.radius.full,
    '--gt-shadow-sm': theme.shadow.sm,
    '--gt-shadow-md': theme.shadow.md,
    '--gt-transition': theme.transition.normal,
    '--gt-font': theme.font.family,
  };

  for (const [name, value] of Object.entries(variables)) {
    root.style.setProperty(name, value);
  }
  root.style.colorScheme = currentMode;
}

/** Applies a palette, updates CSS variables and remembers the choice. */
export function setThemeMode(mode: ThemeMode): void {
  currentMode = mode;
  Object.assign(theme.colors, mode === 'light' ? lightColors : darkColors);
  applyThemeVariables();
  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    /* Storage may be blocked; the mode still applies for this session. */
  }
}

/** Restores the saved mode before the first render to avoid a flash. */
export function initializeTheme(): ThemeMode {
  const mode = getStoredThemeMode();
  setThemeMode(mode);
  return mode;
}
