'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, Linkedin, Github, Download } from 'lucide-react';
import { personalInfo } from '@/lib/data';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current, { x: -60, opacity: 0 }, {
        x: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: headingRef.current, start: 'top 85%' }
      });
      gsap.fromTo(textRef.current, { x: -40, opacity: 0 }, {
        x: 0, opacity: 1, duration: 0.9, delay: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: textRef.current, start: 'top 85%' }
      });
      gsap.fromTo(imageRef.current, { x: 60, opacity: 0, scale: 0.95 }, {
        x: 0, opacity: 1, scale: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: imageRef.current, start: 'top 85%' }
      });
      if (statsRef.current) {
        const items = statsRef.current.querySelectorAll('.stat-item');
        gsap.fromTo(items, { y: 30, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: statsRef.current, start: 'top 85%' }
        });
      }
      gsap.fromTo(linksRef.current, { y: 20, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.7, delay: 0.3, ease: 'power3.out',
        scrollTrigger: { trigger: linksRef.current, start: 'top 90%' }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const stats = [
    { value: '5+', label: 'Years Experience' },
    { value: '30+', label: 'Projects Shipped' },
    { value: '10M+', label: 'Users Impacted' },
    { value: '3', label: 'Open Source Libs' },
  ];

  return (
    <section ref={sectionRef} id="about" className="py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/50 to-background pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="mb-3 text-primary-accent text-sm font-semibold tracking-widest uppercase">About Me</div>
            <h2 ref={headingRef} className="text-4xl md:text-5xl font-black text-foreground mb-6 leading-tight">
              Building things that<br />
              <span className="text-primary-accent">actually matter</span>
            </h2>
            <p ref={textRef} className="text-zinc-400 text-lg leading-relaxed mb-8">
              {personalInfo.about}
            </p>

            <div ref={linksRef} className="flex flex-wrap gap-4 mb-10 relative z-50 pointer-events-auto">
              <a
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-2 text-sm text-zinc-400 hover:text-primary-accent transition-colors relative z-50 pointer-events-auto cursor-pointer"
              >
                <Phone className="w-4 h-4" />
                {personalInfo.phone}
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-zinc-400 hover:text-primary-accent transition-colors relative z-50 pointer-events-auto cursor-pointer"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-zinc-400 hover:text-primary-accent transition-colors relative z-50 pointer-events-auto cursor-pointer"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <span className="flex items-center gap-2 text-sm text-zinc-400">
                <MapPin className="w-4 h-4" />
                {personalInfo.location}
              </span>
            </div>

            <a
              href="/vaibhavResume.pdf"
              download="vaibhav_resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex relative z-50 pointer-events-auto cursor-pointer items-center gap-2 px-5 py-2.5 border border-primary-accent/40 text-primary-accent text-sm font-medium rounded-lg hover:bg-primary-accent/10 transition-all"
            >
              <Download className="w-4 h-4" />
              Download Full Resume
            </a>
          </div>

          <div>
            <div
              ref={imageRef}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-card">
                <img
                  src="https://images.pexels.com/photos/4974915/pexels-photo-4974915.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Profile"
                  className="w-full h-80 object-cover object-top grayscale hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-2 text-sm text-white">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    Open to opportunities
                  </div>
                </div>
              </div>
              <div className="absolute -top-3 -right-3 w-24 h-24 border border-primary-accent/30 rounded-2xl -z-10" />
              <div className="absolute -bottom-3 -left-3 w-16 h-16 bg-primary-accent/5 rounded-xl -z-10" />
            </div>

            <div ref={statsRef} className="grid grid-cols-2 gap-4 mt-6">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="stat-item p-4 rounded-xl bg-card border border-white/5 hover:border-primary-accent/20 transition-all group"
                >
                  <div className="text-2xl font-black text-foreground group-hover:text-primary-accent transition-colors">
                    {stat.value}
                  </div>
                  <div className="text-sm text-zinc-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
