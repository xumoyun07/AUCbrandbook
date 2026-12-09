import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Language } from '../../data/i18n';
import { PROGRAMMES, SCHOOLS, EDITORIAL_PHOTOS, type School } from '../../data/catalog';

gsap.registerPlugin(Flip, ScrollTrigger);

type DisciplineCluster =
  | 'all'
  | 'design-built'
  | 'health-engineering'
  | 'business-tech'
  | 'education-hospitality';

const SCHOOL_CLUSTER: Record<string, Exclude<DisciplineCluster, 'all'>> = {
  'visual-communication': 'design-built',
  'built-environment': 'design-built',
  healthcare: 'health-engineering',
  engineering: 'health-engineering',
  'business-management-accounting': 'business-tech',
  'information-technology': 'business-tech',
  'education-language-general-studies': 'education-hospitality',
  'hospitality-tourism': 'education-hospitality',
};

const CLUSTERS: Array<{ id: DisciplineCluster; en: string; ms: string }> = [
  { id: 'all', en: 'All 8 Schools', ms: 'Semua 8 Sekolah' },
  { id: 'design-built', en: 'Design & Architecture', ms: 'Reka Bentuk & Seni Bina' },
  { id: 'health-engineering', en: 'Health & Engineering', ms: 'Kesihatan & Kejuruteraan' },
  { id: 'business-tech', en: 'Business & Computing', ms: 'Perniagaan & Teknologi' },
  { id: 'education-hospitality', en: 'Education & Culinary', ms: 'Pendidikan & Kulinari' },
];

interface AlfaSchoolsFlipExplorerProps {
  lang: Language;
  onNavigatePage: (page: string, slug?: string) => void;
  onStartApply: (progSlug?: string) => void;
}

/**
 * Interactive 8-School Spatial Atlas powered by GSAP Flip (First-Last-Invert-Play).
 * Smoothly morphs school card geometry across discipline clusters and expands inline
 * school monographs with direct MQA programme pathways (zero public fee figures).
 */
