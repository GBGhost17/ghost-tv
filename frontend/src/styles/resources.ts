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
import moon from '../assets/icons/moon.svg?raw';
import movie from '../assets/icons/movie.svg?raw';
import play from '../assets/icons/play.svg?raw';
import search from '../assets/icons/search.svg?raw';
import series from '../assets/icons/series.svg?raw';
import sun from '../assets/icons/sun.svg?raw';
import settings from '../assets/icons/settings.svg?raw';
import trash from '../assets/icons/trash.svg?raw';
import warning from '../assets/icons/warning.svg?raw';
import wave from '../assets/icons/wave.svg?raw';
import watching from '../assets/icons/watching.svg?raw';

/* One dedicated icon per genre (see genreIconNames below). */
import genreAction from '../assets/icons/genre-action.svg?raw';
import genreAdventure from '../assets/icons/genre-adventure.svg?raw';
import genreAnimation from '../assets/icons/genre-animation.svg?raw';
import genreComedy from '../assets/icons/genre-comedy.svg?raw';
import genreCrime from '../assets/icons/genre-crime.svg?raw';
import genreDocumentary from '../assets/icons/genre-documentary.svg?raw';
import genreDrama from '../assets/icons/genre-drama.svg?raw';
import genreEmotion from '../assets/icons/genre-emotion.svg?raw';
import genreFamily from '../assets/icons/genre-family.svg?raw';
import genreFantasy from '../assets/icons/genre-fantasy.svg?raw';
import genreHistory from '../assets/icons/genre-history.svg?raw';
import genreHorror from '../assets/icons/genre-horror.svg?raw';
import genreMusic from '../assets/icons/genre-music.svg?raw';
import genreMystery from '../assets/icons/genre-mystery.svg?raw';
import genrePeriod from '../assets/icons/genre-period.svg?raw';
import genrePsychology from '../assets/icons/genre-psychology.svg?raw';
import genreRomance from '../assets/icons/genre-romance.svg?raw';
import genreScifi from '../assets/icons/genre-scifi.svg?raw';
import genreThriller from '../assets/icons/genre-thriller.svg?raw';
import genreWar from '../assets/icons/genre-war.svg?raw';
import genreWestern from '../assets/icons/genre-western.svg?raw';

/* One dedicated flag icon per country (see countryIconNames below). */
import flagUs from '../assets/icons/flag-us.svg?raw';
import flagGb from '../assets/icons/flag-gb.svg?raw';
import flagCn from '../assets/icons/flag-cn.svg?raw';
import flagId from '../assets/icons/flag-id.svg?raw';
import flagVn from '../assets/icons/flag-vn.svg?raw';
import flagFr from '../assets/icons/flag-fr.svg?raw';
import flagHk from '../assets/icons/flag-hk.svg?raw';
import flagKr from '../assets/icons/flag-kr.svg?raw';
import flagJp from '../assets/icons/flag-jp.svg?raw';
import flagTh from '../assets/icons/flag-th.svg?raw';
import flagTw from '../assets/icons/flag-tw.svg?raw';
import flagRu from '../assets/icons/flag-ru.svg?raw';
import flagNl from '../assets/icons/flag-nl.svg?raw';
import flagPh from '../assets/icons/flag-ph.svg?raw';
import flagIn from '../assets/icons/flag-in.svg?raw';
import flagUn from '../assets/icons/flag-un.svg?raw';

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
  'custom:sun': sun,
  'custom:moon': moon,
  'mdi:cog-outline': settings,
  'mdi:trash-can-outline': trash,
  'mdi:alert-circle-outline': warning,
  'mdi:hand-wave-outline': wave,

  'custom:watching': watching,
  'custom:genre-action': genreAction,
  'custom:genre-adventure': genreAdventure,
  'custom:genre-animation': genreAnimation,
  'custom:genre-comedy': genreComedy,
  'custom:genre-crime': genreCrime,
  'custom:genre-documentary': genreDocumentary,
  'custom:genre-drama': genreDrama,
  'custom:genre-emotion': genreEmotion,
  'custom:genre-family': genreFamily,
  'custom:genre-fantasy': genreFantasy,
  'custom:genre-history': genreHistory,
  'custom:genre-horror': genreHorror,
  'custom:genre-music': genreMusic,
  'custom:genre-mystery': genreMystery,
  'custom:genre-period': genrePeriod,
  'custom:genre-psychology': genrePsychology,
  'custom:genre-romance': genreRomance,
  'custom:genre-scifi': genreScifi,
  'custom:genre-thriller': genreThriller,
  'custom:genre-war': genreWar,
  'custom:genre-western': genreWestern,

  'custom:flag-us': flagUs,
  'custom:flag-gb': flagGb,
  'custom:flag-cn': flagCn,
  'custom:flag-id': flagId,
  'custom:flag-vn': flagVn,
  'custom:flag-fr': flagFr,
  'custom:flag-hk': flagHk,
  'custom:flag-kr': flagKr,
  'custom:flag-jp': flagJp,
  'custom:flag-th': flagTh,
  'custom:flag-tw': flagTw,
  'custom:flag-ru': flagRu,
  'custom:flag-nl': flagNl,
  'custom:flag-ph': flagPh,
  'custom:flag-in': flagIn,
  'custom:flag-un': flagUn,
};

