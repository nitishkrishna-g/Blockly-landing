'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import './Navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className={`glass-navbar ${isOpen ? 'expanded' : ''}`}>
      <div className="navbar-container">
        
        <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
          <div className={`hamburger-line ${isOpen ? 'open-1' : ''}`}></div>
          <div className={`hamburger-line ${isOpen ? 'open-2' : ''}`}></div>
          <div className={`hamburger-line ${isOpen ? 'open-3' : ''}`}></div>
        </button>

        <Link href="/" className="navbar-brand" style={{ textDecoration: 'none' }}>
          <div className="nav-logo-icon"></div>
          <span className="nav-brand-text">Blockly</span>
        </Link>

        <div className="desktop-links">
          <ul className="navbar-links">
            <li><Link href="/#features">Features</Link></li>
            <li><Link href="/#comparison">Compare</Link></li>
            <li><Link href="/#how-it-works">How It Works</Link></li>
          </ul>
        </div>

        <div className="navbar-actions">
          <button className="nav-btn-login desktop-only">Log In</button>
          <button className="nav-btn-cta">Join Beta</button>
        </div>

      </div>

      <div className="mobile-menu-content">
        <ul className="mobile-navbar-links">
          <li><Link href="/#features" onClick={() => setIsOpen(false)}>Features</Link></li>
          <li><Link href="/#comparison" onClick={() => setIsOpen(false)}>Compare</Link></li>
          <li><Link href="/#how-it-works" onClick={() => setIsOpen(false)}>How It Works</Link></li>
        </ul>
        <button className="nav-btn-login mobile-only-login">Log In</button>
      </div>
    </nav>
  );
}
