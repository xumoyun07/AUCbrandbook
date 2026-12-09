import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type LenisRef, ReactLenis, useLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

function ScrollTriggerSync() {
  useLenis(ScrollTrigger.update);
  return null;
}

function NavigationAndOverlaySync({
  routeKey,
  overlayOpen,
}: {
  routeKey: string;
  overlayOpen: boolean;
}) {
  const lenis = useLenis();
  const prevRouteRef = useRef(routeKey);

  useEffect(() => {
    if (!lenis) return;
    if (overlayOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [lenis, overlayOpen]);

  useEffect(() => {
    if (prevRouteRef.current === routeKey) return;
    prevRouteRef.current = routeKey;
    lenis?.reset();
    window.scrollTo(0, 0);
    const id = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(id);
  }, [lenis, routeKey]);

  useEffect(() => {
    const onPopState = () => {
      lenis?.reset();
      window.requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [lenis]);

  return null;
}

/**
 * Single authoritative frame loop for public brandbook spreads:
 * - autoRaf: false on ReactLenis so GSAP's ticker is the sole driver (zero double-advance jitter)
 * - gsap.ticker.lagSmoothing(0) so scrubbed timelines never drift behind wheel inertia
 * - resets inertia cleanly on client-side chapter switches and pauses behind full-screen overlays
 */
export function BrandbookLenisProvider({
  routeKey,
  overlayOpen = false,
  children,
}: {
  routeKey: string;
  overlayOpen?: boolean;
  children: React.ReactNode;
}) {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(update);
    };
  }, []);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        autoRaf: false,
        lerp: 0.088,
        smoothWheel: true,
        anchors: true,
        stopInertiaOnNavigate: true,
        respectReducedMotion: true,
      }}
    >
      <ScrollTriggerSync />
      <NavigationAndOverlaySync routeKey={routeKey} overlayOpen={overlayOpen} />
      {children}
    </ReactLenis>
  );
}
