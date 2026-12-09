import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { useGSAP } from '@gsap/react';
import { useLenis } from 'lenis/react';
import type { Language } from '../../data/i18n';
import type { ResolvedTheme } from '../../utils/theme';
import { EDITORIAL_PHOTOS, INSTITUTION_PROFILE } from '../../data/catalog';
import { HOME_NEWS_PREVIEW, NEWS_TOTAL_COUNT } from '../../data/homeNewsPreview';
import { AlfaArchitecturalField } from './AlfaArchitecturalField';
import { AlfaSchoolsFlipExplorer } from './AlfaSchoolsFlipExplorer';
import './brandbook.css';

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, useGSAP);

interface BrandbookHomeProps {
  lang: Language;
  resolvedTheme: ResolvedTheme;
  onNavigatePage: (page: string, slug?: string) => void;
  onStartApply: (progSlug?: string) => void;
  onOpenPortal: () => void;
}

interface StudioPlate {
  num: string;
  tagEn: string;
  tagMs: string;
  titleEn: string;
  titleMs: string;
  captionEn: string;
  captionMs: string;
  metric: string;
  photo: string;
  alt: string;
  targetPage: string;
}

const STUDIO_PLATES: StudioPlate[] = [
  {
    num: '01',
    tagEn: 'STUDIO CRAFT · EST. 1998',
    tagMs: 'SENI STUDIO · SEJAK 1998',
    titleEn: 'Architecture, Model-Making & Visual Systems',
    titleMs: 'Seni Bina, Pembuatan Model & Sistem Visual',
    captionEn:
      'Born as Alif Creative Academy in 1998 — four Apple iMac labs, LAM-aligned drafting studios, and physical timber fabrication bays.',
    captionMs:
      'Diasaskan sebagai Alif Creative Academy pada 1998 — makmal iMac, studio lukisan pelan LAM dan bengkel fabrikasi fizikal.',
    metric: 'LAM & MQA ALIGNED',
    photo: EDITORIAL_PHOTOS.brandbookStoryStudio.src,
    alt: EDITORIAL_PHOTOS.brandbookStoryStudio.alt,
    targetPage: 'schools',
  },
  {
    num: '02',
    tagEn: 'APPLIED HEALTH & LABS',
    tagMs: 'KESIHATAN GUNAAN & MAKMAL',
    titleEn: 'Clinical Compounding & Supervised Practice',
    titleMs: 'Farmasi Klinikal & Latihan Berpenyeliaan',
    captionEn:
      'Dedicated pharmacy compounding benches, clinical simulation wards, and anatomy labs preparing graduates for Malaysian healthcare.',
    captionMs:
      'Makmal farmasi, wad simulasi klinikal dan makmal anatomi menyediakan graduan untuk sektor kesihatan Malaysia.',
    metric: 'CLINICAL PLACEMENTS',
    photo: EDITORIAL_PHOTOS.pharmacyLab.src,
    alt: EDITORIAL_PHOTOS.pharmacyLab.alt,
    targetPage: 'schools',
  },
  {
    num: '03',
    tagEn: 'POSTGRADUATE & RESEARCH',
    tagMs: 'PASCASISWAZAH & PENYELIDIKAN',
    titleEn: 'Master’s, Doctoral Supervision & RMC',
    titleMs: 'Sarjana, Kedoktoran & Pusat RMC',
    captionEn:
      'Centre for Postgraduate Studies (est. 2022) and Research Management Centre supporting 32.2% postgraduate enrolment across ASEAN.',
    captionMs:
      'Pusat Pengajian Pascasiswazah (2022) dan RMC menyokong 32.2% pelajar pascasiswazah merentas rantau ASEAN.',
    metric: '32.2% POSTGRADUATE',
    photo: EDITORIAL_PHOTOS.brandbookStoryHorizon.src,
    alt: EDITORIAL_PHOTOS.brandbookStoryHorizon.alt,
    targetPage: 'research',
  },
  {
    num: '04',
    tagEn: 'COMMONS · PILC · APEL',
    tagMs: 'PERPUSTAKAAN · PILC · APEL',
    titleEn: 'Library Commons & Lifelong Learning',
    titleMs: 'Perpustakaan & Pembelajaran Sepanjang Hayat',
    captionEn:
      'Cambridge-aligned PILC academic English preparation alongside MQA APEL A & C pathways for working professionals.',
    captionMs:
      'Persediaan Bahasa Inggeris akademik PILC sejajar Cambridge bersama laluan APEL A & C untuk profesional bekerja.',
    metric: 'CAMBRIDGE & APEL',
    photo: EDITORIAL_PHOTOS.libraryCommons.src,
    alt: EDITORIAL_PHOTOS.libraryCommons.alt,
    targetPage: 'language-centre',
  },
  {
    num: '05',
    tagEn: 'OUTCOMES · UN SDG 4',
    tagMs: 'HASIL GRADUAN · SDG 4',
    titleEn: '95% Graduate Employability Across 40+ Nations',
    titleMs: '95% Kebolehpasaran Graduan Merentas 40+ Negara',
    captionEn:
      'Top 5 Private University in Malaysia for UN SDG 4 (2024 THE Impact Rankings), serving 1,601 Malaysian and 1,675 international scholars.',
    captionMs:
      'Top 5 Universiti Swasta Malaysia untuk SDG 4 (THE Impact Rankings 2024) dengan 1,601 pelajar tempatan dan 1,675 antarabangsa.',
    metric: 'TOP 5 PRIVATE MY · SDG 4',
    photo: EDITORIAL_PHOTOS.convocationHall.src,
    alt: EDITORIAL_PHOTOS.convocationHall.alt,
    targetPage: 'about',
  },
];

