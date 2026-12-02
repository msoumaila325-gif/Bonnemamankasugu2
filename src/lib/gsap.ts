'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { Flip } from 'gsap/Flip';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, SplitText, Flip, useGSAP);
  gsap.defaults({ ease: 'power3.out', duration: 0.9 });
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Moment (performance.now) où le rideau de page aura fini de se lever.
 * Les animations d'entrée de page s'en servent pour démarrer pile au bon moment.
 */
let revealAt = 0;
export const setRevealAt = (t: number) => { revealAt = t; };
export const revealDelay = (extra = 0) =>
  Math.max(0, (revealAt - performance.now()) / 1000) + extra;

export { gsap, ScrollTrigger, SplitText, Flip, useGSAP };
