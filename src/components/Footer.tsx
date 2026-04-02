import React from 'react';
import Link from 'next/link';
import './Footer.css';
import SlashDivider from './SlashDivider';

interface FooterProps {
  hideCTA?: boolean;
  noSlash?: boolean;
}

export default function Footer({ hideCTA = false, noSlash = false }: FooterProps) {
  return (
    <div className="footer-global-container" style={{ position: 'relative' }}>
      
      {!hideCTA && (
        <React.Fragment>
          {/* Absolute 3D Floating Cards Layer - placed outside clipping path so they can bleed over the slash */}
          <div className="cta-visual-layer">
            <div className="stack-card bg-third">
              <div className="mock-window-header"><span/><span/><span/></div>
              <div className="mock-code-line"></div><div className="mock-code-line short"></div>
            </div>
            <div className="stack-card bg-second">
              <div className="mock-window-header"><span/><span/><span/></div>
              <div className="mock-code-line"></div><div className="mock-code-line mid"></div>
            </div>
            <div className="stack-card bg-front">
              <div className="mock-window-header"><span/><span/><span/></div>
              <div className="mock-blockly-row"></div>
              <div className="mock-blockly-row indent"></div>
            </div>
          </div>
        </React.Fragment>
      )}

      {noSlash ? (
        <footer className="site-footer-flat">
          {!hideCTA && (
            <div className="cta-container" style={{ alignItems: 'flex-end', paddingBottom: '2rem' }}>
              <div className="cta-text-content">
                <h2 className="cta-title">Ready to <span className="highlight">Rewrite</span> the Rules?</h2>
                <p className="cta-desc">Stop fighting broken syntax. Join the beta and start building actual computer science algorithms visually today.</p>
                <div className="cta-actions" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                  <button className="clay-button cta-button">Join the Beta</button>
                </div>
              </div>
              <div className="cta-right-actions" style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                <Link href="/about" className="creators-link-button" style={{ marginTop: '20px' }}>Meet the Creators <span>➔</span></Link>
              </div>
            </div>
          )}

          {!hideCTA && <div className="footer-divider"></div>}

          {/* Footer Links Grid */}
          <div className="footer-content">
            <div className="footer-brand">
              <div className="logo-mock"><span></span> Blockly</div>
              <p className="brand-desc">The visual algorithmic problem-solving platform.</p>
            </div>
            
            <div className="footer-links-group">
              <h4>Product</h4>
              <ul>
                <li><a href="#">Algorithms</a></li>
                <li><a href="#">Data Structures</a></li>
                <li><a href="#">Visual IDE</a></li>
                <li><a href="#">Pricing</a></li>
              </ul>
            </div>

            <div className="footer-links-group">
              <h4>Resources</h4>
              <ul>
                <li><a href="#">Documentation</a></li>
                <li><a href="#">Community Forum</a></li>
                <li><a href="#">CS Blog</a></li>
                <li><a href="#">Tutorials</a></li>
              </ul>
            </div>

            <div className="footer-links-group">
              <h4>Company</h4>
              <ul>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Service</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Blockly Platform. All rights reserved.</p>
          </div>
        </footer>
      ) : (
        <SlashDivider direction="down" innerBg="#020305" zIndex={4}>
          <footer className="site-footer">
            {!hideCTA && (
              <div className="cta-container" style={{ alignItems: 'flex-end', paddingBottom: '2rem' }}>
                <div className="cta-text-content">
                  <h2 className="cta-title">Ready to <span className="highlight">Rewrite</span> the Rules?</h2>
                  <p className="cta-desc">Stop fighting broken syntax. Join the beta and start building actual computer science algorithms visually today.</p>
                  <div className="cta-actions" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <button className="clay-button cta-button">Join the Beta</button>
                  </div>
                </div>
                <div className="cta-right-actions" style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                  <Link href="/about" className="creators-link-button" style={{ marginTop: '20px' }}>Meet the Creators <span>➔</span></Link>
                </div>
              </div>
            )}

            {!hideCTA && <div className="footer-divider"></div>}

            {/* Footer Links Grid */}
            <div className="footer-content">
              <div className="footer-brand">
                <div className="logo-mock"><span></span> Blockly</div>
                <p className="brand-desc">The visual algorithmic problem-solving platform.</p>
              </div>
              
              <div className="footer-links-group">
                <h4>Product</h4>
                <ul>
                  <li><a href="#">Algorithms</a></li>
                  <li><a href="#">Data Structures</a></li>
                  <li><a href="#">Visual IDE</a></li>
                  <li><a href="#">Pricing</a></li>
                </ul>
              </div>

              <div className="footer-links-group">
                <h4>Resources</h4>
                <ul>
                  <li><a href="#">Documentation</a></li>
                  <li><a href="#">Community Forum</a></li>
                  <li><a href="#">CS Blog</a></li>
                  <li><a href="#">Tutorials</a></li>
                </ul>
              </div>

              <div className="footer-links-group">
                <h4>Company</h4>
                <ul>
                  <li><a href="#">About Us</a></li>
                  <li><a href="#">Careers</a></li>
                  <li><a href="#">Privacy Policy</a></li>
                  <li><a href="#">Terms of Service</a></li>
                </ul>
              </div>
            </div>

            <div className="footer-bottom">
              <p>&copy; {new Date().getFullYear()} Blockly Platform. All rights reserved.</p>
            </div>
          </footer>
        </SlashDivider>
      )}
    </div>
  );
}
