import React from 'react';
import { INSTITUTION_PROFILE } from '../../data/catalog';
import { COPY, type Language } from '../../data/i18n';
import type { ResolvedTheme } from '../../utils/theme';
import { AlfaDeltaMark } from './AlfaBrandMarks';
import { BRANDBOOK_CHAPTERS } from './BrandbookChrome';

interface ChapterSpec {
  index: string;
  eyebrowEn: string;
  eyebrowMs: string;
  titleEn: string;
  titleMs: string;
  nextId: string;
}

const CHAPTER_SPECS: Record<string, ChapterSpec> = {
  programmes: {
    index: '01',
    eyebrowEn: 'CHAPTER 01 · MQA ACADEMIC CATALOGUE',
    eyebrowMs: 'BAB 01 · KATALOG AKADEMIK MQA',
    titleEn: 'Sixty-Two Accredited Programmes.',
    titleMs: 'Enam Puluh Dua Program Diakreditasi.',
    nextId: 'schools',
  },
  programme: {
    index: '01',
    eyebrowEn: 'CHAPTER 01 · PROGRAMME SPECIFICATION',
    eyebrowMs: 'BAB 01 · SPESIFIKASI PROGRAM',
    titleEn: 'Curriculum & Entry Dossier.',
    titleMs: 'Dosir Kurikulum & Syarat Kemasukan.',
    nextId: 'admissions',
  },
  search: {
    index: '01',
    eyebrowEn: 'CHAPTER 01 · CATALOGUE QUERY',
    eyebrowMs: 'BAB 01 · CARIAN KATALOG',
    titleEn: 'Programme Index & Search.',
    titleMs: 'Indeks & Carian Program.',
    nextId: 'schools',
  },
  schools: {
    index: '02',
    eyebrowEn: 'CHAPTER 02 · ACADEMIC FACULTIES',
    eyebrowMs: 'BAB 02 · FAKULTI AKADEMIK',
    titleEn: 'Eight Specialist Schools.',
    titleMs: 'Lapan Sekolah Khusus.',
    nextId: 'admissions',
  },
  school: {
    index: '02',
    eyebrowEn: 'CHAPTER 02 · SCHOOL MONOGRAPH',
    eyebrowMs: 'BAB 02 · MONOGRAF SEKOLAH',
    titleEn: 'Studios, Leadership & Pathways.',
    titleMs: 'Studio, Kepimpinan & Laluan.',
    nextId: 'programmes',
  },
  admissions: {
    index: '03',
    eyebrowEn: 'CHAPTER 03 · MALAYSIAN & EMGS ADMISSIONS',
    eyebrowMs: 'BAB 03 · KEMASUKAN TEMPATAN & EMGS',
    titleEn: 'Clear Entry Routes. Zero Lost Paperwork.',
    titleMs: 'Laluan Kemasukan Jelas & Teratur.',
    nextId: 'fees',
  },
  fees: {
    index: '04',
    eyebrowEn: 'CHAPTER 04 · FINANCIAL GOVERNANCE & BILLPLZ',
    eyebrowMs: 'BAB 04 · TADBIR URUS YURAN & BILLPLZ',
    titleEn: 'Hosted Billplz Settlement & Funding.',
    titleMs: 'Pembayaran Rasmi Billplz & Pembiayaan.',
    nextId: 'news',
  },
  news: {
    index: '05',
    eyebrowEn: 'CHAPTER 05 · INSTITUTIONAL ARCHIVE',
    eyebrowMs: 'BAB 05 · ARKIB INSTITUSI',
    titleEn: 'Dispatches from USJ 1.',
    titleMs: 'Laporan Rasmi Kampus USJ 1.',
    nextId: 'about',
  },
  article: {
    index: '05',
    eyebrowEn: 'CHAPTER 05 · ARCHIVAL DISPATCH',
    eyebrowMs: 'BAB 05 · LAPORAN ARKIB',
    titleEn: 'Institutional Record.',
    titleMs: 'Rekod Berita Institusi.',
    nextId: 'news',
  },
  about: {
    index: '06',
    eyebrowEn: 'CHAPTER 06 · HERITAGE SINCE 1998',
    eyebrowMs: 'BAB 06 · WARISAN SEJAK 1998',
    titleEn: 'Governance, Leadership & Rankings.',
    titleMs: 'Tadbir Urus, Kepimpinan & Pengiktirafan.',
    nextId: 'research',
  },
  research: {
    index: '07',
    eyebrowEn: 'CHAPTER 07 · RESEARCH MANAGEMENT CENTRE',
    eyebrowMs: 'BAB 07 · PUSAT PENGURUSAN PENYELIDIKAN',
    titleEn: 'Applied Inquiry & Doctoral Supervision.',
    titleMs: 'Penyelidikan Gunaan & Penyeliaan Doktor Falsafah.',
    nextId: 'campus-life',
  },
  'campus-life': {
    index: '08',
    eyebrowEn: 'CHAPTER 08 · STANDALONE USJ 1 CAMPUS',
    eyebrowMs: 'BAB 08 · KAMPUS BERDIRI SENDIRI USJ 1',
    titleEn: 'Studios, Labs, Residence & Transit.',
    titleMs: 'Studio, Makmal, Kediaman & Transit.',
    nextId: 'language-centre',
  },
  'language-centre': {
    index: '09',
    eyebrowEn: 'CHAPTER 09 · PILC LANGUAGE CENTRE',
    eyebrowMs: 'BAB 09 · PUSAT BAHASA PILC',
    titleEn: 'Cambridge-Aligned Academic English.',
    titleMs: 'Bahasa Inggeris Akademik Selaras Cambridge.',
    nextId: 'agents',
  },
  agents: {
    index: '10',
    eyebrowEn: 'CHAPTER 10 · GLOBAL REFERRAL NETWORK',
    eyebrowMs: 'BAB 10 · RANGKAIAN EJEN RASMI',
    titleEn: 'Immutable Referral & EMGS Readiness.',
    titleMs: 'Rekod Rujukan Kekal & Kesediaan EMGS.',
    nextId: 'contact',
  },
  contact: {
    index: '11',
    eyebrowEn: 'CHAPTER 11 · COORDINATES & ENQUIRIES',
    eyebrowMs: 'BAB 11 · KOORDINAT & PERTANYAAN',
    titleEn: 'Lot 13, Persiaran Kewajipan, USJ 1.',
    titleMs: 'Lot 13, Persiaran Kewajipan, USJ 1.',
    nextId: 'design-system',
  },
  'design-system': {
    index: '12',
    eyebrowEn: 'CHAPTER 12 · AUC ONE VISUAL SYSTEM',
    eyebrowMs: 'BAB 12 · SISTEM VISUAL AUC ONE',
    titleEn: 'Tokens, Contrast Audit & Density.',
    titleMs: 'Token, Audit Kontras & Ketumpatan.',
    nextId: 'accessibility',
  },
  foundations: {
    index: '12',
    eyebrowEn: 'CHAPTER 12 · AUC ONE VISUAL SYSTEM',
    eyebrowMs: 'BAB 12 · SISTEM VISUAL AUC ONE',
    titleEn: 'Tokens, Contrast Audit & Density.',
    titleMs: 'Token, Audit Kontras & Ketumpatan.',
    nextId: 'accessibility',
  },
  accessibility: {
    index: '13',
    eyebrowEn: 'CHAPTER 13 · WCAG 2.2 AA & MOBILE ARCHITECTURE',
    eyebrowMs: 'BAB 13 · WCAG 2.2 AA & SENI BINA MUDAH ALIH',
    titleEn: 'Inclusive Engineering Specification.',
    titleMs: 'Spesifikasi Kejuruteraan Inklusif.',
    nextId: 'home',
  },
  privacy: {
    index: '13',
    eyebrowEn: 'CHAPTER 13 · STATUTORY COMPLIANCE',
    eyebrowMs: 'BAB 13 · PEMATUHAN STATUTORI',
    titleEn: 'PDPA 2010 Data Governance Notice.',
    titleMs: 'Notis Perlindungan Data Peribadi PDPA 2010.',
    nextId: 'home',
  },
  'url-map': {
    index: '13',
    eyebrowEn: 'CHAPTER 13 · CANONICAL ROUTING',
    eyebrowMs: 'BAB 13 · PEMETAAN URL KANONIKAL',
    titleEn: '212 Legacy URL Migration Ledger.',
    titleMs: 'Lejar Migrasi 212 URL Legasi.',
    nextId: 'home',
  },
};

