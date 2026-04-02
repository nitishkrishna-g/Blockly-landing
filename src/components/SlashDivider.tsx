"use client";

import React from 'react';
import './SlashDivider.css';

interface SlashDividerProps {
  /** "up" = left-high right-low, "down" = left-low right-high */
  direction: 'up' | 'down';
  /** Background color of the inner section. Defaults to --bg-color */
  innerBg?: string;
  /** z-index for the wrapper. Defaults to 2 */
  zIndex?: number;
  children: React.ReactNode;
}

export default function SlashDivider({
  direction,
  innerBg,
  zIndex = 2,
  children,
}: SlashDividerProps) {
  const wrapperClass = direction === 'up' ? 'slash-wrapper-up' : 'slash-wrapper-down';
  const innerClass = direction === 'up' ? 'slash-inner-up' : 'slash-inner-down';

  return (
    <div className={wrapperClass} style={{ zIndex }}>
      <div
        className={innerClass}
        style={innerBg ? { backgroundColor: innerBg } : undefined}
      >
        {children}
      </div>
    </div>
  );
}
