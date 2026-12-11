import App from '../App';
import { useThemeMode } from '../styles/themeModeContext';

/**
 * Most components read colors straight from `theme.colors` in inline styles.
 * Keying the app on the mode forces the whole subtree to re-render when the
 * theme changes, so the switch applies instantly without a page reload.
 */
export function ThemedApp() {
  const { mode } = useThemeMode();
  return <App key={mode} />;
}
