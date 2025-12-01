'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    
    // Move cursor instantly
    const moveCursor = (e: MouseEvent) => {
      gsap.set(cursor, { x: e.clientX, y: e.clientY });
    };

    // Move follower with delay (Fluidity)
    const moveFollower = (e: MouseEvent) => {
      gsap.to(follower, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.6,
        ease: "power2.out"
      });
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mousemove', moveFollower);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mousemove', moveFollower);
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} className="cursor-dot"></div>
      <div ref={followerRef} className="cursor-follower"></div>
      
      <style jsx>{`
        .cursor-dot {
          position: fixed; top: 0; left: 0;
          width: 8px; height: 8px;
          background: #fff;
          border-radius: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
          z-index: 10000;
          mix-blend-mode: difference; /* Inverts color over images */
        }
        .cursor-follower {
          position: fixed; top: 0; left: 0;
          width: 40px; height: 40px;
          border: 1px solid rgba(255,255,255,0.5);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
          z-index: 10000;
          mix-blend-mode: difference;
        }
        @media (max-width: 768px) {
          .cursor-dot, .cursor-follower { display: none; } /* Hide on mobile */
        }
      `}</style>
    </>
  );
};

export default CustomCursor;