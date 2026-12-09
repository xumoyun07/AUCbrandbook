import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { EDITORIAL_PHOTOS, INSTITUTION_PROFILE } from '../../data/catalog';
import type { Language } from '../../data/i18n';
import type { ResolvedTheme } from '../../utils/theme';
import Crosshair from '../reactbits/Crosshair/Crosshair';
import Magnet from '../reactbits/Magnet/Magnet';
import Noise from '../reactbits/Noise/Noise';
import ScrollFloat from '../reactbits/ScrollFloat/ScrollFloat';
import ScrollReveal from '../reactbits/ScrollReveal/ScrollReveal';
import { AlfaAcademicLockup, AlfaDeltaMark } from './AlfaBrandMarks';
import './brandbook.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface BrandbookHomeProps {
  lang: Language;
  resolvedTheme: ResolvedTheme;
  onNavigatePage: (page: string, slug?: string) => void;
  onStartApply: (programmeSlug?: string) => void;
  onOpenPortal: () => void;
}

const COPY = {
  en: {
    coverMeta: 'ALFA UNIVERSITY COLLEGE  |  SUBANG JAYA · MALAYSIA  |  EST. 1998 · DKU047(B)',
    scrollCue: 'SCROLL TO EXPLORE',
    card1Title: 'THE DELTA EMBLEM',
    card1Spec: 'Three-plane architectural mark',
    card2Title: 'ACADEMIC LOCKUP',
    card2Spec: 'Formal institutional signature',
    card3Title: 'PLATFORM MONOGRAM',
    card3Spec: 'AUC One digital system signet',
    swipeHint: '01 — 03 · SWIPE HORIZONTALLY →',
    safeEyebrow: '03 / CONSTRUCTION & SAFE ZONE',
    safeSpec1Label: 'CLEAR SPACE',
    safeSpec1Val: 'Minimum 1X (Height of Delta A) on all four sides',
    safeSpec2Label: 'MINIMUM SCALE',
    safeSpec2Val: '32 px digital height · 14 mm print reproduction',
    safeSpec3Label: 'GEOMETRY',
    safeSpec3Val: '0 px corner radius · 1.0 px hairline construction grid',
    splitEyebrow: '04 / BRAND & HUMAN',
    splitTitle: 'A Leader For All.',
    splitNote:
      'Founded in 1998 in Subang Jaya, ALFA University College unites hands-on studio craft, clinical rigor, and real industry practice for 3,276 Malaysian and international scholars across eight specialist schools.',
    splitRegistry: 'IPTS REF. NO. 211 · DKU047(B)',
    splitStats: '3,276 SCHOLARS · 62 PROGRAMMES · 8 SCHOOLS',
    typeEyebrow: '05 / TYPOGRAPHIC VOICE',
    typeLine1: 'Fraunces.',
    typeLine2: 'Plus Jakarta Sans.',
    typeLine3: 'JetBrains Mono.',
    glyphs:
      'A B C D E F G H I J K L M N O P Q R S T U V W X Y Z   a b c d e f g h i j k l m n o p q r s t u v w x y z   0 1 2 3 4 5 6 7 8 9   ? ! & @ %',
    typeNote: 'EDITORIAL SERIF FOR INSTITUTIONAL VOICE · TECHNICAL MICRO-GROTESK FOR COORDINATES & CODES',
    marqueeTop: 'A LEADER FOR ALL — INSPIRE · INNOVATE · IMPACT — A LEADER FOR ALL —',
    marqueeBottom: 'SUBANG JAYA · EIGHT SCHOOLS · SIXTY-TWO MQA PROGRAMMES · EST. 1998 ·',
    scaleRows: [
      { role: 'Display', cls: 'bb-scale-d', sample: 'ALFA University College', spec: '96–280 px · 0.78 LH · -0.06em' },
      { role: 'H1', cls: 'bb-scale-1', sample: 'Built for studio craft & clinical rigor', spec: '54 px · 1.04 LH · -0.03em' },
      { role: 'H2', cls: 'bb-scale-2', sample: 'Eight Specialist Schools in USJ 1', spec: '34 px · 1.10 LH · -0.02em' },
      { role: 'H3', cls: 'bb-scale-3', sample: 'MQA & ISO 9001 Governed Curriculum', spec: '22 px · 1.20 LH · -0.01em' },
      { role: 'H4', cls: 'bb-scale-4', sample: 'Admissions, EMGS Visa & Billplz Verification', spec: '15 px · 1.35 LH · +0.00em' },
      { role: 'Micro / Code', cls: 'bb-scale-body', sample: 'DKU047(B) · LOT 13, PERSIARAN KEWAJIPAN, SUBANG JAYA', spec: '10–12 px · 1.40 LH · +0.15em' },
    ],
    storyEyebrow: '06 / PRACTICE IN MOTION',
    thesis1: 'A standalone Subang Jaya campus built around working studios, labs, and training kitchens — never lectures alone.',
    thesis2: 'Eight specialist schools and 62 MQA-governed pathways from Foundation and Diploma to Master’s and PhD.',
    thesis3: '3,276 scholars — 48.9% Malaysian and 51.1% international — ranked Top 5 Private University in Malaysia for UN SDG 4.',
    thesis4: 'One unified AUC One institutional record following every scholar from application and EMGS eVAL to convocation.',
    manifesto: 'A Leader For All.',
    manifestoSub: 'INSPIRE · INNOVATE · IMPACT — SUBANG JAYA, MALAYSIA',
    realEyebrow: '08 / IN THE WORLD · USJ 1, SUBANG JAYA',
    realTitle: 'Where the work happens.',
    ctaProgrammes: 'EXPLORE 62 PROGRAMMES →',
    ctaSchools: '8 SCHOOLS →',
    ctaApply: 'START APPLICATION →',
    ctaPortal: 'AUC ONE PORTAL',
  },
  ms: {
    coverMeta: 'KOLEJ UNIVERSITI ALFA  |  SUBANG JAYA · MALAYSIA  |  SEJAK 1998 · DKU047(B)',
    scrollCue: 'TATAL UNTUK TEROKA',
    card1Title: 'EMBLEM DELTA',
    card1Spec: 'Tanda seni bina tiga satah',
    card2Title: 'TANDA RASMI',
    card2Spec: 'Tandatangan rasmi institusi',
    card3Title: 'MONOGRAM PLATFORM',
    card3Spec: ' Jata sistem digital AUC One',
    swipeHint: '01 — 03 · LERET MENDATAR →',
    safeEyebrow: '03 / PEMBINAAN & ZON SELAMAT',
    safeSpec1Label: 'RUANG LAPANG',
    safeSpec1Val: 'Minimum 1X (Tinggi Delta A) pada keempat-empat sisi',
    safeSpec2Label: 'SKALA MINIMUM',
    safeSpec2Val: '32 px tinggi digital · 14 mm cetakan rasmi',
    safeSpec3Label: 'GEOMETRI',
    safeSpec3Val: '0 px jejari bucu · 1.0 px garisan pembinaan halus',
    splitEyebrow: '04 / JENAMA & INSAN',
    splitTitle: 'A Leader For All.',
    splitNote:
      'Diasaskan pada 1998 di Subang Jaya, Kolej Universiti ALFA menyatukan kepakaran studio, ketelitian klinikal dan amalan industri sebenar untuk 3,276 pelajar Malaysia dan antarabangsa merentasi lapan sekolah khusus.',
    splitRegistry: 'RUJ. IPTS NO. 211 · DKU047(B)',
    splitStats: '3,276 PELAJAR · 62 PROGRAM · 8 SEKOLAH',
    typeEyebrow: '05 / SUARA TIPOGRAFI',
    typeLine1: 'Fraunces.',
    typeLine2: 'Plus Jakarta Sans.',
    typeLine3: 'JetBrains Mono.',
    glyphs:
      'A B C D E F G H I J K L M N O P Q R S T U V W X Y Z   a b c d e f g h i j k l m n o p q r s t u v w x y z   0 1 2 3 4 5 6 7 8 9   ? ! & @ %',
    typeNote: 'SERIF EDITORIAL UNTUK SUARA INSTITUSI · MIKRO-GROTESK TEKNIKAL UNTUK KOD & KOORDINAT',
    marqueeTop: 'A LEADER FOR ALL — INSPIRE · INNOVATE · IMPACT — A LEADER FOR ALL —',
    marqueeBottom: 'SUBANG JAYA · LAPAN SEKOLAH · ENAM PULUH DUA PROGRAM MQA · SEJAK 1998 ·',
    scaleRows: [
      { role: 'Display', cls: 'bb-scale-d', sample: 'Kolej Universiti ALFA', spec: '96–280 px · 0.78 LH · -0.06em' },
      { role: 'H1', cls: 'bb-scale-1', sample: 'Kepakaran studio & ketelitian klinikal', spec: '54 px · 1.04 LH · -0.03em' },
      { role: 'H2', cls: 'bb-scale-2', sample: 'Lapan Sekolah Khusus di USJ 1', spec: '34 px · 1.10 LH · -0.02em' },
      { role: 'H3', cls: 'bb-scale-3', sample: 'Kurikulum Diakreditasi MQA & ISO 9001', spec: '22 px · 1.20 LH · -0.01em' },
      { role: 'H4', cls: 'bb-scale-4', sample: 'Kemasukan, Visa EMGS & Pengesahan Billplz', spec: '15 px · 1.35 LH · +0.00em' },
      { role: 'Micro / Code', cls: 'bb-scale-body', sample: 'DKU047(B) · LOT 13, PERSIARAN KEWAJIPAN, SUBANG JAYA', spec: '10–12 px · 1.40 LH · +0.15em' },
    ],
    storyEyebrow: '06 / AMALAN DALAM GERAKAN',
    thesis1: 'Kampus berdiri sendiri di Subang Jaya yang dibina sekitar studio kerja, makmal dan dapur latihan — bukan kuliah semata-mata.',
    thesis2: 'Lapan sekolah khusus dan 62 laluan seliaan MQA daripada Asasi dan Diploma hingga Sarjana dan PhD.',
    thesis3: '3,276 pelajar — 48.9% tempatan dan 51.1% antarabangsa — Top 5 Universiti Swasta Malaysia dalam UN SDG 4.',
    thesis4: 'Satu rekod bersepadu AUC One yang mengiringi setiap pelajar daripada permohonan dan EMGS eVAL hingga konvokesyen.',
    manifesto: 'A Leader For All.',
    manifestoSub: 'INSPIRE · INNOVATE · IMPACT — SUBANG JAYA, MALAYSIA',
    realEyebrow: '08 / DI DUNIA · USJ 1, SUBANG JAYA',
    realTitle: 'Tempat kerja sebenar berlaku.',
    ctaProgrammes: 'TEROKA 62 PROGRAM →',
    ctaSchools: '8 SEKOLAH →',
    ctaApply: 'MULA PERMOHONAN →',
    ctaPortal: 'PORTAL AUC ONE',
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
  const safeStageRef = useRef<HTMLElement | null>(null);
  const splitStageRef = useRef<HTMLDivElement | null>(null);
  const typeTrackRef = useRef<HTMLElement | null>(null);
  const storyTrackRef = useRef<HTMLElement | null>(null);

  const t = COPY[lang];
  const isDark = resolvedTheme === 'dark';

  // Honor ?scene=<id> deep-link
  useEffect(() => {
    const scene = new URLSearchParams(window.location.search).get('scene');
    if (!scene) return;
    const target = document.getElementById(scene.startsWith('scene-') ? scene : 'scene-' + scene);
    if (!target) return;
    const timer = window.setTimeout(() => target.scrollIntoView({ block: 'start' }), 180);
    return () => window.clearTimeout(timer);
  }, []);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      // Scene 1: Cover wordmark staggered glyph arrival
      gsap.fromTo(
        '.bb-hero-char',
        { yPercent: 36, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.065,
          ease: 'power3.out',
        }
      );

      // Scene 4: Subtle counter-parallax between giant ALFA Delta A and cutout scholar
      if (splitStageRef.current) {
        gsap.fromTo(
          '.bb-split-giant-a',
          { yPercent: 6 },
          {
            yPercent: -6,
            ease: 'none',
            scrollTrigger: {
              trigger: splitStageRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
        gsap.fromTo(
          '.bb-split-cutout',
          { yPercent: 4 },
          {
            yPercent: -3,
            ease: 'none',
            scrollTrigger: {
              trigger: splitStageRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      // Scene 5: 3-state scrubbed Interactive Typography (zero blank dead zones)
      if (typeTrackRef.current) {
        const typeTl = gsap.timeline({
          scrollTrigger: {
            trigger: typeTrackRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.85,
          },
        });

        typeTl
          // Hold State 1 (0 -> 0.28), then transition directly into State 2 (0.28 -> 0.40)
          .to('.bb-type-1', { opacity: 0, y: -28, duration: 0.14, ease: 'power2.inOut' }, 0.28)
          .fromTo(
            '.bb-type-2',
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.14, ease: 'power2.out' },
            0.34
          )
          // Kinetic counter-shift across State 2 (0.32 -> 0.72)
          .fromTo(
            '.bb-marquee-row-1',
            { xPercent: 4 },
            { xPercent: -32, duration: 0.42, ease: 'none' },
            0.32
          )
          .fromTo(
            '.bb-marquee-row-2',
            { xPercent: -26 },
            { xPercent: 6, duration: 0.42, ease: 'none' },
            0.32
          )
          // Transition State 2 -> State 3 (0.66 -> 0.78), hold State 3 to 1.0
          .to('.bb-type-2', { opacity: 0, y: -22, duration: 0.12, ease: 'power2.inOut' }, 0.66)
          .fromTo(
            '.bb-type-3',
            { opacity: 0, y: 26 },
            { opacity: 1, y: 0, duration: 0.16, ease: 'power2.out' },
            0.72
          );
      }

      // Scene 6: Dark-Mode Storytelling — Duotone Crossfade + Flanking / Mobile Above-Below Theses
      if (storyTrackRef.current) {
        const storyTl = gsap.timeline({
          scrollTrigger: {
            trigger: storyTrackRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.9,
          },
        });

        storyTl
          // Phase 1 (0.04 -> 0.45): Studio duotone settles + Theses 01 & 02 illuminate
          .fromTo('.bb-story-layer--1', { scale: 1.06 }, { scale: 1, duration: 0.5, ease: 'none' }, 0)
          .to('.bb-thesis-phase-1', { opacity: 1, y: 0, duration: 0.18, stagger: 0.06 }, 0.06)
          .fromTo('.bb-mobile-phase-1', { opacity: 1 }, { opacity: 0, duration: 0.12 }, 0.44)
          // Phase 2 (0.46 -> 1.0): Crossfade to Crimson Horizon duotone + Theses 03 & 04 illuminate
          .fromTo(
            '.bb-story-layer--2',
            { opacity: 0, scale: 1.07 },
            { opacity: 1, scale: 1, duration: 0.34, ease: 'power2.inOut' },
            0.46
          )
          .to('.bb-thesis-phase-1', { opacity: 0.26, duration: 0.18 }, 0.5)
          .to('.bb-thesis-phase-2', { opacity: 1, y: 0, duration: 0.2, stagger: 0.06 }, 0.54)
          .fromTo('.bb-mobile-phase-2', { opacity: 0 }, { opacity: 1, duration: 0.16 }, 0.54);
      }

      ScrollTrigger.refresh();
    },
    { scope: rootRef, dependencies: [resolvedTheme, lang] }
  );

  // Rhythmic Spread Polarity Engine:
  // Both Dark Edition and Light Edition maintain sharp spread-flipping contrast across scenes!
  const coverTheme = isDark ? 'dark' : 'light';
  const cardsSurfaceClass = isDark ? 'bb-surface-dark' : 'bb-surface-paper';
  const safeTheme = isDark ? 'light' : 'dark';
  const safeSurfaceClass = isDark ? 'bb-surface-light' : 'bb-surface-dark';

  return (
    <div className="bb-root" ref={rootRef}>
      {/* =====================================================================
          SCENE 01 — HERO / COVER (Sticky 100svh; Monumental Accent Wordmark)
         ===================================================================== */}
      <section
        id="scene-cover"
        className={`bb-scene bb-hero ${isDark ? 'bb-surface-dark' : 'bb-surface-light'}`}
        data-bb-theme={coverTheme}
        data-bb-index="001"
        data-bb-label={lang === 'ms' ? 'KULIT' : 'COVER'}
        aria-label="Brandbook cover"
      >
        <div className="bb-hero-gridlines" aria-hidden="true" />
        <Noise opacity={isDark ? 0.032 : 0.022} fps={12} />

        <p className="bb-micro bb-hero-meta">{t.coverMeta}</p>

        <div className="bb-hero-mark">
          <h1 className="bb-hero-word" aria-label="ALFA">
            {'ALFA'.split('').map((ch, idx) => (
              <span key={idx} className="bb-hero-char" aria-hidden="true">
                {ch}
              </span>
            ))}
          </h1>
        </div>

        <p className="bb-micro bb-scroll-cue">
          <span>{t.scrollCue}</span>
          <span className="bb-scroll-cue-arrow" aria-hidden="true">
            ↓
          </span>
        </p>
      </section>

      {/* =====================================================================
          SCENE 02 — THREE VERTICAL MARK CARDS (Slides physically over Cover)
         ===================================================================== */}
      <section
        id="scene-mark"
        className={`bb-cards ${cardsSurfaceClass}`}
        data-bb-theme={coverTheme}
        data-bb-index="002"
        data-bb-label={lang === 'ms' ? 'TANDA & MONOGRAM' : 'THE MARK'}
        aria-label="Brand marks and monograms"
      >
        <div className="w-full">
          <div className="bb-cards-grid" data-lenis-prevent-touch>
            {/* Card 01 */}
            <article className={`bb-mark-card ${isDark ? 'bb-mark-card--dark' : 'bb-mark-card--light'}`}>
              <div className="bb-mark-top">
                <span className="bb-micro">ALFA · SIGNET</span>
                <span className="bb-micro">RATIO 1 : 0.96</span>
              </div>
              <div className="bb-mark-body">
                <AlfaDeltaMark
                  variant="faceted"
                  className="bb-mark-delta"
                  title="ALFA University College Delta Emblem"
                />
              </div>
              <div className="bb-mark-foot">
                <span className="bb-micro">01 · {t.card1Title}</span>
                <span className="bb-micro opacity-60">{t.card1Spec}</span>
              </div>
            </article>

            {/* Card 02 (Contrasting center polarity) */}
            <article className={`bb-mark-card ${isDark ? 'bb-mark-card--light' : 'bb-mark-card--dark'}`}>
              <div className="bb-mark-top">
                <span className="bb-micro">OFFICIAL LOCKUP</span>
                <span className="bb-micro">DKU047(B)</span>
              </div>
              <div className="bb-mark-body">
                <AlfaAcademicLockup tone={isDark ? 'dark-on-light' : 'light-on-dark'} />
              </div>
              <div className="bb-mark-foot">
                <span className="bb-micro">02 · {t.card2Title}</span>
                <span className="bb-micro opacity-60">{t.card2Spec}</span>
              </div>
            </article>

            {/* Card 03 */}
            <article className={`bb-mark-card ${isDark ? 'bb-mark-card--dark' : 'bb-mark-card--light'}`}>
              <div className="bb-mark-top">
                <span className="bb-micro">FRAUNCES DISPLAY</span>
                <span className="bb-micro">OPTICAL 144</span>
              </div>
              <div className="bb-mark-body">
                <span className="bb-mark-monogram" aria-label="AUC monogram">
                  AUC
                </span>
              </div>
              <div className="bb-mark-foot">
                <span className="bb-micro">03 · {t.card3Title}</span>
                <span className="bb-micro opacity-60">{t.card3Spec}</span>
              </div>
            </article>
          </div>
          <p className="bb-micro mt-3 text-center opacity-55 md:hidden">{t.swipeHint}</p>
        </div>
      </section>

      {/* =====================================================================
          SCENE 03 — SAFE ZONE / ILLUSTRATOR BOUNDING BOX (Flips Polarity)
         ===================================================================== */}
      <section
        id="scene-safe"
        ref={safeStageRef}
        className={`bb-scene bb-safe ${safeSurfaceClass}`}
        data-bb-theme={safeTheme}
        data-bb-index="003"
        data-bb-label={lang === 'ms' ? 'ZON SELAMAT' : 'SAFE ZONE'}
        aria-label="Logo clear space and safe zone construction"
      >
        <div className="hidden lg:block">
          <Crosshair
            containerRef={safeStageRef}
            color={isDark ? 'rgba(20,19,18,0.18)' : 'rgba(245,241,234,0.2)'}
            thickness={1}
          />
        </div>

        <div className="bb-safe-stage">
          <p className="bb-micro mb-8 opacity-60">{t.safeEyebrow}</p>

          {/* Outer 1X Safe-Zone Dashed Perimeter + Inner 1px Selection Bounding Box */}
          <div className="bb-safe-outer">
            <span className="bb-safe-xtag bb-safe-xtag--top">1X = HEIGHT OF A</span>
            <span className="bb-safe-xtag bb-safe-xtag--bottom">1X CLEAR SPACE</span>
            <span className="bb-safe-xtag bb-safe-xtag--left">1X</span>
            <span className="bb-safe-xtag bb-safe-xtag--right">1X</span>

            <div className="bb-safe-frame">
              <span className="bb-safe-corner bb-safe-corner--tl" aria-hidden="true" />
              <span className="bb-safe-corner bb-safe-corner--tr" aria-hidden="true" />
              <span className="bb-safe-corner bb-safe-corner--bl" aria-hidden="true" />
              <span className="bb-safe-corner bb-safe-corner--br" aria-hidden="true" />
              <span className="bb-safe-midhandle bb-safe-midhandle--t" aria-hidden="true" />
              <span className="bb-safe-midhandle bb-safe-midhandle--b" aria-hidden="true" />
              <span className="bb-safe-midhandle bb-safe-midhandle--l" aria-hidden="true" />
              <span className="bb-safe-midhandle bb-safe-midhandle--r" aria-hidden="true" />

              <AlfaAcademicLockup tone={safeTheme === 'light' ? 'dark-on-light' : 'light-on-dark'} />
            </div>
          </div>

          <div className="bb-safe-specs">
            <div>
              <p className="bb-micro text-[var(--bb-accent)]">{t.safeSpec1Label}</p>
              <p className="mt-1.5 text-xs leading-relaxed opacity-75">{t.safeSpec1Val}</p>
            </div>
            <div>
              <p className="bb-micro text-[var(--bb-accent)]">{t.safeSpec2Label}</p>
              <p className="mt-1.5 text-xs leading-relaxed opacity-75">{t.safeSpec2Val}</p>
            </div>
            <div>
              <p className="bb-micro text-[var(--bb-accent)]">{t.safeSpec3Label}</p>
              <p className="mt-1.5 text-xs leading-relaxed opacity-75">{t.safeSpec3Val}</p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SCENE 04 — ASYMMETRIC SPLIT "BRAND + HUMAN" (Giant A + Cutout Scholar)
         ===================================================================== */}
      <section
        id="scene-idea"
        className="bb-split bb-surface-paper"
        data-bb-theme="light"
        data-bb-index="004"
        data-bb-label={lang === 'ms' ? 'JENAMA & INSAN' : 'BRAND & HUMAN'}
        aria-label="Brand and scholar split spread"
      >
        <div className="bb-split-copy">
          <div>
            <p className="bb-micro opacity-55">{t.splitEyebrow}</p>
            <h2 className="bb-serif bb-split-title mt-5">{t.splitTitle}</h2>
          </div>

          <div>
            <ScrollReveal enableBlur={false} baseOpacity={0.25} splitBy="lines" mode="enter">
              <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#3A3733]">
                {t.splitNote}
              </p>
            </ScrollReveal>
            <div className="bb-split-foot mt-8">
              <span className="bb-micro">{t.splitRegistry}</span>
              <span className="bb-micro">{t.splitStats}</span>
            </div>
          </div>
        </div>

        <div className="bb-split-stage" ref={splitStageRef}>
          <div className="bb-split-axis-v" aria-hidden="true" />
          <div className="bb-split-axis-h" aria-hidden="true" />
          <span className="bb-micro bb-split-caption">
            FIG. 04 · STUDIO PRACTICE
            <br />
            USJ 1, SUBANG JAYA
          </span>

          {/* Giant architectural ALFA Delta A silhouette behind cutout scholar */}
          <AlfaDeltaMark variant="monochrome" className="bb-split-giant-a" />

          {/* Transparent alpha-channel cutout scholar in motion */}
          <img
            src={EDITORIAL_PHOTOS.brandbookScholarCutout.src}
            alt={EDITORIAL_PHOTOS.brandbookScholarCutout.alt}
            loading="eager"
            className="bb-split-cutout"
          />
        </div>
      </section>

      {/* =====================================================================
          SCENE 05 — INTERACTIVE TYPOGRAPHY (3 Scroll-Scrubbed States)
         ===================================================================== */}
      <section
        id="scene-type"
        ref={typeTrackRef}
        className="bb-track bb-surface-light"
        data-bb-theme="light"
        data-bb-index="005"
        data-bb-label={lang === 'ms' ? 'TIPOGRAFI' : 'TYPOGRAPHY'}
        aria-label="Interactive typography specimen"
      >
        <div className="bb-pin">
          {/* State 1 (0 – 38%): 3-line Font Stack + Full Glyph Set + Giant Crimson Aa */}
          <div className="bb-type-state bb-type-1">
            <div className="bb-type-head">
              <div>
                <p className="bb-micro opacity-55">{t.typeEyebrow}</p>
                <div className="bb-type-stack mt-4">
                  <span>{t.typeLine1}</span>
                  <span className="opacity-70">{t.typeLine2}</span>
                  <span className="opacity-45">{t.typeLine3}</span>
                </div>
                <p className="bb-type-glyphs">{t.glyphs}</p>
                <p className="bb-micro mt-6 opacity-55">{t.typeNote}</p>
              </div>
              <p className="bb-type-aa" aria-hidden="true">
                Aa
              </p>
            </div>
          </div>

          {/* State 2 (38 – 70%): Counter-moving Horizontal Kinetic Display */}
          <div className="bb-type-state bb-type-2" aria-hidden="true">
            <div className="bb-type-kinetic-band">
              <p className="bb-micro mb-2 text-center opacity-55">
                KINETIC DISPLAY SPECIMEN · FRAUNCES SOFT SERIF
              </p>
              <p className="bb-type-marquee bb-type-marquee--accent bb-marquee-row-1">
                {t.marqueeTop}
              </p>
              <p className="bb-type-marquee bb-type-marquee--outline bb-marquee-row-2">
                {t.marqueeBottom}
              </p>
            </div>
          </div>

          {/* State 3 (70 – 100%): Stepped Hierarchy Scale Display -> Body */}
          <div className="bb-type-state bb-type-3">
            <div className="bb-type-scale">
              <p className="bb-micro mb-2 text-[var(--bb-accent)]">
                TYPOGRAPHIC HIERARCHY · DISPLAY → BODY
              </p>
              {t.scaleRows.map((row, index) => (
                <div className="bb-scale-row" key={row.role}>
                  <span className="bb-micro opacity-60">
                    {String(index + 1).padStart(2, '0')} · {row.role}
                  </span>
                  <span className={row.cls}>{row.sample}</span>
                  <span className="bb-micro bb-scale-spec opacity-50">{row.spec}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SCENE 06 — STORYTELLING IN DARK MODE (Centered Frame + Duotone Shift)
         ===================================================================== */}
      <section
        id="scene-story"
        ref={storyTrackRef}
        className="bb-story-track"
        data-bb-theme="dark"
        data-bb-index="006"
        data-bb-label={lang === 'ms' ? 'AMALAN & KISAH' : 'PRACTICE'}
        aria-label="Institutional practice and story"
      >
        <div className="bb-story-pin">
          <Noise opacity={0.028} fps={10} />

          <div className="bb-story-center">
            {/* Mobile-only Above-Frame Thesis Slot (01 -> 02) */}
            <div className="bb-story-mobile-top">
              <div className="bb-story-mobile-slot bb-mobile-phase-1">
                <span className="bb-micro text-[#F06A7E]">01 / STUDIO & LABS</span>
                <p className="bb-serif mt-1 text-base leading-snug">{t.thesis1}</p>
              </div>
              <div className="bb-story-mobile-slot bb-mobile-phase-2" style={{ opacity: 0 }}>
                <span className="bb-micro text-[#F06A7E]">03 / GLOBAL COHORT</span>
                <p className="bb-serif mt-1 text-base leading-snug">{t.thesis3}</p>
              </div>
            </div>

            {/* Desktop Left Flanking Theses (Flush to left portrait edge) */}
            <div className="bb-story-wing bb-story-wing--left">
              <div className="bb-story-thesis bb-thesis-phase-1">
                <span className="bb-micro bb-story-thesis-num">01 / STUDIO & LABS</span>
                <p className="bb-story-thesis-text">{t.thesis1}</p>
              </div>
              <div className="bb-story-thesis bb-thesis-phase-2">
                <span className="bb-micro bb-story-thesis-num">03 / GLOBAL COHORT</span>
                <p className="bb-story-thesis-text">{t.thesis3}</p>
              </div>
            </div>

            {/* Strictly Centered Vertical Duotone Portrait Window */}
            <figure className="bb-story-frame">
              <div className="bb-story-layer bb-story-layer--1">
                <img
                  src={EDITORIAL_PHOTOS.brandbookStoryStudio.src}
                  alt={EDITORIAL_PHOTOS.brandbookStoryStudio.alt}
                  loading="lazy"
                />
              </div>
              <div className="bb-story-layer bb-story-layer--2">
                <img
                  src={EDITORIAL_PHOTOS.brandbookStoryHorizon.src}
                  alt={EDITORIAL_PHOTOS.brandbookStoryHorizon.alt}
                  loading="lazy"
                />
              </div>
            </figure>

            {/* Desktop Right Flanking Theses (Flush to right portrait edge) */}
            <div className="bb-story-wing bb-story-wing--right">
              <div className="bb-story-thesis bb-thesis-phase-1">
                <span className="bb-micro bb-story-thesis-num">02 / EIGHT SCHOOLS</span>
                <p className="bb-story-thesis-text">{t.thesis2}</p>
              </div>
              <div className="bb-story-thesis bb-thesis-phase-2">
                <span className="bb-micro bb-story-thesis-num">04 / AUC ONE RECORD</span>
                <p className="bb-story-thesis-text">{t.thesis4}</p>
              </div>
            </div>

            {/* Mobile-only Below-Frame Thesis Slot (02 -> 04) */}
            <div className="bb-story-mobile-bottom">
              <div className="bb-story-mobile-slot bb-mobile-phase-1">
                <span className="bb-micro text-[#F06A7E]">02 / EIGHT SCHOOLS</span>
                <p className="bb-serif mt-1 text-base leading-snug">{t.thesis2}</p>
              </div>
              <div className="bb-story-mobile-slot bb-mobile-phase-2" style={{ opacity: 0 }}>
                <span className="bb-micro text-[#F06A7E]">04 / AUC ONE RECORD</span>
                <p className="bb-serif mt-1 text-base leading-snug">{t.thesis4}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SCENE 07 — MANIFESTO SPREAD (Solid #9E1B32, Persistent Chrome Paused)
         ===================================================================== */}
      <section
        id="scene-manifest"
        className="bb-scene bb-manifest"
        data-bb-theme="accent"
        data-bb-chrome="hidden"
        data-bb-index="007"
        data-bb-label="MANIFESTO"
        aria-label="Institutional manifesto"
      >
        <Noise opacity={0.03} fps={10} />
        <div className="relative z-10 max-w-5xl px-4">
          <ScrollFloat effect="float" splitBy="words" textClassName="bb-manifest-title">
            <span>{t.manifesto}</span>
          </ScrollFloat>
          <p className="bb-micro bb-manifest-sub">{t.manifestoSub}</p>
        </div>
      </section>

      {/* =====================================================================
          SCENE 08 — REAL-WORLD ENVIRONMENTAL MOCKUP + SHARP 1PX ACTION DOCK
         ===================================================================== */}
      <section
        id="scene-real"
        className="bb-scene bb-real"
        data-bb-theme="photo"
        data-bb-index="008"
        data-bb-label={lang === 'ms' ? 'DI DUNIA' : 'IN THE WORLD'}
        aria-label="Brand in the real-world campus environment"
      >
        <img
          src={EDITORIAL_PHOTOS.brandbookPlazaTwilight.src}
          alt={EDITORIAL_PHOTOS.brandbookPlazaTwilight.alt}
          loading="lazy"
          className="bb-real-photo"
        />
        <div className="bb-real-scrim" aria-hidden="true" />

        <div className="bb-real-dock">
          <div>
            <p className="bb-micro opacity-65">
              {t.realEyebrow} · {INSTITUTION_PROFILE.tel}
            </p>
            <h2 className="bb-serif mt-1.5 text-2xl sm:text-4xl text-[var(--bb-contrast)]">
              {t.realTitle}
            </h2>
          </div>

          <div className="bb-real-actions">
            <button
              type="button"
              className="bb-apply bb-apply--ghost"
              onClick={() => onNavigatePage('programmes')}
            >
              {t.ctaProgrammes}
            </button>
            <button
              type="button"
              className="bb-apply bb-apply--ghost"
              onClick={() => onNavigatePage('schools')}
            >
              {t.ctaSchools}
            </button>
            <Magnet padding={26} magnetStrength={16}>
              <button type="button" className="bb-apply" onClick={() => onStartApply()}>
                {t.ctaApply}
              </button>
            </Magnet>
            <button
              type="button"
              className="bb-apply bb-apply--ghost"
              onClick={onOpenPortal}
            >
              {t.ctaPortal}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
