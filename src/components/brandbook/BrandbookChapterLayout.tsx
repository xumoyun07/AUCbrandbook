import React from 'react';
import { INSTITUTION_PROFILE } from '../../data/catalog';
import { COPY, type Language } from '../../data/i18n';
import type { ResolvedTheme } from '../../utils/theme';
import { AlfaArchitecturalField } from './AlfaArchitecturalField';
import { AlfaDeltaMark } from './AlfaBrandMarks';
import { BRANDBOOK_CHAPTERS } from './BrandbookChrome';

interface ChapterSpec {
  index: string;
  eyebrowEn: string;
  eyebrowMs: string;
  titleEn: string;
  titleMs: string;
  deckEn: string;
  deckMs: string;
  metaEn: string;
  metaMs: string;
  nextId: string;
  isDetail?: boolean;
}

const CHAPTER_SPECS: Record<string, ChapterSpec> = {
  programmes: {
    index: '01',
    eyebrowEn: 'CHAPTER 01 · MQA ACADEMIC CATALOGUE',
    eyebrowMs: 'BAB 01 · KATALOG AKADEMIK MQA',
    titleEn: 'Sixty-Two Accredited Programmes.',
    titleMs: 'Enam Puluh Dua Program Diakreditasi.',
    deckEn:
      'Every programme reads as structured institutional data: MQA accreditation references, entry routes, study modes, intakes, and studio facilities across all eight schools.',
    deckMs:
      'Setiap program disusun sebagai data institusi yang jelas: rujukan MQA, syarat kemasukan, mod pengajian, pengambilan dan kemudahan studio merentas lapan sekolah.',
    metaEn: '62 MQA PROGRAMMES · 08 SCHOOLS · JAN · MAY · SEP INTAKES',
    metaMs: '62 PROGRAM MQA · 08 SEKOLAH · PENGAMBILAN JAN · MEI · SEP',
    nextId: 'schools',
  },
  programme: {
    index: '01',
    eyebrowEn: 'CHAPTER 01 · PROGRAMME SPECIFICATION DOSSIER',
    eyebrowMs: 'BAB 01 · DOSIR SPESIFIKASI PROGRAM',
    titleEn: 'Curriculum & Entry Dossier.',
    titleMs: 'Dosir Kurikulum & Syarat Kemasukan.',
    deckEn: 'Verified syllabus stages, entry qualifications, MQA reference, and career outcomes.',
    deckMs: 'Struktur semester, kelayakan masuk, rujukan MQA dan prospek kerjaya.',
    metaEn: 'MQA VERIFIED SPECIFICATION · USJ 1, SUBANG JAYA',
    metaMs: 'SPESIFIKASI DISAHKAN MQA · USJ 1, SUBANG JAYA',
    nextId: 'admissions',
    isDetail: true,
  },
  search: {
    index: '01',
    eyebrowEn: 'CHAPTER 01 · CATALOGUE QUERY',
    eyebrowMs: 'BAB 01 · CARIAN KATALOG',
    titleEn: 'Programme Index & Search.',
    titleMs: 'Indeks & Carian Program.',
    deckEn: 'Filter and rank all 62 MQA-accredited programmes by discipline, level, study mode, or career ambition.',
    deckMs: 'Tapis dan susun semua 62 program bertauliah MQA mengikut bidang, tahap, mod pengajian atau kerjaya.',
    metaEn: '62 MQA PROGRAMMES · SEMANTIC & FACETED INDEX',
    metaMs: '62 PROGRAM MQA · INDEKS SEMANTIK & PENAPIS',
    nextId: 'schools',
  },
  schools: {
    index: '02',
    eyebrowEn: 'CHAPTER 02 · ACADEMIC FACULTIES',
    eyebrowMs: 'BAB 02 · FAKULTI AKADEMIK',
    titleEn: 'Eight Specialist Schools.',
    titleMs: 'Lapan Sekolah Khusus.',
    deckEn:
      'From our 1998 founding design studios to clinical pharmacy, engineering, culinary arts, hospitality, education, business, and computing under one USJ 1 roof.',
    deckMs:
      'Daripada asal-usul studio reka bentuk 1998 hingga farmasi klinikal, kejuruteraan, kulinari, hospitaliti, pendidikan, perniagaan dan pengkomputeran di USJ 1.',
    metaEn: '08 SPECIALIST SCHOOLS · 62 PROGRAMMES · 3,276 SCHOLARS',
    metaMs: '08 SEKOLAH KHUSUS · 62 PROGRAM · 3,276 PELAJAR',
    nextId: 'admissions',
  },
  school: {
    index: '02',
    eyebrowEn: 'CHAPTER 02 · SCHOOL MONOGRAPH',
    eyebrowMs: 'BAB 02 · MONOGRAF SEKOLAH',
    titleEn: 'Studios, Deanery & Pathways.',
    titleMs: 'Studio, Kepimpinan & Laluan.',
    deckEn: 'Faculty leadership, teaching studios, and accredited academic qualifications.',
    deckMs: 'Kepimpinan fakulti, studio pengajaran dan kelayakan akademik bertauliah.',
    metaEn: 'FACULTY MONOGRAPH · USJ 1 STANDALONE CAMPUS',
    metaMs: 'MONOGRAF FAKULTI · KAMPUS USJ 1',
    nextId: 'programmes',
    isDetail: true,
  },
  admissions: {
    index: '03',
    eyebrowEn: 'CHAPTER 03 · MALAYSIAN & EMGS ADMISSIONS',
    eyebrowMs: 'BAB 03 · KEMASUKAN TEMPATAN & EMGS',
    titleEn: 'Clear Entry Routes. Zero Lost Paperwork.',
    titleMs: 'Laluan Kemasukan Jelas & Teratur.',
    deckEn:
      'One structured admissions pipeline inside AUC One — covering Malaysian SPM/STPM/UEC entry, International EMGS eVAL visa progression, English placement, and MQA APEL.',
    deckMs:
      'Satu aliran permohonan bersepadu dalam AUC One — merangkumi kemasukan tempatan, visa EMGS antarabangsa, penempatan Bahasa Inggeris dan laluan APEL MQA.',
    metaEn: 'JAN · MAY · SEP INTAKES · 40+ NATIONALITIES · UNIFIED EMGS',
    metaMs: 'PENGAMBILAN JAN · MEI · SEP · 40+ NEGARA · EMGS BERSEPADU',
    nextId: 'fees',
  },
  fees: {
    index: '04',
    eyebrowEn: 'CHAPTER 04 · FINANCIAL GOVERNANCE & BILLPLZ',
    eyebrowMs: 'BAB 04 · TADBIR URUS YURAN & BILLPLZ',
    titleEn: 'Hosted Billplz Settlement & Funding.',
    titleMs: 'Pembayaran Rasmi Billplz & Pembiayaan.',
    deckEn:
      'Tuition, deposit, and registration details are issued privately with your formal offer letter and settled strictly via Billplz hosted checkout with zero card storage.',
    deckMs:
      'Butiran yuran pengajian dan deposit diberikan bersama surat tawaran rasmi serta diselesaikan melalui gerbang rasmi Billplz tanpa penyimpanan kad.',
    metaEn: 'BILLPLZ HOSTED FPX · PTPTN & MERIT SCHOLARSHIPS · MYR / USD',
    metaMs: 'FPX RASMI BILLPLZ · PTPTN & BIASISWA MERIT · MYR / USD',
    nextId: 'news',
  },
  news: {
    index: '05',
    eyebrowEn: 'CHAPTER 05 · INSTITUTIONAL ARCHIVE',
    eyebrowMs: 'BAB 05 · ARKIB INSTITUSI',
    titleEn: 'Dispatches from USJ 1.',
    titleMs: 'Laporan Rasmi Kampus USJ 1.',
    deckEn:
      'The complete canonical chronicle of ALFA University College milestones, UN SDG 4 & 5 initiatives, studio showcases, and international collaborations.',
    deckMs:
      'Kronik rasmi pencapaian Kolej Universiti ALFA, inisiatif SDG 4 & 5, pameran studio dan kerjasama akademik antarabangsa.',
    metaEn: '163 ARCHIVED DISPATCHES · VERIFIED INSTITUTIONAL RECORD',
    metaMs: '163 LAPORAN ARKIB · REKOD INSTITUSI DISAHKAN',
    nextId: 'about',
  },
  article: {
    index: '05',
    eyebrowEn: 'CHAPTER 05 · ARCHIVAL DISPATCH',
    eyebrowMs: 'BAB 05 · LAPORAN ARKIB',
    titleEn: 'Institutional Record.',
    titleMs: 'Rekod Berita Institusi.',
    deckEn: 'Published institutional dispatch preserved in the canonical USJ 1 archive.',
    deckMs: 'Laporan rasmi institusi yang dipelihara dalam arkib USJ 1.',
    metaEn: 'ALFA UNIVERSITY COLLEGE · CANONICAL DISPATCH',
    metaMs: 'KOLEJ UNIVERSITI ALFA · LAPORAN KANONIKAL',
    nextId: 'news',
    isDetail: true,
  },
  about: {
    index: '06',
    eyebrowEn: 'CHAPTER 06 · HERITAGE SINCE 1998',
    eyebrowMs: 'BAB 06 · WARISAN SEJAK 1998',
    titleEn: 'Governance, Leadership & Rankings.',
    titleMs: 'Tadbir Urus, Kepimpinan & Pengiktirafan.',
    deckEn:
      'Founded in 1998 as Alif Creative Academy, upgraded to University College status in 2021, and established in 2025 at our standalone USJ 1 Subang Jaya campus.',
    deckMs:
      'Diasaskan pada 1998 sebagai Alif Creative Academy, dinaik taraf ke Kolej Universiti pada 2021 dan beroperasi di kampus USJ 1 Subang Jaya pada 2025.',
    metaEn: 'EST. 1998 · MOHE DKU047(B) · TOP 5 PRIVATE MY (UN SDG 4)',
    metaMs: 'SEJAK 1998 · KPT DKU047(B) · TOP 5 SWASTA MY (SDG 4)',
    nextId: 'research',
  },
  research: {
    index: '07',
    eyebrowEn: 'CHAPTER 07 · RESEARCH MANAGEMENT CENTRE',
    eyebrowMs: 'BAB 07 · PUSAT PENGURUSAN PENYELIDIKAN',
    titleEn: 'Applied Inquiry & Doctoral Supervision.',
    titleMs: 'Penyelidikan Gunaan & Penyeliaan Doktor Falsafah.',
    deckEn:
      'Guided by UN SDG 4 (Quality Education) and SDG 5 (Gender Equality), linking postgraduate researchers with Southeast Asian design, health, and enterprise.',
    deckMs:
      'Berpandukan SDG 4 dan SDG 5, menghubungkan penyelidik pascasiswazah dengan bidang reka bentuk, kesihatan dan industri Asia Tenggara.',
    metaEn: '32.2% POSTGRADUATE COHORT · RMC · OPEN EDUCATIONAL RESOURCES',
    metaMs: '32.2% KOHORT PASCASISWAZAH · RMC · SUMBER PENDIDIKAN TERBUKA',
    nextId: 'campus-life',
  },
  'campus-life': {
    index: '08',
    eyebrowEn: 'CHAPTER 08 · STANDALONE USJ 1 CAMPUS',
    eyebrowMs: 'BAB 08 · KAMPUS BERDIRI SENDIRI USJ 1',
    titleEn: 'Studios, Labs, Residence & Transit.',
    titleMs: 'Studio, Makmal, Kediaman & Transit.',
    deckEn:
      'Our standalone Lot 13 Persiaran Kewajipan campus brings together 1,601 Malaysian and 1,675 international scholars across specialist studios, kitchens, labs, and lounges.',
    deckMs:
      'Kampus berdiri sendiri di Lot 13 Persiaran Kewajipan menghimpunkan 1,601 pelajar tempatan dan 1,675 pelajar antarabangsa di studio, dapur latihan dan makmal.',
    metaEn: '48.9% MALAYSIAN · 51.1% INTERNATIONAL · USJ 7 LRT & BRT',
    metaMs: '48.9% MALAYSIA · 51.1% ANTARABANGSA · LRT USJ 7 & BRT',
    nextId: 'language-centre',
  },
  'language-centre': {
    index: '09',
    eyebrowEn: 'CHAPTER 09 · PILC LANGUAGE CENTRE',
    eyebrowMs: 'BAB 09 · PUSAT BAHASA PILC',
    titleEn: 'Cambridge-Aligned Academic English.',
    titleMs: 'Bahasa Inggeris Akademik Selaras Cambridge.',
    deckEn:
      'Structured diagnostic placement and intensive academic English progression preparing incoming scholars for Diploma, Degree, and Postgraduate study.',
    deckMs:
      'Penempatan diagnostik dan kursus intensif Bahasa Inggeris akademik bagi menyediakan pelajar untuk pengajian Diploma, Ijazah dan Pascasiswazah.',
    metaEn: 'LEVELS 1–4 · 12 WEEKS PER LEVEL · IELTS & MUET READINESS',
    metaMs: 'TAHAP 1–4 · 12 MINGGU SETIAP TAHAP · PERSEDIAAN IELTS & MUET',
    nextId: 'agents',
  },
  agents: {
    index: '10',
    eyebrowEn: 'CHAPTER 10 · GLOBAL REFERRAL NETWORK',
    eyebrowMs: 'BAB 10 · RANGKAIAN EJEN RASMI',
    titleEn: 'Immutable Referral & EMGS Readiness.',
    titleMs: 'Rekod Rujukan Kekal & Kesediaan EMGS.',
    deckEn:
      'Authorised international recruitment representatives submit student applications, manage checklists, and track live EMGS progress in AUC One.',
    deckMs:
      'Wakil pengambilan antarabangsa bertauliah menghantar permohonan pelajar, mengurus senarai semak dan menjejak status EMGS secara langsung dalam AUC One.',
    metaEn: 'REPRESENTATIVE ONBOARDING (G11) · PDPA 2010 VERIFIED',
    metaMs: 'PENDAFTARAN WAKIL (G11) · DISAHKAN PDPA 2010',
    nextId: 'contact',
  },
  contact: {
    index: '11',
    eyebrowEn: 'CHAPTER 11 · COORDINATES & ENQUIRIES',
    eyebrowMs: 'BAB 11 · KOORDINAT & PERTANYAAN',
    titleEn: 'Lot 13, Persiaran Kewajipan, USJ 1.',
    titleMs: 'Lot 13, Persiaran Kewajipan, USJ 1.',
    deckEn:
      'Direct campus directory, Kelana Jaya LRT & Sunway BRT transit routes, and PDPA-compliant admissions enquiry routing to the USJ 1 registrar desk.',
    deckMs:
      'Direktori kampus, laluan transit LRT Kelana Jaya & BRT Sunway, serta saluran pertanyaan kemasukan patuh PDPA ke kampus USJ 1.',
    metaEn: '3°03\'N · 101°35\'E · +603-5631 9208 · ENQUIRY@ALFA.EDU.MY',
    metaMs: '3°03\'N · 101°35\'E · +603-5631 9208 · ENQUIRY@ALFA.EDU.MY',
    nextId: 'design-system',
  },
  'design-system': {
    index: '12',
    eyebrowEn: 'CHAPTER 12 · AUC ONE VISUAL SYSTEM',
    eyebrowMs: 'BAB 12 · SISTEM VISUAL AUC ONE',
    titleEn: 'Tokens, Contrast Audit & Density.',
    titleMs: 'Token, Audit Kontras & Ketumpatan.',
    deckEn:
      'Live semantic token specification powering all 18 public brandbook templates and 134 AUC One platform screens across Light, Dark, Comfortable, and Compact modes.',
    deckMs:
      'Spesifikasi token semantik langsung yang memacu semua 18 templat awam dan 134 skrin portal AUC One dalam mod Cerah, Gelap, Selesa dan Padat.',
    metaEn: '50 / 50 WCAG 2.1 CONTRAST PAIRS · DUAL THEME · DUAL DENSITY',
    metaMs: '50 / 50 PASANGAN KONTRAS WCAG · DWI-TEMA · DWI-KETUMPATAN',
    nextId: 'accessibility',
  },
  foundations: {
    index: '12',
    eyebrowEn: 'CHAPTER 12 · AUC ONE VISUAL SYSTEM',
    eyebrowMs: 'BAB 12 · SISTEM VISUAL AUC ONE',
    titleEn: 'Tokens, Contrast Audit & Density.',
    titleMs: 'Token, Audit Kontras & Ketumpatan.',
    deckEn:
      'Live semantic token specification powering all 18 public brandbook templates and 134 AUC One platform screens.',
    deckMs:
      'Spesifikasi token semantik langsung untuk semua templat awam dan skrin portal AUC One.',
    metaEn: '50 / 50 WCAG 2.1 CONTRAST PAIRS · DUAL THEME · DUAL DENSITY',
    metaMs: '50 / 50 PASANGAN KONTRAS WCAG · DWI-TEMA · DWI-KETUMPATAN',
    nextId: 'accessibility',
  },
  accessibility: {
    index: '13',
    eyebrowEn: 'CHAPTER 13 · WCAG 2.2 AA & MOBILE ARCHITECTURE',
    eyebrowMs: 'BAB 13 · WCAG 2.2 AA & SENI BINA MUDAH ALIH',
    titleEn: 'Inclusive Engineering Specification.',
    titleMs: 'Spesifikasi Kejuruteraan Inklusif.',
    deckEn:
      'Documented contrast verification, keyboard zero-trap landmarks, 44×44px touch floors, and composed mobile rationales across every public and portal template.',
    deckMs:
      'Pengesahan kontras, navigasi papan kekunci tanpa perangkap, sasaran sentuhan 44×44px dan rasional susun atur mudah alih.',
    metaEn: 'WCAG 2.2 AA · 44×44PX TOUCH FLOOR · REDUCED MOTION SAFE',
    metaMs: 'WCAG 2.2 AA · SASARAN 44×44PX · SELAMAT GERAKAN TERHAD',
    nextId: 'home',
  },
  privacy: {
    index: '13',
    eyebrowEn: 'CHAPTER 13 · STATUTORY COMPLIANCE',
    eyebrowMs: 'BAB 13 · PEMATUHAN STATUTORI',
    titleEn: 'PDPA 2010 Data Governance Notice.',
    titleMs: 'Notis Perlindungan Data Peribadi PDPA 2010.',
    deckEn:
      'Cookie-free public browsing, minimum-access isolation of sensitive records, and transparent consent controls under Malaysia’s PDPA 2010.',
    deckMs:
      'Layaran awam tanpa kuki penjejakan, pengasingan rekod sensitif dan kawalan persetujuan telus di bawah PDPA 2010 Malaysia.',
    metaEn: 'PDPA 2010 · COOKIE-FREE PUBLIC SITE · ROLE-BASED ACCESS',
    metaMs: 'PDPA 2010 · LAMAN AWAM TANPA KUKI · AKSES BERASASKAN PERANAN',
    nextId: 'home',
  },
  'url-map': {
    index: '13',
    eyebrowEn: 'CHAPTER 13 · CANONICAL ROUTING',
    eyebrowMs: 'BAB 13 · PEMETAAN URL KANONIKAL',
    titleEn: '212 Legacy URL Migration Ledger.',
    titleMs: 'Lejar Migrasi 212 URL Legasi.',
    deckEn:
      'Zero-loss transition audit mapping every legacy alfa.edu.my path to a canonical 200 page, 301 permanent redirect, or 410 retired notice.',
    deckMs:
      'Audit peralihan tanpa kehilangan yang memetakan setiap laluan legasi alfa.edu.my ke halaman 200, lencongan 301 atau status 410.',
    metaEn: '212 MAPPED PATHS · 194 CANONICAL 200 · 13 REDIRECT 301 · 5 GONE 410',
    metaMs: '212 LALUAN DIPETAKAN · 194 HALAMAN 200 · 13 LENCONGAN 301 · 5 GONE 410',
    nextId: 'home',
  },
};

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
    deckEn: 'Standalone specialist university college at Lot 13, Persiaran Kewajipan, USJ 1, Subang Jaya.',
    deckMs: 'Kolej universiti khusus di Lot 13, Persiaran Kewajipan, USJ 1, Subang Jaya.',
    metaEn: 'ALFA UNIVERSITY COLLEGE · DKU047(B)',
    metaMs: 'KOLEJ UNIVERSITI ALFA · DKU047(B)',
    nextId: 'home',
  };

  const nextChapter =
    BRANDBOOK_CHAPTERS.find((c) => c.id === spec.nextId) ?? BRANDBOOK_CHAPTERS[0];

  const bodyPolarity = resolvedTheme === 'dark' ? 'dark' : 'light';
  const ribbonRef = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    const nav = ribbonRef.current;
    if (!nav) return;
    const activeEl = nav.querySelector<HTMLElement>('[aria-current="page"]');
    if (!activeEl) return;
    const targetLeft = Math.max(
      0,
      activeEl.offsetLeft - Math.round((nav.clientWidth - activeEl.offsetWidth) / 2)
    );
    nav.scrollTo({ left: targetLeft, behavior: 'auto' });
  }, [page]);

  return (
    <div className="bb-root bb-chapter-shell">
      {/* Native CSS Scroll-Driven crimson reading depth rail */}
      <div className="alfa-css-scroll-rail" aria-hidden="true" />

      {/* Persistent Fixed Architectural A-Logo Drafting Field across all chapters */}
      <AlfaArchitecturalField polarity={bodyPolarity} className="alfa-arch-canvas--fixed" />

      {/* =====================================================================
          SPREAD A — ARCHITECTURAL CHAPTER FOLIO OPENER (Theme-Adaptive)
         ===================================================================== */}
      <section
        className={`bb-chapter-cover ${spec.isDetail ? 'bb-chapter-cover--compact' : ''}`}
        data-bb-theme={bodyPolarity}
        aria-label={lang === 'ms' ? spec.eyebrowMs : spec.eyebrowEn}
      >
        <div className="relative z-10 mx-auto w-full max-w-[1280px]">
          {/* Complete 14-Chapter Architectural Atlas Ribbon (00–13) */}
          <nav
            ref={ribbonRef}
            aria-label="Chapter quick index"
            className="bb-chapter-ribbon mb-7 flex items-center gap-1 overflow-x-auto border-y border-[var(--border-subtle)] py-2 pr-8 scrollbar-none"
          >
            {BRANDBOOK_CHAPTERS.map((item) => {
              const active =
                page === item.id ||
                (item.id === 'programmes' && (page === 'programme' || page === 'search')) ||
                (item.id === 'schools' && page === 'school') ||
                (item.id === 'news' && page === 'article') ||
                (item.id === 'design-system' && page === 'foundations') ||
                (item.id === 'accessibility' && (page === 'url-map' || page === 'privacy'));
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigatePage(item.id)}
                  onMouseEnter={item.id === 'programmes' ? onPrefetchProgrammes : undefined}
                  aria-current={active ? 'page' : undefined}
                  className={`bb-chapter-ribbon-link shrink-0 whitespace-nowrap px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.13em] transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--accent-solid)] text-[var(--accent-contrast)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span className="mr-1.5 opacity-60">{item.index}</span>
                  <span>{lang === 'ms' ? item.ms : item.en}</span>
                </button>
              );
            })}
          </nav>

          <div className="bb-chapter-cover-inner">
            <div className="min-w-0">
              <p className="bb-micro text-[var(--accent)]">
                {lang === 'ms' ? spec.eyebrowMs : spec.eyebrowEn}
              </p>
              {spec.isDetail ? (
                <p className="bb-serif mt-2.5 max-w-3xl text-2xl sm:text-4xl leading-[1.02] tracking-[-0.03em] text-[var(--text-primary)]">
                  {lang === 'ms' ? spec.titleMs : spec.titleEn}
                </p>
              ) : (
                <h1 className="bb-serif mt-3 max-w-4xl text-3xl sm:text-5xl lg:text-[58px] leading-[0.97] tracking-[-0.035em] text-[var(--text-primary)] [text-wrap:balance]">
                  {lang === 'ms' ? spec.titleMs : spec.titleEn}
                </h1>
              )}
              <p className="mt-3.5 max-w-2xl text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
                {lang === 'ms' ? spec.deckMs : spec.deckEn}
              </p>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                {lang === 'ms' ? spec.metaMs : spec.metaEn}
              </p>
            </div>
            <span className="bb-chapter-giant-num" aria-hidden="true">
              {spec.index}
            </span>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SPREAD B — CHAPTER EDITORIAL BODY (Translucent over fixed A-logo field)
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
        className="relative z-[2] bb-surface-accent border-t border-white/15 px-6 py-14 sm:py-20"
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
                  <li><button type="button" onClick={() => onNavigatePage('url-map')} className="hover:text-[var(--text-primary)] cursor-pointer">13 · {t.subNav.urlMap}</button></li>
                  <li><button type="button" onClick={() => onNavigatePage('privacy')} className="hover:text-[var(--text-primary)] cursor-pointer">PDPA 2010 Privacy Notice</button></li>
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
