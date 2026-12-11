import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { OFFICIAL_COUNTRIES } from '../../services/api';
import type { CategoryItem } from '../../services/api';
import { Icon, icons } from '../../components/Icon';
import { PageHeader } from '../../components/ui/PageHeader';
import { countryIconNames } from '../../styles/resources';
import { theme } from '../../styles/theme';

function CountryBox({ country }: { country: CategoryItem }) {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);
  const iconName = countryIconNames[country.slug] || icons.globe;

  const handleClick = () => {
    navigate(`/movies/category/country/${country.slug}?name=${encodeURIComponent(country.name)}`);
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
        borderRadius: theme.radius.full,
        backgroundColor: isHovered ? theme.colors.accentSoft : theme.colors.bgSecondary,
        border: `1px solid ${isHovered ? theme.colors.accentSoft : theme.colors.border}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: isHovered ? theme.shadow.glow : 'none',
        transition: `all ${theme.transition.normal}`,
      }}>
        <Icon
          name={iconName}
          size={26}
          color={isHovered ? theme.colors.accent : theme.colors.textSecondary}
        />
      </div>
      <span style={{ fontSize: '15px', fontWeight: 700, textAlign: 'center' }}>
        {country.name}
      </span>
    </div>
  );
}

export function CountriesTab() {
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
        icon={icons.country}
        title="Quốc gia sản xuất"
        subtitle="Khám phá kho phim đa dạng từ nhiều quốc gia khác nhau!"
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
          gap: '16px',
          width: '100%',
        }}
      >
        {OFFICIAL_COUNTRIES.map((country) => (
          <CountryBox key={country.slug} country={country} />
        ))}
      </div>
    </div>
  );
}
