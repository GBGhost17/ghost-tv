/**
 * Ghost-TV design tokens.
 *
 * This file is the single source of truth for the visual language. Inline
 * styles consume `theme`, while stylesheets consume the same values through
 * CSS custom properties injected by `applyThemeVariables` (see main.tsx).
 * Keeping both layers on one token set prevents colors from drifting apart.
 */

export const theme = {
  colors: {
    /* Background layers: each step is a deliberate, readable step up in lightness. */
    bgDeep: '#070b14',
    bgPrimary: '#0d1524',
    bgSecondary: '#131e33',
    bgElevated: '#1a2842',
    bgHover: '#1e2f4d',
    bgHoverLight: '#273c5e',

    /* Brand accent: a calm sky blue, used sparingly so it never feels harsh. */
    accent: '#38bdf8',
    accentStrong: '#7dd3fc',
    accentSoft: 'rgba(56, 189, 248, 0.14)',
    accentHover: 'rgba(56, 189, 248, 0.22)',
    accentMuted: 'rgba(56, 189, 248, 0.08)',
    onAccent: '#04121f',

    /* Text ramp: muted tones stay legible on the darkest surfaces (WCAG AA). */
    textPrimary: '#f1f5f9',
    textSecondary: '#a7b6cc',
    textMuted: '#8294ae',
    textDim: '#5f718c',

    /* Shared translucent scrim for drawers and floating controls. */
    overlay: 'rgba(7, 11, 20, 0.8)',

    /* Separators are low contrast by design, but visible on every surface. */
    border: '#1f2d47',
    borderLight: '#31445f',

    /* Semantic colors: softened backgrounds with bright-but-not-neon foregrounds. */
    error: '#fb7185',
    errorSoft: 'rgba(251, 113, 133, 0.14)',
    warning: '#fbbf24',
    success: '#34d399',
    favorite: '#fb7185',
    favoriteSoft: 'rgba(251, 113, 133, 0.14)',
    favoriteText: '#fda4af',
    violet: '#c4b5fd',
    violetSoft: 'rgba(196, 181, 253, 0.14)',
  },

  spacing: {
    xs: '6px',
    sm: '12px',
    md: '20px',
    lg: '30px',
    xl: '40px',
  },

  radius: {
    sm: '10px',
    md: '14px',
    lg: '18px',
    xl: '22px',
    full: '9999px',
  },

  shadow: {
    sm: '0 2px 10px rgba(2, 6, 23, 0.28)',
    md: '0 10px 26px rgba(2, 6, 23, 0.38)',
    lg: '0 18px 44px rgba(2, 6, 23, 0.5)',
    glow: '0 0 22px rgba(56, 189, 248, 0.18)',
  },

  transition: {
    fast: '0.15s cubic-bezier(0.4, 0, 0.2, 1)',
    normal: '0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    smooth: '0.35s cubic-bezier(0.22, 1, 0.36, 1)',
  },

  sidebar: {
    width: '220px',
  },

  font: {
    family: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
} as const;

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

/**
 * Mirrors design tokens into CSS custom properties so `index.css` and inline
 * styles always render the same palette.
 */
const CSS_VARIABLES: Record<string, string> = {
  '--gt-bg-deep': theme.colors.bgDeep,
  '--gt-bg-primary': theme.colors.bgPrimary,
  '--gt-bg-secondary': theme.colors.bgSecondary,
  '--gt-bg-elevated': theme.colors.bgElevated,
  '--gt-bg-hover': theme.colors.bgHover,
  '--gt-bg-hover-light': theme.colors.bgHoverLight,
  '--gt-accent': theme.colors.accent,
  '--gt-accent-strong': theme.colors.accentStrong,
  '--gt-accent-soft': theme.colors.accentSoft,
  '--gt-accent-hover': theme.colors.accentHover,
  '--gt-on-accent': theme.colors.onAccent,
  '--gt-text-primary': theme.colors.textPrimary,
  '--gt-text-secondary': theme.colors.textSecondary,
  '--gt-text-muted': theme.colors.textMuted,
  '--gt-text-dim': theme.colors.textDim,
  '--gt-overlay': theme.colors.overlay,
  '--gt-border': theme.colors.border,
  '--gt-border-light': theme.colors.borderLight,
  '--gt-error': theme.colors.error,
  '--gt-radius-sm': theme.radius.sm,
  '--gt-radius-md': theme.radius.md,
  '--gt-radius-lg': theme.radius.lg,
  '--gt-radius-full': theme.radius.full,
  '--gt-shadow-sm': theme.shadow.sm,
  '--gt-shadow-md': theme.shadow.md,
  '--gt-transition': theme.transition.normal,
  '--gt-font': theme.font.family,
};

/** Applies all design tokens to the document root (safe to call more than once). */
export function applyThemeVariables(target?: HTMLElement): void {
  const root = target ?? document.documentElement;
  for (const [name, value] of Object.entries(CSS_VARIABLES)) {
    root.style.setProperty(name, value);
  }
}
