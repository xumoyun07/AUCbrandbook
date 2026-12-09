import { useEffect, useRef, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useLenis } from 'lenis/react';
import type { Language } from '../../data/i18n';
import type { ResolvedTheme, ThemeChoice } from '../../utils/theme';
import { AlfaDeltaMark } from './AlfaBrandMarks';
import './brandbook.css';

export type ChromeTheme = 'dark' | 'light' | 'accent' | 'photo';

export interface BrandbookChapterMeta {
  id: string;
  index: string;
  en: string;
  ms: string;
}

export const BRANDBOOK_CHAPTERS: BrandbookChapterMeta[] = [
  { id: 'home', index: '00', en: 'ALFA Flagship', ms: 'Utama ALFA' },
  { id: 'programmes', index: '01', en: 'Programmes (62)', ms: 'Program (62)' },
  { id: 'schools', index: '02', en: 'Specialist Schools (8)', ms: 'Sekolah Khusus (8)' },
  { id: 'admissions', index: '03', en: 'Admissions & EMGS', ms: 'Kemasukan & EMGS' },
  { id: 'fees', index: '04', en: 'Fees & Billplz', ms: 'Yuran & Billplz' },
  { id: 'news', index: '05', en: 'Campus Dispatches', ms: 'Berita Kampus' },
  { id: 'about', index: '06', en: 'Heritage & Governance', ms: 'Warisan & Tadbir Urus' },
  { id: 'research', index: '07', en: 'Research Hub (RMC)', ms: 'Pusat Penyelidikan' },
  { id: 'campus-life', index: '08', en: 'Campus Life · USJ 1', ms: 'Kehidupan Kampus' },
  { id: 'language-centre', index: '09', en: 'Language Centre (PILC)', ms: 'Pusat Bahasa (PILC)' },
  { id: 'agents', index: '10', en: 'Authorised Agents', ms: 'Ejen Rasmi' },
  { id: 'contact', index: '11', en: 'Contact & USJ 1 Map', ms: 'Hubungi & Peta USJ 1' },
  { id: 'design-system', index: '12', en: 'Design & Motion Spec', ms: 'Sistem Reka & Motion' },
  { id: 'accessibility', index: '13', en: 'WCAG 2.2 & Architecture', ms: 'WCAG 2.2 & Seni Bina' },
];

const HOME_SPREADS: Array<{ anchor: string; num: string; en: string; ms: string }> = [
  { anchor: 'act-monolith', num: '01', en: 'Campus & Vision', ms: 'Kampus & Visi' },
  { anchor: 'act-craft', num: '02', en: 'Craft & R.A.I.S.E.', ms: 'Warisan & R.A.I.S.E.' },
  { anchor: 'act-schools', num: '03', en: '8 Specialist Schools', ms: '8 Sekolah Khusus' },
  { anchor: 'act-studios', num: '04', en: 'Studios & Cohort', ms: 'Studio & Kohort' },
  { anchor: 'act-admissions', num: '05', en: 'Admissions & News', ms: 'Kemasukan & Berita' },
  { anchor: 'act-campus', num: '06', en: 'USJ 1 Finale', ms: 'Kampus USJ 1' },
];

interface BrandbookChromeProps {
  lang: Language;
  currentPage: string;
  resolvedTheme: ResolvedTheme;
  themeChoice: ThemeChoice;
  onChangeTheme: (next: ThemeChoice) => void;
  onNavigatePage: (page: string) => void;
  onStartApply: () => void;
  onOpenPortal: () => void;
  onOpenSearch: () => void;
  onLanguageChange: (lang: Language) => void;
  onMenuOpenChange?: (open: boolean) => void;
}

