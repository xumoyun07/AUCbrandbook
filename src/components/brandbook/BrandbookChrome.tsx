import { useEffect, useRef, useState } from 'react';
import type { Language } from '../../data/i18n';
import type { ResolvedTheme, ThemeChoice } from '../../utils/theme';
import { AlfaDeltaMark } from './AlfaBrandMarks';

export type ChromeTheme = 'dark' | 'light' | 'accent' | 'photo';

export interface BrandbookChapterMeta {
  id: string;
  index: string;
  en: string;
  ms: string;
}

export const BRANDBOOK_CHAPTERS: BrandbookChapterMeta[] = [
  { id: 'home', index: '00', en: 'Brandbook Cover', ms: 'Kulit Buku Jenama' },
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
  { id: 'design-system', index: '12', en: 'Design System Spec', ms: 'Spesifikasi Sistem Reka' },
  { id: 'accessibility', index: '13', en: 'WCAG 2.2 & Architecture', ms: 'WCAG 2.2 & Seni Bina' },
];

const HOME_SPREADS: Array<{ anchor: string; num: string; en: string; ms: string }> = [
  { anchor: 'scene-cover', num: 'I', en: 'Cover', ms: 'Kulit' },
  { anchor: 'scene-mark', num: 'II', en: 'The Mark', ms: 'Tanda' },
  { anchor: 'scene-safe', num: 'III', en: 'Safe Zone', ms: 'Zon Selamat' },
  { anchor: 'scene-idea', num: 'IV', en: 'Brand & Human', ms: 'Jenama & Insan' },
  { anchor: 'scene-type', num: 'V', en: 'Typography', ms: 'Tipografi' },
  { anchor: 'scene-story', num: 'VI', en: 'Practice', ms: 'Amalan' },
  { anchor: 'scene-manifest', num: 'VII', en: 'Manifesto', ms: 'Manifesto' },
  { anchor: 'scene-real', num: 'VIII', en: 'In the World', ms: 'Di Dunia' },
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
  const defaultPolarity: ChromeTheme = resolvedTheme === 'dark' ? 'dark' : 'light';
  const [topTheme, setTopTheme] = useState<ChromeTheme>(defaultPolarity);
  const [bottomTheme, setBottomTheme] = useState<ChromeTheme>(defaultPolarity);
  const [chapterDocked, setChapterDocked] = useState(false);
  const [chromePaused, setChromePaused] = useState(false);
  const [sceneIndex, setSceneIndex] = useState('001');
  const [sceneLabel, setSceneLabel] = useState('COVER');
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

      const resolvedTop =
        ((topSection || midSection)?.getAttribute('data-bb-theme') as ChromeTheme) || fallbackTheme;
      const resolvedBottom =
        ((bottomSection || midSection)?.getAttribute('data-bb-theme') as ChromeTheme) ||
        fallbackTheme;

      setTopTheme(resolvedTop);
      setBottomTheme(resolvedBottom);
      setChapterDocked(currentPage !== 'home' && window.scrollY > 36);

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

  const jumpToSpread = (anchorId: string) => {
    setMenuOpen(false);
    if (currentPage !== 'home') {
      onNavigatePage('home');
      window.setTimeout(() => {
        document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 180);
      return;
    }
    document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const toggleQuickTheme = () => {
    onChangeTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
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
      >
        {/* TOP CORNERS */}
        <div
          className={`bb-chrome-top bb-chrome-band--${
            chapterDocked ? (resolvedTheme === 'dark' ? 'dark' : 'light') : topTheme
          } ${chapterDocked ? 'bb-chrome-top--docked' : ''}`}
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
              <button
                type="button"
                className="bb-chrome-btn bb-hide-mobile"
                onClick={() => go('home')}
              >
                ← {lang === 'ms' ? 'KULIT' : 'COVER'}
              </button>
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
            <button
              type="button"
              className="bb-chrome-btn"
              onClick={toggleQuickTheme}
              aria-label={
                resolvedTheme === 'dark'
                  ? 'Switch to Light Archival Edition'
                  : 'Switch to Dark Cinema Edition'
              }
              title={
                resolvedTheme === 'dark'
                  ? 'Active: Dark Edition — click for Light Edition'
                  : 'Active: Light Edition — click for Dark Edition'
              }
            >
              <span className="bb-theme-dot" aria-hidden="true" />
              <span>{resolvedTheme === 'dark' ? 'DARK' : 'LIGHT'}</span>
            </button>
            <button
              type="button"
              className="bb-chrome-btn bb-chrome-btn--solid"
              onClick={() => setMenuOpen(true)}
              aria-expanded={open}
            >
              {lang === 'ms' ? 'INDEKS' : 'INDEX'}
            </button>
          </div>
        </div>

        {/* BOTTOM CORNERS */}
        <div className={`bb-chrome-bottom bb-chrome-band--${bottomTheme}`}>
          <span className="bb-micro bb-chrome-caption">
            {isHome
              ? `AUC ONE BRANDBOOK · ${sceneLabel}`
              : `CH. ${activeChapter.index} · ${(lang === 'ms'
                  ? activeChapter.ms
                  : activeChapter.en
                ).toUpperCase()}`}
          </span>
          <span className="bb-micro bb-chrome-progress">
            {isHome
              ? `${sceneIndex} / 008`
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
                  The
                  <br />
                  ALFA
                  <br />
                  Book.
                </p>
                <p className="bb-micro mt-4 opacity-65">
                  A LEADER FOR ALL · INSPIRE · INNOVATE · IMPACT
                </p>

                <div className="mt-8 border-t border-white/15 pt-5">
                  <p className="bb-micro mb-3 opacity-55">
                    {lang === 'ms' ? '8 BABAK KULIT UTAMA' : 'COVER SEQUENCE (01 — 08)'}
                  </p>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                    {HOME_SPREADS.map((sp) => (
                      <button
                        key={sp.anchor}
                        type="button"
                        onClick={() => jumpToSpread(sp.anchor)}
                        className="bb-spread-jump"
                      >
                        <span className="font-mono text-[10px] opacity-50">{sp.num}</span>
                        <span>{lang === 'ms' ? sp.ms : sp.en}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-4 border-t border-white/15 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="bb-micro opacity-55">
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
                  <span className="bb-micro opacity-55">
                    {lang === 'ms' ? 'POLARITI TEMA' : 'EDITION POLARITY'}
                  </span>
                  <div className="bb-segmented" role="group" aria-label="Edition theme">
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
              <p className="bb-micro mb-3 opacity-55">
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
                  className="bb-apply bb-apply--ghost"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenPortal();
                  }}
                >
                  {lang === 'ms' ? 'PORTAL AUC ONE (134 SKRIN)' : 'AUC ONE PORTAL (134 SCREENS)'}
                </button>
                <button
                  type="button"
                  className="bb-apply bb-apply--ghost"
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
