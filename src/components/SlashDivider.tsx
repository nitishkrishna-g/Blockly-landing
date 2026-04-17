"use client";

import React, { useRef, useLayoutEffect, useEffect, useState } from 'react';
import './SlashDivider.css';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface SlashDividerProps {
  direction: 'up' | 'down';
  innerBg?: string;
  zIndex?: number;
  children: React.ReactNode;
}

export default function SlashDivider({ direction, innerBg, zIndex = 2, children }: SlashDividerProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  // animCls is applied only to the green edge — content is never touched
  const [animCls, setAnimCls] = useState('');

  useIsomorphicLayoutEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();

    if (rect.top < window.innerHeight + 50) {
      // First slash (visible on load) — hide then sweep in after hero settles
      setAnimCls('slash-hidden');
      const timer = setTimeout(() => setAnimCls('slash-animating'), 500);
      return () => clearTimeout(timer);
    }

    // Below fold — hide green edge and wait for scroll entry
    setAnimCls('slash-hidden');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimCls('slash-animating');
          observer.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px 50px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapperRef} className={`slash-wrapper-${direction}`} style={{ zIndex }}>
      {/* Only the green edge animates — content is never hidden */}
      <div className={`slash-green-${direction}${animCls ? ' ' + animCls : ''}`} />
      <div
        className={`slash-inner-${direction}`}
        style={innerBg ? { backgroundColor: innerBg } : undefined}
      >
        {children}
      </div>
    </div>
  );
}
