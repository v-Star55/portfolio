'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { education } from '@/lib/data';

gsap.registerPlugin(ScrollTrigger);

export function EducationSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.edu-heading', { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.edu-heading', start: 'top 85%' }
      });
      gsap.fromTo('.edu-card', { y: 50, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: 'power3.out',
        scrollTrigger: { trigger: '.edu-card', start: 'top 88%' }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="education" className="py-32 bg-background relative">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-accent/5 to-transparent pointer-events-none" />
      <div className="max-w-4xl mx-auto px-6 relative">
        <div className="edu-heading text-center mb-16">
          <div className="mb-3 text-primary-accent text-sm font-semibold tracking-widest uppercase">Background</div>
          <h2 className="text-4xl md:text-5xl font-black text-foreground">
            Education &amp; <span className="text-primary-accent">Certifications</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {education.map((edu) => (
            <div
              key={edu.institution}
              className="edu-card p-8 rounded-2xl bg-card border border-white/5 hover:border-primary-accent/30 transition-all duration-300 group hover:shadow-[0_0_40px_rgba(var(--primary-accent),0.06)] relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-accent/3 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-primary-accent/8 transition-all duration-500" />
              <div className="relative">
                <div className="text-4xl mb-4">{edu.logo}</div>
                <div className="text-primary-accent/70 text-xs font-semibold tracking-widest uppercase mb-2">{edu.period}</div>
                <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-primary-accent transition-colors leading-tight">
                  {edu.degree}
                </h3>
                <div className="text-zinc-500 text-sm font-medium mb-4">{edu.institution}</div>
                <p className="text-zinc-400 text-sm leading-relaxed mb-5">{edu.description}</p>
                <div className="flex flex-wrap gap-2">
                  {edu.achievements.map((ach) => (
                    <span
                      key={ach}
                      className="px-3 py-1 text-xs rounded-full bg-primary-accent/10 text-primary-accent border border-primary-accent/20"
                    >
                      {ach}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