const ADMISSION_TRACKS = {
  malaysian: {
    labelEn: 'Malaysian Applicant · SPM / STPM / UEC / APEL',
    labelMs: 'Pemohon Malaysia · SPM / STPM / UEC / APEL',
    noteEn:
      'Direct MQA qualification matching across Foundation, Diploma, Degree, Master’s, and PhD intakes with PTPTN & merit scholarship guidance.',
    noteMs:
      'Padanan kelayakan MQA merentas Asasi, Diploma, Ijazah, Sarjana dan PhD bersama panduan PTPTN serta biasiswa merit.',
    steps: [
      {
        num: '01',
        titleEn: 'Select MQA Programme',
        titleMs: 'Pilih Program MQA',
        descEn: 'Compare 62 programmes across 8 specialist schools on-campus, ODL, or work-based.',
        descMs: 'Bandingkan 62 program merentas 8 sekolah secara kampus, ODL atau berasaskan kerja.',
      },
      {
        num: '02',
        titleEn: 'Submit Academic Dossier',
        titleMs: 'Hantar Dokumen Akademik',
        descEn: 'Upload MyKad & SPM / STPM / Diploma transcripts directly in AUC One (Screen A05).',
        descMs: 'Muat naik MyKad & transkrip SPM / STPM / Diploma terus melalui AUC One (Skrin A05).',
      },
      {
        num: '03',
        titleEn: 'Conditional Offer & Billplz',
        titleMs: 'Surat Tawaran & Billplz',
        descEn: 'Receive verified offer letter and settle registration via Billplz hosted FPX checkout.',
        descMs: 'Terima surat tawaran rasmi dan selesaikan pendaftaran melalui gerbang FPX Billplz.',
      },
      {
        num: '04',
        titleEn: 'USJ 1 Campus Orientation',
        titleMs: 'Orientasi Kampus USJ 1',
        descEn: 'Activate student ID, timetable, studio access, and LMS inside the AUC One portal.',
        descMs: 'Aktifkan ID pelajar, jadual kuliah, akses studio dan LMS di dalam portal AUC One.',
      },
    ],
  },
  international: {
    labelEn: 'International Scholar · EMGS eVAL & Student Pass',
    labelMs: 'Pelajar Antarabangsa · EMGS eVAL & Pas Pelajar',
    noteEn:
      'Dedicated international office supporting 1,675 scholars (51.1% of campus) with EMGS eVAL tracking, PILC English placement, and Subang Jaya accommodation.',
    noteMs:
      'Pejabat antarabangsa menyokong 1,675 pelajar (51.1% kampus) dengan penjejakan EMGS eVAL, penempatan PILC dan penginapan USJ 1.',
    steps: [
      {
        num: '01',
        titleEn: 'Academic & English Review',
        titleMs: 'Semakan Akademik & Bahasa',
        descEn: 'Submit passport bio-page, academic transcripts, and IELTS / PILC placement readiness.',
        descMs: 'Hantar halaman biodata pasport, transkrip akademik dan kesediaan IELTS / PILC.',
      },
      {
        num: '02',
        titleEn: 'EMGS eVAL Filing',
        titleMs: 'Permohonan EMGS eVAL',
        descEn: 'ALFA Visa Office submits your Visa Approval Letter (eVAL) with milestone tracking.',
        descMs: 'Pejabat Visa ALFA menguruskan permohonan eVAL dengan penjejakan status masa nyata.',
      },
      {
        num: '03',
        titleEn: 'Single-Entry Visa & Arrival',
        titleMs: 'Visa Masuk & Ketibaan',
        descEn: 'Coordinate KLIA arrival clearance, medical screening, and USJ 1 / Sunway transit.',
        descMs: 'Selaraskan ketibaan KLIA, pemeriksaan kesihatan dan akses LRT USJ 7 / BRT Sunway.',
      },
      {
        num: '04',
        titleEn: 'Student Pass & Enrolment',
        titleMs: 'Pas Pelajar & Pendaftaran',
        descEn: 'Complete immigration endorsement and join your specialist school studio cohort.',
        descMs: 'Lengkapkan pengesahan imigresen dan sertai kohort studio sekolah khusus anda.',
      },
    ],
  },
} as const;

