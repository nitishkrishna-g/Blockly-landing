'use client';

import React from 'react';
import './HowItWorks.css';
import Reveal from './Reveal';

export default function HowItWorks() {
  const steps = [
    {
      title: "Analyze the Problem",
      description: "Break down constraints and edge cases. Fully grasp the computer science theory before ever touching code."
    },
    {
      title: "Snap the Logic",
      description: "Drag and drop powerful blocks to form conditions and loops. The physical shapes mechanically prevent syntax errors."
    },
    {
      title: "Visualize & Run",
      description: "Execute your algorithm and watch data flow step-by-step through the blocks. Pass the test cases instantly."
    }
  ];

  return (
    <section className="how-it-works-section" id="how-it-works">
        <Reveal direction="scale">
          <div className="section-header">
            <h2 className="section-title">Master Logic in <span className="highlight">3 Steps</span></h2>
            <p className="section-subtitle">From understanding the algorithm to passing the test suite.</p>
          </div>
        </Reveal>

        <div className="timeline-container">
          <div className="timeline-line"></div>
          {steps.map((step, index) => (
              <Reveal
                key={index}
                direction={index % 2 === 0 ? 'left' : 'right'}
                delay={index * 0.2}
              >
                <div className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
                  <div className="timeline-node">
                    <div className="node-inner">{index + 1}</div>
                  </div>
                  <div className="timeline-content clay-card">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </div>
              </Reveal>
          ))}
        </div>
      </section>
  );
}