const QUICK_RIBBON = [
  { id: 'home', num: '00', en: 'Cover', ms: 'Kulit' },
  { id: 'programmes', num: '01', en: 'Programmes', ms: 'Program' },
  { id: 'schools', num: '02', en: 'Schools', ms: 'Sekolah' },
  { id: 'admissions', num: '03', en: 'Admissions', ms: 'Kemasukan' },
  { id: 'fees', num: '04', en: 'Fees', ms: 'Yuran' },
  { id: 'news', num: '05', en: 'News', ms: 'Berita' },
  { id: 'about', num: '06', en: 'About', ms: 'Mengenai' },
  { id: 'contact', num: '11', en: 'Contact', ms: 'Hubungi' },
];

export function BrandbookChapterLayout({
  page,
  lang,
  resolvedTheme,
  onNavigatePage,
  onStartApply,
  onOpenPortal,
  onPrefetchProgrammes,
  onPrefetchPortal,
  children,
}: {
  page: string;
  lang: Language;
  resolvedTheme: ResolvedTheme;
  onNavigatePage: (page: string) => void;
  onStartApply: () => void;
  onOpenPortal: (screenId?: string) => void;
  onPrefetchProgrammes?: () => void;
  onPrefetchPortal?: () => void;
  children: React.ReactNode;
}) {
  const t = COPY[lang];
  const spec = CHAPTER_SPECS[page] ?? {
    index: '00',
    eyebrowEn: 'AUC ONE BRANDBOOK',
    eyebrowMs: 'BUKU JENAMA AUC ONE',
    titleEn: 'ALFA University College.',
    titleMs: 'Kolej Universiti ALFA.',
    nextId: 'home',
  };

  const nextChapter =
    BRANDBOOK_CHAPTERS.find((c) => c.id === spec.nextId) ?? BRANDBOOK_CHAPTERS[0];

  const bodyPolarity = resolvedTheme === 'dark' ? 'dark' : 'light';

  return (
    <div className="bb-chapter-shell">
      {/* =====================================================================
          SPREAD A — ARCHITECTURAL CHAPTER OPENER FOLIO (Theme-Adaptive)
         ===================================================================== */}
      <section
        className="bb-chapter-cover"
        data-bb-theme={bodyPolarity}
        aria-label={lang === 'ms' ? spec.eyebrowMs : spec.eyebrowEn}
      >
        <div className="bb-hero-gridlines" aria-hidden="true" />
        <div className="relative z-10 mx-auto w-full max-w-[1280px]">
          {/* Minimal 1px Chapter Ribbon (replaces traditional bulky navbar) */}
          <nav
            aria-label="Chapter quick index"
            className="mb-10 flex items-center gap-1 overflow-x-auto border-y border-[var(--border-subtle)] py-2.5 scrollbar-none"
          >
            {QUICK_RIBBON.map((item) => {
              const active =
                page === item.id ||
                (item.id === 'programmes' && (page === 'programme' || page === 'search')) ||
                (item.id === 'schools' && page === 'school') ||
                (item.id === 'news' && page === 'article');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigatePage(item.id)}
                  onMouseEnter={item.id === 'programmes' ? onPrefetchProgrammes : undefined}
                  className={`shrink-0 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--accent-solid)] text-[var(--accent-contrast)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span className="opacity-55 mr-1.5">{item.num}</span>
                  <span>{lang === 'ms' ? item.ms : item.en}</span>
                </button>
              );
            })}
          </nav>

          <div className="bb-chapter-cover-inner">
            <div>
              <p className="bb-micro text-[var(--accent)]">
                {lang === 'ms' ? spec.eyebrowMs : spec.eyebrowEn}
              </p>
              <p className="bb-serif mt-3 max-w-3xl text-3xl sm:text-5xl lg:text-[56px] leading-[0.98] tracking-[-0.035em] text-[var(--text-primary)]">
                {lang === 'ms' ? spec.titleMs : spec.titleEn}
              </p>
            </div>
            <span className="bb-chapter-giant-num" aria-hidden="true">
              {spec.index}
            </span>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SPREAD B — CHAPTER EDITORIAL BODY (Flips to Light Paper or Dark Graphite)
         ===================================================================== */}
      <main
        id="main-content"
        className="bb-chapter-body"
        data-theme={bodyPolarity}
        data-bb-theme={bodyPolarity}
      >
        {children}
      </main>

      {/* =====================================================================
          SPREAD C — SOLID CRIMSON NEXT-CHAPTER TURN SPREAD (Polarity Flip!)
         ===================================================================== */}
      <section
        className="bb-surface-accent border-t border-white/15 px-6 py-14 sm:py-20"
        data-theme="accent"
        data-bb-theme="accent"
        aria-label="Next chapter transition"
      >
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="bb-micro opacity-75">
              {lang === 'ms'
                ? `TERUSKAN KE BAB ${nextChapter.index}`
                : `TURN TO CHAPTER ${nextChapter.index}`}
            </p>
            <button
              type="button"
              onClick={() => onNavigatePage(nextChapter.id)}
              className="bb-serif mt-2 text-left text-3xl sm:text-5xl lg:text-6xl leading-[0.96] text-[var(--bb-contrast)] hover:opacity-85 transition-opacity cursor-pointer"
            >
              {lang === 'ms' ? nextChapter.ms : nextChapter.en} →
            </button>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onStartApply}
              onMouseEnter={onPrefetchPortal}
              className="bb-apply border-white/70 bg-[#141312] hover:bg-black"
            >
              {lang === 'ms' ? 'MULA PERMOHONAN →' : 'START APPLICATION →'}
            </button>
            <button
              type="button"
              onClick={() => onOpenPortal('A02')}
              onMouseEnter={onPrefetchPortal}
              className="bb-apply bb-apply--ghost"
            >
              {lang === 'ms' ? 'PORTAL AUC ONE' : 'AUC ONE PORTAL'}
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SPREAD D — ARCHITECTURAL BOOK COLOPHON (Theme-Adaptive)
         ===================================================================== */}
      <footer
        className="bb-chapter-next pb-16"
        data-bb-theme={bodyPolarity}
      >
        <div className="bb-chapter-next-inner">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="inline-flex items-center gap-3">
                <AlfaDeltaMark variant="faceted" className="h-7 w-auto" />
                <div>
                  <p className="bb-micro text-[var(--text-primary)]">ALFA UNIVERSITY COLLEGE</p>
                  <p className="bb-micro text-[var(--text-secondary)]">
                    {INSTITUTION_PROFILE.motto} · {INSTITUTION_PROFILE.tagline}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[var(--text-secondary)] max-w-sm">
                {INSTITUTION_PROFILE.address}
              </p>
              <p className="mt-2 font-mono text-[11px] text-[var(--text-secondary)]">
                TEL {INSTITUTION_PROFILE.tel} · {INSTITUTION_PROFILE.email}
              </p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-secondary)] opacity-80">
                {INSTITUTION_PROFILE.iptsRef} · DKU047(B) · MQA &amp; ISO 9001
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:col-span-7">
              <div>
                <p className="bb-micro mb-3 text-[var(--accent)]">ACADEMIC</p>
                <ul className="space-y-2 text-xs text-[var(--text-secondary)]">
                  <li><button type="button" onClick={() => onNavigatePage('programmes')} className="hover:text-[var(--text-primary)] cursor-pointer">01 · All 62 Programmes</button></li>
                  <li><button type="button" onClick={() => onNavigatePage('schools')} className="hover:text-[var(--text-primary)] cursor-pointer">02 · 8 Specialist Schools</button></li>
                  <li><button type="button" onClick={() => onNavigatePage('admissions')} className="hover:text-[var(--text-primary)] cursor-pointer">03 · Admissions &amp; EMGS</button></li>
                  <li><button type="button" onClick={() => onNavigatePage('fees')} className="hover:text-[var(--text-primary)] cursor-pointer">04 · Fees &amp; Billplz</button></li>
                  <li><button type="button" onClick={() => onNavigatePage('language-centre')} className="hover:text-[var(--text-primary)] cursor-pointer">09 · PILC Language Centre</button></li>
                </ul>
              </div>

              <div>
                <p className="bb-micro mb-3 text-[var(--accent)]">INSTITUTION</p>
                <ul className="space-y-2 text-xs text-[var(--text-secondary)]">
                  <li><button type="button" onClick={() => onNavigatePage('news')} className="hover:text-[var(--text-primary)] cursor-pointer">05 · Campus Dispatches</button></li>
                  <li><button type="button" onClick={() => onNavigatePage('about')} className="hover:text-[var(--text-primary)] cursor-pointer">06 · Heritage &amp; Governance</button></li>
                  <li><button type="button" onClick={() => onNavigatePage('research')} className="hover:text-[var(--text-primary)] cursor-pointer">07 · Research Hub (RMC)</button></li>
                  <li><button type="button" onClick={() => onNavigatePage('campus-life')} className="hover:text-[var(--text-primary)] cursor-pointer">08 · Campus Life · USJ 1</button></li>
                  <li><button type="button" onClick={() => onNavigatePage('contact')} className="hover:text-[var(--text-primary)] cursor-pointer">11 · Contact &amp; Map</button></li>
                </ul>
              </div>

              <div>
                <p className="bb-micro mb-3 text-[var(--accent)]">PLATFORM &amp; SPEC</p>
                <ul className="space-y-2 text-xs text-[var(--text-secondary)]">
                  <li><button type="button" onClick={() => onOpenPortal('A05')} className="hover:text-[var(--text-primary)] cursor-pointer">Applicant Journey (A05)</button></li>
                  <li><button type="button" onClick={() => onOpenPortal('S01')} className="hover:text-[var(--text-primary)] cursor-pointer">Student &amp; Staff (11 Roles)</button></li>
                  <li><button type="button" onClick={() => onNavigatePage('agents')} className="hover:text-[var(--text-primary)] cursor-pointer">10 · Authorised Agents</button></li>
                  <li><button type="button" onClick={() => onNavigatePage('design-system')} className="hover:text-[var(--text-primary)] cursor-pointer">12 · Design System Spec</button></li>
                  <li><button type="button" onClick={() => onNavigatePage('privacy')} className="hover:text-[var(--text-primary)] cursor-pointer">PDPA 2010 · {t.subNav.urlMap}</button></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-[var(--border-subtle)] pt-4 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.12em] text-[var(--text-secondary)]">
            <span>© 2026 ALFA UNIVERSITY COLLEGE · SUBANG JAYA, MALAYSIA</span>
            <span>BILLPLZ HOSTED SETTLEMENT · PDPA 2010 · EN / BM</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
