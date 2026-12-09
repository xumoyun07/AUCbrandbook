import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import type { AuthUser } from './types/auth';
import {
  getInitialLanguage,
  LANG_STORAGE_KEY,
  type Language,
} from './data/i18n';
import { PROGRAMMES } from './data/catalog';
import type { RoleId } from './data/platformData';
import { buildPublicPath, inferRoleFromScreenId, resolveClientPathname } from './utils/clientRoute';
import { stripBase, withBase } from './utils/basePath';
import type { HomeNewsData, NewsIndexData } from './utils/newsMap';
import type { NewsArticle, Programme } from './data/catalog';
import type { SchoolDetailData } from './utils/catalogMap';
import type { CatalogIndexData } from './server/publicCatalog';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PageFigure } from './components/PageFigure';
import { PortalLogin } from './components/PortalLogin';
import { BrandbookChapterLayout } from './components/brandbook/BrandbookChapterLayout';
import { BrandbookChrome } from './components/brandbook/BrandbookChrome';
import { BrandbookHome } from './components/brandbook/BrandbookHome';
import { BrandbookLenisProvider } from './components/brandbook/BrandbookLenisProvider';
import { useThemeAndDensity } from './utils/theme';

// Route-level lazy chunks + explicit prefetch-on-intent loaders
const loadPlatformPortal = () =>
  import('./components/PlatformPortal').then((m) => ({ default: m.PlatformPortal }));
const loadProgrammesView = () => import('./components/ProgrammesView');
const loadPublicSubpages = () => import('./components/PublicSubpages');
const loadNewsViews = () => import('./components/NewsViews');
const loadLegacyUrlMapView = () =>
  import('./components/LegacyUrlMapView').then((m) => ({ default: m.LegacyUrlMapView }));
const loadDesignSystemView = () =>
  import('./components/DesignSystemView').then((m) => ({ default: m.DesignSystemView }));
const loadCommandPalette = () =>
  import('./components/CommandPalette').then((m) => ({ default: m.CommandPalette }));

const PlatformPortal = lazy(loadPlatformPortal);
const ProgrammesIndex = lazy(() =>
  loadProgrammesView().then((m) => ({ default: m.ProgrammesIndex }))
);
const ProgrammeDetail = lazy(() =>
  loadProgrammesView().then((m) => ({ default: m.ProgrammeDetail }))
);
const SchoolsIndexView = lazy(() =>
  loadPublicSubpages().then((m) => ({ default: m.SchoolsIndexView }))
);
const SchoolDetailView = lazy(() =>
  loadPublicSubpages().then((m) => ({ default: m.SchoolDetailView }))
);
const AdmissionsView = lazy(() =>
  loadPublicSubpages().then((m) => ({ default: m.AdmissionsView }))
);
const FeesView = lazy(() => loadPublicSubpages().then((m) => ({ default: m.FeesView })));
const ResearchView = lazy(() => loadPublicSubpages().then((m) => ({ default: m.ResearchView })));
const CampusLifeView = lazy(() =>
  loadPublicSubpages().then((m) => ({ default: m.CampusLifeView }))
);
const LanguageCentreView = lazy(() =>
  loadPublicSubpages().then((m) => ({ default: m.LanguageCentreView }))
);
const AboutView = lazy(() => loadPublicSubpages().then((m) => ({ default: m.AboutView })));
const PublicAgentsView = lazy(() =>
  loadPublicSubpages().then((m) => ({ default: m.PublicAgentsView }))
);
const ContactView = lazy(() => loadPublicSubpages().then((m) => ({ default: m.ContactView })));
const PrivacyNoticeView = lazy(() =>
  loadPublicSubpages().then((m) => ({ default: m.PrivacyNoticeView }))
);
const AccessibilityAndMobileView = lazy(() =>
  loadPublicSubpages().then((m) => ({ default: m.AccessibilityAndMobileView }))
);
const NotFoundView = lazy(() => loadPublicSubpages().then((m) => ({ default: m.NotFoundView })));
const NewsIndexView = lazy(() => loadNewsViews().then((m) => ({ default: m.NewsIndexView })));
const ArticleDetailView = lazy(() =>
  loadNewsViews().then((m) => ({ default: m.ArticleDetailView }))
);
const LegacyUrlMapView = lazy(loadLegacyUrlMapView);
const DesignSystemView = lazy(loadDesignSystemView);
const CommandPalette = lazy(loadCommandPalette);

