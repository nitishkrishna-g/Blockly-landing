'use client';

import React from 'react';
import Reveal from './Reveal';

export default function FeaturesGrid() {
  return (
    <section className="features-section" id="features">
        <Reveal direction="down">
          <div className="section-header">
            <h2 className="section-title">Why Build With <span className="highlight">Blocks?</span></h2>
            <p className="section-subtitle">Stop fighting the compiler. Start mastering the logic.</p>
          </div>
        </Reveal>
        
        <div className="features-grid">
          {/* Feature 1 */}
          <Reveal delay={0.1} direction="left">
            <div className="clay-card">
              <div className="icon-wrapper">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19.439 7.85c-.049.322.059.648.289.878l1.568 1.568c.47.47.706 1.087.706 1.704s-.235 1.233-.706 1.704l-1.611 1.611a.98.98 0 0 1-.837.276c-.47-.07-.802-.16-1.224-.16-1.561 0-2.828 1.268-2.828 2.828 0 .422.09.754.16 1.224.043.284-.047.568-.246.772l-1.637 1.637c-.47.47-1.086.705-1.703.705s-1.233-.235-1.704-.705l-1.511-1.511a.971.971 0 0 0-.923-.25c-.452.104-.844.204-1.325.204-1.561 0-2.828-1.268-2.828-2.828 0-.481-.1-1.05-.204-1.503a.978.978 0 0 1 .288-.952l1.568-1.568c.47-.47.706-1.087.706-1.704s-.235-1.233-.706-1.704L3.435 8.169a.978.978 0 0 1-.274-.836c.068-.471.159-.803.159-1.225 0-1.561 1.267-2.828 2.828-2.828.422 0 .754-.091 1.224-.159a.979.979 0 0 1 .837.274l1.611 1.611c.47.47 1.086.705 1.703.705s1.233-.235 1.704-.705l1.511-1.511a.971.971 0 0 1 .923-.25c.451-.104.843-.204 1.325-.204 1.561 0 2.828 1.268 2.828 2.828 0 .481.1 1.05.204 1.503z"/>
                </svg>
              </div>
              <h3 className="card-title">Focus on Logic</h3>
              <p className="card-desc">No more missing semicolons or syntax errors. Snap logical units together and watch your algorithms come to life instantly.</p>
            </div>
          </Reveal>

          {/* Feature 2 */}
          <Reveal delay={0.25} direction="up">
            <div className="clay-card">
              <div className="icon-wrapper">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
                </svg>
              </div>
              <h3 className="card-title">Visual Structures</h3>
              <p className="card-desc">Stop staring at abstract pointers. See Linked Lists, Trees, and Graphs explicitly mapped out as visual, tangible structures.</p>
            </div>
          </Reveal>

          {/* Feature 3 */}
          <Reveal delay={0.4} direction="right">
            <div className="clay-card">
              <div className="icon-wrapper">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                </svg>
              </div>
              <h3 className="card-title">Instant Feedback</h3>
              <p className="card-desc">Hit run and get real-time compiler outputs. Blocks flash in sequence across 100+ test cases to help you debug logic errors easily.</p>
            </div>
          </Reveal>

        </div>
      </section>
  );
}
