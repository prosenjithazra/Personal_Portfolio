'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

export default function useLenis() {
  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutExpo
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    // Request Animation Frame
    let reqId: number;
    const update = (time: number) => {
      lenis.raf(time);
      reqId = requestAnimationFrame(update);
    };

    reqId = requestAnimationFrame(update);

    // Cleanup on unmount
    return () => {
      cancelAnimationFrame(reqId);
      lenis.destroy();
    };
  }, []);
}
