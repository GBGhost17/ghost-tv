import { useState } from 'react';
import { Icon, icons } from './Icon';
import { theme } from '../styles/theme';
import { useThemeMode } from '../styles/themeModeContext';

/** Icon-only switch; the icon shows the mode the next click will activate. */
export function ThemeToggle() {
  const { mode, toggleMode } = useThemeMode();
  const [isHovered, setIsHovered] = useState(false);
  const nextMode = mode === 'dark' ? 'light' : 'dark';
  const label = nextMode === 'light' ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối';

  return (
    <button
      type="button"
      onClick={toggleMode}
      title={label}
      aria-label={label}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        width: '36px',
        height: '36px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        padding: 0,
        borderRadius: theme.radius.full,
        backgroundColor: isHovered ? 'var(--gt-accent-soft)' : 'var(--gt-bg-elevated)',
        border: `1px solid ${isHovered ? 'var(--gt-accent)' : 'var(--gt-border-light)'}`,
        cursor: 'pointer',
        transition: `all ${theme.transition.normal}`,
        transform: isHovered ? 'translateY(-1px)' : 'translateY(0)',
      }}
    >
      <Icon
        name={nextMode === 'light' ? icons.sun : icons.moon}
        size={19}
        color={'var(--gt-accent)'}
      />
    </button>
  );
}
