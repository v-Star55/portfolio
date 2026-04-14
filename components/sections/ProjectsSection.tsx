'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github, ChevronDown, ChevronUp, Trophy, Target, Code as Code2, Lightbulb } from 'lucide-react';
import { projects } from '@/lib/data';

gsap.registerPlugin(ScrollTrigger);

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardRef.current) return;
    gsap.fromTo(cardRef.current,
      { y: 60, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: cardRef.current, start: 'top 88%' },
        delay: index * 0.1
      }
    );
  }, [index]);

  useEffect(() => {
    if (!detailsRef.current) return;
    if (expanded) {
      gsap.fromTo(detailsRef.current, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.4, ease: 'power2.out' });
    } else {
      gsap.to(detailsRef.current, { height: 0, opacity: 0, duration: 0.3, ease: 'power2.in' });
    }
  }, [expanded]);

  return (
    <div
      ref={cardRef}
      className="group rounded-2xl bg-card border border-white/5 hover:border-primary-accent/20 transition-all duration-300 overflow-hidden hover:shadow-[0_0_60px_rgba(var(--primary-accent),0.06)]"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/30 to-transparent" />
        <div className="absolute top-4 left-4 flex gap-2">
          {project.featured && (
            <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-primary-accent text-black">
              Featured
            </span>
          )}
          <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-black/60 text-zinc-300 border border-white/10">
            {project.category}
          </span>
        </div>
        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-black/70 text-white hover:text-primary-accent transition-colors border border-white/10"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-black/70 text-white hover:text-primary-accent transition-colors border border-white/10"
          >
            <Github className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-1 text-xs text-zinc-500">{project.tagline}</div>
        <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary-accent transition-colors">
          {project.title}
        </h3>

        <div className="grid grid-cols-2 gap-2 mb-4">
          {project.results.slice(0, 2).map((result, i) => (
            <div key={i} className="flex items-start gap-2 p-2.5 rounded-lg bg-card border border-white/5">
              <Trophy className="w-3 h-3 text-primary-accent mt-0.5 shrink-0" />
              <span className="text-xs text-zinc-300 leading-tight">{result}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.slice(0, 4).map((t) => (
            <span key={t} className="px-2 py-0.5 text-xs rounded-md bg-zinc-800 text-zinc-400 border border-white/5">
              {t}
            </span>
          ))}
          {project.tech.length > 4 && (
            <span className="px-2 py-0.5 text-xs rounded-md bg-zinc-800 text-zinc-400">
              +{project.tech.length - 4}
            </span>
          )}
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 text-sm text-primary-accent hover:text-primary-accent/80 transition-colors font-medium"
        >
          {expanded ? 'Show less' : 'Deep dive'}
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        <div
          ref={detailsRef}
          className="overflow-hidden"
          style={{ height: 0 }}
        >
          <div className="pt-4 space-y-4 border-t border-white/5 mt-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                <Target className="w-3.5 h-3.5 text-red-400" />
                The Problem
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">{project.problem}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                <Code2 className="w-3.5 h-3.5 text-blue-400" />
                My Approach
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">{project.approach}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                <Lightbulb className="w-3.5 h-3.5 text-yellow-400" />
                What I Learned
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">{project.learned}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                <Trophy className="w-3.5 h-3.5 text-primary-accent" />
                Results
              </div>
              <ul className="space-y-1.5">
                {project.results.map((r, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-zinc-300">
                    <span className="text-primary-accent mt-0.5">→</span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                <Code2 className="w-3.5 h-3.5 text-primary-accent" />
                Full Tech Stack
              </div>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span key={t} className="px-2 py-0.5 text-xs rounded-md bg-primary-accent/10 text-primary-accent/80 border border-primary-accent/20">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-primary-accent text-black text-sm font-semibold rounded-lg hover:bg-primary-accent/80 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 border border-white/10 text-zinc-300 text-sm font-medium rounded-lg hover:border-primary-accent/40 hover:text-white transition-all"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const headingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(headingRef.current, { y: 40, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: headingRef.current, start: 'top 85%' }
    });
  }, []);

  return (
    <section id="projects" className="py-32 bg-background relative">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={headingRef} className="text-center mb-16">
          <div className="mb-3 text-primary-accent text-sm font-semibold tracking-widest uppercase">Portfolio</div>
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
            Proof of <span className="text-primary-accent">Skill</span>
          </h2>
          <p className="text-zinc-500 max-w-xl mx-auto">
            Real problems. Real solutions. Real results. Click &quot;Deep dive&quot; to see the full breakdown.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