export function BrandbookHome({
  lang,
  resolvedTheme,
  onNavigatePage,
  onStartApply,
  onOpenPortal,
}: BrandbookHomeProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const variableTitleRef = useRef<HTMLHeadingElement | null>(null);
  const heroPlateRef = useRef<HTMLDivElement | null>(null);
  const studiosSectionRef = useRef<HTMLElement | null>(null);
  const studiosStickyRef = useRef<HTMLDivElement | null>(null);
  const studiosViewportRef = useRef<HTMLDivElement | null>(null);
  const studiosTrackRef = useRef<HTMLDivElement | null>(null);
  const studiosFillRef = useRef<HTMLDivElement | null>(null);
  const applyStudiosPositionRef = useRef<((withSkew: boolean) => void) | null>(null);
  const lenis = useLenis(() => {
    applyStudiosPositionRef.current?.(true);
  });

  const [activeEraIdx, setActiveEraIdx] = useState(2); // Default to 2025 USJ 1 Standalone Campus
  const [activeRaiseIdx, setActiveRaiseIdx] = useState(0);
  const [activeStudioIdx, setActiveStudioIdx] = useState(0);
  const [admissionTrack, setAdmissionTrack] = useState<'malaysian' | 'international'>('malaysian');
  const sectionPolarity = resolvedTheme === 'dark' ? 'dark' : 'light';

  // Kinetic Continuous Variable Font Axis + Subtle Architectural Plate Tilt in Act I
  // On-demand spring loop: wakes on pointermove/scroll and sleeps cleanly once settled (0 idle layout/shaping cost).
  useEffect(() => {
    const titleEl = variableTitleRef.current;
    if (!titleEl) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;
    let running = false;
    let targetWght = 440;
    let targetSoft = 24;
    let targetOpsz = 110;
    let curWght = 440;
    let curSoft = 24;
    let curOpsz = 110;
    let targetTiltX = 0;
    let targetTiltY = 0;
    let curTiltX = 0;
    let curTiltY = 0;

    const animate = () => {
      curWght += (targetWght - curWght) * 0.12;
      curSoft += (targetSoft - curSoft) * 0.12;
      curOpsz += (targetOpsz - curOpsz) * 0.12;
      curTiltX += (targetTiltX - curTiltX) * 0.12;
      curTiltY += (targetTiltY - curTiltY) * 0.12;

      titleEl.style.fontVariationSettings = `"opsz" ${curOpsz.toFixed(1)}, "wght" ${curWght.toFixed(0)}, "SOFT" ${curSoft.toFixed(0)}, "WONK" 1`;
      if (heroPlateRef.current) {
        heroPlateRef.current.style.transform = `perspective(1200px) rotateX(${curTiltX.toFixed(2)}deg) rotateY(${curTiltY.toFixed(2)}deg)`;
      }

      const settled =
        Math.abs(targetWght - curWght) < 0.4 &&
        Math.abs(targetSoft - curSoft) < 0.4 &&
        Math.abs(targetOpsz - curOpsz) < 0.4 &&
        Math.abs(targetTiltX - curTiltX) < 0.04 &&
        Math.abs(targetTiltY - curTiltY) < 0.04;

      if (settled) {
        running = false;
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(animate);
    };

    const wake = () => {
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(animate);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const nx = e.clientX / Math.max(1, window.innerWidth);
      const ny = e.clientY / Math.max(1, window.innerHeight);
      // Continuous Fraunces axes: wght 360..640, SOFT 0..85, opsz 72..144
      targetWght = 360 + nx * 260;
      targetSoft = Math.round((1 - ny) * 85);
      targetOpsz = Math.round(72 + nx * 72);
      targetTiltY = (nx - 0.5) * 6;
      targetTiltX = (0.5 - ny) * 5;
      wake();
    };

    const onScroll = () => {
      const p = Math.min(1, window.scrollY / Math.max(500, window.innerHeight));
      targetOpsz = Math.round(144 - p * 96);
      wake();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Act IV: Native Sticky Scroll Runway -> Horizontal Card Reel (Card 01 -> 05 -> resume vertical scroll)
  // Immune to viewport resizes, Act III FLIP height changes, Lenis smoothing, and reduced-motion accessibility.
  useEffect(() => {
    const sectionEl = studiosSectionRef.current;
    const stickyEl = studiosStickyRef.current;
    const viewportEl = studiosViewportRef.current;
    const trackEl = studiosTrackRef.current;
    if (!sectionEl || !stickyEl || !viewportEl || !trackEl) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cards = Array.from(trackEl.querySelectorAll<HTMLElement>('.alfa-studio-card'));
    const skewSetter = !reducedMotion
      ? gsap.quickTo(cards, 'skewX', { duration: 0.3, ease: 'power3.out' })
      : null;
    const clampSkew = gsap.utils.clamp(-2.2, 2.2);

    let travelPx = 0;
    let lastScrollY = window.scrollY;
    let lastTime = performance.now();
    let lastActiveIdx = -1;
    let settleTimer = 0;
    let rafId = 0;

    const applyPosition = (withSkew: boolean) => {
      const stickyH = stickyEl.offsetHeight || window.innerHeight;
      const totalH = sectionEl.offsetHeight;
      const maxScroll = Math.max(1, totalH - stickyH);
      const rect = sectionEl.getBoundingClientRect();
      const scrolled = Math.min(maxScroll, Math.max(0, -rect.top));
      const progress = travelPx > 0 ? scrolled / maxScroll : 0;

      const tx = -progress * travelPx;
      trackEl.style.transform = `translate3d(${tx.toFixed(2)}px, 0, 0)`;

      if (studiosFillRef.current) {
        studiosFillRef.current.style.transform = `scaleX(${Math.max(0.06, progress).toFixed(4)})`;
      }

      const idx = Math.min(
        STUDIO_PLATES.length - 1,
        Math.round(progress * (STUDIO_PLATES.length - 1))
      );
      if (idx !== lastActiveIdx) {
        lastActiveIdx = idx;
        setActiveStudioIdx(idx);
      }

      if (withSkew && skewSetter && window.innerWidth > 900) {
        const now = performance.now();
        const dt = Math.max(16, now - lastTime);
        const dy = window.scrollY - lastScrollY;
        lastScrollY = window.scrollY;
        lastTime = now;

        const insidePin = rect.top <= 0 && rect.bottom >= stickyH;
        const velocity = insidePin ? (dy / dt) * 16 : 0;
        skewSetter(clampSkew(-velocity * 0.08));

        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(() => {
          skewSetter(0);
        }, 120);
      }
    };

    const measure = () => {
      const stickyH = stickyEl.offsetHeight || window.innerHeight;
      const nextTravel = Math.max(0, Math.ceil(trackEl.scrollWidth - viewportEl.clientWidth));
      travelPx = nextTravel;

      const runwayExtra = nextTravel > 0 ? Math.max(1150, Math.round(nextTravel * 1.18)) : 0;
      const nextHeight = runwayExtra > 0 ? `${stickyH + runwayExtra}px` : 'auto';
      if (sectionEl.style.height !== nextHeight) {
        sectionEl.style.height = nextHeight;
      }
      applyPosition(false);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        applyPosition(true);
      });
    };

    applyStudiosPositionRef.current = applyPosition;
    measure();
    const ro = new ResizeObserver(() => {
      measure();
      ScrollTrigger.refresh();
    });
    ro.observe(viewportEl);
    ro.observe(trackEl);
    ro.observe(stickyEl);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure, { passive: true });

    return () => {
      applyStudiosPositionRef.current = null;
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
      sectionEl.style.height = '';
      trackEl.style.transform = '';
      if (skewSetter) {
        gsap.set(cards, { clearProps: 'skewX' });
      }
    };
  }, []);

  const scrollToStudioCard = (idx: number) => {
    const sectionEl = studiosSectionRef.current;
    const stickyEl = studiosStickyRef.current;
    if (!sectionEl || !stickyEl) return;

    const clamped = Math.max(0, Math.min(STUDIO_PLATES.length - 1, idx));
    const sectionTop = sectionEl.getBoundingClientRect().top + window.scrollY;
    const maxScroll = Math.max(0, sectionEl.offsetHeight - stickyEl.offsetHeight);
    const targetY = sectionTop + (clamped / Math.max(1, STUDIO_PLATES.length - 1)) * maxScroll;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (lenis && !reduced) {
      lenis.scrollTo(targetY, { duration: 0.75 });
    } else {
      window.scrollTo({ top: targetY, behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  // GSAP ScrollTrigger Choreography: Act I Reveal + Act II DrawSVG Architectural Blueprint & Clip-Path Aperture
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Act I entrance stagger (immediate, compositor-only)
        gsap.from('.alfa-hero-reveal', {
          y: 26,
          opacity: 0,
          duration: 0.72,
          stagger: 0.075,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        // Act II: GSAP DrawSVGPlugin architectural schematic stroke-drawing on scroll
        const blueprintPaths = gsap.utils.toArray<SVGGeometryElement>('.alfa-blueprint-stroke');
        if (blueprintPaths.length > 0) {
          gsap.fromTo(
            blueprintPaths,
            { drawSVG: '0%' },
            {
              drawSVG: '100%',
              stagger: 0.12,
              ease: 'none',
              scrollTrigger: {
                trigger: '#act-craft',
                start: 'top 78%',
                end: 'center 42%',
                scrub: 0.6,
              },
            }
          );
        }

        // Act II: Clip-path aperture & parallax scholar cutout
        gsap.fromTo(
          '.alfa-craft-aperture',
          { clipPath: 'inset(10% 6% 10% 6%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: {
              trigger: '#act-craft',
              start: 'top 80%',
              end: 'top 25%',
              scrub: 0.6,
            },
          }
        );

        gsap.fromTo(
          '.alfa-craft-scholar',
          { y: 36 },
          {
            y: -18,
            ease: 'none',
            scrollTrigger: {
              trigger: '#act-craft',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  const scrollToCraft = () => {
    const el = document.getElementById('act-craft');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeEra = INSTITUTION_PROFILE.historyPhases[activeEraIdx] ?? INSTITUTION_PROFILE.historyPhases[2];
  const activeRaise = INSTITUTION_PROFILE.raiseValues[activeRaiseIdx] ?? INSTITUTION_PROFILE.raiseValues[0];
  const currentAdmission = ADMISSION_TRACKS[admissionTrack];

  return (
    <div ref={rootRef} className="bb-root alfa-experience">
      {/* Persistent Fixed Architectural Circular Delta Backdrop (stays static on scroll) */}
      <AlfaArchitecturalField
        polarity={resolvedTheme}
        className="alfa-arch-canvas--fixed"
      />

      {/* Native CSS Scroll-Driven Reading Progress Hairline (Zero-JS Compositor Thread) */}
      <div className="alfa-css-scroll-rail" aria-hidden="true" />

      {/* ====================================================================
          ACT I — ARCHITECTURAL LIVING MONOLITH HERO
          Fixed Canvas 2D Isometric Delta Field + Kinetic Fraunces Variable Font Axes
         ==================================================================== */}
      <section
        id="act-monolith"
        className="bb-scene alfa-act-hero alfa-backdrop-pass"
        data-bb-theme={sectionPolarity}
        data-bb-index="01"
        data-bb-label="CAMPUS & VISION"
      >
        <div className="alfa-hero-container">
          <div className="alfa-hero-left">
            <p className="bb-micro alfa-hero-reveal alfa-hero-eyebrow">
              {lang === 'ms'
                ? 'SEJAK 1998 · USJ 1, SUBANG JAYA · KPT DKU047(B) · TOP 5 UNIVERSITI SWASTA SDG 4'
                : 'EST. 1998 · USJ 1, SUBANG JAYA · MOHE DKU047(B) · TOP 5 PRIVATE UNIV. MY (SDG 4)'}
            </p>

            <h1
              ref={variableTitleRef}
              className="alfa-kinetic-display alfa-hero-reveal"
            >
              <span className="alfa-kinetic-brand">ALFA</span>
              <span className="alfa-kinetic-motto">
                {lang === 'ms' ? 'Pemimpin Untuk Semua.' : 'A Leader For All.'}
              </span>
            </h1>

            <p className="alfa-hero-summary alfa-hero-reveal">
              {lang === 'ms'
                ? 'Daripada akademi reka bentuk butik di Petaling Jaya pada 1998 kepada kampus kolej universiti berdikari di USJ 1 — menghimpunkan 8 sekolah khusus, 62 program bertauliah MQA dan 3,276 pelajar dari lebih 40 negara.'
                : 'From a boutique Petaling Jaya design studio in 1998 to a standalone specialist university college in USJ 1 — uniting 8 specialist schools, 62 MQA-accredited programmes, and 3,276 scholars from 40+ nations.'}
            </p>

            <div className="alfa-hero-actions alfa-hero-reveal">
              <button
                type="button"
                className="bb-apply"
                onClick={() => onNavigatePage('programmes')}
              >
                {lang === 'ms' ? 'TEROKA 62 PROGRAM MQA →' : 'EXPLORE 62 MQA PROGRAMMES →'}
              </button>
              <button
                type="button"
                className="bb-apply bb-apply--ghost-theme"
                onClick={() => onStartApply()}
              >
                {lang === 'ms' ? 'MULA PERMOHONAN' : 'START APPLICATION'}
              </button>
              <button
                type="button"
                className="alfa-hero-portal-link"
                onClick={onOpenPortal}
              >
                {lang === 'ms' ? 'PORTAL AUC ONE (134 SKRIN) ↗' : 'AUC ONE PORTAL (134 SCREENS) ↗'}
              </button>
            </div>
          </div>

          <div className="alfa-hero-right alfa-hero-reveal">
            <div ref={heroPlateRef} className="alfa-hero-plate">
              <div className="alfa-hero-plate-head">
                <span className="bb-micro">LOT 13 · PERSIARAN KEWAJIPAN · USJ 1</span>
                <span className="bb-micro text-[var(--accent)]">3°03&apos;N · 101°35&apos;E</span>
              </div>
              <div className="alfa-hero-plate-frame">
                <img
                  src={EDITORIAL_PHOTOS.campusHero.src}
                  alt={EDITORIAL_PHOTOS.campusHero.alt}
                  className="alfa-hero-plate-img"
                />
              </div>
              <div className="alfa-hero-ledger">
                <div>
                  <strong className="alfa-ledger-val">62</strong>
                  <span className="bb-micro opacity-65">
                    {lang === 'ms' ? 'PROGRAM MQA' : 'MQA PROGRAMMES'}
                  </span>
                </div>
                <div>
                  <strong className="alfa-ledger-val">08</strong>
                  <span className="bb-micro opacity-65">
                    {lang === 'ms' ? 'SEKOLAH KHUSUS' : 'SPECIALIST SCHOOLS'}
                  </span>
                </div>
                <div>
                  <strong className="alfa-ledger-val">3,276</strong>
                  <span className="bb-micro opacity-65">
                    {lang === 'ms' ? 'PELAJAR AKTIF' : 'ACTIVE SCHOLARS'}
                  </span>
                </div>
                <div>
                  <strong className="alfa-ledger-val">95%</strong>
                  <span className="bb-micro opacity-65">
                    {lang === 'ms' ? 'KEBOLEHPASARAN' : 'EMPLOYABILITY'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="alfa-hero-scroll-btn bb-micro"
          onClick={scrollToCraft}
          aria-label="Scroll to Heritage and R.A.I.S.E. Architecture"
        >
          <span>{lang === 'ms' ? 'TATAL KE BABAK 02 · WARISAN & R.A.I.S.E.' : 'SCROLL TO ACT 02 · CRAFT & R.A.I.S.E.'}</span>
          <span className="bb-scroll-cue-arrow" aria-hidden="true">↓</span>
        </button>
      </section>

      {/* ====================================================================
          ACT II — ARCHITECTURAL BLUEPRINT (DrawSVG) + 1998→2025 HERITAGE + R.A.I.S.E.
          Archival Cotton Paper (#F2F0EC)
         ==================================================================== */}
      <section
        id="act-craft"
        className="bb-scene alfa-act-craft alfa-backdrop-pass"
        data-bb-theme={sectionPolarity}
        data-bb-index="02"
        data-bb-label="CRAFT & R.A.I.S.E."
      >
        <div className="alfa-craft-grid">
          <div className="alfa-craft-copy">
            <div>
              <div className="alfa-craft-eyebrow-row">
                <p className="bb-micro text-[var(--accent)]">
                  {lang === 'ms'
                    ? 'BABAK 02 · PELAN SENI BINA & NILAI R.A.I.S.E.'
                    : 'ACT 02 · ARCHITECTURAL HERITAGE & R.A.I.S.E. CHARTER'}
                </p>
                {/* Live Scroll-Scrubbed DrawSVG Architectural Emblem */}
                <svg
                  viewBox="0 0 180 64"
                  className="alfa-blueprint-svg"
                  aria-hidden="true"
                >
                  <line x1="2" y1="54" x2="178" y2="54" className="alfa-blueprint-stroke alfa-blueprint-stroke--muted" />
                  <circle cx="34" cy="32" r="24" className="alfa-blueprint-stroke alfa-blueprint-stroke--muted" />
                  <path d="M 34 8 L 12 54 L 22 54 L 34 29 L 46 54 L 56 54 Z" className="alfa-blueprint-stroke alfa-blueprint-stroke--accent" />
                  <path d="M 74 54 L 74 20 L 116 20 L 116 54" className="alfa-blueprint-stroke alfa-blueprint-stroke--ink" />
                  <path d="M 116 54 L 116 12 L 166 12 L 166 54" className="alfa-blueprint-stroke alfa-blueprint-stroke--accent" />
                  <line x1="74" y1="36" x2="166" y2="36" className="alfa-blueprint-stroke alfa-blueprint-stroke--muted" />
                </svg>
              </div>

              <h2 className="alfa-section-title mt-4">
                {lang === 'ms'
                  ? 'Dibina dari studio. Diperkukuh oleh disiplin klinikal dan penyelidikan.'
                  : 'Born in the studio. Built for clinical, technical & global rigour.'}
              </h2>

              {/* 1998 -> 2000 -> 2025 Interactive Architectural Timeline */}
              <div className="alfa-era-tabs" role="tablist" aria-label="ALFA Institutional Heritage">
                {INSTITUTION_PROFILE.historyPhases.map((phase, idx) => (
                  <button
                    key={phase.period}
                    type="button"
                    role="tab"
                    aria-selected={activeEraIdx === idx}
                    className={`alfa-era-tab ${activeEraIdx === idx ? 'alfa-era-tab--active' : ''}`}
                    onClick={() => setActiveEraIdx(idx)}
                  >
                    <span className="bb-micro">{phase.period}</span>
                  </button>
                ))}
              </div>

              <div className="alfa-era-card">
                <p className="font-serif text-2xl leading-snug text-[var(--text-primary)]">
                  {activeEra.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {activeEra.detail}
                </p>
              </div>
            </div>

            {/* Interactive R.A.I.S.E. Charter Matrix */}
            <div className="alfa-raise-block">
              <div className="flex items-baseline justify-between gap-4">
                <span className="bb-micro text-[var(--accent)]">
                  {lang === 'ms' ? 'PIAGAM R.A.I.S.E.' : 'R.A.I.S.E. INSTITUTIONAL VALUES'}
                </span>
                <button
                  type="button"
                  className="alfa-link-inline"
                  onClick={() => onNavigatePage('about')}
                >
                  {lang === 'ms' ? 'TADBIR URUS & WARISAN →' : 'GOVERNANCE & HERITAGE →'}
                </button>
              </div>

              <div className="alfa-raise-letters" role="tablist" aria-label="R.A.I.S.E. Values">
                {INSTITUTION_PROFILE.raiseValues.map((item, idx) => (
                  <button
                    key={item.letter}
                    type="button"
                    role="tab"
                    aria-selected={activeRaiseIdx === idx}
                    className={`alfa-raise-btn ${activeRaiseIdx === idx ? 'alfa-raise-btn--active' : ''}`}
                    onClick={() => setActiveRaiseIdx(idx)}
                  >
                    <span className="font-serif text-2xl">{item.letter}</span>
                    <span className="bb-micro">{item.title}</span>
                  </button>
                ))}
              </div>

              <p className="alfa-raise-desc">
                <strong>{activeRaise.title}:</strong> {activeRaise.desc}
              </p>
            </div>
          </div>

          {/* Right: Clip-Path Aperture Stage + Parallax Scholar Cutout + Architectural Coordinates */}
          <div className="alfa-craft-stage alfa-craft-aperture">
            <div className="bb-split-axis-v" aria-hidden="true" />
            <div className="bb-split-axis-h" aria-hidden="true" />

            <svg
              viewBox="0 0 420 420"
              className="alfa-craft-draft-bg"
              aria-hidden="true"
            >
              <circle cx="210" cy="210" r="168" className="alfa-blueprint-stroke alfa-blueprint-stroke--muted" />
              <path
                d="M 210 38 L 62 356 L 128 356 L 210 180 L 292 356 L 358 356 Z"
                className="alfa-blueprint-stroke alfa-blueprint-stroke--accent"
              />
              <line x1="34" y1="210" x2="386" y2="210" className="alfa-blueprint-stroke alfa-blueprint-stroke--muted" />
            </svg>

            <img
              src={EDITORIAL_PHOTOS.brandbookScholarCutout.src}
              alt={EDITORIAL_PHOTOS.brandbookScholarCutout.alt}
              className="alfa-craft-scholar"
            />

            <div className="alfa-craft-caption">
              <span className="bb-micro block text-[var(--accent)]">
                USJ 1 STUDIO PRACTICE
              </span>
              <span className="bb-micro mt-1 block opacity-65">
                {INSTITUTION_PROFILE.iptsRef.toUpperCase()}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          ACT III — INTERACTIVE 8 SPECIALIST SCHOOLS SPATIAL ATLAS (GSAP FLIP)
          Theme-Adaptive Canvas (#FAF9F7 Light / #121110 Dark)
         ==================================================================== */}
      <section
        id="act-schools"
        className="bb-scene bb-surface-canvas alfa-act-schools"
        data-bb-theme={sectionPolarity}
        data-bb-index="03"
        data-bb-label="8 SPECIALIST SCHOOLS"
      >
        <AlfaSchoolsFlipExplorer
          lang={lang}
          onNavigatePage={onNavigatePage}
          onStartApply={onStartApply}
        />
      </section>

      {/* ====================================================================
          ACT IV — VELOCITY-SKEWED HORIZONTAL STUDIO & GLOBAL COHORT REEL
          Theme-Adaptive Alt Band (#F2F0EC Light / #1B1A18 Dark)
         ==================================================================== */}
      <section
        id="act-studios"
        ref={studiosSectionRef}
        className="alfa-act-studios alfa-backdrop-pass"
        data-bb-theme={sectionPolarity}
        data-bb-index="04"
        data-bb-label="STUDIOS & COHORT"
      >
        <div ref={studiosStickyRef} className="alfa-studios-sticky">
          <div className="alfa-studios-header">
            <div>
              <p className="bb-micro text-[var(--accent)]">
                {lang === 'ms'
                  ? 'BABAK 04 · STUDIO, MAKMAL & KOHORT GLOBAL'
                  : 'ACT 04 · STUDIOS, LABORATORIES & GLOBAL COHORT'}
              </p>
              <h2 className="alfa-section-title alfa-studios-title mt-1.5">
                {lang === 'ms'
                  ? 'Ruang Kerja Sebenar di USJ 1.'
                  : 'Built for Real Practice in Subang Jaya.'}
              </h2>
            </div>

            <div className="alfa-cohort-split">
              <div>
                <span className="bb-micro opacity-60">MALAYSIAN SCHOLARS</span>
                <strong className="mt-0.5 block font-serif text-xl sm:text-2xl text-[var(--text-primary)]">
                  {INSTITUTION_PROFILE.studentStats.malaysianPct}{' '}
                  <small className="font-mono text-xs text-[var(--text-secondary)]">
                    ({INSTITUTION_PROFILE.studentStats.malaysianCount.toLocaleString('en-US')})
                  </small>
                </strong>
              </div>
              <div>
                <span className="bb-micro opacity-60">INTERNATIONAL SCHOLARS</span>
                <strong className="mt-0.5 block font-serif text-xl sm:text-2xl text-[var(--accent)]">
                  {INSTITUTION_PROFILE.studentStats.internationalPct}{' '}
                  <small className="font-mono text-xs text-[var(--text-secondary)]">
                    ({INSTITUTION_PROFILE.studentStats.internationalCount.toLocaleString('en-US')})
                  </small>
                </strong>
              </div>
            </div>
          </div>

          <div ref={studiosViewportRef} className="alfa-studios-viewport">
            <div ref={studiosTrackRef} className="alfa-studios-track">
              {STUDIO_PLATES.map((plate, idx) => (
                <article
                  key={plate.num}
                  className={`alfa-studio-card ${activeStudioIdx === idx ? 'alfa-studio-card--active' : ''}`}
                >
                  <div className="alfa-studio-media">
                    <img src={plate.photo} alt={plate.alt} loading="lazy" />
                    <span className="alfa-studio-metric bb-micro">{plate.metric}</span>
                  </div>
                  <div className="alfa-studio-body">
                    <div className="flex items-center justify-between gap-4">
                      <span className="bb-micro text-[var(--accent)]">
                        {plate.num} · {lang === 'ms' ? plate.tagMs : plate.tagEn}
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-serif text-xl sm:text-2xl leading-tight text-[var(--text-primary)]">
                      {lang === 'ms' ? plate.titleMs : plate.titleEn}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                      {lang === 'ms' ? plate.captionMs : plate.captionEn}
                    </p>
                    <button
                      type="button"
                      className="alfa-studio-cta bb-micro mt-auto pt-3"
                      onClick={() => onNavigatePage(plate.targetPage)}
                    >
                      {lang === 'ms' ? 'TEROKA BAB INI →' : 'EXPLORE CHAPTER →'}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="alfa-studios-footer">
            <div className="alfa-studios-progress-wrap">
              <div className="alfa-studios-progress" role="tablist" aria-label="Studio showcase cards">
                {STUDIO_PLATES.map((p, idx) => (
                  <button
                    key={p.num}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeStudioIdx}
                    aria-label={`${p.num} ${lang === 'ms' ? p.titleMs : p.titleEn}`}
                    className={`alfa-studios-tick-btn ${idx <= activeStudioIdx ? 'alfa-studios-tick--lit' : ''}`}
                    onClick={() => scrollToStudioCard(idx)}
                  >
                    <span className="alfa-studios-tick" />
                  </button>
                ))}
              </div>
              <div className="alfa-studios-rail" aria-hidden="true">
                <div ref={studiosFillRef} className="alfa-studios-rail-fill" />
              </div>
            </div>

            <div className="alfa-studios-controls">
              <span className="bb-micro opacity-70" data-testid="studios-counter">
                {String(activeStudioIdx + 1).padStart(2, '0')} / {String(STUDIO_PLATES.length).padStart(2, '0')}
              </span>
              <div className="alfa-studios-arrows">
                <button
                  type="button"
                  className="alfa-studios-arrow"
                  onClick={() => scrollToStudioCard(activeStudioIdx - 1)}
                  disabled={activeStudioIdx === 0}
                  aria-label={lang === 'ms' ? 'Kad sebelumnya' : 'Previous studio card'}
                >
                  ←
                </button>
                <button
                  type="button"
                  className="alfa-studios-arrow"
                  onClick={() => scrollToStudioCard(activeStudioIdx + 1)}
                  disabled={activeStudioIdx === STUDIO_PLATES.length - 1}
                  aria-label={lang === 'ms' ? 'Kad seterusnya' : 'Next studio card'}
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          ACT V — ADMISSIONS / EMGS / BILLPLZ PATHWAY + USJ 1 DISPATCHES
          Crimson Accent Band (#9E1B32) + Archival Paper (#F2F0EC)
          Includes Native CSS Scroll-Driven View-Timeline Accent Rules
         ==================================================================== */}
      <section
        id="act-admissions"
        className="alfa-act-admissions"
        data-bb-theme="accent"
        data-bb-index="05"
        data-bb-label="ADMISSIONS & DISPATCHES"
      >
        {/* Crimson Admissions & EMGS Interactive Track */}
        <div className="bb-surface-accent alfa-admissions-crimson">
          <div className="alfa-admissions-inner">
            <div className="alfa-admissions-head">
              <div>
                <p className="bb-micro opacity-80">
                  {lang === 'ms'
                    ? 'BABAK 05 · KEMASUKAN, EMGS & GERBANG BILLPLZ'
                    : 'ACT 05 · ADMISSIONS, EMGS VISA & BILLPLZ HOSTED SETTLEMENT'}
                </p>
                <h2 className="alfa-admissions-title mt-3">
                  {lang === 'ms'
                    ? 'Inspire. Innovate. Impact.'
                    : 'Inspire. Innovate. Impact.'}
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#F5F1EA]/85">
                  {lang === 'ms' ? currentAdmission.noteMs : currentAdmission.noteEn}
                </p>
              </div>

              <div
                className="alfa-track-switcher"
                role="tablist"
                aria-label={lang === 'ms' ? 'Pilih laluan permohonan' : 'Choose applicant track'}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={admissionTrack === 'malaysian'}
                  className={`alfa-track-btn ${admissionTrack === 'malaysian' ? 'alfa-track-btn--active' : ''}`}
                  onClick={() => setAdmissionTrack('malaysian')}
                >
                  <span className="bb-micro">01 · MALAYSIAN</span>
                  <small>SPM / STPM / UEC / APEL</small>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={admissionTrack === 'international'}
                  className={`alfa-track-btn ${admissionTrack === 'international' ? 'alfa-track-btn--active' : ''}`}
                  onClick={() => setAdmissionTrack('international')}
                >
                  <span className="bb-micro">02 · INTERNATIONAL</span>
                  <small>EMGS eVAL · STUDENT PASS</small>
                </button>
              </div>
            </div>

            {/* Native CSS view()-timeline expanding architectural rule */}
            <div className="alfa-view-rule" aria-hidden="true" />

            <div className="alfa-steps-grid">
              {currentAdmission.steps.map((step) => (
                <div key={step.num} className="alfa-step-cell">
                  <span className="bb-micro opacity-75">{step.num}</span>
                  <h3 className="mt-3 font-serif text-xl text-[#F5F1EA]">
                    {lang === 'ms' ? step.titleMs : step.titleEn}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#F5F1EA]/82">
                    {lang === 'ms' ? step.descMs : step.descEn}
                  </p>
                </div>
              ))}
            </div>

            <div className="alfa-admissions-actions">
              <button
                type="button"
                className="alfa-btn-paper"
                onClick={() => onStartApply()}
              >
                {lang === 'ms' ? 'MULA PERMOHONAN ONLINE →' : 'START ONLINE APPLICATION →'}
              </button>
              <button
                type="button"
                className="bb-apply bb-apply--ghost"
                onClick={() => onNavigatePage('admissions')}
              >
                {lang === 'ms' ? 'PANDUAN KEMASUKAN & EMGS' : 'ADMISSIONS & EMGS GUIDE'}
              </button>
              <button
                type="button"
                className="bb-apply bb-apply--ghost"
                onClick={() => onNavigatePage('fees')}
              >
                {lang === 'ms' ? 'BIASISWA & KAEDAH BAYARAN' : 'SCHOLARSHIPS & BILLPLZ GUIDE'}
              </button>
            </div>
          </div>
        </div>

        {/* Theme-Adaptive Archival Band — Real USJ 1 Campus Dispatches (HOME_NEWS_PREVIEW) */}
        <div className="alfa-dispatches-band alfa-backdrop-pass" data-bb-theme={sectionPolarity}>
          <div className="alfa-admissions-inner">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
              <div>
                <p className="bb-micro text-[var(--accent)]">
                  {lang === 'ms'
                    ? `ARKIB RASMI KAMPUS · ${NEWS_TOTAL_COUNT} LAPORAN`
                    : `USJ 1 CAMPUS DISPATCHES · ${NEWS_TOTAL_COUNT} ARCHIVED STORIES`}
                </p>
                <h3 className="mt-2 font-serif text-3xl text-[var(--text-primary)] sm:text-4xl">
                  {lang === 'ms'
                    ? 'Berita & Inisiatif SDG Terkini'
                    : 'Latest Dispatches & SDG Initiatives'}
                </h3>
              </div>
              <button
                type="button"
                className="alfa-link-inline"
                onClick={() => onNavigatePage('news')}
              >
                {lang === 'ms'
                  ? `LIHAT SEMUA ${NEWS_TOTAL_COUNT} BERITA →`
                  : `READ ALL ${NEWS_TOTAL_COUNT} DISPATCHES →`}
              </button>
            </div>

            <div className="alfa-dispatches-grid">
              {HOME_NEWS_PREVIEW.map((article, idx) => (
                <button
                  key={article.slug}
                  type="button"
                  className="alfa-dispatch-card"
                  onClick={() => onNavigatePage('article', article.slug)}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="bb-micro text-[var(--accent)]">
                      {String(idx + 1).padStart(2, '0')} · {article.category.toUpperCase()}
                    </span>
                    <span className="bb-micro opacity-60">{article.date}</span>
                  </div>
                  <h4 className="mt-3 font-serif text-xl leading-snug text-[var(--text-primary)]">
                    {article.titleShort || article.title}
                  </h4>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {article.excerpt}
                  </p>
                  <span className="bb-micro mt-4 block text-[var(--text-primary)]">
                    {article.readTime || '4 min read'} · {lang === 'ms' ? 'BACA →' : 'READ →'}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          ACT VI — TWILIGHT USJ 1 ARCHITECTURAL FINALE & DIRECTORY DOCK
          Full-Bleed Campus Panorama with Theme-Adaptive Overlay Plates
         ==================================================================== */}
      <section
        id="act-campus"
        className="bb-scene bb-real"
        data-bb-theme="photo"
        data-bb-index="06"
        data-bb-label="USJ 1 CAMPUS FINALE"
      >
        <img
          src={EDITORIAL_PHOTOS.brandbookPlazaTwilight.src}
          alt={EDITORIAL_PHOTOS.brandbookPlazaTwilight.alt}
          className="bb-real-photo"
          loading="lazy"
        />
        <div className="bb-real-scrim" aria-hidden="true" />

        <div className="alfa-finale-top">
          <div className="alfa-finale-card">
            <p className="bb-micro text-[var(--accent)]">
              {lang === 'ms' ? 'BABAK 06 · KAMPUS BERDIKARI USJ 1' : 'ACT 06 · STANDALONE CAMPUS · USJ 1'}
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-none sm:text-6xl">
              {lang === 'ms'
                ? 'Kunjungi Subang Jaya. Mulakan Perjalanan Anda.'
                : 'Visit Subang Jaya. Begin Your Practice.'}
            </h2>
            <p className="mt-4 text-sm leading-relaxed opacity-80">
              {INSTITUTION_PROFILE.address} · {INSTITUTION_PROFILE.transit}.
            </p>
          </div>
        </div>

        <div className="bb-real-dock">
          <div className="bb-real-dock-main">
            <div>
              <p className="bb-micro opacity-70">
                ALFA UNIVERSITY COLLEGE · {INSTITUTION_PROFILE.tel} · {INSTITUTION_PROFILE.email}
              </p>
              <p className="mt-1 font-serif text-2xl sm:text-3xl">
                {lang === 'ms'
                  ? '62 Program Bertauliah MQA · Portal AUC One (134 Skrin)'
                  : '62 MQA Programmes · Unified AUC One Portal (134 Screens)'}
              </p>
            </div>
            <div className="bb-real-actions">
              <button type="button" className="bb-apply" onClick={() => onStartApply()}>
                {lang === 'ms' ? 'MULA PERMOHONAN →' : 'START APPLICATION →'}
              </button>
              <button
                type="button"
                className="bb-apply bb-apply--ghost-theme"
                onClick={onOpenPortal}
              >
                {lang === 'ms' ? 'PORTAL AUC ONE' : 'AUC ONE PORTAL'}
              </button>
              <button
                type="button"
                className="bb-apply bb-apply--ghost-theme"
                onClick={() => onNavigatePage('contact')}
              >
                {lang === 'ms' ? 'HUBUNGI & PETA' : 'CONTACT & MAP'}
              </button>
            </div>
          </div>

          <div className="bb-real-chapters">
            {[
              { id: 'programmes', label: lang === 'ms' ? '01 Program (62)' : '01 Programmes (62)' },
              { id: 'schools', label: lang === 'ms' ? '02 Sekolah (8)' : '02 Schools (8)' },
              { id: 'admissions', label: lang === 'ms' ? '03 Kemasukan & EMGS' : '03 Admissions & EMGS' },
              { id: 'fees', label: lang === 'ms' ? '04 Yuran & Billplz' : '04 Fees & Billplz' },
              { id: 'research', label: lang === 'ms' ? '05 Penyelidikan' : '05 Research (RMC)' },
              { id: 'design-system', label: lang === 'ms' ? '06 Sistem Reka & Motion' : '06 Design & Motion Spec' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                className="bb-real-chapter-link"
                onClick={() => onNavigatePage(item.id)}
              >
                {item.label} →
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
