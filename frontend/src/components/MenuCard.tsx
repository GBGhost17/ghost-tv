// src/components/MenuCard.tsx
import { useState } from 'react';
import { theme } from '../styles/theme';

interface MenuCardProps {
  title: string;
  subtitle: string;
  icon: string;
  onEnter: () => void;
}

export function MenuCard({ title, subtitle, icon, onEnter }: MenuCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onClick={onEnter}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        width: '400px',
        height: '250px',
        borderRadius: theme.radius.xl,
        border: '1px solid',
        borderColor: isHovered ? theme.colors.accent : theme.colors.border,
        backgroundColor: isHovered ? theme.colors.bgElevated : theme.colors.bgPrimary,
        transform: isHovered ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: isHovered ? theme.shadow.lg : theme.shadow.sm,
        transition: `all ${theme.transition.normal}`,
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '15px',
      }}
    >
      <span style={{ fontSize: '48px', lineHeight: 1 }}>{icon}</span>
      <div style={{ textAlign: 'center' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 700, color: theme.colors.textPrimary, marginBottom: '5px' }}>{title}</h2>
        <p style={{ fontSize: '14px', color: theme.colors.textSecondary }}>{subtitle}</p>
      </div>
    </div>
  );
}
