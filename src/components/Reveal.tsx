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

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const checkVisibility = () => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      // If the top of the element has crossed the viewport fold (even if it's completely above it now)
      if (rect.top < window.innerHeight) {
        setIsVisible(true);
      }
    };

    // Standard IntersectionObserver for normal scroll
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    observer.observe(el);

    // Handle BFcache restoration
    const handlePageShow = (e: PageTransitionEvent) => {
      if (e.persisted) {
        checkVisibility();
      }
    };

    // Handle Next.js client-side back navigation
    const handlePopState = () => {
      // Small delay to let the DOM settle after popstate
      setTimeout(checkVisibility, 50);
      setTimeout(checkVisibility, 200);
      setTimeout(checkVisibility, 500);
    };

    // Also check on initial mount in case scroll position is already past this element
    checkVisibility();
    // And after a short delay for scroll restoration
    const t1 = setTimeout(checkVisibility, 100);
    const t2 = setTimeout(checkVisibility, 500);

    window.addEventListener('pageshow', handlePageShow);
    window.addEventListener('popstate', handlePopState);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      observer.unobserve(el);
      window.removeEventListener('pageshow', handlePageShow);
      window.removeEventListener('popstate', handlePopState);
    };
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
