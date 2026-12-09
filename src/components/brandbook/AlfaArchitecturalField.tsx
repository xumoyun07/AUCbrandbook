import { useEffect, useRef } from 'react';

interface AlfaArchitecturalFieldProps {
  className?: string;
  polarity?: 'dark' | 'light';
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

/**
 * Interactive High-DPI Canvas 2D Architectural Field.
 * Renders a subtly rotating, pointer-reactive 3D-projected faceted ALFA Delta prism
 * suspended within an architectural drafting meridian grid (USJ 1 Subang Jaya coordinates).
 * Uses pure compositor-friendly 2D projection (zero WebGL driver stalls) and gracefully
 * snaps to a crisp static architectural plate under `prefers-reduced-motion`.
 */
export function AlfaArchitecturalField({
  className = '',
  polarity = 'dark',
}: AlfaArchitecturalFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let isVisible = true;

    const pointer = {
      tx: 0,
      ty: 0,
      x: 0,
      y: 0,
    };

    // Architectural faceted Delta (A-prism) vertices in normalized 3D space
    const vertices: Vec3[] = [
      { x: 0, y: -1.18, z: 0 },       // 0: apex
      { x: -1.04, y: 0.92, z: 0.34 }, // 1: front-left base
      { x: 1.04, y: 0.92, z: 0.34 },  // 2: front-right base
      { x: 0, y: 0.42, z: -0.92 },    // 3: rear spine
      { x: 0, y: 0.08, z: 0.56 },     // 4: inner apex facet
      { x: -0.52, y: 0.92, z: 0.34 }, // 5: inner left arch foot
      { x: 0.52, y: 0.92, z: 0.34 },  // 6: inner right arch foot
      { x: -0.44, y: -0.14, z: 0.14 },// 7: left mid rib
      { x: 0.44, y: -0.14, z: 0.14 }, // 8: right mid rib
    ];

    const primaryEdges: Array<[number, number, boolean]> = [
      [0, 1, true],
      [0, 2, true],
      [0, 3, false],
      [1, 3, false],
      [2, 3, false],
      [1, 5, true],
      [2, 6, true],
      [4, 5, true],
      [4, 6, true],
      [0, 4, true],
      [7, 8, false],
      [3, 4, false],
    ];

    // Secondary floating drafting survey nodes
    const surveyNodes: Vec3[] = Array.from({ length: 18 }, (_, i) => {
      const angle = (i / 18) * Math.PI * 2;
      const radius = 1.55 + (i % 3) * 0.42;
      return {
        x: Math.cos(angle) * radius,
        y: Math.sin(angle * 0.7) * 0.85,
        z: Math.sin(angle) * radius * 0.65,
      };
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const project = (
      v: Vec3,
      rotY: number,
      rotX: number,
      cx: number,
      cy: number,
      scale: number
    ) => {
      // Rotate Y
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = v.x * cosY - v.z * sinY;
      const z1 = v.x * sinY + v.z * cosY;

      // Rotate X
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = v.y * cosX - z1 * sinX;
      const z2 = v.y * sinX + z1 * cosX;

      const fov = 3.8;
      const perspective = fov / (fov + z2 + 1.15);
      return {
        x: cx + x1 * scale * perspective,
        y: cy + y2 * scale * perspective,
        z: z2,
      };
    };

    const drawFrame = (timeMs: number) => {
      ctx.clearRect(0, 0, width, height);

      const isDark = polarity === 'dark';
      const gridColor = isDark ? 'rgba(245, 241, 234, 0.055)' : 'rgba(20, 19, 18, 0.055)';
      const lineMuted = isDark ? 'rgba(245, 241, 234, 0.14)' : 'rgba(20, 19, 18, 0.14)';
      const crimsonStroke = isDark ? 'rgba(217, 56, 84, 0.52)' : 'rgba(158, 27, 50, 0.45)';
      const crimsonFill = isDark ? 'rgba(158, 27, 50, 0.14)' : 'rgba(158, 27, 50, 0.08)';
      const nodeColor = isDark ? 'rgba(245, 241, 234, 0.36)' : 'rgba(20, 19, 18, 0.32)';

      // Smooth spring-damped pointer interpolation
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      // Architectural Meridian Grid with subtle pointer parallax
      const cols = width < 768 ? 6 : 12;
      const rows = width < 768 ? 5 : 7;
      const cellW = width / cols;
      const cellH = height / rows;
      const pxShift = pointer.x * 12;
      const pyShift = pointer.y * 10;

      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let c = 1; c < cols; c++) {
        const x = Math.round(c * cellW + pxShift * 0.25) + 0.5;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let r = 1; r < rows; r++) {
        const y = Math.round(r * cellH + pyShift * 0.25) + 0.5;
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Anchor circular Delta prism statically in place (zero scroll drift)
      // Positioned at 46% on desktop so it sits cleanly inside Act II's left half (56% wide)
      // while remaining balanced across Act I, Act IV, and the Dispatches band.
      const cx = width >= 960 ? width * 0.46 + pointer.x * 10 : width * 0.5;
      const cy = height * 0.5 + pointer.y * 8;
      const scale = Math.min(width, height) * (width >= 960 ? 0.31 : 0.28);

      const t = reducedMotion ? 0.42 : timeMs * 0.00024;
      const rotY = t + pointer.x * 0.32;
      const rotX = -0.18 + pointer.y * 0.2 + Math.sin(t * 0.8) * 0.05;

      // Subtle architectural compass rings
      ctx.strokeStyle = lineMuted;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 1.18, 0, Math.PI * 2);
      ctx.stroke();

      ctx.setLineDash([3, 7]);
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 1.48, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Project survey nodes and subtle construction chords
      const projectedNodes = surveyNodes.map((n) => project(n, rotY * 0.65, rotX * 0.6, cx, cy, scale));
      ctx.fillStyle = nodeColor;
      for (let i = 0; i < projectedNodes.length; i++) {
        const p = projectedNodes[i];
        ctx.fillRect(p.x - 1.5, p.y - 1.5, 3, 3);
      }

      // Project ALFA faceted Delta prism
      const pts = vertices.map((v) => project(v, rotY, rotX, cx, cy, scale));

      // Fill translucent architectural facets
      ctx.fillStyle = crimsonFill;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      ctx.lineTo(pts[1].x, pts[1].y);
      ctx.lineTo(pts[5].x, pts[5].y);
      ctx.lineTo(pts[4].x, pts[4].y);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      ctx.lineTo(pts[2].x, pts[2].y);
      ctx.lineTo(pts[6].x, pts[6].y);
      ctx.lineTo(pts[4].x, pts[4].y);
      ctx.closePath();
      ctx.fill();

      // Draw structural edges
      for (const [a, b, isCrimson] of primaryEdges) {
        ctx.strokeStyle = isCrimson ? crimsonStroke : lineMuted;
        ctx.lineWidth = isCrimson ? 1.35 : 0.9;
        ctx.beginPath();
        ctx.moveTo(pts[a].x, pts[a].y);
        ctx.lineTo(pts[b].x, pts[b].y);
        ctx.stroke();
      }

      // Precision drafting crosshairs at apex & base corners
      ctx.fillStyle = isDark ? '#F06A7E' : '#9E1B32';
      for (const idx of [0, 1, 2, 4]) {
        const p = pts[idx];
        ctx.fillRect(p.x - 2.5, p.y - 2.5, 5, 5);
      }
    };

    let lastDraw = 0;
    const tick = (now: number) => {
      if (isVisible && now - lastDraw >= 32) {
        lastDraw = now;
        drawFrame(now);
      }
      if (!reducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      pointer.tx = Math.max(-1, Math.min(1, nx));
      pointer.ty = Math.max(-1, Math.min(1, ny));
    };

    const onVisibilityChange = () => {
      isVisible = !document.hidden;
    };

    resize();
    drawFrame(0);
    if (!reducedMotion) {
      rafId = requestAnimationFrame(tick);
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', resize);
    };
  }, [polarity]);

  return (
    <canvas
      ref={canvasRef}
      className={`alfa-arch-canvas ${className}`}
      aria-hidden="true"
    />
  );
}