export function AlfaSchoolsFlipExplorer({
  lang,
  onNavigatePage,
  onStartApply,
}: AlfaSchoolsFlipExplorerProps) {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [cluster, setCluster] = useState<DisciplineCluster>('all');
  const [expandedSlug, setExpandedSlug] = useState<string>('visual-communication');

  const programmesBySchool = useMemo(() => {
    const map = new Map<string, Array<{ slug: string; title: string; level: string; duration: string }>>();
    for (const p of PROGRAMMES) {
      const list = map.get(p.schoolSlug) ?? [];
      list.push({
        slug: p.slug,
        title: p.title,
        level: p.level,
        duration: p.duration,
      });
      map.set(p.schoolSlug, list);
    }
    return map;
  }, []);

  const visibleSchools = useMemo(() => {
    if (cluster === 'all') return SCHOOLS;
    return SCHOOLS.filter((s) => SCHOOL_CLUSTER[s.slug] === cluster);
  }, [cluster]);

  const animateFlip = (mutateState: () => void) => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const container = gridRef.current;

    if (reduced || !container) {
      mutateState();
      requestAnimationFrame(() => ScrollTrigger.refresh());
      return;
    }

    const targets = container.querySelectorAll<HTMLElement>('[data-flip-id]');
    const state = Flip.getState(targets, { props: 'opacity' });
    mutateState();

    requestAnimationFrame(() => {
      Flip.from(state, {
        duration: 0.52,
        ease: 'power3.inOut',
        absoluteOnLeave: true,
        nested: true,
        stagger: 0.025,
        onEnter: (elements) =>
          gsap.fromTo(
            elements,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
          ),
        onLeave: (elements) =>
          gsap.to(elements, { opacity: 0, y: -10, duration: 0.24, ease: 'power2.in' }),
        onComplete: () => ScrollTrigger.refresh(),
      });
    });
  };

  const handleSelectCluster = (next: DisciplineCluster) => {
    if (next === cluster) return;
    animateFlip(() => {
      setCluster(next);
      const nextSchools =
        next === 'all' ? SCHOOLS : SCHOOLS.filter((s) => SCHOOL_CLUSTER[s.slug] === next);
      if (!nextSchools.some((s) => s.slug === expandedSlug) && nextSchools[0]) {
        setExpandedSlug(nextSchools[0].slug);
      }
    });
  };

  const handleToggleSchool = (school: School) => {
    animateFlip(() => {
      setExpandedSlug((prev) => (prev === school.slug ? '' : school.slug));
    });
  };

  return (
    <div className="alfa-flip-shell">
      <div className="alfa-flip-header">
        <div>
          <p className="bb-micro text-[var(--accent)]">
            {lang === 'ms'
              ? 'BABAK 03 · ATLAS AKADEMIK · GSAP FLIP SPATIAL LAYOUT'
              : 'ACT 03 · ACADEMIC ATLAS · 8 SPECIALIST SCHOOLS & 62 MQA PROGRAMMES'}
          </p>
          <h2 className="alfa-section-title mt-3">
            {lang === 'ms'
              ? 'Lapan Sekolah Khusus. Satu Kampus Berdikari.'
              : 'Eight Specialist Schools. One Standalone Campus.'}
          </h2>
        </div>

        <div className="alfa-flip-header-right">
          <p className="alfa-lead">
            {lang === 'ms'
              ? 'Tapis mengikut kluster disiplin atau klik mana-mana sekolah untuk membuka profil studio, fasiliti dan program MQA secara langsung.'
              : 'Filter by discipline cluster or open any school monograph to inspect its studios, deanery, and MQA-accredited pathways.'}
          </p>
          <button
            type="button"
            className="alfa-link-inline mt-3"
            onClick={() => onNavigatePage('programmes')}
          >
            {lang === 'ms' ? 'LIHAT SEMUA 62 PROGRAM MQA →' : 'BROWSE ALL 62 MQA PROGRAMMES →'}
          </button>
        </div>
      </div>

      {/* Discipline Filter Rail */}
      <div
        className="alfa-filter-rail"
        role="tablist"
        aria-label={lang === 'ms' ? 'Tapis kluster sekolah' : 'Filter school clusters'}
      >
        {CLUSTERS.map((item) => {
          const active = cluster === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`alfa-filter-tab ${active ? 'alfa-filter-tab--active' : ''}`}
              onClick={() => handleSelectCluster(item.id)}
            >
              <span>{lang === 'ms' ? item.ms : item.en}</span>
            </button>
          );
        })}
      </div>

      {/* FLIP-Animated School Grid */}
      <div ref={gridRef} className="alfa-schools-grid">
        {visibleSchools.map((school, idx) => {
          const isOpen = expandedSlug === school.slug;
          const schoolProgrammes = programmesBySchool.get(school.slug) ?? [];
          const levels = Array.from(new Set(schoolProgrammes.map((p) => p.level)));
          const curatedPhotos: Record<string, string> = {
            'visual-communication': EDITORIAL_PHOTOS.brandbookStoryStudio.src,
            'built-environment': EDITORIAL_PHOTOS.campusHero.src,
            'business-management-accounting': EDITORIAL_PHOTOS.libraryCommons.src,
            'education-language-general-studies': EDITORIAL_PHOTOS.studentsInternational.src,
            'hospitality-tourism': EDITORIAL_PHOTOS.culinaryKitchen.src,
            engineering: EDITORIAL_PHOTOS.campusBuilding.src,
            'information-technology': EDITORIAL_PHOTOS.brandbookStoryHorizon.src,
            healthcare: EDITORIAL_PHOTOS.pharmacyLab.src,
          };
          const photoSrc =
            curatedPhotos[school.slug] || school.heroPhoto || EDITORIAL_PHOTOS.campusBuilding.src;
          const schoolNumber = String(
            SCHOOLS.findIndex((s) => s.slug === school.slug) + 1
          ).padStart(2, '0');

          return (
            <article
              key={school.slug}
              data-flip-id={`school-${school.slug}`}
              className={`alfa-school-card ${isOpen ? 'alfa-school-card--expanded' : ''}`}
            >
              <button
                type="button"
                className="alfa-school-trigger"
                aria-expanded={isOpen}
                onClick={() => handleToggleSchool(school)}
              >
                <div className="alfa-school-top">
                  <span className="bb-micro text-[var(--accent)]">
                    {schoolNumber} / 08
                  </span>
                  <span className="bb-micro opacity-60">
                    {schoolProgrammes.length}{' '}
                    {lang === 'ms' ? 'PROGRAM' : schoolProgrammes.length === 1 ? 'PROGRAMME' : 'PROGRAMMES'}
                  </span>
                </div>

                <h3 className="alfa-school-name">
                  {lang === 'ms' ? school.nameMs : school.shortName}
                </h3>

                <p className="alfa-school-summary">
                  {lang === 'ms' ? school.summaryMs : school.summary}
                </p>

                <div className="alfa-school-meta-row">
                  <span className="bb-micro opacity-65">
                    {levels.slice(0, 3).join(' · ') || 'MQA Accredited'}
                  </span>
                  <span className="bb-micro alfa-school-expand-cue">
                    {isOpen
                      ? lang === 'ms'
                        ? 'TUTUP [−]'
                        : 'CLOSE [−]'
                      : lang === 'ms'
                        ? 'MONOGRAF [+]'
                        : 'MONOGRAPH [+]'}
                  </span>
                </div>
              </button>

              {isOpen && (
                <div className="alfa-school-drawer" data-index={idx}>
                  <div className="alfa-school-drawer-grid">
                    <div className="alfa-school-drawer-media">
                      <img
                        src={photoSrc}
                        alt={school.heroAlt}
                        loading="lazy"
                        className="alfa-school-drawer-img"
                      />
                      <div className="alfa-school-drawer-dean">
                        <span className="bb-micro opacity-65">
                          {lang === 'ms' ? 'DEKAN & FASILITI' : 'DEANERY & STUDIOS'}
                        </span>
                        <p className="mt-1 font-serif text-lg">{school.dean}</p>
                        <ul className="alfa-school-facilities">
                          {school.facilities.slice(0, 4).map((fac) => (
                            <li key={fac}>{fac}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="alfa-school-drawer-progs">
                      <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border-subtle)] pb-3">
                        <span className="bb-micro text-[var(--accent)]">
                          {lang === 'ms'
                            ? 'LALUAN BERTAULIAH MQA'
                            : 'MQA-ACCREDITED PATHWAYS'}
                        </span>
                        <span className="bb-micro opacity-60">
                          {schoolProgrammes.length} {lang === 'ms' ? 'JUMLAH' : 'TOTAL'}
                        </span>
                      </div>

                      <div className="alfa-school-prog-list">
                        {schoolProgrammes.slice(0, 5).map((prog) => (
                          <button
                            key={prog.slug}
                            type="button"
                            className="alfa-school-prog-item"
                            onClick={() => onNavigatePage('programme', prog.slug)}
                          >
                            <span className="alfa-school-prog-title">{prog.title}</span>
                            <span className="bb-micro opacity-60">
                              {prog.level} · {prog.duration} →
                            </span>
                          </button>
                        ))}
                      </div>

                      <div className="alfa-school-drawer-actions">
                        <button
                          type="button"
                          className="bb-apply"
                          onClick={() => onNavigatePage('school', school.slug)}
                        >
                          {lang === 'ms' ? 'BUKA BAB SEKOLAH →' : 'OPEN SCHOOL CHAPTER →'}
                        </button>
                        <button
                          type="button"
                          className="alfa-btn-outline-dark"
                          onClick={() => onStartApply(schoolProgrammes[0]?.slug)}
                        >
                          {lang === 'ms' ? 'MOHON SEKARANG' : 'APPLY TO THIS SCHOOL'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
