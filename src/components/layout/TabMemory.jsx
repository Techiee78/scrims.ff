import { createContext, useCallback, useContext, useEffect, useMemo, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

// User-facing tab roots; deeper screens remain associated with their parent tab.
export const TAB_ROOTS = ['/', '/tournaments', '/my-matches', '/wallet'];

export function tabRootOf(pathname) {
  if (pathname === '/') return '/';
  return TAB_ROOTS.find((root) => root !== '/' && (root === pathname || pathname.startsWith(`${root}/`))) || null;
}

const TabMemoryContext = createContext(null);

export function TabMemoryProvider({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const lastPath = useRef({});
  const scrollByPath = useRef({});

  useEffect(() => {
    const { pathname } = location;
    const root = tabRootOf(pathname);
    if (root) lastPath.current[root] = pathname;

    const remember = () => {
      scrollByPath.current[pathname] = window.scrollY;
    };
    remember();
    window.addEventListener('scroll', remember, { passive: true });
    return () => {
      remember();
      window.removeEventListener('scroll', remember);
    };
  }, [location.pathname]);

  useEffect(() => {
    const y = scrollByPath.current[location.pathname] ?? 0;
    if (y <= 0) return undefined;
    const frame = window.requestAnimationFrame(() => {
      window.scrollTo({ top: y, left: 0, behavior: 'instant' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname]);

  const onTabClick = useCallback(
    (root, isActive) => {
      if (isActive) {
        navigate(root);
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        return;
      }
      navigate(lastPath.current[root] || root);
    },
    [navigate]
  );

  const value = useMemo(() => ({ onTabClick }), [onTabClick]);
  return <TabMemoryContext.Provider value={value}>{children}</TabMemoryContext.Provider>;
}

export function useTabMemory() {
  return useContext(TabMemoryContext);
}
