import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../../services/favorites';
import { MovieCard } from '../../components/MovieCard';
import { Icon, icons } from '../../components/Icon';
import { PageHeader } from '../../components/PageHeader';
import { ActionButton } from '../../components/ui/ActionButton';
import { theme } from '../../styles/theme';

export function FavoritesTab() {
  const { favorites, remove, clearAll } = useFavorites();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest' | 'name'>('newest');
  const [confirmClear, setConfirmClear] = useState(false);

  // Filter & Sort favorite movies
  const displayedFavorites = useMemo(() => {
    let result = [...favorites];

    // Filter by search query if any
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      result = result.filter((item) => item.name.toLowerCase().includes(q));
    }

    // Sort
    if (sortOrder === 'newest') {
      result.sort((a, b) => b.addedAt - a.addedAt);
    } else if (sortOrder === 'oldest') {
      result.sort((a, b) => a.addedAt - b.addedAt);
    } else if (sortOrder === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
    }

    return result;
  }, [favorites, searchQuery, sortOrder]);

  const handleClearAll = () => {
    clearAll();
    setConfirmClear(false);
  };

  return (
    <div
      className="page-enter-fast"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '28px',
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      <PageHeader
        icon={icons.heart}
        title="Phim Yêu Thích"
        subtitle="Danh sách các bộ phim bạn đã lưu lại để thưởng thức bất cứ lúc nào."
      />

      {/* Control bar: Count badge, Search, Sort & Clear All (Only when list is not empty) */}
      {favorites.length > 0 && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            flexWrap: 'wrap',
            padding: '12px 18px',
            backgroundColor: 'var(--gt-bg-primary)',
            borderRadius: theme.radius.lg,
            border: `1px solid ${'var(--gt-border)'}`,
          }}
        >
          {/* Left: Count Badge & Search input */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', flex: 1 }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 14px',
                borderRadius: theme.radius.full,
                backgroundColor: 'var(--gt-favorite-soft)',
                border: `1px solid ${'var(--gt-favorite)'}`,
                color: 'var(--gt-favorite-text)',
                fontSize: '13px',
                fontWeight: 700,
              }}
            >
              <Icon name={icons.heart} size={16} color={'var(--gt-favorite)'} />
              {favorites.length} phim đã lưu
            </span>

            {/* Quick search input */}
            <div
              style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                minWidth: '220px',
                maxWidth: '320px',
                flex: 1,
              }}
            >
              <input
                className="form-field"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Lọc tên trong danh sách..."
                style={{
                  width: '100%',
                  padding: '7px 12px 7px 32px',
                  fontSize: '13px',
                }}
              />
              <div style={{ position: 'absolute', left: '10px', pointerEvents: 'none', display: 'flex' }}>
                <Icon name={icons.search} size={15} color={'var(--gt-text-muted)'} />
              </div>
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  style={{
                    position: 'absolute',
                    right: '8px',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0,
                    display: 'flex',
                    color: 'var(--gt-text-muted)',
                  }}
                >
                  <Icon name={icons.clear} size={14} color={'var(--gt-text-muted)'} />
                </button>
              )}
            </div>
          </div>

          {/* Right: Sort Dropdown & Clear All Button */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '13px', color: 'var(--gt-text-muted)' }}>Sắp xếp:</span>
              <select
                className="form-field"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as 'newest' | 'oldest' | 'name')}
                style={{
                  padding: '7px 12px',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <option value="newest">Mới thêm gần đây</option>
                <option value="oldest">Cũ nhất trước</option>
                <option value="name">Tên phim (A-Z)</option>
              </select>
            </div>

            {/* Clear All Confirmation Button */}
            {confirmClear ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <button
                  type="button"
                  onClick={handleClearAll}
                  style={{
                    padding: '6px 12px',
                    backgroundColor: 'var(--gt-error)',
                    color: 'var(--gt-on-accent)',
                    border: 'none',
                    borderRadius: theme.radius.sm,
                    fontSize: '12.5px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  Xác nhận xóa hết
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  style={{
                    padding: '6px 10px',
                    backgroundColor: 'var(--gt-bg-elevated)',
                    color: 'var(--gt-text-secondary)',
                    border: `1px solid ${'var(--gt-border-light)'}`,
                    borderRadius: theme.radius.sm,
                    fontSize: '12.5px',
                    cursor: 'pointer',
                  }}
                >
                  Hủy
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                title="Xóa toàn bộ danh sách yêu thích"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '7px 12px',
                  backgroundColor: 'transparent',
                  color: 'var(--gt-text-muted)',
                  border: `1px solid ${'var(--gt-border-light)'}`,
                  borderRadius: theme.radius.sm,
                  fontSize: '12.5px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--gt-error)';
                  e.currentTarget.style.borderColor = 'var(--gt-error)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--gt-text-muted)';
                  e.currentTarget.style.borderColor = 'var(--gt-border-light)';
                }}
              >
                <Icon name={icons.trash} size={15} color="currentColor" />
                <span>Xóa tất cả</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Movie Grid or Empty State */}
      {displayedFavorites.length > 0 ? (
        <div className="movie-grid">
          {displayedFavorites.map((movie) => (
            <MovieCard
              key={movie.id}
              title={movie.name}
              thumbUrl={movie.thumb_url}
              onEnter={() => navigate(`/player/${movie.slug}`)}
              onRemove={() => remove(movie.slug)}
              removeTitle="Bỏ thích phim này"
            />
          ))}
        </div>
      ) : favorites.length > 0 && searchQuery ? (
        /* Filter returned 0 results */
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '60px 20px',
            backgroundColor: 'var(--gt-bg-primary)',
            borderRadius: theme.radius.xl,
            border: `1px solid ${'var(--gt-border)'}`,
            textAlign: 'center',
            gap: '14px',
          }}
        >
          <Icon name={icons.search} size={40} color={'var(--gt-text-muted)'} />
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--gt-text-primary)', margin: 0 }}>
            Không tìm thấy phim phù hợp
          </h3>
          <p style={{ fontSize: '14px', color: 'var(--gt-text-muted)', margin: 0, maxWidth: '400px' }}>
            Không có phim yêu thích nào khớp với từ khóa "{searchQuery}".
          </p>
          <ActionButton onClick={() => setSearchQuery('')} size="sm">
            Xóa bộ lọc tìm kiếm
          </ActionButton>
        </div>
      ) : (
        /* Empty State: No favorites saved yet */
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '80px 20px',
            backgroundColor: 'var(--gt-bg-primary)',
            borderRadius: theme.radius.xl,
            border: `1px dashed ${'var(--gt-border-light)'}`,
            textAlign: 'center',
            gap: '16px',
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              backgroundColor: 'var(--gt-favorite-soft)',
              border: `1px solid ${'var(--gt-favorite)'}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 0 24px ${'var(--gt-favorite-soft)'}`,
            }}
          >
            <Icon name={icons.heartOutline} size={42} color={'var(--gt-favorite)'} />
          </div>

          <h2 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--gt-text-primary)', margin: 0 }}>
            Chưa có phim trong danh sách yêu thích
          </h2>

          <p
            style={{
              fontSize: '15px',
              color: 'var(--gt-text-muted)',
              margin: 0,
              maxWidth: '460px',
              lineHeight: 1.6,
            }}
          >
            Lưu lại những bộ phim bạn yêu thích để dễ dàng theo dõi và xem lại bất cứ lúc nào bằng cách bấm vào nút{' '}
            <strong style={{ color: 'var(--gt-favorite-text)' }}>"Yêu thích"</strong> tại trang xem phim.
          </p>

          <div style={{ marginTop: '12px' }}>
            <ActionButton
              onClick={() => navigate('/movies')}
              variant="primary"
              size="lg"
              icon={<Icon name={icons.film} size={20} color={'var(--gt-on-accent)'} />}
            >
              Khám phá kho phim ngay
            </ActionButton>
          </div>
        </div>
      )}
    </div>
  );
}
