'use client';

import { useLayoutEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import SlashDivider from '@/components/SlashDivider';
import './About.css';

export default function AboutPage() {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);
  const creators = [
    { name: "John Doe", role: "Co-Founder & Lead Engineer", bio: "Former principal engineer obsessed with algorithmic visualization and preventing syntax errors before they compile." },
    { name: "Jane Smith", role: "Co-Founder & UI Designer", bio: "The mastermind behind the claymorphic aesthetic. Dedicated to making complex computer science workflows feel physically tactile." },
    { name: "Alex Chen", role: "Head of Community", bio: "Building the open-source block ecosystem and rallying the beta testing community to rewrite the rules of coding." }
  ];

  return (
    <main className="about-page">
      <Navbar />

      <section className="about-hero">
        <div className="hero-content">
          <h1 className="about-title">Democratizing <span className="highlight">Logic</span></h1>
          <p className="about-subtitle">We believe algorithmic problem-solving shouldn&apos;t be gated by memorizing semicolons. Meet the minds building the future of visual coding.</p>
        </div>
      </section>

      <SlashDivider direction="up" zIndex={2}>
        <section className="creators-section">
          <Reveal direction="scale">
            <h2 className="section-title">Meet the <span className="highlight">Creators</span></h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="section-subtitle">The team breaking the barriers of traditional coding syntax.</p>
          </Reveal>

          <div className="creators-grid">
            {creators.map((creator, i) => (
              <Reveal key={i} delay={0.2 + 0.1 * i}>
                <div className="creator-card clay-card">
                  <div className="avatar-placeholder">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                  </div>
                  <h3 className="creator-name">{creator.name}</h3>
                  <p className="creator-role">{creator.role}</p>
                  <p className="creator-bio">{creator.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </SlashDivider>

      <SlashDivider direction="down" zIndex={2}>
        <section className="about-mission">
          <div className="mission-container">
            <Reveal direction="left">
              <div className="mission-text">
                <h2 className="section-title">Our <span className="highlight">Mission</span></h2>
                <p>Syntax errors kill momentum. We built Blockly because algorithmic problem-solving shouldn&apos;t be gated by memorizing semicolons.</p>
                <p>Our visual engine lets you focus 100% on the theoretical computer science, snapping logic together instantly without ever fighting a compiler.</p>
              </div>
            </Reveal>
            <Reveal direction="right" delay={0.2}>
              <div className="mission-visual clay-card">
                <div className="visual-split">
                  <div className="code-bad">
                    <code>if (x &gt; 5) {'{'}</code>
                    <span className="error">SyntaxError: Expected &apos;&rbrace;&apos;</span>
                  </div>
                  <div className="arrow">➔</div>
                  <div className="block-good">
                    <div className="v-block green-block">If <span>x &gt; 5</span></div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </SlashDivider>

      <SlashDivider direction="up" zIndex={2}>
        <section className="core-values-section">
          <Reveal direction="scale">
            <div className="section-header center">
              <h2 className="section-title">Core <span className="highlight">Values</span></h2>
              <p className="section-subtitle">The DNA driving our visual engine.</p>
            </div>
          </Reveal>
          <div className="values-grid">
            {[
              { icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/><path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M19.938 10.5a4 4 0 0 1 .585.396"/><path d="M6 16a4 4 0 0 1-1.299-.44"/><path d="M19.299 15.56A4 4 0 0 1 18 16"/></svg>, title: "Logic First", desc: "Brains over brackets. Focus on the algorithm, not the syntax." },
              { icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>, title: "Visual Excellence", desc: "Design matters. We build tools that are mathematically beautiful." },
              { icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>, title: "Zero Friction", desc: "Instant execution with absolutely zero compile time or delays." },
              { icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>, title: "Community", desc: "Open workflows built to empower educators and developers." },
            ].map((value, i) => (
              <Reveal key={i} delay={0.15 + 0.1 * i}>
                <div className="value-card clay-card">
                  <div className="value-icon">{value.icon}</div>
                  <h3>{value.title}</h3>
                  <p>{value.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </SlashDivider>

      <Footer hideCTA={true} noSlash={true} />
    </main>
  );
}
