"use client";

import React, { useEffect, useRef, useState } from 'react';
import './Reveal.css';

type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'scale' | 'none';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: RevealDirection;
  duration?: number;
  className?: string;
  style?: React.CSSProperties;
}

export default function Reveal({
  children,
  delay = 0,
  direction = 'up',
  duration,
  className = "",
  style = {},
}: RevealProps) {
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

  // BFCache handler
  useEffect(() => {
    const handlePageShow = (e: PageTransitionEvent) => {
      if (e.persisted) {
        const el = ref.current;
        if (!el) return;

        if (isVisibleRef.current) {
          setIsVisible(true);
          return;
        }

        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 50) {
          el.style.transition = 'none';
          isVisibleRef.current = true;
          setIsVisible(true);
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

  const hiddenClass = `reveal-hidden-${direction}`;
  const durationStyle = duration ? { transitionDuration: `${duration}s` } : {};

  return (
    <div
      ref={ref}
      className={`reveal-wrapper ${isVisible ? "reveal-visible" : hiddenClass} ${className}`}
      style={{ transitionDelay: `${delay}s`, ...durationStyle, ...style }}
    >
      {children}
    </div>
  );
}
