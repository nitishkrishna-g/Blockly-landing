import React from 'react';

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <video className="hero-video" autoPlay loop muted playsInline>
        <source src="/hero-video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      <div className="hero-content-wrapper">
        <div className="hero-content">
          <div className="text-glow-backdrop"></div>
          <h1 className="hero-title">
            Crack the Logic.<br/>
            Build with <span className="highlight">Blocks.</span>
          </h1>
          <p className="hero-subtitle">
            The ultimate platform to master problem-solving. No syntax errors, just pure logic. Snap blocks together like LeetCode meets Lego.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary">Start Solving Now</button>
            <button className="btn btn-secondary">Platform Demo</button>
          </div>
        </div>
      </div>
    </section>
  );
}