type AppMode = 'public' | 'portal';

function RouteSkeleton() {
  return (
    <div className="ds-section mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8" aria-busy="true" aria-label="Loading view">
      <div className="h-4 w-40 animate-pulse bg-[var(--bg-inset)]" />
      <div className="mt-3 h-10 w-2/3 max-w-xl animate-pulse bg-[var(--bg-surface-alt)]" />
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="h-32 animate-pulse border border-[var(--border-subtle)] bg-[var(--bg-surface)]" />
        <div className="h-32 animate-pulse border border-[var(--border-subtle)] bg-[var(--bg-surface)]" />
        <div className="h-32 animate-pulse border border-[var(--border-subtle)] bg-[var(--bg-surface)]" />
      </div>
    </div>
  );
}

function readInitialRoute(rawUrl?: string): {
  mode: AppMode;
  page: string;
  slug?: string;
  tab?: string;
  portalRole: RoleId;
  portalScreen: string;
} {
  if (typeof window === 'undefined' && !rawUrl) {
    return { mode: 'public', page: 'home', portalRole: 'applicant', portalScreen: 'A05' };
  }
  const source = rawUrl ? new URL(rawUrl, 'http://ssr.local') : new URL(window.location.href);
  const params = new URLSearchParams(source.search);
  const view = params.get('view');
  const screen = params.get('screen') || 'A05';
  const queryPage = params.get('page');
  const slug = params.get('slug') || undefined;
  const tab = params.get('tab') || undefined;

  if (view === 'portal') {
    const portalRole = inferRoleFromScreenId(screen);
    return { mode: 'portal', page: 'home', portalRole, portalScreen: screen };
  }
  if (queryPage) {
    // Normalize legacy ?page=foundations alias to ?page=design-system
    const normalizedPage = queryPage === 'foundations' ? 'design-system' : queryPage;
    return {
      mode: 'public',
      page: normalizedPage,
      slug,
      tab,
      portalRole: 'applicant',
      portalScreen: 'A05',
    };
  }
  const pathname = stripBase(source.pathname).replace(/^\/(en|ms)(?=\/|$)/i, '') || '/';
  if (pathname && pathname !== '/') {
    const resolved = resolveClientPathname(pathname);
    return {
      mode: 'public',
      page: resolved.page,
      slug: resolved.slug,
      tab: resolved.tab,
      portalRole: 'applicant',
      portalScreen: 'A05',
    };
  }
  return { mode: 'public', page: 'home', slug, tab, portalRole: 'applicant', portalScreen: 'A05' };
}