export function BrandbookChrome({
  lang,
  currentPage,
  resolvedTheme,
  themeChoice,
  onChangeTheme,
  onNavigatePage,
  onStartApply,
  onOpenPortal,
  onOpenSearch,
  onLanguageChange,
  onMenuOpenChange,
}: BrandbookChromeProps) {
  const lenis = useLenis();
  const defaultPolarity: ChromeTheme = resolvedTheme === 'dark' ? 'dark' : 'light';
  const [topTheme, setTopTheme] = useState<ChromeTheme>(defaultPolarity);
  const [bottomTheme, setBottomTheme] = useState<ChromeTheme>(defaultPolarity);
  const [chapterDocked, setChapterDocked] = useState(false);
  const [chromePaused, setChromePaused] = useState(false);
  const [sceneIndex, setSceneIndex] = useState('01');
  const [sceneLabel, setSceneLabel] = useState('CAMPUS & VISION');
  const [scrollPct, setScrollPct] = useState(0);
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  const setMenuOpen = (next: boolean) => {
    setOpen(next);
    onMenuOpenChange?.(next);
  };

  useEffect(() => {
    let frame = 0;
    const fallbackTheme: ChromeTheme = resolvedTheme === 'dark' ? 'dark' : 'light';

    const readSectionTheme = (el: HTMLElement | null): ChromeTheme | null => {
      if (!el) return null;
      const bb = el.getAttribute('data-bb-theme') as ChromeTheme | null;
      if (bb) return bb;
      const dt = el.getAttribute('data-theme') as ChromeTheme | null;
      return dt || null;
    };

    const update = () => {
      const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-bb-theme]'));
      const probeTop = 28;
      const probeMid = window.innerHeight * 0.5;
      const probeBottom = Math.max(probeTop + 1, window.innerHeight - 22);

      let topSection: HTMLElement | null = null;
      let midSection: HTMLElement | null = null;
      let bottomSection: HTMLElement | null = null;

      // Walk in reverse DOM order so higher z-index sections (like Scene 2 sliding over sticky Scene 1) win!
      for (let i = sections.length - 1; i >= 0; i--) {
        const s = sections[i];
        const r = s.getBoundingClientRect();
        if (!topSection && r.top <= probeTop && r.bottom > probeTop) {
          topSection = s;
        }
        if (!midSection && r.top <= probeMid && r.bottom > probeMid) {
          midSection = s;
        }
        if (!bottomSection && r.top <= probeBottom && r.bottom > probeBottom) {
          bottomSection = s;
        }
      }

      const resolvedTop = readSectionTheme(topSection || midSection) || fallbackTheme;
      const resolvedBottom = readSectionTheme(bottomSection || midSection) || fallbackTheme;

      setTopTheme(resolvedTop);
      setBottomTheme(resolvedBottom);
      setChapterDocked(window.scrollY > 24);

      const target = midSection || topSection || bottomSection;
      if (target) {
        setChromePaused(target.getAttribute('data-bb-chrome') === 'hidden');

        const idx = target.getAttribute('data-bb-index');
        const lbl = target.getAttribute('data-bb-label');
        if (idx) setSceneIndex(idx);
        if (lbl) setSceneLabel(lbl);
      } else {
        setChromePaused(false);
      }

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100)));
      setScrollPct(pct);
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [currentPage, resolvedTheme, lang]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  const go = (targetPage: string) => {
    setMenuOpen(false);
    onNavigatePage(targetPage);
  };

  const scrollToAnchor = (anchorId: string) => {
    const el = document.getElementById(anchorId);
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el, { offset: 0 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const jumpToSpread = (anchorId: string) => {
    setMenuOpen(false);
    if (currentPage !== 'home') {
      onNavigatePage('home');
      window.setTimeout(() => {
        scrollToAnchor(anchorId);
      }, 180);
      return;
    }
    scrollToAnchor(anchorId);
  };

  const toggleQuickTheme = () => {
    onChangeTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  const toggleQuickLanguage = () => {
    onLanguageChange(lang === 'en' ? 'ms' : 'en');
  };

  const activeChapter =
    BRANDBOOK_CHAPTERS.find(
      (c) =>
        c.id === currentPage ||
        (c.id === 'programmes' && (currentPage === 'programme' || currentPage === 'search')) ||
        (c.id === 'schools' && currentPage === 'school') ||
        (c.id === 'news' && currentPage === 'article') ||
        (c.id === 'accessibility' && (currentPage === 'url-map' || currentPage === 'privacy'))
    ) ?? BRANDBOOK_CHAPTERS[0];

  const isHome = currentPage === 'home';

  return (
    <>
      <div
        className={`bb-chrome ${chromePaused && !open ? 'bb-chrome--paused' : ''}`}
        data-chrome-theme={topTheme}
      >
        {/* TOP CORNERS — Persistent Editorial Frame */}
        <div
          className={`bb-chrome-top bb-chrome-band--${topTheme} ${
            chapterDocked ? 'bb-chrome-top--docked' : ''
          }`}
          data-nav-scrolled={chapterDocked ? 'true' : 'false'}
        >
          <button
            type="button"
            className="bb-chrome-brand"
            onClick={() => go('home')}
            aria-label="ALFA University College — Return to Brandbook Cover"
          >
            <AlfaDeltaMark variant="faceted" className="bb-chrome-delta" />
            <span>
              <strong>ALFA UNIVERSITY COLLEGE</strong>
              <small>SUBANG JAYA · DKU047(B)</small>
            </span>
          </button>

          <div className="bb-chrome-actions">
            {!isHome && (
              <>
                <button
                  type="button"
                  className="bb-chrome-btn bb-hide-mobile"
                  onClick={() => go('home')}
                >
                  ← {lang === 'ms' ? 'KULIT' : 'COVER'}
                </button>
                <span className="bb-chrome-sep bb-hide-mobile" aria-hidden="true">
                  |
                </span>
              </>
            )}
            <button
              type="button"
              className="bb-chrome-btn"
              onClick={onOpenSearch}
              aria-label={lang === 'ms' ? 'Carian global (Ctrl+K)' : 'Global search (Ctrl+K)'}
            >
              <span>{lang === 'ms' ? 'CARIAN' : 'SEARCH'}</span>
              <span className="bb-hide-mobile opacity-60">[⌘K]</span>
            </button>
            <span className="bb-chrome-sep" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              className="bb-chrome-btn"
              onClick={toggleQuickLanguage}
              aria-label={lang === 'en' ? 'Switch language to Bahasa Melayu' : 'Switch language to English'}
            >
              <span>{lang === 'en' ? 'EN / BM' : 'BM / EN'}</span>
            </button>
            <span className="bb-chrome-sep" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              className="bb-chrome-btn bb-chrome-btn--theme"
              onClick={toggleQuickTheme}
              data-testid="theme-toggle-btn"
              aria-pressed={resolvedTheme === 'dark'}
              aria-label={
                resolvedTheme === 'dark'
                  ? lang === 'ms'
                    ? 'Tukar ke tema cerah'
                    : 'Switch to light theme'
                  : lang === 'ms'
                    ? 'Tukar ke tema gelap'
                    : 'Switch to dark theme'
              }
              title={resolvedTheme === 'dark' ? 'Switch to Light theme' : 'Switch to Dark theme'}
            >
              {resolvedTheme === 'dark' ? (
                <Sun className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <Moon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              )}
              <span>
                {resolvedTheme === 'dark'
                  ? lang === 'ms'
                    ? 'GELAP'
                    : 'DARK'
                  : lang === 'ms'
                    ? 'CERAH'
                    : 'LIGHT'}
              </span>
            </button>
            <span className="bb-chrome-sep" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              className="bb-chrome-btn bb-chrome-btn--index"
              onClick={() => setMenuOpen(true)}
              aria-expanded={open}
            >
              <span>{lang === 'ms' ? 'INDEKS' : 'INDEX'}</span>
              <span className="bb-hide-mobile opacity-65">[00—13]</span>
            </button>
          </div>
        </div>

        {/* BOTTOM CORNERS */}
        <div className={`bb-chrome-bottom bb-chrome-band--${bottomTheme}`}>
          <span className="bb-micro bb-chrome-caption">
            {isHome
              ? `ALFA UNIVERSITY COLLEGE · ${sceneLabel}`
              : `CH. ${activeChapter.index} · ${(lang === 'ms'
                  ? activeChapter.ms
                  : activeChapter.en
                ).toUpperCase()}`}
          </span>
          <span className="bb-micro bb-chrome-progress">
            {isHome
              ? `ACT ${sceneIndex} / 06`
              : `CH. ${activeChapter.index} / 13 · ${String(scrollPct).padStart(3, '0')}%`}
          </span>
        </div>
      </div>

      {/* FULL-SCREEN EDITORIAL INDEX / TABLE OF CONTENTS */}
      {open && (
        <div
          className="bb-menu"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'ms' ? 'Indeks Buku Jenama AUC One' : 'AUC One Brandbook Index'}
          data-lenis-prevent
        >
          <div className="bb-menu-topbar">
            <div className="inline-flex items-center gap-3">
              <AlfaDeltaMark variant="faceted" className="h-5 w-auto" />
              <span className="bb-micro">
                ALFA UNIVERSITY COLLEGE · {lang === 'ms' ? 'ISI KANDUNGAN' : 'TABLE OF CONTENTS'}
              </span>
            </div>
            <button
              ref={closeRef}
              type="button"
              className="bb-chrome-btn"
              onClick={() => setMenuOpen(false)}
            >
              {lang === 'ms' ? 'TUTUP [ESC]' : 'CLOSE [ESC]'}
            </button>
          </div>

          <div className="bb-menu-grid">
            {/* Left Column: Book Identity, 8 Cover Spreads & Edition Controls */}
            <div className="bb-menu-left">
              <div>
                <p className="bb-micro opacity-55">
                  {lang === 'ms' ? 'EDISI 2026 · USJ 1, SUBANG JAYA' : 'EDITION 2026 · USJ 1, SUBANG JAYA'}
                </p>
                <p className="bb-menu-title">
                  ALFA
                  <br />
                  USJ 1
                  <br />
                  Atlas.
                </p>
                <p className="bb-micro mt-4 opacity-65">
                  A LEADER FOR ALL · INSPIRE · INNOVATE · IMPACT
                </p>

                <div className="mt-8 border-t border-[var(--border-subtle)] pt-5">
                  <p className="bb-micro mb-3 opacity-65">
                    {lang === 'ms' ? '6 BABAK PENGALAMAN UTAMA' : '6-ACT FLAGSHIP SEQUENCE (01 — 06)'}
                  </p>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                    {HOME_SPREADS.map((sp) => (
                      <button
                        key={sp.anchor}
                        type="button"
                        onClick={() => jumpToSpread(sp.anchor)}
                        className="bb-spread-jump"
                      >
                        <span className="font-mono text-[10px] opacity-60">{sp.num}</span>
                        <span>{lang === 'ms' ? sp.ms : sp.en}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-4 border-t border-[var(--border-subtle)] pt-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="bb-micro opacity-65">
                    {lang === 'ms' ? 'BAHASA / LANGUAGE' : 'LANGUAGE'}
                  </span>
                  <div className="bb-segmented" role="group" aria-label="Language">
                    <button
                      type="button"
                      aria-pressed={lang === 'en'}
                      onClick={() => onLanguageChange('en')}
                    >
                      EN
                    </button>
                    <button
                      type="button"
                      aria-pressed={lang === 'ms'}
                      onClick={() => onLanguageChange('ms')}
                    >
                      BM
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="bb-micro opacity-65">
                    {lang === 'ms' ? 'TEMA / THEME' : 'THEME'}
                  </span>
                  <div className="bb-segmented" role="group" aria-label="Theme">
                    {(['light', 'dark', 'system'] as const).map((choice) => (
                      <button
                        key={choice}
                        type="button"
                        aria-pressed={themeChoice === choice}
                        onClick={() => onChangeTheme(choice)}
                      >
                        {choice.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: All Institutional Chapters + Direct Actions */}
            <div className="bb-menu-right">
              <p className="bb-micro mb-3 opacity-65">
                {lang === 'ms' ? 'BAB INSTITUSI (00 — 13)' : 'INSTITUTIONAL CHAPTERS (00 — 13)'}
              </p>
              <nav className="bb-menu-nav" aria-label="Institutional chapters">
                {BRANDBOOK_CHAPTERS.map((ch) => {
                  const isCurrent = ch.id === activeChapter.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      className={`bb-menu-link ${isCurrent ? 'bb-menu-link--active' : ''}`}
                      onClick={() => go(ch.id)}
                    >
                      <span>{lang === 'ms' ? ch.ms : ch.en}</span>
                      <small>{ch.index}</small>
                    </button>
                  );
                })}
              </nav>

              <div className="bb-menu-utils">
                <button
                  type="button"
                  className="bb-apply"
                  onClick={() => {
                    setMenuOpen(false);
                    onStartApply();
                  }}
                >
                  {lang === 'ms' ? 'MULA PERMOHONAN →' : 'START APPLICATION →'}
                </button>
                <button
                  type="button"
                  className="bb-apply bb-apply--ghost-theme"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenPortal();
                  }}
                >
                  {lang === 'ms' ? 'PORTAL AUC ONE (134 SKRIN)' : 'AUC ONE PORTAL (134 SCREENS)'}
                </button>
                <button
                  type="button"
                  className="bb-apply bb-apply--ghost-theme"
                  onClick={() => {
                    setMenuOpen(false);
                    onNavigatePage('url-map');
                  }}
                >
                  {lang === 'ms' ? 'PETA 212 URL' : '212 URL MIGRATION MAP'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
