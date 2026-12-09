import React from 'react';

interface AlfaDeltaMarkProps {
  variant?: 'faceted' | 'monochrome' | 'wireframe';
  className?: string;
  title?: string;
}

/**
 * Precision vector reconstruction of the ALFA University College 3-plane ribbon delta ('A').
 * Eliminates bitmap blur at monumental brandbook display scales (120px – 900px).
 */
export function AlfaDeltaMark({
  variant = 'faceted',
  className = '',
  title,
}: AlfaDeltaMarkProps) {
  const ariaProps = title
    ? { role: 'img' as const, 'aria-label': title }
    : { 'aria-hidden': true as const };

  if (variant === 'wireframe') {
    return (
      <svg
        viewBox="0 0 228 218"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        {...ariaProps}
      >
        {title ? <title>{title}</title> : null}
        <polygon
          points="114,4 4,214 161,164 224,212"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <polygon
          points="114,72 63,166 149,144"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <line x1="114" y1="4" x2="114" y2="72" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="4" y1="214" x2="63" y2="166" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="149" y1="144" x2="224" y2="212" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
      </svg>
    );
  }

  if (variant === 'monochrome') {
    return (
      <svg
        viewBox="0 0 228 218"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        {...ariaProps}
      >
        {title ? <title>{title}</title> : null}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M114 4L4 214L161 164L224 212L114 4ZM114 72L63 166L149 144L114 72Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 228 218"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...ariaProps}
    >
      {title ? <title>{title}</title> : null}
      {/* Plane 1: Ascending left ribbon */}
      <polygon points="114,4 114,72 63,166 4,214" fill="#B81D36" />
      {/* Plane 2: Rising architectural crossbar */}
      <polygon points="4,214 63,166 149,144 161,164" fill="#9E1B32" />
      {/* Subtle lower-left fold bevel */}
      <polygon points="4,214 63,166 52,188" fill="#7D1426" />
      {/* Plane 3: Descending right counter-beam */}
      <polygon points="114,4 224,212 161,164 149,144 114,72" fill="#630E1D" />
    </svg>
  );
}

/**
 * Vector lockup for crisp display inside Safe Zone (Scene 3) and Mark Card 02 (Scene 2),
 * adapting cleanly to light or dark surfaces without low-res PNG edge artifacts.
 */
export function AlfaAcademicLockup({
  tone = 'dark-on-light',
  className = '',
}: {
  tone?: 'dark-on-light' | 'light-on-dark';
  className?: string;
}) {
  const ink = tone === 'light-on-dark' ? '#F5F1EA' : '#141312';
  const muted = tone === 'light-on-dark' ? 'rgba(245,241,234,0.68)' : 'rgba(20,19,18,0.64)';

  return (
    <div className={`inline-flex items-center gap-5 sm:gap-7 select-none ${className}`}>
      <AlfaDeltaMark variant="faceted" className="h-16 w-auto sm:h-24 shrink-0" />
      <div className="text-left leading-none">
        <div
          className="font-serif tracking-[0.04em] font-normal"
          style={{ color: '#9E1B32', fontSize: 'clamp(30px, 4.2vw, 54px)', lineHeight: 0.92 }}
        >
          ALFA
        </div>
        <div
          className="font-serif tracking-[0.12em] uppercase mt-1"
          style={{ color: ink, fontSize: 'clamp(11px, 1.35vw, 17px)', lineHeight: 1.15 }}
        >
          UNIVERSITY
        </div>
        <div
          className="flex items-center gap-2 font-serif tracking-[0.14em] uppercase mt-0.5"
          style={{ color: ink, fontSize: 'clamp(10px, 1.2vw, 15px)', lineHeight: 1.15 }}
        >
          <span className="h-px w-4 sm:w-6 shrink-0" style={{ backgroundColor: muted }} />
          <span>COLLEGE</span>
          <span className="h-px w-4 sm:w-6 shrink-0" style={{ backgroundColor: muted }} />
        </div>
        <div
          className="font-mono uppercase tracking-[0.14em] mt-2"
          style={{ color: muted, fontSize: '9px' }}
        >
          DKU047(B) · EST. 1998
        </div>
      </div>
    </div>
  );
}
