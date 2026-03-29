'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import './ComparisonSlider.css';
import Reveal from './Reveal';

export default function ComparisonSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, position)));
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isDragging) handleMove(e.clientX);
  }, [isDragging, handleMove]);

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (isDragging) handleMove(e.touches[0].clientX);
  }, [isDragging, handleMove]);

  const handleMouseUp = useCallback(() => setIsDragging(false), []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    } else {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove]);

  return (
    <div className="comparison-section-wrapper">
      <section className="comparison-section" id="comparison">
        <div className="section-header">
          <h2 className="section-title">The <span className="highlight">Difference</span> is Visual</h2>
          <p className="section-subtitle">Slide to see how visual blocks simplify complex syntax.</p>
        </div>

        <div className="comparison-content-row">
          <Reveal delay={0} style={{ width: '100%', maxWidth: '650px', flexShrink: 0 }}>
            <div className="slider-container" ref={containerRef}>
            <div className="panels-wrapper">
            {/* BOTTOM PANEL: Traditional Code */}
            <div className="panel traditional-code-panel">
              <div className="code-editor-mock">
                <div className="editor-header">
                  <div className="hero-dots"><span className="red"></span><span className="yellow"></span><span className="green"></span></div>
                  <div className="editor-tab">sumFile.cpp</div>
                </div>
                <pre className="code-content">
                  <code>
                    <span className="keyword">#include</span> &lt;iostream&gt;{'\n'}
                    <span className="keyword">using namespace</span> std;{'\n\n'}
                    <span className="keyword">int</span> <span className="function">main</span>() {'{\n'}
                    {'  '}<span className="keyword">int</span> a, b;{'\n'}
                    {'  '}cout &lt;&lt; <span className="string">"enter value of a"</span>;{'\n'}
                    {'  '}cin &gt;&gt; a;{'\n'}
                    {'  '}cout &lt;&lt; <span className="string">"enter value of b"</span>;{'\n'}
                    {'  '}cin &gt;&gt; b;{'\n'}
                    {'  '}cout &lt;&lt; a + b <span className="error-msg">Error: expected ';'</span>{'\n'}
                    {'}'}
                  </code>
                </pre>
              </div>
              <div className="panel-label">Traditional Code</div>
            </div>

            {/* TOP PANEL: Blockly visual representation */}
            <div 
              className="panel blockly-panel" 
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <div className="blockly-workspace">
                {/* Row 1 */}
                <div className="blocky-row">
                  <div className="v-block purple-block">
                    <span>set</span>
                    <div className="dropdown">a &#9662;</div>
                    <span>to</span>
                    <div className="v-block green-block nested">
                      <span>prompt for</span>
                      <div className="dropdown">number &#9662;</div>
                      <span>with message</span>
                      <div className="text-input">" enter value of a "</div>
                    </div>
                  </div>
                </div>

                {/* Row 2 */}
                <div className="blocky-row connected">
                  <div className="v-block purple-block">
                    <span>set</span>
                    <div className="dropdown">b &#9662;</div>
                    <span>to</span>
                    <div className="v-block green-block nested">
                      <span>prompt for</span>
                      <div className="dropdown">number &#9662;</div>
                      <span>with message</span>
                      <div className="text-input">" enter value of b "</div>
                    </div>
                  </div>
                </div>

                {/* Row 3 */}
                <div className="blocky-row connected">
                  <div className="v-block green-block main">
                    <span>print</span>
                    <div className="v-block purple-block nested-math">
                      <div className="dropdown">a &#9662;</div>
                      <div className="dropdown op">+ &#9662;</div>
                      <div className="dropdown">b &#9662;</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="panel-label right-label">Blockly Logic</div>
            </div>

            {/* SLIDER LINE (Inside wrapper so it gets clipped by border-radius) */}
            <div className="slider-line" style={{ left: `${sliderPosition}%` }}></div>
          </div>

          {/* SLIDER HANDLE BUTTON (Outside wrapper so it can bleed out) */}
          <div 
            className="slider-handle" 
            style={{ left: `${sliderPosition}%` }}
            onMouseDown={() => setIsDragging(true)}
            onTouchStart={() => setIsDragging(true)}
          >
            <div className="slider-button">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </div>
            </div>
            </div>
          </Reveal>

          <Reveal delay={0.2} style={{ flex: 1, display: 'flex' }}>
            <div className="comparison-text-content">
            <h3 className="side-title">Ditch the <span className="highlight">Boilerplate</span></h3>
            <p className="side-desc">
              Why waste time debugging typos? Our blocks ensure perfect algorithmic flow every time.
            </p>
            <ul className="benefits-list">
              <li>
                <div className="icon-wrapper check">✓</div>
                <div className="benefit-details">
                  <strong>Zero Syntax Errors</strong>
                  <p>Interlocking shapes physically prevent you from compiling invalid statements.</p>
                </div>
              </li>
              <li>
                <div className="icon-wrapper flow">⚡</div>
                <div className="benefit-details">
                  <strong>Visual Logic</strong>
                  <p>Understand complex flows instantly through standard color-coded logic categories.</p>
                </div>
              </li>
              <li>
                <div className="icon-wrapper time">⏱️</div>
                <div className="benefit-details">
                  <strong>Focus on Algorithms</strong>
                  <p>Spend 100% of your time solving the actual problem instead of tracking syntax bugs.</p>
                </div>
              </li>
            </ul>
          </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
