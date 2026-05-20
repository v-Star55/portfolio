'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  X,
  ArrowUpRight,
  Lightbulb,
  Globe,
  Loader2,
  Github,
} from 'lucide-react';
import { projects } from '@/lib/projects-data';

gsap.registerPlugin(ScrollTrigger);

/* ──────────────────────────────────────────────
   Project Detail Modal (Full Screen Overlay)
   ────────────────────────────────────────────── */
function ProjectModal({
  project,
  onClose,
}: {
  project: (typeof projects)[0] | null;
  onClose: () => void;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const galleryInnerRef = useRef<HTMLDivElement>(null);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  useEffect(() => {
    if (!project) return;
    setIframeLoaded(false);
    document.body.style.overflow = 'hidden';

    const ctx = gsap.context(() => {
      // Entrance: Panel Slide Up
      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.5 });
      gsap.fromTo(
        panelRef.current,
        { y: '100%', borderRadius: '4rem 4rem 0 0' },
        { 
          y: '0%', 
          borderRadius: '3rem 3rem 0 0', 
          duration: 0.9, 
          ease: 'expo.out', 
          delay: 0.1,
          onComplete: () => {
            // After entrance, clear transform to allow pinType: 'fixed' to work correctly
            if (panelRef.current) gsap.set(panelRef.current, { clearProps: 'transform' });
            ScrollTrigger.refresh();
          }
        }
      );

      // Normalize scroll for the modal container to stabilize ScrollTrigger
      ScrollTrigger.normalizeScroll({
        allowNestedScroll: true,
        target: scrollRef.current
      });

      if (scrollRef.current) {
        // Hero Image Dimming & Pinning
        const heroSection = scrollRef.current.querySelector('.hero-section');
        const heroImg = scrollRef.current.querySelector('.hero-image');
        const heroContent = scrollRef.current.querySelector('.hero-content');
        
        if (heroSection && heroImg) {
          gsap.to(heroImg, {
            opacity: 0.1, // Dim dramatically for readability
            scale: 1.1,
            ease: 'none',
            scrollTrigger: {
              trigger: heroSection,
              scroller: scrollRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
              pin: true,
              pinSpacing: false,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              pinType: 'fixed',
            }
          });
        }

        if (heroContent) {
          // Move Heading to Top & Fade/Scale (Sticky effect)
          gsap.to(heroContent, {
            y: -150, 
            scale: 0.8,
            opacity: 0.3,
            ease: 'none',
            scrollTrigger: {
              trigger: heroSection,
              scroller: scrollRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true
            }
          });
        }

        // Section Reveal Animations
        const sections = scrollRef.current.querySelectorAll('.modal-section');
        sections.forEach((section) => {
          gsap.fromTo(
            section,
            { y: 100, opacity: 0, clipPath: 'inset(100% 0% 0% 0%)' },
            {
              y: 0,
              opacity: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.2,
              ease: 'expo.out',
              scrollTrigger: {
                trigger: section,
                scroller: scrollRef.current,
                start: 'top 95%',
                toggleActions: 'play none none reverse'
              }
            }
          );
        });

        // Dedicated Gallery Trigger & Horizontal Pinning
        const gallerySection = scrollRef.current.querySelector('.gallery-section');
        if (gallerySection && galleryInnerRef.current) {
          // Calculate total horizontal scroll width
          const totalWidth = galleryInnerRef.current.scrollWidth;
          const viewportWidth = scrollRef.current.offsetWidth;
          const xScroll = -(totalWidth - viewportWidth + 160); // 160 for padding

          // Pinned Horizontal Scroll
          gsap.to(galleryInnerRef.current, {
            x: xScroll,
            ease: 'none',
            scrollTrigger: {
              trigger: gallerySection,
              scroller: scrollRef.current,
              pin: true,
              start: 'top top',
              end: () => `+=${Math.abs(xScroll)}`,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              fastScrollEnd: true,
              pinType: 'fixed',
            }
          });

          // Animate header items
          gsap.fromTo(gallerySection.querySelectorAll('.gallery-header-item'),
            { opacity: 0, y: 30 },
            { 
              opacity: 1, 
              y: 0, 
              stagger: 0.1, 
              duration: 1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: gallerySection,
                scroller: scrollRef.current,
                start: 'top 85%',
              }
            }
          );
        }
      }
    });

    return () => {
      ctx.revert();
      document.body.style.overflow = '';
      ScrollTrigger.refresh();
    };
  }, [project]);

  // Image Tilt Effect
  const handleImageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;
    
    gsap.to(currentTarget.querySelector('img'), {
      rotateY: x * 15,
      rotateX: -y * 15,
      scale: 1.05,
      duration: 0.5,
      ease: 'power2.out'
    });
  };

  const handleImageMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget.querySelector('img'), {
      rotateY: 0,
      rotateX: 0,
      scale: 1,
      duration: 0.7,
      ease: 'power3.out'
    });
  };

  const handleClose = () => {
    gsap.to(panelRef.current, { y: '100%', duration: 0.6, ease: 'expo.in', onComplete: onClose });
    gsap.to(overlayRef.current, { opacity: 0, duration: 0.4 });
  };

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-[9990] flex flex-col justify-end">
      <div ref={overlayRef} className="absolute inset-0 bg-background/90 backdrop-blur-2xl" onClick={handleClose} />
      
      <div
        ref={panelRef}
        className="relative w-full h-[96vh] bg-background border-t border-primary-accent/10 rounded-t-[3rem] flex flex-col overflow-hidden"
      >
        <button
          onClick={handleClose}
          className="absolute top-8 right-8 z-[100] p-3.5 rounded-full bg-primary-accent/10 text-primary-accent border border-primary-accent/20 shadow-lg hover:bg-primary-accent hover:text-primary-foreground hover:scale-110 transition-all duration-300 backdrop-blur-md"
        >
          <X className="w-5 h-5" />
        </button>

        <div ref={scrollRef} className="flex-1 overflow-y-auto">
          {/* ── Hero Image Section ── */}
          <div className="hero-section relative w-full aspect-[16/7] md:aspect-[21/9] overflow-hidden">
            <div className="hero-image absolute inset-0">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/30 to-transparent" />

            <div className="hero-content absolute bottom-0 left-0 right-0 p-8 md:p-12 lg:p-20">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary-accent/20 text-primary-accent text-[10px] font-bold uppercase tracking-widest mb-6 border border-primary-accent/30 backdrop-blur-xl">
                {project.category}
              </span>
              <h2 className="text-5xl md:text-8xl lg:text-9xl font-black text-foreground leading-[0.8] uppercase tracking-tighter mix-blend-plus-lighter">
                {project.title}
              </h2>
              <p className="text-xl md:text-3xl text-muted-foreground/90 max-w-3xl font-medium mt-8 leading-tight tracking-tight">
                {project.tagline}
              </p>
            </div>
          </div>

          {/* ── Main Content Grid ── */}
          <div className="relative z-10 bg-background shadow-[0_-100px_100px_rgba(0,0,0,0.5)]">
            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-12">
              <div className="modal-section grid grid-cols-2 md:grid-cols-4 gap-8 pb-16 border-b border-primary-accent/10" style={{ opacity: 0 }}>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">My Role</span>
                  <p className="text-base font-bold text-foreground">{project.role || 'Lead Developer'}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Duration</span>
                  <p className="text-base font-bold text-foreground">{project.duration || '3 Months'}</p>
                </div>
                <div className="col-span-2 space-y-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Tech Stack</span>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="px-3 py-1 rounded-full bg-secondary/80 text-[10px] font-bold uppercase border border-primary-accent/5">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid lg:grid-cols-12 gap-16 md:gap-24 py-20">
                <div className="lg:col-span-7 space-y-20">
                  <section className="modal-section space-y-6" style={{ opacity: 0 }}>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-[1px] bg-primary-accent" />
                      <h4 className="text-xs font-black uppercase tracking-widest text-primary-accent">Background</h4>
                    </div>
                    <div className="space-y-6">
                      <div className="space-y-4">
                        <h3 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight">The Objective</h3>
                        <p className="text-lg text-foreground/75 leading-relaxed font-medium">{project.problem}</p>
                      </div>
                      {project.challenges && (
                        <div className="space-y-4 pt-4">
                          <h3 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight">The Challenge</h3>
                          <p className="text-lg text-foreground/75 leading-relaxed font-medium">{project.challenges}</p>
                        </div>
                      )}
                    </div>
                  </section>

                  <section className="modal-section space-y-6" style={{ opacity: 0 }}>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-[1px] bg-primary-accent" />
                      <h4 className="text-xs font-black uppercase tracking-widest text-primary-accent">Strategy</h4>
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight">The Execution</h3>
                      <p className="text-lg text-foreground/75 leading-relaxed font-medium">{project.approach}</p>
                    </div>
                  </section>
                </div>

                <div className="lg:col-span-5 space-y-20">
                  <section className="modal-section" style={{ opacity: 0 }}>
                    <h4 className="text-xs font-black uppercase tracking-widest text-primary-accent mb-8">Outcomes</h4>
                    <div className="space-y-6">
                      {project.results.map((r, i) => (
                        <div key={i} className="group flex items-start gap-4 p-6 rounded-3xl bg-secondary/50 border border-primary-accent/5 hover:border-primary-accent/20 transition-colors">
                          <span className="text-3xl font-black text-primary-accent/30 group-hover:text-primary-accent transition-colors">
                            {(i + 1).toString().padStart(2, '0')}
                          </span>
                          <p className="text-base text-foreground/80 font-semibold pt-1 leading-snug">{r}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {project.learned && (
                    <section className="modal-section" style={{ opacity: 0 }}>
                      <div className="p-8 rounded-[2rem] bg-primary-accent/[0.05] border border-primary-accent/10 relative overflow-hidden group">
                        <Lightbulb className="absolute -right-4 -top-4 w-24 h-24 text-primary-accent/5 -rotate-12 transition-transform duration-700 group-hover:scale-110" />
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-primary-accent mb-4 flex items-center gap-2">
                          <Lightbulb className="w-3 h-3" /> Lessons Learned
                        </h4>
                        <p className="text-base text-foreground/80 leading-relaxed font-medium italic relative z-10">
                          &ldquo;{project.learned}&rdquo;
                        </p>
                      </div>
                    </section>
                  )}
                </div>
              </div>
            </div>

            {project.gallery && project.gallery.length > 0 && (
              <div className="gallery-section pb-32 min-h-screen">
                 <div className="max-w-7xl mx-auto px-6 md:px-20 flex items-center justify-between mb-10">
                    <div>
                      <h4 className="gallery-header-item text-xs font-black uppercase tracking-widest text-primary-accent mb-2">Visual Showcase</h4>
                      <h3 className="gallery-header-item text-3xl md:text-4xl font-bold text-foreground tracking-tighter">In-Depth Screenshots</h3>
                    </div>
                    <div className="gallery-header-item hidden md:flex items-center gap-3 text-muted-foreground text-[10px] font-bold tracking-widest uppercase">
                      <ArrowUpRight className="w-3 h-3 rotate-90" /> Scroll to explore gallery
                    </div>
                 </div>

                 <div 
                    ref={carouselRef}
                    className="w-full relative overflow-hidden px-6 md:px-20"
                 >
                    <div 
                      ref={galleryInnerRef}
                      className="flex gap-10 w-fit will-change-transform"
                    >
                      {project.gallery.map((img, i) => (
                        <div 
                          key={img} 
                          className="flex-shrink-0 w-[85vw] md:w-[800px] aspect-video rounded-3xl overflow-hidden border border-primary-accent/10 bg-secondary/20 group/img relative"
                          onMouseMove={handleImageMouseMove}
                          onMouseLeave={handleImageMouseLeave}
                        >
                          <img 
                            src={img} 
                            alt={`${project.title} screenshot ${i + 1}`}
                            className="gallery-item-inner w-full h-full object-cover transition-transform duration-200 ease-out"
                            onLoad={() => ScrollTrigger.refresh()}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-500 pointer-events-none" />
                        </div>
                      ))}
                    </div>
                 </div>
              </div>
            )}

            <div className="modal-section max-w-7xl mx-auto px-6 md:px-20 pb-40" style={{ opacity: 0 }}>
              <div className="space-y-12">
                 <div className="text-center space-y-4">
                    <h4 className="text-xs font-black uppercase tracking-widest text-primary-accent">Experience It</h4>
                    <h3 className="text-4xl md:text-6xl font-bold text-foreground tracking-tighter">Live Demo Preview.</h3>
                 </div>

                 <div 
                    className="rounded-[2.5rem] overflow-hidden border border-primary-accent/10 bg-secondary/30 relative"
                    data-cursor-text="VIEW"
                 >
                    <div className="flex items-center justify-between px-6 py-4 bg-secondary/80 border-b border-primary-accent/10">
                      <div className="flex gap-2">
                         <div className="w-3 h-3 rounded-full bg-red-500/50" />
                         <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                         <div className="w-3 h-3 rounded-full bg-green-500/50" />
                      </div>
                      <div className="flex-1 max-w-xl mx-4 px-4 py-1.5 rounded-full bg-background/50 border border-primary-accent/10 flex items-center justify-center gap-2 overflow-hidden">
                         <Globe className="w-3 h-3 text-primary-accent/40 flex-shrink-0" />
                         <span className="text-[10px] text-muted-foreground font-medium truncate select-none">{project.liveUrl}</span>
                      </div>
                      <div className="w-12" />
                    </div>

                    <div className="relative w-full aspect-video bg-background">
                      {!iframeLoaded && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-background z-10">
                          <Loader2 className="w-8 h-8 text-primary-accent animate-spin" />
                          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground animate-pulse">Initializing Portal...</p>
                        </div>
                      )}
                      <iframe
                        src={project.liveUrl}
                        title={`${project.title} Preview`}
                        className="w-full h-full border-0"
                        onLoad={() => setIframeLoaded(true)}
                        sandbox="allow-scripts allow-same-origin allow-popups"
                      />
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-shrink-0 z-50 bg-background/80 backdrop-blur-2xl border-t border-primary-accent/10 px-6 md:px-12 py-6 shadow-[0_-10px_40px_rgba(0,0,0,0.2)]">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
            <div className="hidden sm:block">
              <p className="text-[10px] font-black uppercase tracking-widest text-primary-accent mb-0.5">Next Step</p>
              <h3 className="text-lg font-bold text-foreground">Explore the ecosystem</h3>
            </div>
            
            <div className="flex flex-1 sm:flex-none items-center gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-8 py-3.5 border border-primary-accent/20 text-foreground font-black uppercase text-[10px] tracking-widest rounded-full hover:bg-primary-accent/10 transition-all active:scale-95"
              >
                <Github className="w-4 h-4" />
                <span>Repository</span>
              </a>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-8 py-3.5 bg-primary-accent text-primary-foreground font-black uppercase text-[10px] tracking-widest rounded-full hover:scale-105 hover:shadow-[0_0_30px_hsla(var(--primary-accent),0.5)] transition-all active:scale-95"
              >
                <Globe className="w-4 h-4" />
                <span>Visit Site</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────
   Project Card
   ────────────────────────────────────────────── */
function ProjectCard({
  project,
  index,
  onClick,
}: {
  project: (typeof projects)[0];
  index: number;
  onClick: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const ctx = gsap.context(() => {
      // Card entrance animation
      gsap.fromTo(
        card,
        { y: 100, opacity: 0, scale: 0.92 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            end: 'top 40%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Image parallax
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      }

      // Content stagger
      if (contentRef.current) {
        const items = contentRef.current.children;
        gsap.fromTo(
          items,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, card);

    return () => ctx.revert();
  }, []);

  const isHero = index === 0;

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      className={`project-card group relative overflow-hidden rounded-[2rem] cursor-pointer ${
        isHero ? 'col-span-full' : 'col-span-full md:col-span-1'
      }`}
      style={{ opacity: 0 }}
    >
      {/* Image Container */}
      <div className={`relative overflow-hidden ${isHero ? 'aspect-[16/8]' : 'aspect-[4/3]'}`}>
        <div
          ref={imageRef}
          className="absolute inset-[-15%] bg-cover bg-center transition-transform duration-[1.2s] ease-out group-hover:scale-110"
          style={{ backgroundImage: `url(${project.image})` }}
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--background))] via-[hsl(var(--background))/0.3] to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--background))/0.5] to-transparent" />

        {/* Hover border glow */}
        <div className="absolute inset-0 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none ring-1 ring-inset ring-primary-accent/30" />
      </div>

      {/* Content Overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10" ref={contentRef}>
        {/* Category */}
        <span className="inline-block px-3 py-1 rounded-full bg-primary-accent/10 text-primary-accent text-[10px] font-bold uppercase tracking-widest mb-4 border border-primary-accent/20 backdrop-blur-sm">
          {project.category}
        </span>

        {/* Title */}
        <h3
          className={`font-black text-foreground uppercase tracking-tight leading-[0.9] mb-3 font-syne group-hover:text-primary-accent transition-colors duration-500 ${
            isHero ? 'text-4xl md:text-6xl lg:text-7xl' : 'text-3xl md:text-4xl lg:text-5xl'
          }`}
        >
          {project.title}
        </h3>

        {/* Tagline */}
        <p className="text-muted-foreground text-sm md:text-base font-medium mb-5 max-w-lg">
          {project.tagline}
        </p>

        {/* Tech pills — appear on hover */}
        <div className="flex flex-wrap gap-2 mb-5 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
          {project.tech.slice(0, isHero ? 5 : 3).map((t) => (
            <span
              key={t}
              className="text-[9px] font-bold text-foreground/70 uppercase tracking-widest bg-secondary/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-primary-accent/10"
            >
              {t}
            </span>
          ))}
        </div>

        {/* View Project link */}
        <div className="flex items-center gap-2 text-primary-accent text-xs font-bold uppercase tracking-widest opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-200">
          <span>View Case Study</span>
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────
   Projects Section
   ────────────────────────────────────────────── */
