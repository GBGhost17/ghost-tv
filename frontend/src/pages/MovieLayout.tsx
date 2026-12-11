import { useCallback, useEffect, useRef, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { TVSidebar } from '../components/TVSidebar';
import { PageTransition } from '../components/PageTransition';
import { Footer } from '../components/Footer';
import { Icon, icons } from '../components/Icon';
import { HeaderSearchBar } from '../components/HeaderSearchBar';
import { ThemeToggle } from '../components/ThemeToggle';
import { usePullToRefresh } from '../hooks/usePullToRefresh';
import { clearHomeCache } from './tabs/HomeTab';
import { clearSingleCache } from './tabs/SingleMoviesTab';
import { clearSeriesCache } from './tabs/SeriesMoviesTab';
import { theme } from '../styles/theme';

/** Pull-to-refresh is for touch devices (phone/tablet), not desktop PCs. */
function canPullToRefresh(): boolean {
  if (typeof window === 'undefined') return false;
  const isCompact = window.innerWidth < 1024;
  const isTouch = typeof window.matchMedia === 'function'
    && window.matchMedia('(pointer: coarse)').matches;
  return isCompact || isTouch;
}

export function MovieLayout() {
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' ? window.innerWidth < 768 : false);
  const [refreshEnabled, setRefreshEnabled] = useState(canPullToRefresh);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      setRefreshEnabled(canPullToRefresh());
      if (!mobile) setIsSidebarOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Clearing module caches plus a new key remounts the active tab and refetches data.
  const handleRefresh = useCallback(() => {
    clearHomeCache();
    clearSingleCache();
    clearSeriesCache();
    setRefreshKey((key) => key + 1);
  }, []);

  const {
    pullDistance,
    isRefreshing,
    onTouchStart,
    onTouchMove,
    onTouchEnd,
    onTouchCancel,
  } = usePullToRefresh(scrollRef, handleRefresh, { enabled: refreshEnabled });

  const showIndicator = pullDistance > 0 || isRefreshing;

  return (
    <div className="page-enter" style={{
      width: '100vw',
      height: '100vh',
      backgroundColor: theme.colors.bgDeep,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      position: 'relative',
      boxSizing: 'border-box',
    }}>
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden', position: 'relative' }}>
        {/* TV Sidebar Drawer Component */}
        <TVSidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          isMobile={isMobile}
        />

        {/* Main Content Area */}
        <div
          ref={scrollRef}
          className="scrollable-content"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onTouchCancel={onTouchCancel}
          style={{
            marginLeft: isMobile ? 0 : theme.sidebar.width,
            width: isMobile ? '100%' : `calc(100vw - ${theme.sidebar.width})`,
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            overflowY: 'auto',
            overscrollBehaviorY: 'contain',
            position: 'relative',
            boxSizing: 'border-box',
            transition: 'margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1), width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        >
          {/* Top Header Bar: Left Menu (Mobile) | Center SearchBar | Right Logo Only (Mobile) */}
          <header style={{
            width: '100%',
            minHeight: '60px',
            backgroundColor: theme.colors.bgPrimary,
            borderBottom: `1px solid ${theme.colors.border}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: isMobile ? 'space-between' : 'center',
            padding: isMobile ? '8px 12px' : '10px 28px',
            boxSizing: 'border-box',
            position: 'sticky',
            top: 0,
            zIndex: 40,
            flexShrink: 0,
            gap: isMobile ? '8px' : '20px',
          }}>
            {/* Left: Menu toggle button (Mobile only) */}
            {isMobile && (
              <button
                type="button"
                onClick={() => setIsSidebarOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                style={{
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '6px',
                  borderRadius: theme.radius.sm,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: theme.colors.accent,
                  flexShrink: 0,
                }}
              >
                <Icon name={icons.menu} size={24} color={theme.colors.accent} />
              </button>
            )}

            {/* Middle: Search Bar with live results */}
            <div style={{ flex: 1, display: 'flex', justifyContent: 'center', maxWidth: isMobile ? '520px' : '640px' }}>
              <HeaderSearchBar />
            </div>

            {/* Right: theme switch (all sizes) + logo on mobile */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
              {isMobile && (
                <img
                  src="/favicon.svg"
                  alt="Ghost TV Logo"
                  style={{
                    width: '28px',
                    height: '28px',
                    objectFit: 'contain',
                    filter: `drop-shadow(0 2px 8px ${theme.colors.accentSoft})`,
                  }}
                />
              )}
              <ThemeToggle />
            </div>
          </header>

          {/* Pull-to-refresh indicator */}
          {showIndicator && (
            <div style={{
              position: 'absolute',
              top: '68px',
              left: 0,
              right: 0,
              zIndex: 45,
              display: 'flex',
              justifyContent: 'center',
              pointerEvents: 'none',
              transform: `translateY(${Math.max(0, pullDistance - 48)}px)`,
              opacity: isRefreshing ? 1 : Math.min(pullDistance / 48, 1),
              transition: isRefreshing ? 'transform 0.2s ease, opacity 0.2s ease' : 'none',
            }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 14px',
                borderRadius: theme.radius.full,
                backgroundColor: theme.colors.bgElevated,
                border: `1px solid ${theme.colors.borderLight}`,
                boxShadow: theme.shadow.md,
                color: theme.colors.accent,
                fontSize: '13px',
                fontWeight: 600,
              }}>
                <Icon
                  name={icons.loading}
                  size={16}
                  color={theme.colors.accent}
                  spin={isRefreshing || pullDistance >= 64}
                />
                {isRefreshing
                  ? 'Đang làm mới...'
                  : pullDistance >= 64
                    ? 'Buông để làm mới'
                    : 'Kéo để làm mới'}
              </div>
            </div>
          )}

          <div style={{
            padding: isMobile ? '16px 14px 0' : '28px 40px 0',
            flex: '1 0 auto',
            width: '100%',
            boxSizing: 'border-box',
          }}>
            <PageTransition key={refreshKey} className="page-enter-fast">
              <Outlet />
            </PageTransition>
          </div>
          <Footer />
        </div>
      </div>
    </div>
  );
}
