'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personalInfo } from '@/lib/data';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function Footer() {
  const year = new Date().getFullYear();
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!textRef.current || !containerRef.current) return;
    
    const chars = textRef.current.querySelectorAll('.char');
    const ctx = gsap.context(() => {
      gsap.set(chars, { y: '100%' });
      gsap.to(chars, {
        y: '0%',
        duration: 1.2,
        stagger: 0.05,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        }
      });
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  const splitText = (text: string) => {
    return text.split('').map((char, i) => (
      <span key={i} className="inline-block overflow-hidden h-[1.05em] -mb-[0.1em]">
        <span className="char inline-block whitespace-pre">
          {char === ' ' ? '\u00A0' : char}
        </span>
      </span>
    ));
  };

  return (
    <footer ref={containerRef} className="w-full relative bg-background pt-12 pb-4 md:pt-16 md:pb-4 flex flex-col border-t border-border/10 overflow-hidden">
      <div className="w-full px-4 md:px-8 lg:px-12 flex flex-col relative z-10">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 lg:gap-0 font-mono text-[8px] md:text-[10px] uppercase tracking-widest text-muted-foreground w-full pointer-events-auto">
          <div>
            &copy; {year} COPYRIGHT. ALL RIGHTS RESERVED.
          </div>
          <div className="flex flex-wrap gap-4 md:gap-6 justify-start lg:justify-end">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">GITHUB</a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">LINKEDIN</a>
            <a href={`mailto:${personalInfo.email}`} className="hover:text-foreground transition-colors">EMAIL</a>
            <a href={`tel:${personalInfo.phone}`} className="hover:text-foreground transition-colors">PHONE</a>
            <span>WEBSITE BY {personalInfo.name.toUpperCase()}</span>
          </div>
        </div>

        {/* Bottom Section - Massive Text */}
        <div className="mt-5 md:mt-10 flex justify-center w-full select-none pb-4 md:pb-8 pointer-events-none">
          <h2 ref={textRef} className="font-syne font-bold text-[7vw] sm:text-[8vw] md:text-[9vw] lg:text-[8vw] leading-[0.9] tracking-[0.02em] text-foreground uppercase text-center block w-full pt-4">
            {splitText(personalInfo.name)}
          </h2>
        </div>
      </div>
    </footer>
  );
}
