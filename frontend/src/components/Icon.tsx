import { fallbackIcon, localIcons } from '../styles/resources';
import { theme } from '../styles/theme';

interface IconProps {
  /** Icon name from the local registry (see `icons` below). */
  name: string;
  size?: number;
  color?: string;
  className?: string;
  spin?: boolean;
}

/**
 * Renders a locally bundled SVG icon.
 *
 * The icon markup is inlined (instead of loaded through an `<img>`) so the
 * SVG's `currentColor` resolves against the `color` prop. No network request
 * is involved, which keeps the UI fully functional when external services are
 * unavailable. Unknown names degrade to a neutral bundled glyph.
 */
export function Icon({ name, size = 24, color = theme.colors.textPrimary, className, spin }: IconProps) {
  const svg = localIcons[name] ?? fallbackIcon;
  const classes = `icon-img${spin ? ' icon-spin' : ''}${className ? ` ${className}` : ''}`;

  return (
    <span
      className={classes}
      aria-hidden="true"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        color,
        flexShrink: 0,
        verticalAlign: 'middle',
        lineHeight: 0,
      }}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

/** Centralized icon name registry (all names resolve to local resources). */
export const icons = {
  home: 'mdi:home-outline',
  search: 'mdi:magnify',
  genres: 'mdi:theater',
  movie: 'mdi:movie-open-outline',
  series: 'mdi:television-classic',
  sun: 'custom:sun',
  moon: 'custom:moon',
  country: 'mdi:earth',
  back: 'mdi:arrow-left',
  forward: 'mdi:arrow-right',
  settings: 'mdi:cog-outline',
  wave: 'mdi:hand-wave-outline',
  watching: 'custom:watching',
  fire: 'mdi:fire',
  play: 'mdi:play-circle-outline',
  library: 'mdi:bookshelf',
  loading: 'mdi:loading',
  warning: 'mdi:alert-circle-outline',
  globe: 'mdi:web',
  film: 'mdi:filmstrip',
  clear: 'mdi:close-circle-outline',
  logo: 'mdi:television-play',
  menu: 'mdi:menu',
  close: 'mdi:close',
  heart: 'mdi:heart',
  heartOutline: 'mdi:heart-outline',
  trash: 'mdi:trash-can-outline',
} as const;
