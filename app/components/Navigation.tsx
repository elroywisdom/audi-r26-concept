'use client';

import React, { useState, useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';

const menuItems = [
  { label: "THE CONCEPT", image: "/images/r26-1.jpg" },
  { label: "PERFORMANCE", image: "/images/r26-rear.jpg" },
  { label: "AERODYNAMICS", image: "/images/r26-2.jpg" },
  { label: "THE LIVERY", image: "/images/r26-side.jpg" },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const previewRef = useRef<HTMLImageElement>(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });

      // 1. OPEN MENU ANIMATION
      tl.to(menuRef.current, {
        y: "0%",
        duration: 0.8,
        ease: "power3.inOut",
      })
      .from(".menu-link", {
        y: 100,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out"
      }, "-=0.4")
      .from(".menu-footer", {
        opacity: 0,
        y: 20,
        duration: 0.5
      }, "-=0.5");

      // Connect Timeline to State
      if (isOpen) {
        tl.play();
      } else {
        tl.reverse();
      }

    }, menuRef);
    return () => ctx.revert();
  }, [isOpen]);

  // Handle Image Swap on Hover
  const handleHover = (image: string) => {
    if (previewRef.current) {
      // Simple fade swap
      gsap.to(previewRef.current, { opacity: 0, duration: 0.2, onComplete: () => {
         if(previewRef.current) {
            previewRef.current.src = image;
            gsap.to(previewRef.current, { opacity: 0.4, duration: 0.2 });
         }
      }});
    }
  };

  return (
    <>
      {/* 1. FIXED HEADER BAR */}
      <header className="fixed-header">
        <div className="logo">
          <img src="/audi-logo.svg" alt="Audi" />
        </div>
        
        <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
          <span className="menu-text">{isOpen ? "CLOSE" : "MENU"}</span>
          <div className={`hamburger ${isOpen ? 'active' : ''}`}>
            <span></span>
            <span></span>
          </div>
        </button>
      </header>

      {/* 2. FULL SCREEN OVERLAY */}
      <div ref={menuRef} className="menu-overlay">
        
        {/* BACKGROUND PREVIEW IMAGE */}
        <div className="menu-preview">
           <img ref={previewRef} src={menuItems[0].image} alt="Preview" />
        </div>

        <div className="menu-container">
           <div className="links-wrapper">
              {menuItems.map((item, i) => (
                <div 
                  key={i} 
                  className="menu-link-item"
                  onMouseEnter={() => handleHover(item.image)}
                >
                   <span className="index">0{i+1}</span>
                   <h2 className="menu-link">{item.label}</h2>
                </div>
              ))}
           </div>
           
           <div className="menu-footer">
              <div className="col">
                <span>SOCIAL</span>
                <a href="#">INSTAGRAM</a>
                <a href="#">X / TWITTER</a>
              </div>
              <div className="col">
                <span>CONTACT</span>
                <a href="#">PRESS@AUDI.COM</a>
              </div>
           </div>
        </div>
      </div>

      <style jsx>{`
        /* HEADER */
        .fixed-header {
          position: fixed; top: 0; left: 0; width: 100%;
          padding: 2.5rem 4rem;
          display: flex; justify-content: space-between; align-items: center;
          z-index: 9999; /* Above everything */
          mix-blend-mode: difference; /* Visible on light/dark backgrounds */
          color: #fff;
        }
        .logo img { height: 35px; width: auto; }

        .menu-toggle {
          display: flex; align-items: center; gap: 1rem;
          color: #fff; font-family: var(--font-mono); cursor: pointer;
        }
        .menu-text { font-size: 0.9rem; letter-spacing: 0.1em; }
        .hamburger { display: flex; flex-direction: column; gap: 6px; }
        .hamburger span { display: block; width: 30px; height: 2px; background: #fff; transition: 0.3s; }
        
        /* Hamburger Animation */
        .hamburger.active span:first-child { transform: rotate(45deg) translate(5px, 6px); }
        .hamburger.active span:last-child { transform: rotate(-45deg) translate(5px, -6px); }

        /* OVERLAY */
        .menu-overlay {
          position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
          background: #050505;
          z-index: 9990; /* Just below header */
          transform: translateY(-100%); /* Start hidden above */
          display: flex; align-items: center; justify-content: center;
          overflow: hidden;
        }

        .menu-preview {
          position: absolute; inset: 0; opacity: 0.4;
          filter: grayscale(100%); z-index: 0;
        }
        .menu-preview img { width: 100%; height: 100%; object-fit: cover; opacity: 0.4; transition: opacity 0.5s; }

        .menu-container {
          position: relative; z-index: 10;
          width: 80%; display: flex; justify-content: space-between; align-items: flex-end;
        }

        .links-wrapper { display: flex; flex-direction: column; }
        
        .menu-link-item {
          display: flex; align-items: baseline; gap: 2rem;
          cursor: pointer; overflow: hidden;
        }
        .index { font-family: var(--font-mono); color: #ff001e; font-size: 1rem; }
        
        .menu-link {
          font-family: var(--font-audi);
          font-size: clamp(3rem, 7vw, 8rem);
          color: #fff; line-height: 0.9; margin: 0;
          transition: transform 0.3s;
        }
        .menu-link-item:hover .menu-link {
          transform: translateX(20px);
          color: #ff001e; /* Highlight Red */
        }

        .menu-footer {
          display: flex; gap: 4rem;
          font-family: var(--font-mono); font-size: 0.8rem;
        }
        .col { display: flex; flex-direction: column; gap: 0.5rem; }
        .col span { color: #666; margin-bottom: 0.5rem; }
        .col a { color: #fff; text-decoration: none; }

        @media (max-width: 768px) {
          .fixed-header { padding: 1.5rem; }
          .menu-container { flex-direction: column; align-items: flex-start; gap: 3rem; }
          .menu-link { font-size: 3.5rem; }
          .menu-footer { width: 100%; justify-content: space-between; }
        }
      `}</style>
    </>
  );
};

export default Navigation;