export default function App({
  initialUrl,
  initialLang,
  initialThemeChoice,
  initialDensity,
  homeNews,
  newsIndex,
  newsArticle,
  programmeDetail,
  schoolDetail,
  catalogIndex,
}: {
  initialUrl?: string;
  initialLang?: Language;
  initialThemeChoice?: 'light' | 'dark' | 'system' | null;
  initialDensity?: 'comfortable' | 'compact' | null;
  homeNews?: HomeNewsData | null;
  newsIndex?: NewsIndexData | null;
  newsArticle?: NewsArticle | null;
  programmeDetail?: Programme | null;
  schoolDetail?: SchoolDetailData | null;
  catalogIndex?: CatalogIndexData | null;
} = {}) {
  const initial = readInitialRoute(initialUrl);
  const [lang, setLang] = useState<Language>(initialLang ?? getInitialLanguage);
  const [mode, setMode] = useState<AppMode>(initial.mode);
  const [page, setPage] = useState<string>(initial.page);
  const [slug, setSlug] = useState<string | undefined>(initial.slug);
  const [tab, setTab] = useState<string | undefined>(initial.tab);
  const [portalRole, setPortalRole] = useState<RoleId>(initial.portalRole);
  const [portalScreen, setPortalScreen] = useState<string>(initial.portalScreen);
  const [activePortalContext, setActivePortalContext] = useState<{ role: RoleId; screenId: string }>({
    role: initial.portalRole,
    screenId: initial.portalScreen,
  });
  const [applyProgSlug, setApplyProgSlug] = useState<string | undefined>(undefined);

  const themeController = useThemeAndDensity(
    {
      shell: mode,
      role: activePortalContext.role,
      screenId: activePortalContext.screenId,
    },
    { themeChoice: initialThemeChoice, density: initialDensity }
  );

  const [shortlist, setShortlist] = useState<string[]>([
    'diploma-in-pharmacy',
    'bachelor-of-software-engineering-hons',
  ]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('auc_one_shortlist');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setShortlist(parsed);
      }
    } catch {
      // keep default shortlist
    }
  }, []);

  const [cmdOpen, setCmdOpen] = useState(false);
  const [indexMenuOpen, setIndexMenuOpen] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [workspaceToken, setWorkspaceToken] = useState<string | null>(null);
  const firebaseListenerStartedRef = useRef(false);
  const firebaseUnsubRef = useRef<(() => void) | undefined>(undefined);

  // Suppress unused SSR homeNews prop warning cleanly while preserving SSR signature
  void homeNews;

  // Prefetch-on-intent triggers for heaviest user journeys
  const prefetchPortal = useCallback(() => {
    void loadPlatformPortal();
  }, []);
  const prefetchProgrammes = useCallback(() => {
    void loadProgrammesView();
  }, []);

  // Sync URL query params cleanly without page reload
  const pushUrl = useCallback((next: Record<string, string | undefined>) => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries(next)) {
      if (v) params.set(k, v);
    }
    const qs = params.toString();
    const base = withBase(lang === 'ms' ? '/ms' : '/en');
    window.history.replaceState({}, '', qs ? `${base}/?${qs}` : base);
  }, [lang]);

  // Language switch rewrites the locale prefix without losing the current view.
  const syncLocalePrefix = (nextLang: Language) => {
    if (typeof window === 'undefined') return;
    const base = withBase(nextLang === 'ms' ? '/ms' : '/en');
    const bare = stripBase(window.location.pathname).replace(/^\/(en|ms)(?=\/|$)/i, '') || '/';
    window.history.replaceState({}, '', base + (bare === '/' ? '' : bare) + (window.location.search || ''));
  };

  // On-demand Firebase Auth listener — NEVER loaded on public pages or initial render.
  // Invoked only when the user opens Workspace & AI Hub or triggers Google Sign-In.
  const ensureFirebaseSession = useCallback(async () => {
    if (firebaseListenerStartedRef.current) return;
    firebaseListenerStartedRef.current = true;
    try {
      const fb = await import('./lib/firebase');
      void fb.testFirestoreConnection();
      firebaseUnsubRef.current = fb.initAuthListener((authUser, token) => {
        setUser(authUser);
        setWorkspaceToken(token);
        if (authUser) {
          fb.loadShortlist(authUser.uid)
            .then((saved) => {
              if (saved.length > 0) setShortlist(saved);
            })
            .catch(() => {
              // fallback to local shortlist cleanly
            });
        }
      });
    } catch {
      firebaseListenerStartedRef.current = false;
    }
  }, []);

  useEffect(() => {
    return () => {
      firebaseUnsubRef.current?.();
      firebaseUnsubRef.current = undefined;
    };
  }, []);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLanguageChange = (nextLang: Language) => {
    setLang(nextLang);
    syncLocalePrefix(nextLang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // ignore
    }
    if (user) {
      void import('./lib/firebase')
        .then((fb) =>
          fb.persistUserPreferences({
            uid: user.uid,
            displayName: user.displayName || user.email || 'AUC User',
            language: nextLang,
            marketingConsent: false,
          })
        )
        .catch(() => {});
    }
  };

  const handleToggleShortlist = (progSlug: string) => {
    setShortlist((prev) => {
      const next = prev.includes(progSlug)
        ? prev.filter((s) => s !== progSlug)
        : [...prev, progSlug].slice(0, 10);
      try {
        window.localStorage.setItem('auc_one_shortlist', JSON.stringify(next));
      } catch {
        // ignore
      }
      if (user) {
        void import('./lib/firebase')
          .then((fb) => fb.persistShortlist(user.uid, next))
          .catch(() => {});
      }
      return next;
    });
  };

  const navigatePublic = (nextPage: string, nextSlug?: string, nextTab?: string) => {
    const resolvedPage = nextPage === 'foundations' ? 'design-system' : nextPage;
    const commitNavigation = () => {
      setMode('public');
      setPage(resolvedPage);
      setSlug(nextSlug);
      setTab(nextTab);
      setIndexMenuOpen(false);
      if (typeof window !== 'undefined') {
        const targetPath = buildPublicPath(resolvedPage, nextSlug, nextTab);
        const base = withBase(lang === 'ms' ? '/ms' : '/en');
        window.history.replaceState({}, '', base + (targetPath === '/' ? '' : targetPath));
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const doc = typeof document !== 'undefined'
      ? (document as Document & { startViewTransition?: (cb: () => void) => unknown })
      : null;

    if (doc && typeof doc.startViewTransition === 'function' && !reducedMotion) {
      doc.startViewTransition(commitNavigation);
    } else {
      commitNavigation();
    }
  };

  const openPortal = (targetScreen = 'A02', targetRole?: RoleId, progSlug?: string) => {
    const resolvedRole: RoleId = targetRole || inferRoleFromScreenId(targetScreen);
    setPortalRole(resolvedRole);
    setPortalScreen(targetScreen);
    setActivePortalContext({ role: resolvedRole, screenId: targetScreen });
    setApplyProgSlug(progSlug);
    setMode('portal');
    setIndexMenuOpen(false);
    pushUrl({ view: 'portal', screen: targetScreen });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSignIn = async () => {
    const fb = await import('./lib/firebase');
    if (!firebaseListenerStartedRef.current) {
      firebaseListenerStartedRef.current = true;
      void fb.testFirestoreConnection();
      firebaseUnsubRef.current = fb.initAuthListener((authUser, token) => {
        setUser(authUser);
        setWorkspaceToken(token);
      });
    }
    const { user: signedUser, accessToken } = await fb.signInWithGoogleWorkspace();
    setUser(signedUser);
    setWorkspaceToken(accessToken);
    if (signedUser) {
      fb.loadShortlist(signedUser.uid)
        .then((saved) => {
          if (saved.length > 0) setShortlist(saved);
        })
        .catch(() => {});
    }
  };

  const handleSignOut = async () => {
    const { signOutAccount } = await import('./lib/firebase');
    await signOutAccount();
    setUser(null);
    setWorkspaceToken(null);
  };

  const handlePortalContextChange = useCallback((nextRole: RoleId, nextScreenId: string) => {
    setActivePortalContext((prev) =>
      prev.role === nextRole && prev.screenId === nextScreenId
        ? prev
        : { role: nextRole, screenId: nextScreenId }
    );
  }, []);

  const [clientProgramme, setClientProgramme] = useState<Programme | null>(null);
  const [clientSchool, setClientSchool] = useState<SchoolDetailData | null>(null);

  useEffect(() => {
    if (mode !== 'public' || page !== 'programme' || !slug || programmeDetail) return;
    let cancelled = false;
    fetch('/api/public/programme/' + encodeURIComponent(slug))
      .then((response) => (response.ok ? response.json() : null))
      .then((data: Programme | null) => {
        if (!cancelled && data && data.slug === slug) setClientProgramme(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [mode, page, slug, programmeDetail]);

  useEffect(() => {
    if (mode !== 'public' || page !== 'school' || !slug || schoolDetail) return;
    let cancelled = false;
    fetch('/api/public/school/' + encodeURIComponent(slug))
      .then((response) => (response.ok ? response.json() : null))
      .then((data: SchoolDetailData | null) => {
        if (!cancelled && data && data.school?.slug === slug) setClientSchool(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [mode, page, slug, schoolDetail]);

  const selectedProgramme =
    (clientProgramme && clientProgramme.slug === slug ? clientProgramme : programmeDetail) ??
    (slug ? PROGRAMMES.find((p) => p.slug === slug) ?? PROGRAMMES[0] : PROGRAMMES[0]);
  const effectiveSchoolDetail =
    clientSchool && clientSchool.school?.slug === slug ? clientSchool : schoolDetail;

  return (
    <ErrorBoundary onReset={() => navigatePublic('home')}>
      <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[var(--accent-solid)] focus:px-4 focus:py-2 focus:text-sm focus:text-[var(--accent-contrast)]"
        >
          Skip to main content
        </a>

        {mode === 'portal' ? (
          user ? (
          <div id="main-content">
            <Suspense fallback={<RouteSkeleton />}>
              <PlatformPortal
                key={`${portalRole}-${portalScreen}-${applyProgSlug || ''}`}
                lang={lang}
                initialRole={portalRole}
                initialScreen={portalScreen}
                initialProgrammeSlug={applyProgSlug}
                user={user}
                workspaceToken={workspaceToken}
                themeController={themeController}
                onContextChange={handlePortalContextChange}
                onSignIn={handleSignIn}
                onSignOut={handleSignOut}
                onOpenWorkspaceHub={() => {
                  void ensureFirebaseSession();
                }}
                onExitToPublic={() => navigatePublic('home')}
                onOpenCommandPalette={() => setCmdOpen(true)}
              />
            </Suspense>
          </div>
          ) : (
            <PortalLogin
              resolvedTheme={themeController.resolvedTheme}
              onToggleTheme={() =>
                themeController.setThemeChoice(
                  themeController.resolvedTheme === 'dark' ? 'light' : 'dark'
                )
              }
              onGoogleSignIn={handleSignIn}
              onExitToPublic={() => navigatePublic('home')}
              onChooseAudience={(audience) => {
                if (audience === 'student') {
                  setPortalRole('student');
                  setPortalScreen('S01');
                } else {
                  setPortalRole('lecturer');
                  setPortalScreen('L01');
                }
              }}
            />
          )
        ) : (
          <BrandbookLenisProvider
            routeKey={`${page}:${slug || ''}:${tab || ''}:${lang}`}
            overlayOpen={cmdOpen || indexMenuOpen}
          >
            <BrandbookChrome
              lang={lang}
              currentPage={page}
              resolvedTheme={themeController.resolvedTheme}
              themeChoice={themeController.themeChoice}
              onChangeTheme={themeController.setThemeChoice}
              onNavigatePage={(p) => navigatePublic(p)}
              onStartApply={() => openPortal('A05', 'applicant')}
              onOpenPortal={() => openPortal('A02', 'applicant')}
              onOpenSearch={() => setCmdOpen(true)}
              onLanguageChange={handleLanguageChange}
              onMenuOpenChange={setIndexMenuOpen}
            />

            {page === 'home' ? (
              <main id="main-content">
                <BrandbookHome
                  lang={lang}
                  resolvedTheme={themeController.resolvedTheme}
                  onNavigatePage={(p, s) => navigatePublic(p, s)}
                  onStartApply={(s) => openPortal('A05', 'applicant', s)}
                  onOpenPortal={() => openPortal('A02', 'applicant')}
                />
              </main>
            ) : (
              <BrandbookChapterLayout
                page={page}
                lang={lang}
                resolvedTheme={themeController.resolvedTheme}
                onNavigatePage={(p) => navigatePublic(p)}
                onStartApply={() => openPortal('A05', 'applicant')}
                onOpenPortal={(scr) => openPortal(scr || 'A02', 'applicant')}
                onPrefetchProgrammes={prefetchProgrammes}
                onPrefetchPortal={prefetchPortal}
              >
                <Suspense fallback={<RouteSkeleton />}>
                  {page === 'programmes' && (
                    <ProgrammesIndex
                      lang={lang}
                      programmes={catalogIndex?.programmes}
                      schools={catalogIndex?.schools}
                      shortlist={shortlist}
                      onToggleShortlist={handleToggleShortlist}
                      onSelectProgramme={(s) => navigatePublic('programme', s)}
                      onStartApply={(s) => openPortal('A05', 'applicant', s)}
                    />
                  )}
                  {page === 'programme' && (
                    <ProgrammeDetail
                      programme={selectedProgramme}
                      lang={lang}
                      isShortlisted={shortlist.includes(selectedProgramme.slug)}
                      onToggleShortlist={handleToggleShortlist}
                      onBack={() => navigatePublic('programmes')}
                      onSelectSchool={(s) => navigatePublic('school', s)}
                      onStartApply={(s) => openPortal('A05', 'applicant', s)}
                    />
                  )}
                  {page === 'schools' && (
                    <SchoolsIndexView
                      lang={lang}
                      onNavigatePage={navigatePublic}
                      programmes={catalogIndex?.programmes}
                      schools={catalogIndex?.schools}
                    />
                  )}
                  {page === 'school' && (
                    <SchoolDetailView
                      slug={slug || 'visual-communication'}
                      lang={lang}
                      onNavigatePage={navigatePublic}
                      onStartApply={(s) => openPortal('A05', 'applicant', s)}
                      detail={effectiveSchoolDetail}
                    />
                  )}
                  {page === 'admissions' && (
                    <AdmissionsView
                      lang={lang}
                      initialTab={tab}
                      onStartApply={(s) => openPortal('A05', 'applicant', s)}
                      onNavigatePage={navigatePublic}
                    />
                  )}
                  {page === 'fees' && (
                    <FeesView
                      lang={lang}
                      initialTab={tab}
                      onOpenPortal={(scr) => openPortal(scr || 'S08', 'student')}
                      onNavigatePage={navigatePublic}
                      onStartApply={(s) => openPortal('A05', 'applicant', s)}
                    />
                  )}
                  {page === 'news' && (
                    <NewsIndexView lang={lang} onNavigatePage={navigatePublic} articles={newsIndex?.items} />
                  )}
                  {page === 'article' && (
                    <ArticleDetailView
                      slug={slug || 'auc-one-unified-platform-launch-2026'}
                      lang={lang}
                      onNavigatePage={navigatePublic}
                    />
                  )}
                  {page === 'research' && <ResearchView lang={lang} />}
                  {page === 'campus-life' && (
                    <CampusLifeView
                      lang={lang}
                      onOpenPortal={(scr) => openPortal(scr || 'S15', 'student')}
                    />
                  )}
                  {page === 'language-centre' && (
                    <LanguageCentreView
                      lang={lang}
                      onStartApply={(s) => openPortal('A05', 'applicant', s)}
                    />
                  )}
                  {page === 'about' && (
                    <AboutView lang={lang} onNavigatePage={navigatePublic} />
                  )}
                  {page === 'agents' && (
                    <PublicAgentsView
                      lang={lang}
                      currentUid={user?.uid}
                      onOpenPortal={(scr) => openPortal(scr || 'G02', 'agent')}
                    />
                  )}
                  {page === 'contact' && <ContactView currentUid={user?.uid} />}
                  {page === 'privacy' && <PrivacyNoticeView />}
                  {page === 'accessibility' && (
                    <AccessibilityAndMobileView onNavigatePage={navigatePublic} />
                  )}
                  {(page === 'design-system' || page === 'foundations') && (
                    <DesignSystemView
                      activeTheme={themeController.resolvedTheme}
                      activeDensity={themeController.density}
                      onNavigatePage={navigatePublic}
                    />
                  )}
                  {page === 'url-map' && <LegacyUrlMapView onNavigatePage={navigatePublic} />}
                  {page === 'search' && (
                    <ProgrammesIndex
                      lang={lang}
                      shortlist={shortlist}
                      onToggleShortlist={handleToggleShortlist}
                      onSelectProgramme={(s) => navigatePublic('programme', s)}
                      onStartApply={(s) => openPortal('A05', 'applicant', s)}
                    />
                  )}
                  {![
                    'home',
                    'programmes',
                    'programme',
                    'schools',
                    'school',
                    'admissions',
                    'fees',
                    'news',
                    'article',
                    'research',
                    'campus-life',
                    'language-centre',
                    'about',
                    'agents',
                    'contact',
                    'privacy',
                    'accessibility',
                    'design-system',
                    'foundations',
                    'url-map',
                    'search',
                  ].includes(page) && <NotFoundView onNavigatePage={navigatePublic} />}
                </Suspense>

                {page !== 'not-found' && page !== 'design-system' && page !== 'foundations' && (
                  <PageFigure page={page} />
                )}
              </BrandbookChapterLayout>
            )}
          </BrandbookLenisProvider>
        )}

        {/* GLOBAL COMMAND PALETTE (⌘K) — Lazy-loaded only when opened */}
        {cmdOpen && (
          <Suspense fallback={null}>
            <CommandPalette
              open={cmdOpen}
              onClose={() => setCmdOpen(false)}
              lang={lang}
              onSelectProgramme={(s) => {
                setCmdOpen(false);
                navigatePublic('programme', s);
              }}
              onSelectSchool={(s) => {
                setCmdOpen(false);
                navigatePublic('school', s);
              }}
              onSelectArticle={(s) => {
                setCmdOpen(false);
                navigatePublic('article', s);
              }}
              onSelectPortalScreen={(r, scr) => {
                setCmdOpen(false);
                openPortal(scr, r);
              }}
            />
          </Suspense>
        )}
      </div>
    </ErrorBoundary>
  );
}