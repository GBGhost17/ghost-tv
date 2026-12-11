import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchMovies } from '../../services/api';
import type { MovieItem } from '../../services/api';
import { MovieCard } from '../../components/MovieCard';
import { HorizontalMovieRow } from '../../components/HorizontalMovieRow';
import { Icon, icons } from '../../components/Icon';
import { PageHeader } from '../../components/ui/PageHeader';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { ActionButton } from '../../components/ui/ActionButton';
import { theme } from '../../styles/theme';

import { getHistory } from '../../services/history';
import { useFavorites } from '../../services/favorites';

let globalHomeCache: { watching: MovieItem[]; news: MovieItem[]; catalog: MovieItem[] } | null = null;

/** Drop the in-memory cache so the next mount fetches fresh data. */
export function clearHomeCache() {
  globalHomeCache = null;
}

export function HomeTab() {
  const [watchingMovies, setWatchingMovies] = useState<MovieItem[]>([]);
  const [newMovies, setNewMovies] = useState<MovieItem[]>(globalHomeCache?.news || []);
  const [catalogMovies, setCatalogMovies] = useState<MovieItem[]>(globalHomeCache?.catalog || []);
  const [currentPage, setCurrentPage] = useState(2);
  const [displayCount, setDisplayCount] = useState(16);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(!globalHomeCache);
  const navigate = useNavigate();
  const { favorites } = useFavorites();

  useEffect(() => {
    // Read watch history from local storage and map it to movie cards.
    const rawHistory = getHistory();
    const mappedHistory: MovieItem[] = rawHistory.slice(0, 10).map((item) => ({
      id: item.id,
      name: item.episode_name ? `${item.name} (Tập ${item.episode_name})` : item.name,
      slug: item.slug,
      thumb_url: item.thumb_url,
      current_episode: item.episode_name ? `Tập ${item.episode_name}` : '',
    }));
    setWatchingMovies(mappedHistory);

    if (globalHomeCache) {
      setNewMovies(globalHomeCache.news);
      setCatalogMovies(globalHomeCache.catalog);
      setLoading(false);
      return;
    }

    const loadInitialData = async () => {
      setLoading(true);
      try {
        const page1 = await fetchMovies(1);
        const page2 = await fetchMovies(2);
        const items1 = page1?.items || [];
        const items2 = page2?.items || [];
        const combined = [...items1, ...items2];

        globalHomeCache = { watching: [], news: items1, catalog: combined };
        setNewMovies(items1);
        setCatalogMovies(combined);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadInitialData();
  }, []);

  const handleLoadMore = async () => {
    if (displayCount < catalogMovies.length) {
      setDisplayCount((prev) => Math.min(prev + 12, catalogMovies.length));
      return;
    }
    try {
      const nextPage = currentPage + 1;
      const res = await fetchMovies(nextPage);
      if (res?.items?.length) {
        const updated = [...catalogMovies, ...res.items];
        setCatalogMovies(updated);
        if (globalHomeCache) globalHomeCache.catalog = updated;
        setDisplayCount((prev) => prev + 12);
        setCurrentPage(nextPage);
      } else {
        setHasMore(false);
      }
    } catch {
      setHasMore(false);
    }
  };

  const openMovie = (slug: string) => navigate(`/player/${slug}`);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.lg, width: '100%', boxSizing: 'border-box' }}>
      <PageHeader
        icon={icons.home}
        title="Trang chủ"
        subtitle="Tận hưởng những bộ phim hấp dẫn nhất."
        showGreeting={true}
      />

      {loading && <LoadingSpinner />}

      {watchingMovies.length > 0 && (
        <HorizontalMovieRow
          title="Phim đang xem"
          iconName={icons.watching}
          movies={watchingMovies}
          onSelectMovie={openMovie}
        />
      )}

      {favorites.length > 0 && (
        <HorizontalMovieRow
          title="Phim yêu thích"
          iconName={icons.heartOutline}
          movies={favorites.slice(0, 15).map((f) => ({
            id: f.id,
            name: f.name,
            slug: f.slug,
            thumb_url: f.thumb_url,
            current_episode: f.current_episode || '',
          }))}
          onSelectMovie={openMovie}
        />
      )}

      {newMovies.length > 0 && (
        <HorizontalMovieRow
          title="Mới cập nhật"
          iconName={icons.fire}
          movies={newMovies}
          onSelectMovie={openMovie}
        />
      )}

      {catalogMovies.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.md }}>
          <h2 className="section-title">
            <Icon name={icons.library} size={22} color={theme.colors.accent} />
            Kho Phim Tổng Hợp
          </h2>
          <div className="movie-grid">
            {catalogMovies.slice(0, displayCount).map((movie) => (
              <MovieCard
                key={`cat-${movie.id}`}
                title={movie.name}
                thumbUrl={movie.thumb_url}
                onEnter={() => openMovie(movie.slug)}
              />
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: theme.spacing.sm }}>
            {hasMore ? (
              <ActionButton onClick={handleLoadMore} size="lg" variant="primary">
                Xem thêm
              </ActionButton>
            ) : (
              <span style={{ color: theme.colors.textMuted, fontSize: '15px' }}>
                Đã hiển thị toàn bộ.
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
