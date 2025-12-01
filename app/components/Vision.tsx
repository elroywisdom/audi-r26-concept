'use client';

import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Vision = () => {
  const container = useRef(null);
  const triggerRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      
      // 1. PARALLAX IMAGE (Slower, heavier feel)
      gsap.to(".vision-img", {
        yPercent: 10, // Moves slightly down as you scroll
        scale: 1.05,
        ease: "none",
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        }
      });

      // 2. TEXT REVEAL (Staggered)
      gsap.from(".reveal-text", {
        y: 50,
        opacity: 0,
        stagger: 0.1,
        scrollTrigger: {
          trigger: ".text-wrapper",
          start: "top 70%",
          toggleActions: "play none none reverse"
        }
      });

      // 3. STATS LINE ANIMATION (Draws the line)
      gsap.from(".stat-line", {
        width: 0,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".stat-row",
          start: "top 85%",
        }
      });

    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="vision-section">
      <div ref={triggerRef} className="content-grid">
        
        {/* LEFT: THE IMAGE */}
        <div className="image-wrapper">
          {/* Ensure this image is high-res and centered in the file */}
          <img 
            src="/images/r26-side.jpg" 
            alt="Audi R26 Side Profile" 
            className="vision-img" 
          />
          {/* A gradient to blend the bottom if the image cuts off hard */}
          <div className="img-overlay"></div>
        </div>

        {/* RIGHT: THE STORY */}
        <div className="text-wrapper">
          <div className="vision-text">
            
            {/* TECHNICAL HEADER */}
            <div className="reveal-text meta-header">
              <span>// 01. VISION_CLARITY</span>
              <span className="dot"></span>
            </div>

            {/* HIGH CONTRAST HEADLINE */}
            <h3 className="headline reveal-text">
              <span className="small-prefix">DESIGNED BY</span><br />
              <span className="massive text-red">RESISTANCE.</span>
            </h3>

            {/* BODY COPY */}
            <p className="reveal-text">
              The wind does not negotiate. It respects only shape. 
              The Audi R26 Concept is not just a livery; it is airflow made visible.
            </p>
            <p className="reveal-text">
              Minimalist graphic surfaces, defined by precise geometric cuts, 
              integrate seamlessly with the racing car’s geometry.
            </p>
            
            {/* TELEMETRY STATS BLOCK */}
            <div className="stat-row reveal-text">
               <div className="stat-line"></div> {/* Animated Line */}
               
               <div className="stat-item">
                 <span className="val">350<span className="unit">+</span></span>
                 <span className="label">TOP_SPEED (KM/H)</span>
               </div>
               
               <div className="stat-item">
                 <span className="val">1.6<span className="unit">L</span></span>
                 <span className="label">V6_HYBRID_TURBO</span>
               </div>
            </div>

          </div>
        </div>

      </div>

      <style jsx>{`
        .vision-section {
          background-color: #050505;
          color: #fff;
          /* Removed vertical padding to let it flow seamlessly */
          padding: 0; 
          position: relative;
          z-index: 2; /* Sits above hero */
        }

        .content-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: 100vh;
        }

        /* IMAGE SIDE */
        .image-wrapper {
          position: relative;
          width: 100%;
          height: 100vh;
          overflow: hidden;
          position: sticky;
          top: 0;
        }

        .vision-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          /* Tweak this if your car is too low in the image file */
          object-position: center; 
        }

        .img-overlay {
          position: absolute;
          inset: 0;
          /* Subtle vignette to focus eye */
          background: radial-gradient(circle at center, transparent 0%, #050505 120%);
        }

        /* TEXT SIDE */
        .text-wrapper {
          display: flex;
          align-items: center;
          padding: 8rem 6rem;
          background: #050505;
          border-left: 1px solid rgba(255,255,255,0.1);
        }

        .meta-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-family: var(--font-mono);
          color: #666;
          font-size: 0.8rem;
          margin-bottom: 4rem;
          letter-spacing: 0.1em;
          border-bottom: 1px solid #222;
          padding-bottom: 1rem;
        }
        .dot { width: 6px; height: 6px; background: var(--ignite); border-radius: 50%; }

        .headline {
          font-family: var(--font-audi);
          line-height: 0.85;
          margin-bottom: 4rem;
          text-transform: uppercase;
        }
        
        /* TYPOGRAPHY CONTRAST */
        .small-prefix {
          font-family: var(--font-mono);
          font-size: 1rem;
          color: #888;
          letter-spacing: 0.2em;
          display: block;
          margin-bottom: 1rem;
        }
        .massive {
          font-size: clamp(3rem, 6vw, 7rem);
          font-weight: 700;
          letter-spacing: -0.02em;
        }

        .text-red { color: var(--ignite); }

        p {
          font-family: var(--font-audi);
          font-size: 1.1rem;
          line-height: 1.6;
          color: #bbb;
          max-width: 480px;
          margin-bottom: 2rem;
        }

        /* STATS (TELEMETRY STYLE) */
        .stat-row {
          display: flex;
          gap: 5rem;
          margin-top: 5rem;
          position: relative;
          padding-top: 2rem;
        }
        
        .stat-line {
          position: absolute;
          top: 0;
          left: 0;
          height: 1px;
          background: var(--ignite); /* Red line */
        }

        .stat-item { display: flex; flex-direction: column; }
        
        .val { 
          font-family: var(--font-audi); 
          font-size: 3.5rem; 
          color: #fff; 
          line-height: 1;
        }
        .unit {
          font-size: 1.5rem;
          color: #666;
          margin-left: 5px;
        }
        
        .label { 
          font-family: var(--font-mono); 
          font-size: 0.7rem; 
          color: #666; 
          letter-spacing: 0.1em; 
          margin-top: 1rem; 
        }

        @media (max-width: 1024px) {
          .content-grid { grid-template-columns: 1fr; }
          .image-wrapper { height: 60vh; position: relative; }
          .text-wrapper { padding: 4rem 2rem; border-left: none; }
          .massive { font-size: 4rem; }
        }
      `}</style>
    </section>
  );
};

export default Vision;