export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Heading clip-path reveal
      if (headingRef.current) {
        const words = headingRef.current.querySelectorAll('.reveal-word');
        gsap.fromTo(
          words,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.08,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Accent line grow
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 1.5,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: lineRef.current,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      <section
        ref={sectionRef}
        id="projects"
        className="relative bg-background py-24 md:py-40 font-syne overflow-hidden"
      >
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-accent/[0.02] rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary-accent/[0.03] rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-10">
          {/* Section Header */}
          <div className="mb-20 md:mb-28 space-y-6">
            {/* Top row */}
            <div className="flex items-end justify-between gap-8 flex-wrap">
              <div className="space-y-4">
                <div className="text-primary-accent text-[10px] md:text-sm font-semibold tracking-[0.3em] uppercase">
                  Selected Projects
                </div>
                <div ref={headingRef} className="overflow-hidden">
                  <h2 className="font-syne text-6xl md:text-8xl lg:text-9xl font-bold text-foreground leading-tight">
                    {'My Work'.split(' ').map((word, i) => (
                      <span key={i} className="reveal-word inline-block mr-2">
                        {word}
                      </span>
                    ))}
                    <span className="reveal-word inline-block text-primary-accent">.</span>
                  </h2>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              A curated collection of projects that showcase my passion for building fast, scalable, and beautifully crafted digital experiences.
            </p>

            {/* Accent line */}
            <div ref={lineRef} className="h-px bg-gradient-to-r from-primary-accent/60 via-primary-accent/20 to-transparent" />
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {projects.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
