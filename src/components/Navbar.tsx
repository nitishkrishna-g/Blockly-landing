import React from 'react';
import Link from 'next/link';
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="glass-navbar">
      <div className="navbar-container">
        
        <Link href="/" className="navbar-brand" style={{ textDecoration: 'none' }}>
          <div className="nav-logo-icon"></div>
          <span className="nav-brand-text">Blockly</span>
        </Link>

        <ul className="navbar-links">
          <li><Link href="/#features">Features</Link></li>
          <li><Link href="/#comparison">Compare</Link></li>
          <li><Link href="/#how-it-works">How It Works</Link></li>
        </ul>

        <div className="navbar-actions">
          <button className="nav-btn-login">Log In</button>
          <button className="nav-btn-cta">Join Beta</button>
        </div>

      </div>
    </nav>
  );
}
