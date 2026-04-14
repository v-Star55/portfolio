'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experiences } from '@/lib/data';

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      const heading = sectionRef.current!.querySelector('.section-heading');
      gsap.fromTo(heading, { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: heading, start: 'top 85%' }
      });

      const cards = sectionRef.current!.querySelectorAll('.exp-card');
      cards.forEach((card, i) => {
        gsap.fromTo(card,
          { x: i % 2 === 0 ? -50 : 50, opacity: 0 },
          {
            x: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 88%' }
          }
        );
      });

      const line = sectionRef.current!.querySelector('.timeline-line');
      if (line) {
        gsap.fromTo(line, { scaleY: 0 }, {
          scaleY: 1, duration: 1.5, ease: 'power2.inOut',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', end: 'bottom 30%', scrub: 1 }
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="experience" className="py-32 bg-background relative">
      <div className="max-w-4xl mx-auto px-6">
        <div className="section-heading text-center mb-16">
          <div className="mb-3 text-primary-accent text-sm font-semibold tracking-widest uppercase">Career</div>
          <h2 className="text-4xl md:text-5xl font-black text-foreground">
            Work <span className="text-primary-accent">Experience</span>
          </h2>
        </div>

        <div className="relative">
          <div
            className="timeline-line absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-accent/50 via-primary-accent/20 to-transparent origin-top"
            style={{ transform: 'translateX(-50%)' }}
          />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <div
                key={exp.company}
                className={`exp-card relative flex gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-start`}
              >
                <div className={`hidden md:block w-1/2 ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                  <div className={`inline-block text-sm text-zinc-500 font-medium ${i % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                    {exp.period}
                  </div>
                </div>

                <div className="absolute left-0 md:left-1/2 top-0 w-8 h-8 rounded-full bg-card border-2 border-primary-accent flex items-center justify-center text-sm z-10 -translate-x-1/2 shrink-0">
                  {exp.logo}
                </div>

                <div className={`w-full md:w-1/2 pl-12 md:pl-8 ${i % 2 !== 0 ? 'md:pr-8 md:pl-0' : ''}`}>
                  <div className="p-6 rounded-2xl bg-card border border-white/5 hover:border-primary-accent/20 transition-all duration-300 group hover:shadow-[0_0_40px_rgba(var(--primary-accent),0.05)]">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                      <div>
                        <h3 className="text-lg font-bold text-foreground group-hover:text-primary-accent transition-colors">
                          {exp.role}
                        </h3>
                        <div className="text-primary-accent/80 font-medium text-sm">{exp.company}</div>
                      </div>
                      <div className="md:hidden text-xs text-zinc-500 font-medium">{exp.period}</div>
                    </div>
                    <p className="text-zinc-400 text-sm leading-relaxed mb-4">{exp.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 text-xs rounded-md bg-zinc-800 text-zinc-400 border border-white/5"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