/** Dedicated genre icon for each official genre slug. */
export const genreIconNames: Record<string, string> = {
  'hanh-dong': 'custom:genre-action',
  'phieu-luu': 'custom:genre-adventure',
  'hoat-hinh': 'custom:genre-animation',
  'phim-hai': 'custom:genre-comedy',
  'hinh-su': 'custom:genre-crime',
  'tai-lieu': 'custom:genre-documentary',
  'chinh-kich': 'custom:genre-drama',
  'gia-dinh': 'custom:genre-family',
  'gia-tuong': 'custom:genre-fantasy',
  'lich-su': 'custom:genre-history',
  'kinh-di': 'custom:genre-horror',
  'phim-nhac': 'custom:genre-music',
  'bi-an': 'custom:genre-mystery',
  'lang-man': 'custom:genre-romance',
  'khoa-hoc-vien-tuong': 'custom:genre-scifi',
  'gay-can': 'custom:genre-thriller',
  'chien-tranh': 'custom:genre-war',
  'tam-ly': 'custom:genre-psychology',
  'tinh-cam': 'custom:genre-emotion',
  'co-trang': 'custom:genre-period',
  'mien-tay': 'custom:genre-western',
};

/** Dedicated flag icon for each official country slug. */
export const countryIconNames: Record<string, string> = {
  'au-my': 'custom:flag-us',
  'anh': 'custom:flag-gb',
  'trung-quoc': 'custom:flag-cn',
  'indonesia': 'custom:flag-id',
  'viet-nam': 'custom:flag-vn',
  'phap': 'custom:flag-fr',
  'hong-kong': 'custom:flag-hk',
  'han-quoc': 'custom:flag-kr',
  'nhat-ban': 'custom:flag-jp',
  'thai-lan': 'custom:flag-th',
  'dai-loan': 'custom:flag-tw',
  'nga': 'custom:flag-ru',
  'ha-lan': 'custom:flag-nl',
  'philippines': 'custom:flag-ph',
  'an-do': 'custom:flag-in',
  'quoc-gia-khac': 'custom:flag-un',
};

/** Neutral glyph rendered for any icon name that is not in the local set. */
export const fallbackIcon = fallback;

/** Inline SVG placeholder used whenever a remote movie poster fails to load.
 *  Its colors mirror the bgElevated / bgPrimary / borderLight / textMuted
 *  tokens: a data URI cannot inherit CSS custom properties, so the values
 *  are written here explicitly and must be kept in sync with theme.ts. */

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
