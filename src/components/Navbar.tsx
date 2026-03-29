import React from 'react';
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="glass-navbar">
      <div className="navbar-container">
        
        <a href="/" className="navbar-brand" style={{ textDecoration: 'none' }}>
          <div className="nav-logo-icon"></div>
          <span className="nav-brand-text">Blockly</span>
        </a>

        <ul className="navbar-links">
          <li><a href="/#features">Features</a></li>
          <li><a href="/#comparison">Compare</a></li>
          <li><a href="/#how-it-works">How It Works</a></li>
        </ul>

        <div className="navbar-actions">
          <button className="nav-btn-login">Log In</button>
          <button className="nav-btn-cta">Join Beta</button>
        </div>

      </div>
    </nav>
  );
}
