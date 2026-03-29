"use client";

import React, { useEffect, useRef, useState } from 'react';
import './Reveal.css';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}

export default function Reveal({ children, delay = 0, className = "", style = {} }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const isVisibleRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || isVisibleRef.current) return;

    let observer: IntersectionObserver | null = null;
    let intervalId: ReturnType<typeof setInterval> | null = null;

    const cleanup = () => {
      if (observer) { observer.disconnect(); observer = null; }
      window.removeEventListener('scroll', handleScroll);
      if (intervalId) { clearInterval(intervalId); intervalId = null; }
    };

    const reveal = () => {
      if (isVisibleRef.current) return;
      isVisibleRef.current = true;
      setIsVisible(true);
      cleanup();
    };

    const checkVisibility = () => {
      if (isVisibleRef.current || !el) return;
      const rect = el.getBoundingClientRect();
      // Element is in or above the viewport (scrolled past counts too)
      if (rect.top < window.innerHeight + 50) {
        reveal();
      }
    };

    // 1. IntersectionObserver (primary)
    observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) reveal(); },
      { threshold: 0.05, rootMargin: "0px 0px 50px 0px" }
    );
    observer.observe(el);

    // 2. Scroll listener (secondary)
    const handleScroll = () => {
      if (!isVisibleRef.current) checkVisibility();
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // 3. Persistent interval (nuclear fallback - catches BFcache, scroll restoration, etc.)
    intervalId = setInterval(checkVisibility, 250);

    // 4. Immediate check
    checkVisibility();

    return cleanup;
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      ref={ref}
      className={`reveal-wrapper ${isVisible ? "reveal-visible" : "reveal-hidden"} ${className}`}
      style={{ transitionDelay: `${delay}s`, ...style }}
    >
      {children}
    </div>
  );
}
