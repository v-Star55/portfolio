'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { techStack, techCategories } from '@/lib/data';

gsap.registerPlugin(ScrollTrigger);

export function TechStackSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? techStack
    : techStack.filter((t) => t.category === activeCategory);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.tech-heading', { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.tech-heading', start: 'top 85%' }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const bars = document.querySelectorAll('.skill-bar-fill');
    bars.forEach((bar) => {
      const target = (bar as HTMLElement).dataset.level;
      gsap.fromTo(bar, { width: 0 }, { width: `${target}%`, duration: 1.2, ease: 'power2.out', delay: 0.1 });
    });
    const cards = document.querySelectorAll('.tech-card');
    gsap.fromTo(cards, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power2.out' });
  }, [activeCategory]);

  const categoryColors: Record<string, string> = {
    Frontend: 'text-blue-400',
    Backend: 'text-green-400',
    Mobile: 'text-purple-400',
    Database: 'text-orange-400',
    DevOps: 'text-red-400',
    Cloud: 'text-sky-400',
    Language: 'text-yellow-400',
    API: 'text-pink-400',
  };

  return (
    <section ref={sectionRef} id="tech" className="py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-card/50 to-background pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6 relative">
        <div className="tech-heading text-center mb-12">
          <div className="mb-3 text-primary-accent text-sm font-semibold tracking-widest uppercase">Toolkit</div>
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
            Tech Stack <span className="text-primary-accent">Visualizer</span>
          </h2>
          <p className="text-zinc-500 max-w-xl mx-auto">
            A live view of my skills, proficiency levels, and areas of expertise.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {techCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-primary-accent text-black'
                  : 'bg-card text-zinc-400 border border-white/5 hover:border-primary-accent/30 hover:text-foreground'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-16">
          {filtered.map((tech) => (
            <div
              key={tech.name}
              className="tech-card p-4 rounded-xl bg-card border border-white/5 hover:border-primary-accent/20 transition-all group"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-xl">{tech.icon}</span>
                  <div>
                    <div className="font-semibold text-foreground text-sm group-hover:text-primary-accent transition-colors">
                      {tech.name}
                    </div>
                    <div className={`text-xs font-medium ${categoryColors[tech.category] ?? 'text-zinc-500'}`}>
                      {tech.category}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-foreground">{tech.level}</div>
                  <div className="text-xs text-zinc-600">/ 100</div>
                </div>
              </div>
              <div className="h-1.5 bg-background rounded-full overflow-hidden">
                <div
                  className="skill-bar-fill h-full rounded-full bg-gradient-to-r from-primary-accent to-primary-accent/60"
                  data-level={tech.level}
                  style={{ width: 0 }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-card p-8">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-accent/50 to-transparent" />
          <h3 className="text-xl font-bold text-foreground mb-6 text-center">
            Stack Distribution
          </h3>
          <div className="flex flex-wrap items-end justify-center gap-3">
            {techCategories.filter(c => c !== 'All').map((cat) => {
              const count = techStack.filter(t => t.category === cat).length;
              const maxCount = Math.max(...techCategories.filter(c => c !== 'All').map(c => techStack.filter(t => t.category === c).length));
              const height = Math.max(20, (count / maxCount) * 100);
              return (
                <div key={cat} className="flex flex-col items-center gap-2 group cursor-pointer" onClick={() => setActiveCategory(cat)}>
                  <div className="text-xs text-zinc-600 group-hover:text-primary-accent transition-colors font-medium">{count}</div>
                  <div
                    className={`w-12 rounded-t-lg transition-all duration-300 ${activeCategory === cat ? 'bg-primary-accent' : 'bg-background group-hover:bg-primary-accent/50'}`}
                    style={{ height: `${height}px` }}
                  />
                  <div className={`text-xs font-medium transition-colors ${activeCategory === cat ? 'text-primary-accent' : 'text-zinc-500 group-hover:text-zinc-300'}`}>
                    {cat}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
