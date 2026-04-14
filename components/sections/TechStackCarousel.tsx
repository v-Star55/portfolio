'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { techStack } from '@/lib/data';

export function TechStackCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!trackRef.current) return;

    const track = trackRef.current;
    const items = Array.from(track.children);
    
    // Duplicate items for seamless infinite scroll
    items.forEach((item) => {
      const clone = item.cloneNode(true);
      track.appendChild(clone);
    });

    const totalWidth = track.scrollWidth / 2;

    const animation = gsap.to(track, {
      x: -totalWidth,
      duration: 60,
      ease: 'none',
      repeat: -1,
    });

    return () => {
      animation.kill();
    };
  }, []);

  const items = [
    ...techStack.map(t => t.name.toUpperCase()),
    "DESIGN + ENGINEERING",
    "AI-ASSISTED WORKFLOWS",
    "PRODUCT STRATEGY",
    "SYSTEMS THINKING",
    "0-1 PRODUCT WORK"
  ];

  return (
    <div className="w-full bg-background py-4 border-y border-border overflow-hidden relative">
      <div 
        ref={trackRef}
        className="flex items-center whitespace-nowrap"
      >
        {items.map((item, index) => (
          <div 
            key={`${item}-${index}`}
            className="flex items-center"
          >
            <span className="text-[10px] md:text-xs font-medium tracking-[0.3em] text-muted-foreground uppercase px-8 py-2">
              {item}
            </span>
            <span className="text-[8px] text-muted-foreground/30 mx-2">•</span>
          </div>
        ))}
      </div>
    </div>
  );
}
