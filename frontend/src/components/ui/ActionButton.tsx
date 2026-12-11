import { useState, type ReactNode } from 'react';
import { theme } from '../../styles/theme';

interface ActionButtonProps {
  onClick: () => void;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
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
    primary: isHovered ? theme.colors.accentStrong : theme.colors.accent,
    secondary: isHovered ? theme.colors.bgHoverLight : theme.colors.bgElevated,
    ghost: isHovered ? theme.colors.bgHover : 'transparent',
  };

  const foreground = {
    primary: theme.colors.onAccent,
    secondary: isHovered ? theme.colors.textPrimary : theme.colors.textSecondary,
    ghost: isHovered ? theme.colors.textPrimary : theme.colors.textSecondary,
  };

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
        border: variant === 'ghost' ? '1px solid transparent' : '1px solid',
        borderColor: variant === 'ghost'
          ? (isHovered ? theme.colors.borderLight : 'transparent')
          : (variant === 'primary' ? theme.colors.accent : theme.colors.borderLight),
        borderRadius: theme.radius.sm,
        cursor: 'pointer',
        fontWeight: 700,
        outline: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        width: fullWidth ? '100%' : 'fit-content',
        transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
        boxShadow: isHovered ? theme.shadow.md : theme.shadow.sm,
        transition: `all ${theme.transition.normal}`,
      }}
    >
      {icon}
      {children}
    </button>
  );
}
