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
    if (!el) return;

    // If already revealed (e.g. BFCache restore where state is kept), bail out
    if (isVisibleRef.current) return;

    let observer: IntersectionObserver | null = null;
    let intervalId: ReturnType<typeof setInterval> | null = null;

    const cleanupDetection = () => {
      if (observer) { observer.disconnect(); observer = null; }
      window.removeEventListener('scroll', handleScroll);
      if (intervalId) { clearInterval(intervalId); intervalId = null; }
    };

    const reveal = () => {
      if (isVisibleRef.current) return;
      isVisibleRef.current = true;
      setIsVisible(true);
      cleanupDetection();
    };

    const checkVisibility = () => {
      if (isVisibleRef.current || !el) return;
      const rect = el.getBoundingClientRect();
      // Element is in or above the viewport (scrolled past also counts)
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

    // 3. Persistent interval (fallback for edge cases)
    intervalId = setInterval(checkVisibility, 250);

    // 4. Immediate check
    checkVisibility();

    return cleanupDetection;
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // BFCache handler: when the browser restores the page from BFCache (back/forward),
  // the JS state is frozen/resumed but the DOM may need re-syncing.
  // This ensures all Reveal elements that should be visible are forced visible.
  useEffect(() => {
    const handlePageShow = (e: PageTransitionEvent) => {
      if (e.persisted) {
        // Page was restored from BFCache — force all in-viewport Reveals visible
        const el = ref.current;
        if (!el) return;

        // If already visible in state, ensure DOM matches
        if (isVisibleRef.current) {
          setIsVisible(true);
          return;
        }

        // Check if element is in viewport and reveal instantly (no animation)
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 50) {
          // Skip transition for instant reveal on BFCache restore
          el.style.transition = 'none';
          isVisibleRef.current = true;
          setIsVisible(true);
          // Re-enable transitions after a frame
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              el.style.transition = '';
            });
          });
        }
      }
    };

    window.addEventListener('pageshow', handlePageShow);
    return () => window.removeEventListener('pageshow', handlePageShow);
  }, []);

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
