import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { OFFICIAL_GENRES } from '../../services/api';
import type { CategoryItem } from '../../services/api';
import { Icon, icons } from '../../components/Icon';
import { PageHeader } from '../../components/ui/PageHeader';
import { theme } from '../../styles/theme';

/** Genre glyphs are mapped to the bundled local icon set (no CDN calls). */
const GENRE_ICONS: Record<string, string> = {
  'hanh-dong': icons.fire,
  'phieu-luu': icons.globe,
  'hoat-hinh': icons.play,
  'phim-hai': icons.wave,
  'hinh-su': icons.film,
  'tai-lieu': icons.library,
  'chinh-kich': icons.genres,
  'gia-dinh': icons.home,
  'gia-tuong': icons.fire,
  'lich-su': icons.library,
  'kinh-di': icons.warning,
  'phim-nhac': icons.wave,
  'bi-an': icons.search,
  'lang-man': icons.heart,
  'khoa-hoc-vien-tuong': icons.globe,
  'gay-can': icons.fire,
  'chien-tranh': icons.fire,
  'tam-ly': icons.genres,
  'tinh-cam': icons.heart,
  'co-trang': icons.library,
  'mien-tay': icons.globe,
};

function GenreBox({ genre }: { genre: CategoryItem }) {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);
  const iconName = GENRE_ICONS[genre.slug] || icons.genres;

  const handleClick = () => {
    navigate(`/movies/category/genre/${genre.slug}?name=${encodeURIComponent(genre.name)}`);
  };

  return (
    <div
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        padding: '24px 18px',
        borderRadius: theme.radius.lg,
        backgroundColor: isHovered ? theme.colors.bgElevated : theme.colors.bgPrimary,
        border: '1px solid',
        borderColor: isHovered ? theme.colors.accent : theme.colors.border,
        color: theme.colors.textPrimary,
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '12px',
        transition: `all ${theme.transition.normal}`,
        transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: isHovered ? theme.shadow.md : theme.shadow.sm,
        userSelect: 'none',
        minHeight: '120px',
        boxSizing: 'border-box',
      }}
    >
      <div style={{
        width: '48px',
        height: '48px',
        borderRadius: theme.radius.md,
        backgroundColor: isHovered ? theme.colors.accentSoft : theme.colors.bgSecondary,
        border: `1px solid ${isHovered ? theme.colors.accentSoft : theme.colors.border}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: `background-color ${theme.transition.normal}`,
      }}>
        <Icon
          name={iconName}
          size={26}
          color={isHovered ? theme.colors.accent : theme.colors.textSecondary}
        />
      </div>
      <span style={{ fontSize: '15px', fontWeight: 700, textAlign: 'center' }}>
        {genre.name}
      </span>
    </div>
  );
}

export function GenresTab() {
  return (
    <div
      className="page-enter-fast"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing.md,
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      <PageHeader
        icon={icons.genres}
        title="Thể loại phim"
        subtitle="Khám phá kho phim đa dạng với nhiều thể loại khác nhau"
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
          gap: '16px',
          width: '100%',
        }}
      >
        {OFFICIAL_GENRES.map((genre) => (
          <GenreBox key={genre.slug} genre={genre} />
        ))}
      </div>
    </div>
  );
}
