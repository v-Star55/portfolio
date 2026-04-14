"use client";

import { useEffect, useState, useRef } from "react";
import gsap from "gsap";

export function Preloader() {
  const [complete, setComplete] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  const name = "Vaibhav Chauhan".split('');
  const title = "Software Engineer".split('');

  useEffect(() => {
    // Prevent scrolling while loading
    document.body.style.overflow = "hidden";

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = "";
        setComplete(true);
      }
    });

    // Animate Name characters
    tl.fromTo(
      ".char-name", 
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.05, ease: "back.out(1.7)" }
    )
    // Animate Title characters
    .fromTo(
      ".char-title",
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.4, stagger: 0.03, ease: "power2.out" },
      "-=0.2"
    )
    // Brief pause to read
    .to({}, { duration: 0.8 })
    // Zoom transition
    .to([nameRef.current, titleRef.current], {
      scale: 4,
      opacity: 0,
      duration: 0.8,
      ease: "power4.in"
    })
    .to(bgRef.current, {
      opacity: 0,
      scale: 1.1,
      duration: 0.8,
      ease: "power2.inOut"
    }, "-=0.6")
    .set(containerRef.current, { display: "none" });

    return () => {
      document.body.style.overflow = "";
      tl.kill();
    };
  }, []);

  if (complete) return null;

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center pointer-events-none"
    >
      {/* Solid Background */}
      <div ref={bgRef} className="absolute inset-0 bg-background" />

      {/* Content */}
      <div className="z-10 flex flex-col items-center justify-center">
        <h1 ref={nameRef} className="font-syne text-[8vw] md:text-[5vw] font-bold tracking-tighter text-foreground flex overflow-hidden">
          {name.map((char, i) => (
            <span key={i} className="char-name inline-block">
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </h1>
        <p ref={titleRef} className="font-mono text-[4vw] md:text-[1.5vw] text-foreground/70 flex mt-2 overflow-hidden">
          {title.map((char, i) => (
            <span key={i} className="char-title inline-block">
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
