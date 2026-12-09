import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  ExternalLink,
  FileText,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import {
  EDITORIAL_PHOTOS,
  INSTITUTION_PROFILE,
  PROGRAMMES,
  SCHOOLS,
  type PublicProgramme,
  type School,
} from '../data/catalog';
import { MOBILE_RATIONALES } from '../data/mobileRationales';
import { COPY, type Language } from '../data/i18n';
import { EditorialPhoto } from './EditorialPhoto';
import { HairlineFigure } from './HairlineFigure';
import { InlineFigure } from './InlineFigure';
import type { SchoolDetailData } from '../utils/catalogMap';

interface SubpageNavProps {
  lang: Language;
  onNavigatePage: (page: string, slug?: string, tab?: string) => void;
  onStartApply: (programmeSlug?: string) => void;
  onOpenPortal: (screenId?: string) => void;
  currentUid?: string | null;
}

interface SchoolClusterDef {
  id: 'all' | 'design' | 'health-eng' | 'business-it' | 'edu-culinary';
  en: string;
  ms: string;
  slugs: readonly string[] | null;
}

const SCHOOL_CLUSTERS: readonly SchoolClusterDef[] = [
  { id: 'all', en: 'All 8 Schools', ms: 'Semua 8 Sekolah', slugs: null },
  {
    id: 'design',
    en: 'Design & Architecture',
    ms: 'Reka Bentuk & Seni Bina',
    slugs: ['visual-communication', 'built-environment'],
  },
  {
    id: 'health-eng',
    en: 'Health & Engineering',
    ms: 'Kesihatan & Kejuruteraan',
    slugs: ['healthcare', 'engineering'],
  },
  {
    id: 'business-it',
    en: 'Business & Computing',
    ms: 'Perniagaan & Pengkomputeran',
    slugs: ['business-management-accounting', 'information-technology'],
  },
  {
    id: 'edu-culinary',
    en: 'Education & Culinary',
    ms: 'Pendidikan & Kulinari',
    slugs: ['education-language-general-studies', 'hospitality-tourism'],
  },
];

