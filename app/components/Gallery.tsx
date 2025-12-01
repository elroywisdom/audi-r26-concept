'use client';

import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// UPDATED IMAGE LIST
const images = [
  "/images/r26-1.jpg",
  "/images/r26-2.jpg",
  "/images/r26-3.jpg",
  "/images/r26-4.jpg",
  "/images/r26-5.jpg",
  "/images/r26-6.jpg",
  "/images/r26-7.jpg",
  "/images/r26-8.jpg",
  "/images/r26-9.jpg",
  "/images/r26-rear.jpg",
];

const Gallery = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      
      const slides = gsap.utils.toArray(".gallery-item");
      
      // Calculate movement: Move left by (Total Slides - 1) * 100%
      const amountToScroll = 100 * (slides.length - 1);

      gsap.to(slides, {
        xPercent: -amountToScroll, 
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          start: "top top",
          // INCREASED SCROLL DISTANCE: 
          // 4500px ensures smooth scrolling for 10+ images
          end: "+=4500", 
        }
      });

    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="gallery-section">
      <div className="gallery-track-wrapper">
        <div ref={trackRef} className="gallery-track">
          
          {/* SLIDE 1: TITLE CARD */}
          <div className="gallery-item title-card">
            <div className="title-content">
              <h2>THE<br/>DETAILS.</h2>
              <span className="scroll-hint">SCROLL TO EXPLORE &rarr;</span>
            </div>
          </div>

          {/* SLIDE 2+: IMAGES */}
          {images.map((src, i) => (
            <div key={i} className="gallery-item">
              <div className="img-container">
                <img src={src} alt={`Detail ${i}`} />
              </div>
              {/* Dynamic Numbering (01, 02, etc.) */}
              <span className="img-number">
                {i < 9 ? `0${i+1}` : i+1}
              </span>
            </div>
          ))}

        </div>
      </div>

      <style jsx>{`
        .gallery-section {
          background: #000;
          overflow: hidden; 
        }

        .gallery-track-wrapper {
          height: 100vh;
          width: 100vw;
          overflow: hidden;
        }

        .gallery-track {
          display: flex;
          height: 100%;
          width: max-content; 
        }

        .gallery-item {
          width: 100vw; 
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          flex-shrink: 0; 
        }

        /* TITLE CARD */
        .title-card {
          background: #ff001e;
          color: #fff;
        }
        .title-content {
          padding-left: 10vw;
          width: 100%;
        }
        .title-card h2 {
          font-family: var(--font-audi);
          font-size: clamp(5rem, 15vw, 20rem);
          line-height: 0.85;
          margin-bottom: 2rem;
        }
        .scroll-hint {
          font-family: var(--font-mono);
          border: 1px solid #fff;
          padding: 1rem 2rem;
          border-radius: 50px;
          text-transform: uppercase;
        }

        /* IMAGES */
        .img-container {
          width: 80vw;
          height: 70vh;
          overflow: hidden;
          background: #111;
          /* ADD THIS: A thin, subtle tech border */
          border: 1px solid rgba(255, 255, 255, 0.15);
        }

        .img-container img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        
        .img-container:hover img {
          transform: scale(1.03);
        }
        
        .img-number {
          position: absolute;
          bottom: 5vh;
          right: 10vw;
          font-family: var(--font-audi);
          font-size: 10rem;
          color: rgba(255,255,255,0.1);
          z-index: -1;
          pointer-events: none;
        }
      `}</style>
    </section>
  );
};

export default Gallery;