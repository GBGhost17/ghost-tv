import { useState, type CSSProperties } from 'react';
import { Icon, icons } from './Icon';
import { PosterImage } from './PosterImage';
import { theme } from '../styles/theme';

interface MovieCardProps {
  title: string;
  thumbUrl: string;
  onEnter: () => void;
  style?: CSSProperties;
  className?: string;
  onRemove?: () => void;
  removeTitle?: string;
}

export function MovieCard({ title, thumbUrl, onEnter, style, className, onRemove, removeTitle }: MovieCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`movie-card${className ? ` ${className}` : ''}`}
      onClick={onEnter}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        width: '100%',
        aspectRatio: '210 / 310',
        backgroundColor: theme.colors.bgSecondary,
        borderRadius: theme.radius.md,
        border: '1px solid',
        borderColor: isHovered ? theme.colors.accent : theme.colors.border,
        transform: isHovered ? 'translateY(-4px) scale(1.015)' : 'translateY(0) scale(1)',
        boxShadow: isHovered ? theme.shadow.lg : theme.shadow.sm,
        transition: `all ${theme.transition.smooth}`,
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        flexShrink: 0,
        position: 'relative',
        boxSizing: 'border-box',
        ...style,
      }}
    >
      <div style={{ position: 'relative', height: '80%', width: '100%', overflow: 'hidden' }}>
        <PosterImage
          src={thumbUrl}
          alt={title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            backgroundColor: theme.colors.bgElevated,
            transition: `transform ${theme.transition.smooth}`,
            transform: isHovered ? 'scale(1.05)' : 'scale(1)',
          }}
        />
        <div className="movie-card-overlay">
          <Icon name={icons.play} size={36} color={theme.colors.accent} />
        </div>
        {onRemove && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
            title={removeTitle || 'Bỏ khỏi danh sách'}
            aria-label={removeTitle || 'Bỏ khỏi danh sách'}
            style={{
              position: 'absolute',
              top: '8px',
              right: '8px',
              zIndex: 10,
              width: '32px',
              height: '32px',
              borderRadius: theme.radius.full,
              backgroundColor: 'rgba(7, 11, 20, 0.82)',
              backdropFilter: 'blur(4px)',
              border: `1px solid ${theme.colors.favoriteSoft}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: theme.colors.favorite,
              transition: `all ${theme.transition.fast}`,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = theme.colors.favorite;
              e.currentTarget.style.color = theme.colors.onAccent;
              e.currentTarget.style.transform = 'scale(1.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(7, 11, 20, 0.82)';
              e.currentTarget.style.color = theme.colors.favorite;
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            <Icon name={icons.trash} size={16} color="currentColor" />
          </button>
        )}
      </div>
      <div
        style={{
          padding: '8px 10px',
          backgroundColor: isHovered ? theme.colors.bgElevated : theme.colors.bgSecondary,
          transition: `background-color ${theme.transition.normal}`,
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          boxSizing: 'border-box',
          overflow: 'hidden',
        }}
      >
        <span
          title={title}
          style={{
            fontSize: '12.5px',
            fontWeight: 600,
            textAlign: 'center',
            color: theme.colors.textPrimary,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            wordBreak: 'break-word',
            lineHeight: 1.35,
            maxHeight: '2.7em',
          }}
        >
          {title}
        </span>
      </div>
    </div>
  );
}
