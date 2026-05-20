'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export function CustomCursor() {
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const cursorTextRef = useRef<HTMLDivElement>(null);
  const [cursorText, setCursorText] = useState('');

  useEffect(() => {
    const dot = cursorDotRef.current;
    const ring = cursorRingRef.current;
    const text = cursorTextRef.current;
    if (!dot || !ring || !text) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      gsap.to(dot, { x: mouseX, y: mouseY, duration: 0.1, ease: 'power2.out' });
      // Organic magnetic lag for the text
      gsap.to(text, { 
        x: mouseX, 
        y: mouseY, 
        duration: 0.45, 
        ease: 'power3.out',
        overwrite: 'auto'
      });
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      gsap.set(ring, { x: ringX, y: ringY });
      requestAnimationFrame(animate);
    };
    animate();

    const onMouseEnterPointer = (e: Event) => {
      const el = e.currentTarget as HTMLElement;
      // Use dataset for better practice as suggested by lint
      const hoverText = el.dataset.cursorText;

      if (hoverText) {
        setCursorText(hoverText);
        gsap.to(text, { scale: 1, opacity: 1, duration: 0.4, ease: 'expo.out' });
        gsap.to(ring, { scale: 2.8, opacity: 0.15, borderStyle: 'dashed', duration: 0.5, ease: 'expo.out' });
        gsap.to(dot, { scale: 0, opacity: 0, duration: 0.3 });
      } else {
        gsap.to(ring, { scale: 2.2, opacity: 0.6, duration: 0.3 });
        gsap.to(dot, { scale: 0.5, duration: 0.3 });
      }
    };

    const onMouseLeavePointer = () => {
      gsap.to(text, { 
        scale: 0, 
        opacity: 0, 
        duration: 0.3, 
        ease: 'expo.in',
        onComplete: () => setCursorText('')
      });
      gsap.to(ring, { scale: 1, opacity: 0.7, borderStyle: 'solid', duration: 0.3 });
      gsap.to(dot, { scale: 1, opacity: 1, duration: 0.3 });
    };

    const onMouseDown = () => {
      gsap.to(ring, { scale: 0.85, duration: 0.15 });
      gsap.to(dot, { scale: 1.4, duration: 0.15 });
    };

    const onMouseUp = () => {
      gsap.to(ring, { scale: 1, duration: 0.15 });
      gsap.to(dot, { scale: 1, duration: 0.15 });
    };

    const attachHoverListeners = () => {
      const interactables = document.querySelectorAll('a, button, [data-cursor="pointer"], [data-cursor-text]');
      interactables.forEach((el) => {
        el.addEventListener('mouseenter', onMouseEnterPointer);
        el.addEventListener('mouseleave', onMouseLeavePointer);
      });
    };

    attachHoverListeners();
    const observer = new MutationObserver(attachHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    globalThis.addEventListener('mousemove', onMouseMove);
    globalThis.addEventListener('mousedown', onMouseDown);
    globalThis.addEventListener('mouseup', onMouseUp);

    return () => {
      globalThis.removeEventListener('mousemove', onMouseMove);
      globalThis.removeEventListener('mousedown', onMouseDown);
      globalThis.removeEventListener('mouseup', onMouseUp);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-2 h-2 bg-primary-accent rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
        style={{ willChange: 'transform' }}
      />
      <div
        ref={cursorRingRef}
        className="fixed top-0 left-0 w-9 h-9 border border-primary-accent rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2"
        style={{ willChange: 'transform' }}
      />
      <div
        ref={cursorTextRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] flex items-center justify-center opacity-0 scale-0 origin-center"
        style={{ willChange: 'transform' }}
      >
        <span className="ml-12 px-3 py-1 bg-primary-accent text-[10px] font-black uppercase tracking-[0.2em] text-primary-foreground rounded-full shadow-[0_0_20px_rgba(var(--primary-accent),0.4)]">
          {cursorText}
        </span>
      </div>
    </>
  );
}
