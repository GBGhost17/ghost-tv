import { useState, type FC } from 'react';
import { Icon, icons } from './Icon';
import { theme } from '../styles/theme';

export interface PageHeaderProps {
  title: string;
  icon?: string;
  subtitle?: string;
  showGreeting?: boolean;
  showYearFilter?: boolean;
  selectedYear?: string;
  onYearChange?: (year: string) => void;
  onBack?: () => void;
}

const YEARS = Array.from({ length: 15 }, (_, i) => (2024 - i).toString());

export const PageHeader: FC<PageHeaderProps> = ({
  title,
  icon,
  subtitle,
  showGreeting = false,
  showYearFilter = false,
  selectedYear = 'all',
  onYearChange,
  onBack,
}) => {
  const [isBackHovered, setIsBackHovered] = useState(false);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingBottom: '18px',
        borderBottom: `1px solid ${'var(--gt-border)'}`,
        marginBottom: theme.spacing.md,
        gap: '16px',
        flexWrap: 'wrap',
        width: '100%',
      }}
    >
      {/* Left: back button, icon, title and subtitle */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            onMouseEnter={() => setIsBackHovered(true)}
            onMouseLeave={() => setIsBackHovered(false)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 16px',
              backgroundColor: isBackHovered ? 'var(--gt-bg-hover-light)' : 'var(--gt-bg-elevated)',
              color: isBackHovered ? 'var(--gt-text-primary)' : 'var(--gt-text-secondary)',
              border: `1px solid ${'var(--gt-border-light)'}`,
              borderRadius: theme.radius.sm,
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '14px',
              outline: 'none',
              transition: `all ${theme.transition.normal}`,
            }}
          >
            <Icon name={icons.back} size={18} color={'var(--gt-accent)'} />
            <span>Trở về</span>
          </button>
        )}

        {icon && (
          <div className="page-header-icon" style={{ margin: 0 }}>
            <Icon name={icon} size={28} color={'var(--gt-accent)'} />
          </div>
        )}

        <div>
          <h1 style={{ fontSize: '30px', fontWeight: 800, color: 'var(--gt-text-primary)', margin: 0, letterSpacing: '-0.01em' }}>
            {title}
          </h1>
          {subtitle && (
            <p style={{ fontSize: '14px', color: 'var(--gt-text-secondary)', margin: '4px 0 0' }}>
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Right: greeting and optional year filter */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginLeft: 'auto', paddingRight: '16px', flexWrap: 'wrap' }}>
        {showGreeting && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', textAlign: 'right' }}>
            <span style={{ fontSize: '15px', color: 'var(--gt-accent)', fontWeight: 600 }}>Xin chào,</span>
            <span style={{ fontSize: '18px', fontWeight: 700, color: 'var(--gt-text-primary)' }}>Chúc bạn xem phim vui vẻ!</span>
          </div>
        )}

        {showYearFilter && (
          <select
            className="form-field"
            value={selectedYear}
            onChange={(e) => onYearChange?.(e.target.value)}
            style={{
              padding: '9px 16px',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <option value="all">Tất cả năm</option>
            {YEARS.map((y) => (
              <option key={y} value={y}>
                Năm {y}
              </option>
            ))}
          </select>
        )}
      </div>
    </div>
  );
};
