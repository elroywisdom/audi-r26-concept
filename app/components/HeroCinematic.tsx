'use client';

import React, { useRef, useLayoutEffect, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';

const HeroCinematic = () => {
  const comp = useRef(null);
  const scrambleRef = useRef<HTMLSpanElement>(null); // Ref for the "VORSPRUNG" text
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      
      // --- 1. THE DECODER LOGIC (Custom Scramble Effect) ---
      const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_@#&%";
      const targetText = "VORSPRUNG.";
      
      const scrambleText = () => {
        let iterations = 0;
        const interval = setInterval(() => {
          if (!scrambleRef.current) return;
          
          // Generate random string
          const randomText = targetText
            .split("")
            .map((letter, index) => {
              if (index < iterations) return targetText[index]; // Lock in correct letter
              return chars[Math.floor(Math.random() * chars.length)]; // Random char
            })
            .join("");
          
          scrambleRef.current.innerText = randomText;
          
          if (iterations >= targetText.length) clearInterval(interval);
          iterations += 1 / 3; // Speed control (lower = slower decode)
        }, 30); // 30ms per frame
      };

      // --- 2. THE TIMELINE ---
      
      // Animate the Line Masks (Slide Up Reveal)
      tl.to(".line-mask span", {
        y: 0,
        duration: 1.5,
        stagger: 0.15,
        delay: 2.5, // Wait for preloader
        onStart: () => {
           // Start the scramble effect when the 3rd line starts appearing
           setTimeout(() => scrambleText(), 800);
        }
      })
      
      // Reveal Button
      .to(".hero-glass-btn", { 
        autoAlpha: 1, duration: 1 
      }, "-=0.5")
      
      // Reveal Nav
      .to(".top-nav", { 
        y: 0, autoAlpha: 1, duration: 1 
      }, "-=1")
      
      // Reveal Scroll Indicator
      .to(".scroll-indicator", { 
        autoAlpha: 1, duration: 1 
      }, "-=1");

    }, comp);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <section ref={comp} className="hero-section">
        
        {/* 1. BACKGROUND VIDEO */}
        <div className="video-container">
          <video autoPlay muted loop playsInline className="bg-video">
            <source src="/video/r26-main.mp4" type="video/mp4" />
          </video>
          <div className="overlay-gradient"></div>
        </div>


        {/* 3. HERO CONTENT */}
        <div className="hero-content">
          <h1 className="hero-title">
            {/* WRAPPED IN MASKS FOR SLIDE-UP EFFECT */}
            <div className="line-mask">
              <span>IT’S TIME.</span>
            </div>
            <div className="line-mask">
              <span>FOR THE EVOLUTION OF</span>
            </div>
            <div className="line-mask">
              {/* This span will be scrambled by JS */}
              <span ref={scrambleRef} className="highlight">X_LOADING_</span>
            </div>
          </h1>
          
          <button 
            onClick={() => setIsVideoOpen(true)} 
            className="hero-glass-btn invisible-start"
          >
            <div className="play-circle">▶</div> 
            WATCH THE FILM
          </button>
        </div>

        {/* 4. SCROLL INDICATOR */}
        <div className="scroll-indicator invisible-start">
          <span>SCROLL TO DISCOVER</span>
          <div className="scroll-line"></div>
        </div>
      </section>

      {/* 5. VIDEO MODAL */}
      {mounted && isVideoOpen && createPortal(
        <div className="video-modal">
          <div className="modal-backdrop" onClick={() => setIsVideoOpen(false)}></div>
          <div className="modal-content">
            <button className="close-btn" onClick={() => setIsVideoOpen(false)}>CLOSE [ X ]</button>
            <video controls autoPlay className="full-video-player">
              <source src="/video/r26-full.mp4" type="video/mp4" />
              <source src="/video/r26-main.mp4" type="video/mp4" />
            </video>
          </div>
        </div>,
        document.body
      )}

      {/* --- STYLES --- */}
      <style jsx>{`
        /* --- ANIMATION UTILS --- */
        .invisible-start { opacity: 0; visibility: hidden; }
        .line-mask { overflow: hidden; } /* Hides text when it's "down" */
        .line-mask span { 
          display: block; 
          transform: translateY(100%); /* Start pushed down */
        }

        /* --- LAYOUT --- */
        .hero-section { position: relative; width: 100vw; height: 100vh; display: flex; align-items: center; overflow: hidden; }
        .video-container { position: absolute; inset: 0; z-index: 0; }
        .bg-video { width: 100%; height: 100%; object-fit: cover; }
        .overlay-gradient { position: absolute; inset: 0; background: linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 45%, transparent 100%); }

        .top-nav { position: absolute; top: 0; left: 0; width: 100%; padding: 2.5rem 4rem; display: flex; justify-content: space-between; align-items: center; z-index: 10; font-family: var(--font-audi); font-size: 0.8rem; letter-spacing: 0.05em; transform: translateY(-20px); }
        .logo-img { height: 35px; width: auto; filter: brightness(0) invert(1); }
        .menu-links span { margin-left: 3rem; opacity: 0.7; cursor: pointer; transition: 0.3s; text-transform: uppercase; }
        .menu-links span:hover { opacity: 1; color: var(--ignite); }

        .hero-content { position: relative; z-index: 5; padding-left: 8vw; margin-left: 4rem; border-left: 1px solid rgba(255,255,255,0.1); }
        
        .hero-title { 
          font-family: var(--font-audi); 
          font-size: clamp(2.5rem, 5vw, 5rem); 
          line-height: 1.1; 
          color: #fff; 
          display: flex; 
          flex-direction: column; 
          margin-bottom: 2rem; 
        }
        
        /* MONOSPACE FONT FOR THE SCRAMBLE EFFECT LOOKS COOLER */
        .highlight { 
          font-weight: 700; 
          color: #fff; 
          font-family: var(--font-mono, monospace); /* Fallback to system mono if not set */
          letter-spacing: -0.02em;
        }

        .hero-glass-btn { 
          position: relative; z-index: 20; cursor: pointer;
          padding: 0.8rem 2rem 0.8rem 0.8rem; background: rgba(255,255,255,0.1); 
          backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.2); 
          border-radius: 50px; color: #fff; font-family: var(--font-audi); 
          font-size: 0.9rem; letter-spacing: 0.1em; transition: all 0.3s ease; 
          display: flex; align-items: center; gap: 1rem; width: fit-content;
        }
        .hero-glass-btn:hover { background: #fff; color: #000; border-color: #fff; transform: scale(1.05); }
        .play-circle { width: 30px; height: 30px; background: #fff; color: #000; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.6rem; }
        .hero-glass-btn:hover .play-circle { background: #000; color: #fff; }

        .scroll-indicator {
          position: absolute; bottom: 3rem; right: 4rem; z-index: 10;
          display: flex; flex-direction: column; align-items: flex-end; gap: 0.5rem;
          font-family: monospace; font-size: 0.7rem; letter-spacing: 0.1em; color: rgba(255,255,255,0.6);
        }
        .scroll-line { width: 1px; height: 40px; background: rgba(255,255,255,0.3); position: relative; overflow: hidden; }
        .scroll-line::after { content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 50%; background: #fff; animation: scrollDrop 2s infinite; }
        @keyframes scrollDrop { 0% { transform: translateY(-100%); } 100% { transform: translateY(200%); } }

        @media (max-width: 768px) {
          .top-nav { padding: 1.5rem; }
          .hero-content { padding-left: 1.5rem; margin-left: 0; border-left: none; }
          .scroll-indicator, .menu-links { display: none; }
        }
      `}</style>
      
      {/* GLOBAL MODAL STYLES */}
      <style jsx global>{`
        .video-modal { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; z-index: 999999; display: flex; align-items: center; justify-content: center; animation: fadeIn 0.5s ease forwards; }
        .modal-backdrop { position: absolute; inset: 0; background: rgba(0,0,0,0.9); backdrop-filter: blur(15px); cursor: pointer; }
        .modal-content { position: relative; z-index: 2; width: 85%; max-width: 1400px; aspect-ratio: 16/9; background: #000; box-shadow: 0 0 100px rgba(255, 0, 30, 0.1); border: 1px solid rgba(255,255,255,0.1); }
        .full-video-player { width: 100%; height: 100%; object-fit: contain; }
        .close-btn { position: absolute; top: -3rem; right: 0; color: #fff; font-family: monospace; font-size: 1rem; cursor: pointer; background: none; border: none; letter-spacing: 0.1em; opacity: 0.7; transition: 0.3s; }
        .close-btn:hover { opacity: 1; color: #ff001e; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
    </>
  );
};

export default HeroCinematic;