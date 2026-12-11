import type { CSSProperties } from 'react';
import { Icon } from './Icon';
import { MovieCard } from './MovieCard';
import type { MovieItem } from '../services/api';
import { useDraggableScroll } from '../hooks/useDraggableScroll';
import { theme } from '../styles/theme';

interface HorizontalMovieRowProps {
  title: string;
  iconName?: string;
  movies: MovieItem[];
  onSelectMovie: (slug: string) => void;
  style?: CSSProperties;
}

/** Shared, draggable movie shelf used across the movie hub. */
export function HorizontalMovieRow({ title, iconName, movies, onSelectMovie, style }: HorizontalMovieRowProps) {
  const scrollRef = useDraggableScroll<HTMLDivElement>();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', ...style }}>
      <h2 className="section-title">
        {iconName && <Icon name={iconName} size={22} color={theme.colors.accent} />}
        {title}
      </h2>
      <div ref={scrollRef} className="horizontal-scroll">
        {movies.map((movie) => (
          <div key={movie.id} className="horizontal-card-item">
            <MovieCard
              title={movie.name}
              thumbUrl={movie.thumb_url}
              onEnter={() => onSelectMovie(movie.slug)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
