'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { personalInfo } from '@/lib/data';

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const leftContentRef = useRef<HTMLDivElement>(null);
  const bottomContentRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Name reveal animation
      if (nameRef.current) {
        const chars = nameRef.current.querySelectorAll('.char');
        gsap.set(chars, { y: '100%' });
        gsap.to(chars, {
          y: '0%',
          duration: 1.2,
          stagger: 0.05,
          ease: 'expo.out',
          delay: 0.5,
        });
      }

      // Remaining content reveal
      const animatedElements = [leftContentRef.current, bottomContentRef.current, scrollIndicatorRef.current].filter(Boolean);
      gsap.fromTo(
        animatedElements,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, delay: 1.2, stagger: 0.15, ease: 'power3.out' }
      );


    });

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
    <section
      ref={containerRef}
      id="hero"
      className="grain-texture relative min-h-[100vh] w-full flex flex-col justify-between overflow-hidden bg-background pt-6 md:pt-12 md:pb-4 px-6 md:px-12"
    >
      {/* Top Section: Role and Scroll Indicator */}


      {/* Middle Section: Massive Name */}
      <div className="flex-1 flex flex-col gap-8 justify-center pt-24 pb-2 w-full overflow-hidden">

        <div ref={leftContentRef} className="flex justify-between items-start w-full opacity-0">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] md:text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              {personalInfo.title}
            </span>
          </div>
        </div>

        <h1
          ref={nameRef}
          className="font-syne text-[clamp(3rem,12vw,16rem)] font-bold leading-[0.7] tracking-[-0.05em] text-foreground text-left"
        >
          <div className="block">{splitText(personalInfo.name.split(' ')[0])}</div>
          <div className="block -mt-[.2em]">{splitText(personalInfo.name.split(' ')[1])}</div>
        </h1>


        {/* Bottom Section: Description and Status Chips */}
        <div ref={bottomContentRef} className="flex flex-col md:flex-row justify-between items-end w-full gap-8 opacity-0">
          <div className="max-w-md">
            <p className="text-sm md:text-base leading-relaxed text-muted-foreground">
              {personalInfo.location} raised. Software Engineer based in India.
              Passionate about building scalable applications and crafting high-end digital experiences.
            </p>
          </div>

          <div className="flex flex-col gap-2 items-end">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-card/50 backdrop-blur-sm text-[10px] md:text-xs font-medium uppercase tracking-wider text-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Available for work
            </div>
            <div className="px-3 py-1.5 rounded-full border border-border bg-card/50 backdrop-blur-sm text-[10px] md:text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {personalInfo.location}
            </div>
          </div>
        </div>

        <div ref={scrollIndicatorRef} className="absolute left-1/2 bottom-0 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 mb-6 md:mb-12 z-50 cursor-pointer">
          <a
            download="vaibhav_resume.pdf"
            href="/vaibhavResume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-full transition-all backdrop-blur-sm text-xs font-medium uppercase tracking-wider text-foreground group pointer-events-auto"
          >
            Scroll Down
            <span className="group-hover:translate-y-1 transition-transform duration-300">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
