'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

// NEW COPY: F1 Engineering Terminology
const loadingSteps = [
  "INITIALIZING_VORSPRUNG_KERNEL...",
  "CALIBRATING_ACTIVE_AERO...",
  "SYNCHRONIZING_MGU-K_UNIT...",
  "OPTIMIZING_DOWNFORCE_VECTORS...",
  "R26_SYSTEM_ONLINE"
];

const Preloader = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.floor(Math.random() * 5) + 2; 
        
        // Calculate which text string to show based on percentage
        const stepIndex = Math.floor((next / 100) * (loadingSteps.length - 1));
        setActiveStep(Math.min(stepIndex, loadingSteps.length - 1));

        if (next >= 100) {
          clearInterval(timer);
          setIsLoaded(true);
          setActiveStep(loadingSteps.length - 1); // Force final text
          return 100;
        }
        return next;
      });
    }, 100);

    return () => clearInterval(timer);
  }, []);

  const handleEnter = () => {
    document.body.style.overflow = '';
    document.body.style.overflowX = 'hidden'; 

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.to(".preloader-content", {
        opacity: 0,
        y: -50,
        duration: 0.6,
        ease: "power2.in"
      })
      .to(containerRef.current, {
        yPercent: -100,
        duration: 1.2,
        ease: "expo.inOut",
        onComplete: () => {
          if(containerRef.current) {
             containerRef.current.style.display = 'none';
          }
        }
      });
    }, containerRef);
  };

  return (
    <div ref={containerRef} className="preloader-container">
      <div className="preloader-content">
        
        {/* LOGO */}
        <div className="logo-wrapper">
          <img src="/audi-logo.svg" alt="Audi Logo" width={120} height={40} className="loader-logo" />
        </div>

        {/* PROGRESS BAR */}
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }}>
            <span className="progress-text">{progress}%</span>
          </div>
        </div>

        {/* SINGLE STATUS TEXT (Changes dynamically) */}
        <div className="single-status-text">
          <span className="status-label">STATUS:</span>
          <span className="current-task">
            {loadingSteps[activeStep]}
          </span>
          {/* Blinking Cursor for that terminal feel */}
          <span className="blink-cursor">_</span>
        </div>

        {/* ENTER BUTTON */}
        <div className={`action-area ${isLoaded ? 'visible' : ''}`}>
           <button onClick={handleEnter} className="enter-btn">
             ENTER EXPERIENCE
           </button>
        </div>

      </div>
    </div>
  );
};

export default Preloader;