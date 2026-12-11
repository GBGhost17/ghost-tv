/**
 * Shared local resource set.
 *
 * Every UI icon is bundled into the app at build time with Vite's `?raw`
 * import, so the interface never depends on a third-party icon CDN. Because
 * the SVGs use `currentColor`, the `Icon` component can tint them by wrapping
 * them in an element with the desired `color`.
 *
 * The same module provides a local poster placeholder for cases when a movie
 * thumbnail cannot be loaded from the upstream service.
 */

import back from '../assets/icons/back.svg?raw';
import clear from '../assets/icons/clear.svg?raw';
import close from '../assets/icons/close.svg?raw';
import country from '../assets/icons/country.svg?raw';
import fallback from '../assets/icons/fallback.svg?raw';
import film from '../assets/icons/film.svg?raw';
import fire from '../assets/icons/fire.svg?raw';
import forward from '../assets/icons/forward.svg?raw';
import genres from '../assets/icons/genres.svg?raw';
import globe from '../assets/icons/globe.svg?raw';
import heart from '../assets/icons/heart.svg?raw';
import heartOutline from '../assets/icons/heart-outline.svg?raw';
import home from '../assets/icons/home.svg?raw';
import library from '../assets/icons/library.svg?raw';
import loading from '../assets/icons/loading.svg?raw';
import logo from '../assets/icons/logo.svg?raw';
import menu from '../assets/icons/menu.svg?raw';
import movie from '../assets/icons/movie.svg?raw';
import play from '../assets/icons/play.svg?raw';
import search from '../assets/icons/search.svg?raw';
import series from '../assets/icons/series.svg?raw';
import settings from '../assets/icons/settings.svg?raw';
import trash from '../assets/icons/trash.svg?raw';
import warning from '../assets/icons/warning.svg?raw';
import wave from '../assets/icons/wave.svg?raw';

/** Icon registry keyed by the same names used throughout the app. */
export const localIcons: Record<string, string> = {
  'mdi:arrow-left': back,
  'mdi:close-circle-outline': clear,
  'mdi:close': close,
  'mdi:earth': country,
  'mdi:filmstrip': film,
  'mdi:fire': fire,
  'mdi:arrow-right': forward,
  'mdi:theater': genres,
  'mdi:web': globe,
  'mdi:heart': heart,
  'mdi:heart-outline': heartOutline,
  'mdi:home-outline': home,
  'mdi:bookshelf': library,
  'mdi:loading': loading,
  'mdi:television-play': logo,
  'mdi:menu': menu,
  'mdi:movie-open-outline': movie,
  'mdi:play-circle-outline': play,
  'mdi:magnify': search,
  'mdi:television-classic': series,
  'mdi:cog-outline': settings,
  'mdi:trash-can-outline': trash,
  'mdi:alert-circle-outline': warning,
  'mdi:hand-wave-outline': wave,
};

/** Neutral glyph rendered for any icon name that is not in the local set. */
export const fallbackIcon = fallback;

/** Inline SVG placeholder used whenever a remote movie poster fails to load. */
export const posterFallback = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 310">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#1a2842"/>
        <stop offset="1" stop-color="#0d1524"/>
      </linearGradient>
    </defs>
    <rect width="210" height="310" fill="url(#g)"/>
    <rect x="34" y="112" width="142" height="92" rx="12" fill="none" stroke="#31445f" stroke-width="4"/>
    <path d="M34 132h142M34 184h142M74 112v20M136 112v20M74 184v20M136 184v20" stroke="#31445f" stroke-width="3"/>
    <circle cx="105" cy="158" r="17" fill="none" stroke="#8294ae" stroke-width="4"/>
    <path d="M100 152l11 6-11 6z" fill="#8294ae"/>
    <text x="105" y="246" text-anchor="middle" fill="#8294ae" font-family="Segoe UI, sans-serif" font-size="14">Ghost TV</text>
  </svg>`
)}`;
