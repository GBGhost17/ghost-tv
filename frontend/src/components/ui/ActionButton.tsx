import { useState, type ReactNode } from 'react';
import { theme } from '../../styles/theme';

interface ActionButtonProps {
  onClick: () => void;
  children: ReactNode;
  /** `soft` is a calm, tinted style for secondary actions such as "Xem thêm". */
  variant?: 'primary' | 'secondary' | 'ghost' | 'soft';
  size?: 'sm' | 'md' | 'lg';
  icon?: ReactNode;
  fullWidth?: boolean;
}

export function ActionButton({
  onClick,
  children,
  variant = 'secondary',
  size = 'md',
  icon,
  fullWidth,
}: ActionButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  const padding = { sm: '8px 16px', md: '12px 28px', lg: '15px 40px' };
  const fontSize = { sm: '14px', md: '16px', lg: '18px' };

  const background = {
    primary: isHovered ? 'var(--gt-accent-strong)' : 'var(--gt-accent)',
    secondary: isHovered ? 'var(--gt-bg-hover-light)' : 'var(--gt-bg-elevated)',
    ghost: isHovered ? 'var(--gt-bg-hover)' : 'transparent',
    soft: isHovered ? 'var(--gt-accent-hover)' : 'var(--gt-accent-soft)',
  };

  const foreground = {
    primary: 'var(--gt-on-accent)',
    secondary: isHovered ? 'var(--gt-text-primary)' : 'var(--gt-text-secondary)',
    ghost: isHovered ? 'var(--gt-text-primary)' : 'var(--gt-text-secondary)',
    soft: isHovered ? 'var(--gt-accent-strong)' : 'var(--gt-accent)',
  };

  const borderColor = variant === 'ghost'
    ? (isHovered ? 'var(--gt-border-light)' : 'transparent')
    : variant === 'primary'
      ? 'var(--gt-accent)'
      : variant === 'soft'
        ? 'var(--gt-accent-soft)'
        : 'var(--gt-border-light)';

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="action-button"
      style={{
        padding: padding[size],
        fontSize: fontSize[size],
        backgroundColor: background[variant],
        color: foreground[variant],
        border: '1px solid',
        borderColor,
        borderRadius: variant === 'soft' ? theme.radius.full : theme.radius.sm,
        cursor: 'pointer',
        fontWeight: variant === 'soft' ? 600 : 700,
        letterSpacing: variant === 'soft' ? '0.01em' : 'normal',
        outline: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        width: fullWidth ? '100%' : 'fit-content',
        transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
        boxShadow: variant === 'soft'
          ? (isHovered ? theme.shadow.sm : 'none')
          : (isHovered ? theme.shadow.md : theme.shadow.sm),
        transition: `all ${theme.transition.normal}`,
      }}
    >
      {icon}
      {children}
    </button>
  );
}
