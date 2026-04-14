'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personalInfo, experiences, techStack, techCategories } from '@/lib/data';
import { Download, MapPin, GithubIcon, Linkedin } from 'lucide-react';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export function MyStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSkills = activeCategory === 'All' 
    ? techStack 
    : techStack.filter(s => s.category === activeCategory);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // ── Main Heading ──
      gsap.fromTo('.main-heading', { y: 100, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1.2, ease: 'expo.out',
        scrollTrigger: { trigger: '.main-heading', start: 'top 90%' },
      });

      // ── Left Column Animations (About + Photo) ──
      gsap.fromTo('.about-text', { x: -50, opacity: 0 }, {
        x: 0, opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.about-text', start: 'top 85%' },
      });

      gsap.fromTo('.photo-container', { scale: 0.8, opacity: 0 }, {
        scale: 1, opacity: 1, duration: 1.2, ease: 'power4.out',
        scrollTrigger: { trigger: '.photo-container', start: 'top 80%' },
      });

      // ── Right Column Animations (Experience) ──
      const expRows = sectionRef.current!.querySelectorAll('.exp-row');
      expRows.forEach((row, i) => {
        gsap.fromTo(row,
          { x: 50, opacity: 0 },
          {
            x: 0, opacity: 1, duration: 0.8, delay: i * 0.1, ease: 'power3.out',
            scrollTrigger: { trigger: row, start: 'top 90%' },
          }
        );
      });

      // ── Skills Section (Below) ──
      const skillPills = sectionRef.current!.querySelectorAll('.skill-pill');
      gsap.fromTo(skillPills, { scale: 0, opacity: 0 }, {
        scale: 1, opacity: 1, duration: 0.5, stagger: 0.03, ease: 'back.out(2)',
        scrollTrigger: { trigger: '.skills-grid', start: 'top 90%' },
      });



    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Animate skills when filter changes
  useEffect(() => {
    const pills = sectionRef.current?.querySelectorAll('.skill-pill');
    if (pills && pills.length > 0) {
      gsap.fromTo(pills, 
        { scale: 0.8, opacity: 0, y: 10 },
        { scale: 1, opacity: 1, y: 0, duration: 0.4, stagger: 0.02, ease: 'back.out(1.5)', overwrite: 'auto' }
      );
    }
  }, [activeCategory]);

  return (
    <section ref={sectionRef} id="about" className="py-24 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Main Heading */}
        <div className="main-heading mb-16 md:mb-24">
          <div className="text-primary-accent text-[10px] md:text-sm font-semibold tracking-[0.3em] uppercase mb-4">
            Curriculum Vitae
          </div>
          <h2 className="font-syne text-6xl md:text-8xl lg:text-9xl font-bold text-foreground leading-tight">
            My Story<span className="text-primary-accent">.</span>
          </h2>
        </div>

        {/* 2-Column Layout */}
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-16 lg:gap-24 items-start pb-24 border-b border-white/5">
          
          {/* LEFT: About Me & Photo */}
          <div className="space-y-12">
            <div className="about-text space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground">A bit about me</h3>
              <p 
                className="text-lg text-muted-foreground leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: personalInfo.about
                    .replaceAll(/full-stack/g, '<span class="text-foreground font-semibold">full-stack</span>')
                    .replaceAll(/mobile development/g, '<span class="text-foreground font-semibold">mobile development</span>')
                    .replaceAll(/scalable/g, '<span class="text-foreground font-semibold">scalable</span>')
                    .replaceAll(/user-centric/g, '<span class="text-foreground font-semibold">user-centric</span>')
                    .replaceAll(/JavaScript, React, React Native, Node\.js, Next\.js, TypeScript, and MongoDB/g, '<span class="text-primary-accent font-medium">JavaScript, React, React Native, Node.js, Next.js, TypeScript, and MongoDB</span>')
                    .replaceAll(/RESTful APIs/g, '<span class="text-primary-accent font-medium">RESTful APIs</span>')
                    .replaceAll(/clean, maintainable code/g, '<span class="text-foreground font-semibold">clean, maintainable code</span>')
                    .replaceAll(/high-performance/g, '<span class="text-foreground font-semibold">high-performance</span>')
                    .replaceAll(/production-ready/g, '<span class="text-foreground font-semibold">production-ready</span>')
                }}
              />
              
              <div className="flex flex-wrap gap-6 text-sm text-muted-foreground pt-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary-accent" />
                  {personalInfo.location}
                </div>
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary-accent transition-colors relative z-50 pointer-events-auto cursor-pointer">
                  <GithubIcon className="w-4 h-4 text-primary-accent" />
                  v-Star55
                </a>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary-accent transition-colors relative z-50 pointer-events-auto cursor-pointer">
                  <Linkedin className="w-4 h-4 text-primary-accent" />
                  LinkedIn
                </a>
              </div>

              <div className="pt-6">
                <a
                  href={personalInfo.resumeUrl}
                  download
                  className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-bold rounded-full hover:bg-primary-accent transition-all group"
                >
                  Download CV
                  <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>

            <div className="photo-container relative group max-w-sm mx-auto lg:mx-0">
              <div className="absolute -inset-4 border border-primary-accent/20 rounded-2xl group-hover:border-primary-accent/40 transition-colors" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                <Image
                  src="/profile.jpg"
                  alt="Profile"
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                />
              </div>
            </div>
          </div>

          {/* RIGHT: Experience Timeline & Skills */}
          <div className="space-y-16">
            <div className="space-y-12">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground">Professional Journey</h3>
              
              <div className="space-y-10 relative">
                <div className="absolute left-0 top-0 bottom-0 w-px bg-white/10 ml-0" />
                
                {experiences.map((exp) => (
                  <div key={exp.company} className="exp-row pl-8 relative group">
                    <div className="absolute left-0 top-2 w-2 h-2 rounded-full bg-primary-accent translate-x-[-50%] group-hover:scale-150 transition-transform" />
                    
                    <div className="space-y-2">
                      <div className="text-xs font-bold text-primary-accent tracking-[0.2em] uppercase">
                        {exp.period}
                      </div>
                      <h4 className="text-xl font-bold text-foreground">
                        {exp.role} <span className="text-muted-foreground font-normal">at</span> {exp.company}
                      </h4>
                      <p className="text-muted-foreground text-sm leading-relaxed max-w-xl">
                        {exp.description}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-2">
                        {exp.tech.map(t => (
                          <span key={t} className="text-[10px] px-2 py-0.5 rounded border border-white/5 bg-white/5 text-muted-foreground">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills Grid (Now below experience) */}
            <div className="skills-grid space-y-8 pt-8 border-t border-white/5">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <h3 className="text-xl md:text-2xl font-bold text-foreground">Tech Arsenal</h3>
                
                {/* Category Filters */}
                <div className="flex flex-wrap gap-2">
                  {techCategories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-3 py-1 text-[10px] uppercase tracking-wider font-bold rounded-full border transition-all duration-300 ${
                        activeCategory === cat 
                          ? 'bg-primary-accent border-primary-accent text-black' 
                          : 'bg-transparent border-white/10 text-muted-foreground hover:border-primary-accent/40'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 min-h-[120px] content-start">
                {filteredSkills.map((tech) => (
                  <span
                    key={tech.name}
                    className="skill-pill group/pill relative px-5 py-2.5 text-xs md:text-sm font-medium rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md text-muted-foreground hover:text-primary-accent hover:border-primary-accent/40 transition-all cursor-default overflow-hidden"
                  >
                    <span className="absolute inset-0 bg-gradient-to-tr from-primary-accent/0 via-primary-accent/5 to-primary-accent/0 opacity-0 group-hover/pill:opacity-100 transition-opacity" />
                    <span className="relative flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary-accent/40 group-hover/pill:bg-primary-accent" />
                      {tech.name}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>


      </div>
    </section>
  );
}
