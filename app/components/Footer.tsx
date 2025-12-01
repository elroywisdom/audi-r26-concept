'use client';

import React from 'react';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-content">
        
        {/* TOP ROW: CTA */}
        <div className="cta-container">
          <h2 className="cta-title">JOIN THE GRID.</h2>
          <div className="input-group">
            <span className="cursor">{'>'}</span>
            <input type="email" placeholder="ENTER_EMAIL_ADDRESS" />
            <button className="submit-btn">SUBSCRIBE</button>
          </div>
        </div>

        {/* MIDDLE ROW: LINKS */}
        <div className="links-grid">
          <div className="col">
            <h4>SOCIAL</h4>
            <a href="#">INSTAGRAM</a>
            <a href="#">X / TWITTER</a>
            <a href="#">YOUTUBE</a>
          </div>
          <div className="col">
            <h4>TEAM</h4>
            <a href="#">CAREERS</a>
            <a href="#">AUDI SPORT</a>
            <a href="#">PRESS</a>
          </div>
          <div className="col">
            <h4>LEGAL</h4>
            <a href="#">PRIVACY</a>
            <a href="#">IMPRINT</a>
            <a href="#">COOKIES</a>
          </div>
        </div>

        {/* BOTTOM: GIANT WATERMARK */}
        <div className="watermark">
          <span>AUDI R26</span>
          <span className="copyright">© 2026 AUDI SPORT GMBH</span>
        </div>

        {/* LEGAL DISCLAIMER (ADDED) */}
        <div className="legal-block">
          <p>
            This project is a non-commercial personal portfolio work. It is a conceptual design exercise 
            and is not affiliated with, endorsed by, or sponsored by Audi AG. All trademarks and logos 
            are the property of their respective owners.
          </p>
        </div>

      </div>

      <style jsx>{`
        .footer-section {
          background-color: #050505;
          color: #fff;
          padding: 8rem 4rem 2rem 4rem;
          position: relative;
          overflow: hidden;
          border-top: 1px solid #222;
        }

        .footer-content {
          max-width: 1400px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        /* CTA SECTION */
        .cta-container {
          margin-bottom: 8rem;
        }
        .cta-title {
          font-family: var(--font-audi);
          font-size: clamp(3rem, 5vw, 6rem);
          margin-bottom: 2rem;
          line-height: 1;
        }

        .input-group {
          display: flex;
          align-items: center;
          gap: 1rem;
          border-bottom: 1px solid #666;
          padding-bottom: 1rem;
          max-width: 600px;
        }
        .cursor {
          font-family: var(--font-mono);
          color: var(--ignite);
          animation: blink 1s infinite;
        }
        input {
          background: none;
          border: none;
          color: #fff;
          font-family: var(--font-mono);
          font-size: 1.2rem;
          width: 100%;
          outline: none;
          text-transform: uppercase;
        }
        input::placeholder { color: #444; }
        
        .submit-btn {
          color: #fff;
          font-family: var(--font-mono);
          font-size: 0.9rem;
          cursor: pointer;
          transition: 0.3s;
          white-space: nowrap; 
        }
        .submit-btn:hover { color: var(--ignite); }

        /* LINKS GRID */
        .links-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 4rem;
          margin-bottom: 8rem;
          max-width: 800px;
        }
        .col h4 {
          font-family: var(--font-mono);
          color: #666;
          font-size: 0.8rem;
          margin-bottom: 1.5rem;
          letter-spacing: 0.1em;
        }
        .col a {
          display: block;
          font-family: var(--font-audi);
          color: #fff;
          font-size: 1.1rem;
          margin-bottom: 0.5rem;
          text-transform: uppercase;
          transition: 0.3s;
          width: fit-content;
        }
        .col a:hover { color: var(--ignite); }

        /* WATERMARK */
        .watermark {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          border-top: 1px solid #222;
          padding-top: 2rem;
        }
        .watermark span:first-child {
          font-family: var(--font-audi);
          font-size: 15vw; 
          line-height: 0.8;
          font-weight: 700;
          color: rgba(255,255,255,0.1); 
          user-select: none;
          transform: translateY(10%); 
        }
        .copyright {
          font-family: var(--font-mono);
          color: #444;
          font-size: 0.8rem;
          margin-bottom: 1.5vw;
        }

        /* --- NEW LEGAL DISCLAIMER STYLES --- */
        .legal-block {
          margin-top: 4rem;
          padding-top: 1rem;
          border-top: 1px solid #111; /* Very subtle separation */
          display: flex;
          justify-content: flex-end; /* Align right to keep it out of the way */
        }
        
        .legal-block p {
          font-family: var(--font-mono);
          color: #333; /* Dark grey: Visible but ignores the eye */
          font-size: 0.65rem;
          max-width: 500px;
          line-height: 1.6;
          text-align: right;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        @keyframes blink { 50% { opacity: 0; } }

        @media (max-width: 768px) {
          .footer-section { padding: 4rem 1.5rem; }
          .links-grid { grid-template-columns: 1fr; gap: 2rem; margin-bottom: 4rem; }
          .watermark { flex-direction: column; align-items: flex-start; }
          .copyright { margin-top: 1rem; }
          .legal-block { justify-content: flex-start; margin-top: 2rem; }
          .legal-block p { text-align: left; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;