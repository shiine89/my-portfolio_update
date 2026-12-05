'use client';

import { useEffect } from 'react';

export default function TiltEffect() {
  useEffect(() => {
    if (
      !matchMedia('(hover: hover) and (pointer: fine)').matches ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    let cur: HTMLElement | null = null;
    const reset = (el: HTMLElement) => {
      el.style.transition = '';
      el.style.transform = '';
    };
    const move = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest?.('article.group') as HTMLElement | null;
      if (cur && cur !== el) {
        reset(cur);
        cur = null;
      }
      if (!el) return;
      cur = el;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transition = 'transform 120ms ease-out';
      el.style.transform = `perspective(900px) translateY(-6px) rotateX(${-py * 7}deg) rotateY(${px * 9}deg)`;
    };
    const leave = () => {
      if (cur) reset(cur);
      cur = null;
    };
    document.addEventListener('pointermove', move);
    document.documentElement.addEventListener('mouseleave', leave);
    return () => {
      document.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('mouseleave', leave);
    };
  }, []);
  return null;
}
