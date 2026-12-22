import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { applyRouteSeo } from './seo';

export type PagePath =
  | '/'
  | '/about-us'
  | '/our-services'
  | '/hotel-resort-marketing'
  | '/restaurant-marketing'
  | '/privilege-card-programmes'
  | '/customer-loyalty-programmes'
  | '/why-choose-us'
  | '/how-it-works'
  | '/our-clients'
  | '/testimonials'
  | '/contact-us'
  | '/404';

const LEGACY_REDIRECTS: Record<string, PagePath> = {
  '/about': '/about-us',
  '/services': '/our-services',
  '/clients': '/our-clients',
  '/contact': '/contact-us',
};

const VALID_PATHS: PagePath[] = [
  '/',
  '/about-us',
  '/our-services',
  '/hotel-resort-marketing',
  '/restaurant-marketing',
  '/privilege-card-programmes',
  '/customer-loyalty-programmes',
  '/why-choose-us',
  '/how-it-works',
  '/our-clients',
  '/testimonials',
  '/contact-us',
  '/404',
];

function normalizePath(input: string): PagePath {
  const withoutQuery = input.split('?')[0].split('#')[0];
  const withLeadingSlash = withoutQuery.startsWith('/')
    ? withoutQuery
    : `/${withoutQuery}`;
  const trimmed =
    withLeadingSlash.length > 1
      ? withLeadingSlash.replace(/\/+$/, '')
      : withLeadingSlash;

  if (LEGACY_REDIRECTS[trimmed]) {
    return LEGACY_REDIRECTS[trimmed];
  }
  return VALID_PATHS.includes(trimmed as PagePath)
    ? (trimmed as PagePath)
    : '/404';
}

function parseHashPath(): PagePath {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '/') return '/';
  return normalizePath(raw);
}

export interface NavigateOptions {
  category?: string;
  service?: string;
}

interface RouterContextValue {
  path: PagePath;
  preselectedCategory?: string;
  preselectedService?: string;
  navigate: (nextPath: PagePath | string, options?: NavigateOptions) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState<PagePath>(() =>
    typeof window !== 'undefined' ? parseHashPath() : '/',
  );
  const [preselectedCategory, setPreselectedCategory] = useState<string>();
  const [preselectedService, setPreselectedService] = useState<string>();

  useEffect(() => {
    applyRouteSeo(path);
  }, [path]);

  useEffect(() => {
    const onHashChange = () => {
      setPath(parseHashPath());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback(
    (nextPath: PagePath | string, options?: NavigateOptions) => {
      const resolved = normalizePath(nextPath);
      if (options?.category !== undefined) {
        setPreselectedCategory(options.category);
      }
      if (options?.service !== undefined) {
        setPreselectedService(options.service);
      }
      const targetHash = resolved === '/' ? '#/' : `#${resolved}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      setPath(resolved);
    },
    [],
  );

  return (
    <RouterContext.Provider
      value={{ path, preselectedCategory, preselectedService, navigate }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}