/* ==================== 1. SCHOOLS INDEX & DETAIL ==================== */
export function SchoolsIndexView({
  lang,
  onNavigatePage,
  programmes,
  schools,
}: Pick<SubpageNavProps, 'lang' | 'onNavigatePage'> & {
  programmes?: PublicProgramme[];
  schools?: School[];
}) {
  const schoolList = schools && schools.length > 0 ? schools : SCHOOLS;
  const programmeList = programmes && programmes.length > 0 ? programmes : PROGRAMMES;
  const [clusterId, setClusterId] = useState<SchoolClusterDef['id']>('all');

  const visibleSchools = useMemo(() => {
    const cluster = SCHOOL_CLUSTERS.find((c) => c.id === clusterId);
    if (!cluster || !cluster.slugs) return schoolList;
    return schoolList.filter((s) => cluster.slugs?.includes(s.slug));
  }, [schoolList, clusterId]);

  return (
    <div className="ds-section mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
      {/* Discipline Cluster Filter Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-5 lg:flex-row lg:items-center">
        <div
          className="flex flex-wrap gap-1.5"
          role="tablist"
          aria-label={lang === 'ms' ? 'Tapis kluster sekolah' : 'Filter school clusters'}
        >
          {SCHOOL_CLUSTERS.map((cluster) => {
            const active = clusterId === cluster.id;
            return (
              <button
                key={cluster.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setClusterId(cluster.id)}
                className={`ds-control border px-3.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-contrast)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {lang === 'ms' ? cluster.ms : cluster.en}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onNavigatePage('programmes')}
          className="ds-control inline-flex items-center gap-2 border border-[var(--text-primary)] bg-[var(--bg-surface)] px-4 font-mono text-[11px] uppercase tracking-[0.1em] font-medium text-[var(--text-primary)] hover:bg-[var(--text-primary)] hover:text-[var(--text-inverse)] transition-colors cursor-pointer whitespace-nowrap self-start lg:self-auto"
        >
          <span>{lang === 'ms' ? 'Semua 62 Program' : 'Browse All 62 Programmes'}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Numbered School Folios */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {visibleSchools.map((school) => {
          const originalIdx = schoolList.findIndex((s) => s.slug === school.slug);
          const num = String(originalIdx + 1).padStart(2, '0');
          const count = programmeList.filter((p) => p.schoolSlug === school.slug).length;
          return (
            <article key={school.slug} className="alfa-folio-card flex flex-col">
              <EditorialPhoto
                src={school.heroPhoto}
                alt={school.heroAlt}
                caption={school.heroCaption}
                placeholderBrief={school.placeholderBrief}
                ratio="16:9"
              />
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-baseline justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.11em] text-[var(--text-secondary)]">
                    <span>
                      <span className="text-[var(--accent)]">{num} / 08</span> · {school.shortName}
                    </span>
                    <span className="tabular-nums text-[var(--accent)]">
                      {count} {lang === 'ms' ? 'PROGRAM' : 'PROGRAMMES'}
                    </span>
                  </div>
                  <h2 className="mt-2.5 font-serif text-2xl font-normal text-[var(--text-primary)]">
                    <button
                      type="button"
                      onClick={() => onNavigatePage('school', school.slug)}
                      className="text-left hover:text-[var(--accent)] transition-colors cursor-pointer"
                    >
                      {lang === 'ms' ? school.nameMs : school.name}
                    </button>
                  </h2>
                  <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {lang === 'ms' ? school.summaryMs : school.summary}
                  </p>
                  <p className="mt-3 font-mono text-[10px] tracking-[0.06em] text-[var(--text-secondary)]">
                    {school.facilities.slice(0, 3).join(' · ')}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                  <span className="text-xs text-[var(--text-secondary)] truncate">
                    {lang === 'ms' ? 'Dekan: ' : 'Dean: '}
                    <strong className="font-medium text-[var(--text-primary)]">{school.dean}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('school', school.slug)}
                    className="ds-control inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] font-medium text-[var(--accent)] hover:text-[var(--accent-hover)] whitespace-nowrap cursor-pointer shrink-0"
                  >
                    <span>{lang === 'ms' ? 'Monograf' : 'Open Monograph'}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function SchoolDetailView({
  slug,
  lang,
  onNavigatePage,
  onStartApply,
  detail,
}: Pick<SubpageNavProps, 'lang' | 'onNavigatePage' | 'onStartApply'> & {
  slug: string;
  detail?: SchoolDetailData | null;
}) {
  const school = detail?.school ?? SCHOOLS.find((s) => s.slug === slug) ?? SCHOOLS[0];
  const schoolProgrammes =
    detail?.programmes && detail.programmes.length > 0
      ? detail.programmes
      : PROGRAMMES.filter((p) => p.schoolSlug === school.slug);

  return (
    <div className="ds-section mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={() => onNavigatePage('schools')}
        className="ds-control inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{lang === 'ms' ? 'Semua 8 Sekolah' : 'Back to All 8 Schools'}</span>
      </button>

      {/* Editorial Faculty Dossier Split */}
      <div className="mt-4 grid grid-cols-1 gap-6 border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
            {school.shortName} · USJ 1 CAMPUS MONOGRAPH
          </p>
          <h1 className="mt-2 font-serif text-3xl font-normal tracking-tight text-[var(--text-primary)] sm:text-5xl [text-wrap:balance]">
            {lang === 'ms' ? school.nameMs : school.name}
          </h1>
          <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed">
            {lang === 'ms' ? school.summaryMs : school.summary}
          </p>
        </div>
        <div className="border-t border-[var(--border-subtle)] pt-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
          <dl className="grid grid-cols-2 gap-5 text-sm">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                {school.deanRole}
              </dt>
              <dd className="mt-1.5 font-medium text-[var(--text-primary)]">{school.dean}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                {lang === 'ms' ? 'Program Ditawarkan' : 'Accredited Pathways'}
              </dt>
              <dd className="mt-1.5 font-serif text-2xl tabular-nums text-[var(--accent)]">
                {schoolProgrammes.length}
              </dd>
            </div>
            <div className="col-span-2 border-t border-[var(--border-subtle)] pt-4">
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                {lang === 'ms' ? 'Studio & Kemudahan Utama' : 'Specialist Studios & Facilities'}
              </dt>
              <dd className="mt-1.5 text-xs leading-relaxed text-[var(--text-primary)]">
                {school.facilities.join(' · ')}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="mt-8">
        <EditorialPhoto
          src={school.heroPhoto}
          alt={school.heroAlt}
          caption={school.heroCaption}
          placeholderBrief={school.placeholderBrief}
          ratio="band"
          priority
        />
      </div>

      {/* Accredited Programmes Ledger */}
      <section className="mt-12">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--border-strong)] pb-3">
          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[var(--text-primary)]">
            {lang === 'ms' ? 'Program di Sekolah Ini' : 'Accredited Programmes in this School'}
          </h2>
          <span className="font-mono text-xs tabular-nums uppercase tracking-[0.1em] text-[var(--accent)]">
            {schoolProgrammes.length} {lang === 'ms' ? 'KELAYAKAN' : 'QUALIFICATIONS'}
          </span>
        </div>

        <div className="divide-y divide-[var(--border-subtle)] border border-t-0 border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          {schoolProgrammes.map((prog, idx) => (
            <div
              key={prog.slug}
              className="flex flex-col gap-3 p-4 hover:bg-[var(--bg-surface-alt)] transition-colors sm:flex-row sm:items-center sm:justify-between sm:px-6"
            >
              <div className="flex min-w-0 items-start gap-4">
                <span className="mt-1 hidden font-mono text-xs tabular-nums text-[var(--accent)] sm:inline-block">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                    <span className="uppercase text-[var(--accent)]">{prog.level}</span> · {prog.duration} ·{' '}
                    {prog.modes.join(' / ')}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('programme', prog.slug)}
                    className="mt-1 text-left font-serif text-lg sm:text-xl text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                  >
                    {prog.title}
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigatePage('programme', prog.slug)}
                  className="ds-control inline-flex items-center border border-[var(--border-strong)] px-3.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-primary)] hover:border-[var(--text-primary)] cursor-pointer whitespace-nowrap"
                >
                  {lang === 'ms' ? 'Dosir' : 'Dossier'}
                </button>
                <button
                  type="button"
                  onClick={() => onStartApply(prog.slug)}
                  className="ds-control inline-flex items-center bg-[var(--accent-solid)] px-4 font-mono text-[11px] uppercase tracking-[0.1em] font-medium text-[var(--accent-contrast)] hover:bg-[var(--accent-solid-hover)] cursor-pointer whitespace-nowrap"
                >
                  {lang === 'ms' ? 'Mohon' : 'Apply'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Faculty Roster */}
      <section className="mt-12">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
          DEANERY &amp; TEACHING PRACTICE
        </p>
        <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-normal text-[var(--text-primary)]">
          {lang === 'ms' ? 'Staf Akademik (Sintetik PDPA)' : 'Academic Faculty (Synthetic PDPA)'}
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {school.facultyMembers.map((member, idx) => (
            <div key={member.name} className="alfa-folio-card p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent)]">
                0{idx + 1} · {member.title}
              </p>
              <p className="mt-2 font-serif text-xl text-[var(--text-primary)]">{member.name}</p>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {member.specialty}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ==================== 2. ADMISSIONS (DESKTOP TABS + MOBILE STEPPER) ==================== */
export function AdmissionsView({
  lang,
  initialTab,
  onStartApply,
  onNavigatePage,
}: Pick<SubpageNavProps, 'lang' | 'onStartApply' | 'onNavigatePage'> & { initialTab?: string }) {
  const steps = [
    {
      id: 'local',
      num: '01',
      title: lang === 'ms' ? 'Pemohon Malaysia' : 'Malaysian Applicants',
      summary:
        'SPM (min 3 credits for Diploma, 5 for Foundation), STPM / A-Level / UEC / Matriculation (CGPA ≥ 2.00 for Bachelor’s), plus PTPTN eligibility.',
      items: [
        'Intakes every January, May, and September across 62 MQA-accredited programmes.',
        'Upload MyKad copy, SPM/STPM/Diploma transcripts, and passport-sized photo directly in AUC One (Screen A05).',
        'Receive conditional or unconditional offer letter inside AUC One within 3–5 working days.',
      ],
    },
    {
      id: 'international',
      num: '02',
      title: lang === 'ms' ? 'Antarabangsa & EMGS' : 'International & EMGS Visa',
      summary:
        'Applicants from 40+ countries follow one unified EMGS pipeline inside AUC One: Offer Letter -> Deposit (Billplz) -> EMGS Submission -> VAL -> eVAL -> Single-Entry Visa -> Student Pass.',
      items: [
        'Passport name and preferred name are both supported cleanly across academic and immigration records.',
        'eVAL application advances automatically only after confirmed Billplz deposit and verified documents.',
        'Both student and International Office see identical real-time EMGS stage status.',
      ],
    },
    {
      id: 'english',
      num: '03',
      title: lang === 'ms' ? 'Syarat Bahasa Inggeris' : 'English Requirements',
      summary:
        'Standardised IELTS, MUET, TOEFL, or PILC Intensive English placement depending on qualification level.',
      items: [
        'Foundation & Certificate: IELTS 4.5 / MUET Band 2.5 or PILC Placement Diagnostic.',
        'Diploma: IELTS 5.0 / MUET Band 3.0 or PILC Intensive English progression.',
        'Bachelor’s: IELTS 5.5–6.0 / MUET Band 3.5 · Master’s & PhD: IELTS 6.0 / MUET Band 4.0.',
      ],
    },
    {
      id: 'apel',
      num: '04',
      title: 'APEL (A) & APEL (C)',
      summary:
        'Accreditation of Prior Experiential Learning enables experienced practitioners to enter Diploma (T-4), Bachelor’s (T-6), or Master’s (T-7) programmes.',
      items: [
        'Submit career portfolio and verified employment evidence through AUC One.',
        'Structured MQA-aligned assessment with dedicated APEL assessors.',
        'Eligible for On-Campus, Open & Distance Learning (ODL), and Work-Based Learning modes.',
      ],
    },
  ];

  const initialIdx = Math.max(
    0,
    steps.findIndex((s) => s.id === initialTab)
  );
  const [activeIdx, setActiveIdx] = useState(initialIdx);
  const current = steps[activeIdx];

  return (
    <div className="ds-section mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
      {/* Operational Action Strip */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <InlineFigure desktop="elevator" mobile="stack" />
          <p className="max-w-xl text-sm text-[var(--text-secondary)] leading-relaxed">
            {lang === 'ms'
              ? 'Lengkapkan permohonan anda pada telefon dalam satu sesi dengan penjejakan status langsung.'
              : 'Complete your application on any device in one sitting — with live registrar and EMGS status tracking.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onStartApply()}
            className="ds-control inline-flex items-center justify-center gap-2 bg-[var(--accent-solid)] px-5 font-mono text-[11px] uppercase tracking-[0.12em] font-medium text-[var(--accent-contrast)] hover:bg-[var(--accent-solid-hover)] cursor-pointer whitespace-nowrap"
          >
            <span>{COPY[lang].applyNow}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('programmes')}
            className="ds-control inline-flex items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 font-mono text-[11px] uppercase tracking-[0.12em] font-medium text-[var(--text-primary)] hover:border-[var(--text-primary)] cursor-pointer whitespace-nowrap"
          >
            {COPY[lang].exploreProgrammes}
          </button>
        </div>
      </div>

      {/* 4-Pathway Stepper Tabs */}
      <nav aria-label="Admissions pathways" className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {steps.map((step, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`border p-4 text-left transition-colors cursor-pointer ${
                isActive
                  ? 'border-[var(--accent)] bg-[var(--accent-tint)] text-[var(--text-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--text-primary)]'
              }`}
            >
              <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
                {step.num} / 04
              </span>
              <span className="mt-1.5 block font-serif text-lg text-[var(--text-primary)]">
                {step.title}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Active Pathway Specification Spread */}
      <section className="mt-6 border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
              PATHWAY {current.num} OF 04
            </span>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-normal text-[var(--text-primary)]">
              {current.title}
            </h2>
            <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
              {current.summary}
            </p>
            <ul className="mt-6 space-y-3 border-t border-[var(--border-subtle)] pt-5">
              {current.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--text-primary)] leading-relaxed">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
              <button
                type="button"
                disabled={activeIdx === 0}
                onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
                className="ds-control inline-flex items-center gap-1.5 border border-[var(--border-strong)] px-4 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-primary)] disabled:opacity-40 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'ms' ? 'Sebelumnya' : 'Previous'}</span>
              </button>
              {activeIdx < steps.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setActiveIdx((i) => Math.min(steps.length - 1, i + 1))}
                  className="ds-control inline-flex items-center gap-1.5 bg-[var(--text-primary)] px-5 font-mono text-[11px] uppercase tracking-[0.1em] font-medium text-[var(--text-inverse)] hover:opacity-90 cursor-pointer"
                >
                  <span>{lang === 'ms' ? 'Langkah seterusnya' : 'Next pathway'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onStartApply()}
                  className="ds-control inline-flex items-center gap-1.5 bg-[var(--accent-solid)] px-5 font-mono text-[11px] uppercase tracking-[0.1em] font-medium text-[var(--accent-contrast)] hover:bg-[var(--accent-solid-hover)] cursor-pointer"
                >
                  <span>{COPY[lang].applyNow}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
          <div className="lg:col-span-5">
            <EditorialPhoto
              src={EDITORIAL_PHOTOS.libraryCommons.src}
              alt={EDITORIAL_PHOTOS.libraryCommons.alt}
              caption={EDITORIAL_PHOTOS.libraryCommons.caption}
              ratio="4:3"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

/* ==================== 3. FEES & BILLPLZ GUIDE ==================== */
export function FeesView({
  lang,
  initialTab,
  onOpenPortal,
  onNavigatePage,
  onStartApply,
}: Pick<SubpageNavProps, 'lang' | 'onOpenPortal' | 'onNavigatePage'> & {
  initialTab?: string;
  onStartApply?: (programmeSlug?: string) => void;
}) {
  const [tab, setTab] = useState<'payment' | 'scholarships' | 'refund'>(
    initialTab === 'scholarships' || initialTab === 'refund' ? initialTab : 'payment'
  );

  return (
    <div className="ds-section mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
      {/* Segmented Policy Controls & Apply Action */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Financial governance sections">
          {[
            { id: 'payment', num: '01', label: lang === 'ms' ? 'Panduan Bayaran' : 'Payment Guide' },
            { id: 'scholarships', num: '02', label: lang === 'ms' ? 'Biasiswa & PTPTN' : 'Scholarships & PTPTN' },
            { id: 'refund', num: '03', label: lang === 'ms' ? 'Polisi Pemulangan' : 'Refund Policy' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id as typeof tab)}
              className={`ds-control border px-4 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors cursor-pointer whitespace-nowrap ${
                tab === item.id
                  ? 'border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-contrast)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--text-primary)]'
              }`}
            >
              <span className="mr-1.5 opacity-65">{item.num}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <InlineFigure desktop="plot" mobile="sieve" className="hidden lg:block" />
          <button
            type="button"
            onClick={() => (onStartApply ? onStartApply() : onNavigatePage('admissions'))}
            className="ds-control inline-flex items-center gap-2 bg-[var(--accent-solid)] px-5 font-mono text-[11px] uppercase tracking-[0.12em] font-medium text-[var(--accent-contrast)] hover:bg-[var(--accent-solid-hover)] cursor-pointer whitespace-nowrap"
          >
            <span>{lang === 'ms' ? 'Mohon Sekarang' : 'Apply for Offer'}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {tab === 'payment' && (
        <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
              BILLPLZ HOSTED CHECKOUT · ZERO CARD STORAGE
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-normal text-[var(--text-primary)]">
              Four-Step Institutional Settlement
            </h2>
            <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
              ALFA University College processes online deposits and semester invoices exclusively through Billplz hosted checkout. Public pages never publish numeric fee schedules or embed card forms, and card credentials never touch AUC One servers.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { num: '01', title: 'Apply & Sign In', text: 'Submit your application and sign in to your private AUC One applicant or student record.' },
                { num: '02', title: 'Inspect Itemised Invoice', text: 'Review the verified schedule and formal offer letter attached directly to your intake record.' },
                { num: '03', title: 'Billplz Hosted Checkout', text: 'Continue securely to Billplz hosted FPX or card settlement with zero local card storage.' },
                { num: '04', title: 'Automatic Reconciliation', text: 'Receive an instant institutional receipt reconciled to Finance and EMGS onboarding.' },
              ].map((s) => (
                <div key={s.num} className="border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4">
                  <span className="font-mono text-xs text-[var(--accent)]">{s.num}</span>
                  <h3 className="mt-1 font-serif text-lg text-[var(--text-primary)]">{s.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">{s.text}</p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onOpenPortal('S08')}
              className="ds-control mt-6 inline-flex items-center gap-2 bg-[var(--accent-solid)] px-5 font-mono text-[11px] uppercase tracking-[0.12em] font-medium text-[var(--accent-contrast)] hover:bg-[var(--accent-solid-hover)] cursor-pointer"
            >
              <span>{lang === 'ms' ? 'Buka portal pembayaran (S08)' : 'Open Payment Portal (S08)'}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <aside className="flex flex-col justify-between border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-6 lg:col-span-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
                LEDGER ARCHITECTURE
              </p>
              <h3 className="mt-2 font-serif text-xl text-[var(--text-primary)]">
                Dual-Currency Invoicing
              </h3>
              <p className="mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                Malaysian students are invoiced in Ringgit Malaysia; international students in US Dollars. Both currencies reconcile to a single institutional ledger, and exact amounts appear exclusively inside your formal offer and applicant portal.
              </p>
            </div>
            <div className="mt-6 border-t border-[var(--border-subtle)] pt-4 font-mono text-[11px] text-[var(--text-secondary)]">
              MYR · USD · BILLPLZ FPX · AUDITED RECEIPTS
            </div>
          </aside>
        </section>
      )}

      {tab === 'scholarships' && (
        <section className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              num: '01',
              title: 'ALFA Merit & International Waivers',
              detail:
                'Merit awards based on SPM, STPM, UEC or Diploma CGPA, plus partial or merit scholarship pathways for eligible international applicants.',
            },
            {
              num: '02',
              title: 'PTPTN, Bank Rakyat & EPF Financing',
              detail:
                'Malaysian students in MQA-accredited programmes may apply for PTPTN study loans, Bank Rakyat education financing and eligible EPF Account 2 withdrawals.',
            },
            {
              num: '03',
              title: 'Corporate & Alumni Bursaries',
              detail:
                'Partner employer sponsorship letters and sibling bursaries are reconciled transparently against the student record.',
            },
          ].map((card) => (
            <div key={card.title} className="alfa-folio-card p-6">
              <p className="font-mono text-xs text-[var(--accent)]">{card.num}</p>
              <h2 className="mt-2 font-serif text-xl font-normal text-[var(--text-primary)]">
                {card.title}
              </h2>
              <p className="mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                {card.detail}
              </p>
            </div>
          ))}
        </section>
      )}

      {tab === 'refund' && (
        <section className="mt-8 max-w-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
            STATUTORY GOVERNANCE
          </p>
          <h2 className="mt-2 font-serif text-2xl font-normal text-[var(--text-primary)]">
            Public Student Fee Refund Policy Summary
          </h2>
          <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
            Every refund requires a formal request, Finance verification, approval sign-off and stored payment evidence. Statutory cut-off dates per intake are stated in your Offer Letter and verified inside the finance portal.
          </p>
        </section>
      )}
    </div>
  );
}

/* ==================== 4. RESEARCH, CAMPUS LIFE, PILC, ABOUT ==================== */
export function ResearchView({ lang }: { lang: Language }) {
  return (
    <div className="ds-section mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
      {/* Research Telemetry Strip */}
      <div className="grid grid-cols-2 gap-px border border-[var(--border-subtle)] bg-[var(--border-subtle)] lg:grid-cols-4">
        {[
          { k: 'TOP 5', l: lang === 'ms' ? 'Universiti Swasta MY (SDG 4)' : 'Private Univ. MY (UN SDG 4)' },
          { k: '32.2%', l: lang === 'ms' ? 'Kohort Pascasiswazah' : 'Postgraduate Enrolment' },
          { k: '2022', l: lang === 'ms' ? 'Pusat Pengajian Pascasiswazah' : 'Centre for PG Studies Est.' },
          { k: 'OER', l: lang === 'ms' ? 'Sumber Pendidikan Terbuka' : 'Open Educational Resources' },
        ].map((stat) => (
          <div key={stat.l} className="bg-[var(--bg-surface)] p-5">
            <p className="font-serif text-3xl tabular-nums text-[var(--accent)]">{stat.k}</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
              {stat.l}
            </p>
          </div>
        ))}
      </div>

      {/* Four Numbered Research Pillars */}
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {[
          {
            num: '01',
            k: 'Publications & OER',
            v: 'Peer-reviewed outputs in tropical architecture, clinical pharmacy, education, and ASEAN management alongside Open Educational Resources (OER).',
          },
          {
            num: '02',
            k: 'Active Grants & Ethics',
            v: 'Internal seed funding and industry WBL applied research grants governed by the Research Management Centre (RMC).',
          },
          {
            num: '03',
            k: 'Conferences & MoUs',
            v: 'Annual Subang Jaya Design & Applied Sciences Colloquium and international academic collaborations including Universitas Muslim Indonesia.',
          },
          {
            num: '04',
            k: 'Postgraduate Supervision',
            v: 'Master’s and PhD supervision across Management (MQA/FA15094), IT (MQA/FA16152), Education, and Computing.',
          },
        ].map((item) => (
          <div key={item.k} className="alfa-folio-card flex flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[var(--accent)]">{item.num}</span>
                <BookOpen className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              </div>
              <h2 className="mt-3 font-serif text-xl text-[var(--text-primary)]">{item.k}</h2>
              <p className="mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">{item.v}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Documentary Research Plate */}
      <div className="mt-10">
        <EditorialPhoto
          src={EDITORIAL_PHOTOS.brandbookStoryHorizon.src}
          alt={EDITORIAL_PHOTOS.brandbookStoryHorizon.alt}
          caption="Fig. 07 — Applied postgraduate inquiry and doctoral supervision at ALFA University College, USJ 1."
          ratio="band"
        />
      </div>
    </div>
  );
}

export function CampusLifeView({ lang, onOpenPortal }: Pick<SubpageNavProps, 'lang' | 'onOpenPortal'>) {
  return (
    <div className="ds-section mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <figure className="lg:col-span-4">
          <div className="relative aspect-[3/4] overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-inset)]">
            <img
              src={EDITORIAL_PHOTOS.campusBuilding.src}
              alt={EDITORIAL_PHOTOS.campusBuilding.alt}
              className="photo-ambient-media h-full w-full object-cover object-top"
            />
            <div aria-hidden="true" className="photo-scrim-veil pointer-events-none absolute inset-0" />
          </div>
          <figcaption className="mt-2 text-xs italic text-[var(--text-secondary)]">
            {EDITORIAL_PHOTOS.campusBuilding.caption}
          </figcaption>
        </figure>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
          <EditorialPhoto
            src={EDITORIAL_PHOTOS.designStudio.src}
            alt={EDITORIAL_PHOTOS.designStudio.alt}
            caption={EDITORIAL_PHOTOS.designStudio.caption}
            ratio="4:3"
          />
          <EditorialPhoto
            src={EDITORIAL_PHOTOS.culinaryKitchen.src}
            alt={EDITORIAL_PHOTOS.culinaryKitchen.alt}
            caption={EDITORIAL_PHOTOS.culinaryKitchen.caption}
            ratio="4:3"
          />
          <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:col-span-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
              LOT 13, PERSIARAN KEWAJIPAN · USJ 1
            </p>
            <h2 className="mt-1.5 font-serif text-2xl text-[var(--text-primary)]">
              {lang === 'ms' ? 'Kemudahan Pengajaran & Pelajar USJ 1' : 'Verified USJ 1 Teaching & Student Facilities'}
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm text-[var(--text-secondary)] sm:grid-cols-2">
              <li>· 4 Apple iMac Computer Labs (AutoCAD, 3D Studio Max, Adobe Creative Cloud)</li>
              <li>· The ALFA Kitchen (Commercial Culinary Training Kitchen)</li>
              <li>· Art, Graphic Design &amp; Architecture Drafting Studios</li>
              <li>· Library &amp; Open Educational Resources (OER) Hub</li>
              <li>· Theatre Room &amp; Student Lounge</li>
              <li>· Student Counselling, Mental Health &amp; International Student Office</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        {[
          {
            num: '01',
            title: '48.9% Local · 51.1% International',
            text: '1,601 Malaysian and 1,675 international students across 40+ countries supported by arrival orientation, clubs, and EMGS visa guidance.',
          },
          {
            num: '02',
            title: 'Student Welfare & Counselling',
            text: 'Confidential campus counselling, mental health support, academic advising, and lifelong learning services aligned with UN SDG 4 & SDG 5.',
          },
          {
            num: '03',
            title: 'Off-Campus Housing & Hostel Support',
            text: 'Managed hostel rooms and off-campus housing assistance near USJ 1 with transparent allocation and billing in AUC One (Screen S15).',
          },
        ].map((block) => (
          <div key={block.title} className="alfa-folio-card p-6">
            <span className="font-mono text-xs text-[var(--accent)]">{block.num}</span>
            <h2 className="mt-2 font-serif text-xl text-[var(--text-primary)]">{block.title}</h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">{block.text}</p>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => onOpenPortal('S15')}
        className="ds-control mt-8 inline-flex items-center gap-2 bg-[var(--text-primary)] px-5 font-mono text-[11px] uppercase tracking-[0.12em] font-medium text-[var(--text-inverse)] hover:opacity-90 cursor-pointer"
      >
        <span>View Hostel Allocation in Student Portal (S15)</span>
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}

export function LanguageCentreView({ lang, onStartApply }: Pick<SubpageNavProps, 'lang' | 'onStartApply'>) {
  return (
    <div className="ds-section mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {[
          {
            num: '01',
            level: 'Level 1–2 · Foundation English',
            duration: '12 Weeks / Level',
            outcome: 'Academic reading, listening, structured grammar, and everyday campus communication.',
          },
          {
            num: '02',
            level: 'Level 3–4 · Pre-Diploma & Degree',
            duration: '12 Weeks / Level',
            outcome: 'Academic essay citation, studio critique presentation skills, and IELTS / MUET readiness.',
          },
          {
            num: '03',
            level: 'Placement Diagnostic',
            duration: 'On Arrival / Online',
            outcome: 'Places incoming international students accurately without delaying EMGS onboarding.',
          },
        ].map((c) => (
          <div key={c.level} className="alfa-folio-card p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
              {c.num} · {c.duration}
            </p>
            <h2 className="mt-2.5 font-serif text-2xl font-normal text-[var(--text-primary)]">
              {c.level}
            </h2>
            <p className="mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">{c.outcome}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col justify-between gap-4 border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
            PROGRESSION GUARANTEE · USJ 1
          </p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Successful completion of PILC Level 4 satisfies English proficiency entry for Diploma and Bachelor’s pathways across ALFA’s eight schools.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onStartApply()}
          className="ds-control inline-flex items-center gap-2 bg-[var(--accent-solid)] px-6 font-mono text-[11px] uppercase tracking-[0.12em] font-medium text-[var(--accent-contrast)] hover:bg-[var(--accent-solid-hover)] cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>{COPY[lang].applyNow}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function AboutView({ lang, onNavigatePage }: Pick<SubpageNavProps, 'lang' | 'onNavigatePage'>) {
  return (
    <div className="ds-section mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
      {/* Institutional Profile & Standalone Campus Portrait */}
      <div className="grid grid-cols-1 gap-8 border-b border-[var(--border-subtle)] pb-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
            {lang === 'ms' ? 'Profil Institusi' : 'Institutional Monograph'} · {INSTITUTION_PROFILE.iptsRef}
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-[var(--text-primary)] [text-wrap:balance]">
            {INSTITUTION_PROFILE.motto}. Founded in 1998, upgraded in 2021, thriving in USJ 1.
          </h2>
          <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed">
            Located at {INSTITUTION_PROFILE.address}, ALFA University College serves 3,276 students (67.8% undergraduate, 32.2% postgraduate; 48.9% Malaysian, 51.1% international from 40+ countries) with ~390 academic/associated personnel and a reported 95% graduate employment rate within 6 months.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
                01 · Vision
              </p>
              <p className="mt-2 text-sm text-[var(--text-primary)] leading-relaxed">
                {INSTITUTION_PROFILE.vision}
              </p>
            </div>
            <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
                02 · Mission
              </p>
              <p className="mt-2 text-sm text-[var(--text-primary)] leading-relaxed">
                {INSTITUTION_PROFILE.mission}
              </p>
            </div>
          </div>
        </div>

        <figure className="lg:col-span-5">
          <div className="relative aspect-[3/4] max-w-sm overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-inset)] lg:ml-auto">
            <img
              src={EDITORIAL_PHOTOS.campusBuilding.src}
              alt={EDITORIAL_PHOTOS.campusBuilding.alt}
              className="photo-ambient-media h-full w-full object-cover object-top"
            />
            <div aria-hidden="true" className="photo-scrim-veil pointer-events-none absolute inset-0" />
          </div>
          <figcaption className="mt-2 text-xs italic text-[var(--text-secondary)] lg:text-right">
            {EDITORIAL_PHOTOS.campusBuilding.caption}
          </figcaption>
        </figure>
      </div>

      {/* Three Growth Phases */}
      <section className="mt-12">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
          CHRONOLOGY · 1998 – 2025
        </p>
        <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-normal text-[var(--text-primary)]">
          Institutional Heritage
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
          {INSTITUTION_PROFILE.historyPhases.map((phase, idx) => (
            <div key={phase.period} className="alfa-folio-card p-6">
              <p className="font-mono text-xs text-[var(--accent)]">
                0{idx + 1} · {phase.period}
              </p>
              <h3 className="mt-2 font-serif text-xl text-[var(--text-primary)]">{phase.title}</h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">{phase.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* RAISE Shared Core Values */}
      <section className="mt-12 border-t border-[var(--border-subtle)] pt-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
          INSTITUTIONAL CHARTER
        </p>
        <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-normal text-[var(--text-primary)]">
          R.A.I.S.E. Core Values &amp; UN SDG Commitments
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {INSTITUTION_PROFILE.raiseValues.map((val) => (
            <div key={val.letter} className="alfa-folio-card p-5">
              <span className="font-serif text-3xl text-[var(--accent)]">{val.letter}</span>
              <h3 className="mt-1.5 font-serif text-lg text-[var(--text-primary)]">{val.title}</h3>
              <p className="mt-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Official Executive Leadership & Board of Governors */}
      <section className="mt-12 border-t border-[var(--border-subtle)] pt-10">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
              CHANCELLERY &amp; SENATE
            </p>
            <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-normal text-[var(--text-primary)]">
              Executive Leadership &amp; Governance
            </h2>
          </div>
          <InlineFigure desktop="vault" mobile="relay" />
        </div>
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
          {INSTITUTION_PROFILE.leadership.map((leader) => (
            <div key={leader.name} className="alfa-folio-card p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent)]">
                {leader.role}
              </p>
              <h3 className="mt-2 font-serif text-xl text-[var(--text-primary)]">{leader.name}</h3>
              <p className="mt-2 text-xs text-[var(--text-secondary)] leading-relaxed">{leader.note}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-6">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-primary)]">
              Board of Governors
            </h3>
            <ul className="mt-3 space-y-1.5 text-sm text-[var(--text-secondary)]">
              {INSTITUTION_PROFILE.boardOfGovernors.map((name) => (
                <li key={name}>· {name}</li>
              ))}
            </ul>
          </div>
          <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-6">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-primary)]">
              Senior Academic Leadership
            </h3>
            <ul className="mt-3 space-y-1.5 text-sm text-[var(--text-secondary)]">
              {INSTITUTION_PROFILE.seniorAcademicFigures.map((name) => (
                <li key={name}>· {name}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Four Specialized Centres */}
      <section className="mt-12 border-t border-[var(--border-subtle)] pt-10">
        <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[var(--text-primary)]">
          Four Specialized Centres
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INSTITUTION_PROFILE.specializedCentres.map((centre) => (
            <div key={centre.name} className="alfa-folio-card p-5">
              <p className="font-mono text-[11px] text-[var(--accent)]">{centre.established}</p>
              <h3 className="mt-1.5 font-serif text-lg text-[var(--text-primary)]">{centre.name}</h3>
              <p className="mt-2 text-xs text-[var(--text-secondary)] leading-relaxed">{centre.focus}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Rankings, Accreditations & Public Policies */}
      <section className="mt-12 border-t border-[var(--border-subtle)] pt-10">
        <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[var(--text-primary)]">
          Rankings, Accreditation &amp; Public Policies
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          {INSTITUTION_PROFILE.accreditationsAndRankings.map((item) => (
            <div key={item.title} className="alfa-folio-card p-6">
              <h3 className="font-serif text-xl text-[var(--text-primary)]">{item.title}</h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-[var(--text-secondary)]">
          Public governance notice: Only public academic regulations, student policies, and institutional accreditations are published here. Internal commercial contracts, insurance documents, and management strategy materials are strictly excluded.
        </p>
      </section>

      <div className="mt-10 border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-6">
        <h2 className="font-serif text-xl text-[var(--text-primary)]">
          Architecture &amp; Migration Documentation
        </h2>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Inspect the complete 212 legacy URL migration ledger and our per-template mobile composition rationales.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigatePage('url-map')}
            className="ds-control border border-[var(--text-primary)] bg-[var(--bg-surface)] px-4 font-mono text-[11px] uppercase tracking-[0.1em] font-medium text-[var(--text-primary)] hover:bg-[var(--text-primary)] hover:text-[var(--text-inverse)] transition-colors cursor-pointer"
          >
            Inspect 212 Legacy URL Map
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('accessibility')}
            className="ds-control border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 font-mono text-[11px] uppercase tracking-[0.1em] font-medium text-[var(--text-primary)] hover:border-[var(--text-primary)] transition-colors cursor-pointer"
          >
            WCAG 2.2 AA &amp; Mobile Rationales
          </button>
        </div>
      </div>
    </div>
  );
}

/* ==================== 6. PUBLIC AGENTS (ZERO COMMISSION) ==================== */
export function PublicAgentsView({
  lang,
  currentUid,
  onOpenPortal,
}: Pick<SubpageNavProps, 'lang' | 'currentUid' | 'onOpenPortal'>) {
  const [agencyName, setAgencyName] = useState('');
  const [country, setCountry] = useState('Nigeria');
  const [contactName, setContactName] = useState('');
  const [licenceNo, setLicenceNo] = useState('');
  const [pdpaConsent, setPdpaConsent] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'saved' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agencyName.trim() || !contactName.trim() || !pdpaConsent) {
      setErrorMsg('Please complete all required agency details and confirm PDPA consent.');
      setStatus('error');
      return;
    }
    setStatus('submitting');
    setErrorMsg('');
    try {
      if (currentUid) {
        const { persistEnquiry } = await import('../lib/firebase');
        await persistEnquiry({
          id: `agt-${Date.now()}`,
          ownerId: currentUid,
          kind: 'Agent Application',
          fullName: `${contactName.trim()} (${agencyName.trim()})`,
          country,
          programmeInterest: `Licence: ${licenceNo || 'Pending verification'}`,
          message: 'Representative onboarding application submitted via public /agents page.',
        });
      }
      setStatus('saved');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to submit agent application.');
      setStatus('error');
    }
  };

  return (
    <div className="ds-section mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
      <div className="mb-6 border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
        <strong className="font-mono uppercase tracking-[0.1em] text-[var(--accent)]">
          Governance Notice ·{' '}
        </strong>
        {COPY[lang].agentRuleNotice}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          className="space-y-4 border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-7"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
              SCREEN G11 · ONBOARDING DOSSIER
            </p>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-normal text-[var(--text-primary)]">
              Representative Application
            </h2>
          </div>

          <div>
            <label htmlFor="agent-agency-name" className="block text-xs font-medium text-[var(--text-primary)]">
              Registered Agency Name *
            </label>
            <input
              id="agent-agency-name"
              type="text"
              required
              value={agencyName}
              onChange={(e) => setAgencyName(e.target.value)}
              placeholder="e.g. Meridian Scholars Advisory"
              className="ds-control mt-1.5 w-full border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)]"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="agent-contact-name" className="block text-xs font-medium text-[var(--text-primary)]">
                Primary Contact Person *
              </label>
              <input
                id="agent-contact-name"
                type="text"
                required
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Representative full name"
                className="ds-control mt-1.5 w-full border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)]"
              />
            </div>
            <div>
              <label htmlFor="agent-country" className="block text-xs font-medium text-[var(--text-primary)]">
                Primary Recruitment Country *
              </label>
              <select
                id="agent-country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="ds-control mt-1.5 w-full border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 text-sm text-[var(--text-primary)]"
              >
                {[
                  'Nigeria',
                  'Bangladesh',
                  'China',
                  'Indonesia',
                  'Pakistan',
                  'Sri Lanka',
                  'Uzbekistan',
                  'Kazakhstan',
                  'Malaysia',
                ].map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="agent-licence" className="block text-xs font-medium text-[var(--text-primary)]">
              Company Registration / Business Licence Number
            </label>
            <input
              id="agent-licence"
              type="text"
              value={licenceNo}
              onChange={(e) => setLicenceNo(e.target.value)}
              placeholder="e.g. REG-2026-88412"
              className="ds-control mt-1.5 w-full border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)]"
            />
          </div>

          <label className="flex items-start gap-2.5 pt-2 text-xs text-[var(--text-secondary)]">
            <input
              type="checkbox"
              checked={pdpaConsent}
              onChange={(e) => setPdpaConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[var(--accent-solid)]"
            />
            <span>
              I consent to ALFA University College verifying these representative details under the Personal Data Protection Act 2010 (PDPA). I understand that commercial terms are agreed privately outside AUC One.
            </span>
          </label>

          {status === 'error' && (
            <p className="border border-[var(--accent)] bg-[var(--accent-tint)] p-3 text-xs text-[var(--accent)]">
              {errorMsg}
            </p>
          )}
          {status === 'saved' && (
            <p className="border border-[var(--text-primary)] bg-[var(--bg-surface-alt)] p-3 text-xs text-[var(--text-primary)]">
              Application logged for Admissions Office review. Commercial representation terms are discussed directly with approved agencies.
            </p>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="ds-control bg-[var(--accent-solid)] px-6 font-mono text-[11px] uppercase tracking-[0.12em] font-medium text-[var(--accent-contrast)] hover:bg-[var(--accent-solid-hover)] disabled:opacity-60 cursor-pointer"
          >
            {status === 'submitting' ? 'Submitting...' : 'Submit Representative Application'}
          </button>
        </form>

        <aside className="space-y-4 lg:col-span-5">
          <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-6">
            <ShieldCheck className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            <h3 className="mt-3 font-serif text-2xl text-[var(--text-primary)]">
              What Approved Agents Can Do
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li>01 · Submit applications on behalf of prospective students (G04).</li>
              <li>02 · Upload required academic and passport checklists (G06).</li>
              <li>03 · Track real-time Admissions and EMGS visa progress (G05).</li>
              <li>04 · View immutable student referral attribution records (G07).</li>
            </ul>
            <button
              type="button"
              onClick={() => onOpenPortal('G02')}
              className="ds-control mt-6 inline-flex items-center gap-2 border border-[var(--text-primary)] bg-[var(--bg-surface)] px-4 font-mono text-[11px] uppercase tracking-[0.1em] font-medium text-[var(--text-primary)] hover:bg-[var(--text-primary)] hover:text-[var(--text-inverse)] transition-colors cursor-pointer"
            >
              <span>Open Agent Portal (G02)</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}

/* ==================== 7. CONTACT, PRIVACY, ACCESSIBILITY, 404 ==================== */
export function ContactView({ currentUid }: { currentUid?: string | null }) {
  const [fullName, setFullName] = useState('');
  const [kind, setKind] = useState<'Prospective Student' | 'Parent' | 'Media & Research'>('Prospective Student');
  const [country, setCountry] = useState('Malaysia');
  const [message, setMessage] = useState('');
  const [pdpaOk, setPdpaOk] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !message.trim() || !pdpaOk) return;
    if (currentUid) {
      const { persistEnquiry } = await import('../lib/firebase');
      await persistEnquiry({
        id: `enq-${Date.now()}`,
        ownerId: currentUid,
        kind,
        fullName: fullName.trim(),
        country,
        message: message.trim(),
      });
    }
    setSent(true);
  };

  return (
    <div className="ds-section mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <figure className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
            <div className="relative aspect-[3/4] max-h-[380px] overflow-hidden bg-[var(--bg-inset)]">
              <img
                src={EDITORIAL_PHOTOS.campusBuilding.src}
                alt={EDITORIAL_PHOTOS.campusBuilding.alt}
                className="photo-ambient-media h-full w-full object-cover object-top"
              />
              <div aria-hidden="true" className="photo-scrim-veil pointer-events-none absolute inset-0" />
            </div>
            <figcaption className="mt-2 text-xs italic text-[var(--text-secondary)]">
              {EDITORIAL_PHOTOS.campusBuilding.caption}
            </figcaption>
          </figure>

          <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <div>
                <h2 className="font-serif text-xl text-[var(--text-primary)]">USJ 1 Standalone Campus</h2>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                  {INSTITUTION_PROFILE.address}
                </p>
                <dl className="mt-3 space-y-1 font-mono text-xs text-[var(--text-secondary)]">
                  <div>
                    <strong className="text-[var(--text-primary)]">TEL:</strong> {INSTITUTION_PROFILE.tel}
                  </div>
                  <div>
                    <strong className="text-[var(--text-primary)]">FAX:</strong> {INSTITUTION_PROFILE.fax}
                  </div>
                  <div>
                    <strong className="text-[var(--text-primary)]">EMAIL:</strong> {INSTITUTION_PROFILE.email}
                  </div>
                  <div>
                    <strong className="text-[var(--text-primary)]">REG:</strong> {INSTITUTION_PROFILE.iptsRef}
                  </div>
                </dl>
              </div>
            </div>
          </div>

          <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-5">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
              <span>USJ 1 · SUBANG JAYA · SELANGOR</span>
              <Building2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            </div>
            <p className="mt-3 text-sm text-[var(--text-primary)] font-medium leading-relaxed">
              {INSTITUTION_PROFILE.transit}
            </p>
            <p className="mt-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">
              Highway access via {INSTITUTION_PROFILE.highways}. No third-party map tracking cookies are loaded before consent.
            </p>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="space-y-4 border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-7 self-start"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
              ADMISSIONS CRM DESK · 24H RESPONSE TARGET
            </p>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-normal text-[var(--text-primary)]">
              Send an Institutional Enquiry
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-full-name" className="block text-xs font-medium text-[var(--text-primary)]">
                Full Name *
              </label>
              <input
                id="contact-full-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                className="ds-control mt-1.5 w-full border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)]"
              />
            </div>
            <div>
              <label htmlFor="contact-role" className="block text-xs font-medium text-[var(--text-primary)]">
                Enquiry Role
              </label>
              <select
                id="contact-role"
                value={kind}
                onChange={(e) => setKind(e.target.value as typeof kind)}
                className="ds-control mt-1.5 w-full border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 text-sm text-[var(--text-primary)]"
              >
                <option value="Prospective Student">Prospective Student</option>
                <option value="Parent">Parent / Guardian</option>
                <option value="Media & Research">Media, Partner or Researcher</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="contact-country" className="block text-xs font-medium text-[var(--text-primary)]">
              Country
            </label>
            <input
              id="contact-country"
              type="text"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="ds-control mt-1.5 w-full border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 text-sm text-[var(--text-primary)]"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-medium text-[var(--text-primary)]">
              Message *
            </label>
            <textarea
              id="contact-message"
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us which programme, intake, or campus visit date you are interested in..."
              className="mt-1.5 w-full border border-[var(--border-strong)] bg-[var(--bg-page)] p-3.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)]"
            />
          </div>

          <label className="flex items-start gap-2.5 text-xs text-[var(--text-secondary)]">
            <input
              type="checkbox"
              required
              checked={pdpaOk}
              onChange={(e) => setPdpaOk(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[var(--accent-solid)]"
            />
            <span>
              Explicit PDPA 2010 consent: allow ALFA Admissions to respond to this enquiry. Marketing consent is never bundled and may be withdrawn at any time.
            </span>
          </label>

          {sent && (
            <p className="border border-[var(--text-primary)] bg-[var(--bg-surface-alt)] p-3.5 text-xs text-[var(--text-primary)]">
              Enquiry received and assigned to the Admissions CRM queue with a 24-hour follow-up target.
            </p>
          )}

          <button
            type="submit"
            className="ds-control bg-[var(--accent-solid)] px-6 font-mono text-[11px] uppercase tracking-[0.12em] font-medium text-[var(--accent-contrast)] hover:bg-[var(--accent-solid-hover)] cursor-pointer"
          >
            Submit Enquiry
          </button>
        </form>
      </div>
    </div>
  );
}

export function PrivacyNoticeView() {
  return (
    <div className="ds-section mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[780px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
          PDPA 2010 · COOKIE-FREE PUBLIC SITE
        </p>
        <div className="mt-6 space-y-6 text-base leading-[1.8] text-[var(--text-primary)]">
          <p className="alfa-dropcap">
            ALFA University College processes personal data strictly in accordance with Malaysia’s Personal Data Protection Act 2010 (PDPA). The public website operates without tracking cookies and never loads third-party marketing scripts prior to explicit consent.
          </p>
          <div className="border-t border-[var(--border-subtle)] pt-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
              01 · Sensitive Record Isolation
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              Sensitive documents inside AUC One (passports, medical clearance forms, disciplinary records) are isolated from general academic records and subject to role-based minimum access and retention schedules.
            </p>
          </div>
          <div className="border-t border-[var(--border-subtle)] pt-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
              02 · Access Transparency &amp; Erasure Rights
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              Every student and staff user can view “Why can I see this / Who accessed my record” inside AUC One, withdraw marketing consent without losing platform access, and submit a data access, correction, or erasure request to the Data Protection Officer.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AccessibilityAndMobileView({
  onNavigatePage,
}: {
  onNavigatePage?: (page: string, slug?: string, tab?: string) => void;
}) {
  return (
    <div className="ds-section mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
      {onNavigatePage && (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
          <p className="max-w-2xl text-sm text-[var(--text-secondary)] leading-relaxed">
            Engineered to meet WCAG 2.2 Level AA across every public spread and platform role with 50/50 verified contrast pairs, zero-trap landmarks, and composed mobile views.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => onNavigatePage('design-system')}
              className="ds-control inline-flex items-center gap-2 bg-[var(--accent-solid)] px-5 font-mono text-[11px] uppercase tracking-[0.12em] font-medium text-[var(--accent-contrast)] hover:bg-[var(--accent-solid-hover)] cursor-pointer whitespace-nowrap"
            >
              <span>Open Design System Spec</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('url-map')}
              className="ds-control inline-flex items-center gap-2 border border-[var(--text-primary)] bg-[var(--bg-surface)] px-4 font-mono text-[11px] uppercase tracking-[0.1em] font-medium text-[var(--text-primary)] hover:bg-[var(--text-primary)] hover:text-[var(--text-inverse)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>212 Legacy URL Map</span>
            </button>
          </div>
        </div>
      )}

      <section className="grid grid-cols-1 gap-5 md:grid-cols-3" aria-label="WCAG 2.2 AA commitments">
        <div className="alfa-folio-card p-6">
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            01 · Contrast &amp; Theme Parity
          </p>
          <h2 className="mt-2 font-serif text-xl text-[var(--text-primary)]">50 / 50 Verified Pairs</h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
            Every semantic foreground, surface, status triple, and UI border token is verified programmatically in both Light and Dark themes without CSS filters or inverted media.
          </p>
        </div>
        <div className="alfa-folio-card p-6">
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            02 · Keyboard &amp; Screen Readers
          </p>
          <h2 className="mt-2 font-serif text-xl text-[var(--text-primary)]">Zero-Trap Landmarks</h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
            Skip-to-content links, semantic headings, labeled form inputs and selects, visible 2px focus outlines, and Escape-dismissible dialogs and drawers across all 134 screens.
          </p>
        </div>
        <div className="alfa-folio-card p-6">
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            03 · Touch Targets &amp; Motion
          </p>
          <h2 className="mt-2 font-serif text-xl text-[var(--text-primary)]">44×44px Floor &amp; Reduced Motion</h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
            Global theme/density controls and mobile triggers keep a strict 44×44px touch floor even in compact mode, while <code className="font-mono text-xs">prefers-reduced-motion</code> disables transitions cleanly.
          </p>
        </div>
      </section>

      <section className="mt-12 border-t border-[var(--border-subtle)] pt-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
          RESPONSIVE ARCHITECTURE
        </p>
        <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-normal text-[var(--text-primary)]">
          Mobile Composition Rationales (Removed, Merged &amp; Promoted)
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {MOBILE_RATIONALES.map((r, idx) => (
            <div key={r.template} className="alfa-folio-card p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent)]">
                {String(idx + 1).padStart(2, '0')} · TEMPLATE SPEC
              </p>
              <h3 className="mt-1 font-serif text-xl text-[var(--text-primary)]">{r.template}</h3>
              <dl className="mt-3 space-y-2 text-xs leading-relaxed">
                <div>
                  <dt className="font-semibold text-[var(--accent)]">Removed on mobile:</dt>
                  <dd className="text-[var(--text-secondary)]">{r.removed}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[var(--text-primary)]">Merged:</dt>
                  <dd className="text-[var(--text-secondary)]">{r.merged}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[var(--text-primary)]">Promoted:</dt>
                  <dd className="text-[var(--text-secondary)]">{r.promoted}</dd>
                </div>
                <div className="border-t border-[var(--border-subtle)] pt-2">
                  <dt className="font-semibold text-[var(--text-primary)]">Why:</dt>
                  <dd className="text-[var(--text-primary)]">{r.why}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function NotFoundView({ onNavigatePage }: Pick<SubpageNavProps, 'onNavigatePage'>) {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <HairlineFigure
        desktop="loupe"
        mobile="query"
        intensity={0.55}
        label="A magnifying glass over a ruled page"
        className="mx-auto mb-8 max-w-md"
      />
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
        404 · PAGE NOT FOUND
      </p>
      <h1 className="mt-3 font-serif text-3xl text-[var(--text-primary)]">
        This institutional page has moved or does not exist
      </h1>
      <p className="mt-3 text-sm text-[var(--text-secondary)]">
        All 212 public URLs from alfa.edu.my are mapped to new pages or 301 redirects. Explore programmes or open the command search (⌘K).
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => onNavigatePage('home')}
          className="ds-control bg-[var(--accent-solid)] px-5 font-mono text-[11px] uppercase tracking-[0.12em] font-medium text-[var(--accent-contrast)] hover:bg-[var(--accent-solid-hover)] cursor-pointer"
        >
          Go to Home
        </button>
        <button
          type="button"
          onClick={() => onNavigatePage('programmes')}
          className="ds-control border border-[var(--text-primary)] bg-[var(--bg-surface)] px-5 font-mono text-[11px] uppercase tracking-[0.12em] font-medium text-[var(--text-primary)] hover:bg-[var(--text-primary)] hover:text-[var(--text-inverse)] transition-colors cursor-pointer"
        >
          Browse 62 Programmes
        </button>
      </div>
    </div>
  );
}

// Re-export icons used externally if needed
export { ExternalLink, FileText };
