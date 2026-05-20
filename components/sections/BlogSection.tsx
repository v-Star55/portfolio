'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { supabase, type BlogPost } from '@/lib/supabase';
import { blogPosts as fallbackPosts } from '@/lib/blog-data';
import { BookOpen, Tag, Clock, ChevronRight, X, ArrowLeft, ArrowRight } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';

gsap.registerPlugin(ScrollTrigger);

function BlogModal({ post, onClose }: { post: BlogPost; onClose: () => void }) {
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!modalRef.current) return;
    
    const ctx = gsap.context(() => {
      gsap.fromTo(modalRef.current, 
        { opacity: 0 }, 
        { opacity: 1, duration: 0.4, ease: 'power2.out' }
      );
      gsap.fromTo(contentRef.current,
        { y: 100, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.6, delay: 0.1, ease: 'power4.out' }
      );
    });

    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    globalThis.addEventListener('keydown', onKey);
    return () => {
      ctx.revert();
      globalThis.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const formattedDate = new Date(post.created_at).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  });

  const readTime = Math.ceil(post.content.split(' ').length / 200);

  return (
    <div 
      ref={modalRef}
      role="button"
      tabIndex={-1}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-xl" 
      onClick={onClose}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClose(); }}
    >
      <div
        ref={contentRef}
        role="document"
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] bg-zinc-900 border border-white/10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-20 flex items-center justify-between p-6 md:p-8 bg-zinc-900/80 backdrop-blur-md border-b border-white/5">
          <div className="flex items-center gap-4">
            <div className="p-2.5 rounded-xl bg-primary-accent/10 text-primary-accent">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-zinc-400 text-xs font-semibold uppercase tracking-wider">{formattedDate}</span>
              <span className="text-zinc-500 text-[10px] font-medium">{readTime} min read</span>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="group p-3 text-zinc-400 hover:text-white transition-all rounded-full hover:bg-white/5 border border-white/5"
          >
            <X className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
          </button>
        </div>
        
        <div className="p-8 md:p-12 lg:p-16">
          <div className="flex flex-wrap gap-2 mb-8">
            {post.tags.map((tag) => (
              <span key={tag} className="px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-full bg-primary-accent/10 text-primary-accent border border-primary-accent/20">
                {tag}
              </span>
            ))}
          </div>
          
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-white mb-10 leading-[1.1] tracking-tight">{post.title}</h2>
          
          <div className="prose prose-invert prose-lg max-w-none text-zinc-300 leading-relaxed blog-content-area">
            {post.content.split('\n\n').map((paragraph, i) => {
              if (paragraph.startsWith('## ')) {
                return (
                  <h3 key={i} className="text-2xl md:text-3xl font-bold text-white mt-12 mb-6 flex items-center gap-3">
                    <span className="w-2 h-8 bg-primary-accent rounded-full block" />
                    {paragraph.replace('## ', '')}
                  </h3>
                );
              }
              if (paragraph.startsWith('```')) {
                const code = paragraph.replace(/```\w*\n?/, '').replace('```', '');
                return (
                  <div key={i} className="relative group my-8">
                    <div className="absolute -inset-2 bg-gradient-to-r from-primary-accent/20 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <pre className="relative bg-zinc-950 rounded-2xl p-6 md:p-8 text-sm md:text-base text-primary-accent overflow-x-auto border border-white/10 font-mono shadow-inner">
                      <code>{code}</code>
                    </pre>
                  </div>
                );
              }
              return <p key={i} className="mb-6 text-zinc-400 leading-relaxed text-lg">{paragraph}</p>;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function BlogCard({ post, onClick }: { post: BlogPost; onClick: () => void }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--x', `${x}px`);
    cardRef.current.style.setProperty('--y', `${y}px`);
  };

  const formattedDate = new Date(post.created_at).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  });
  const readTime = Math.ceil(post.content.split(' ').length / 200);

  return (
    <div
      ref={cardRef}
      role="button"
      tabIndex={0}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick(); }}
      className="group relative flex flex-col h-full min-h-[420px] p-8 md:p-10 rounded-[2.5rem] bg-zinc-900/30 border border-white/5 hover:border-primary-accent/30 transition-all duration-500 overflow-hidden cursor-pointer backdrop-blur-sm"
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2.5rem]"
        style={{
          background: `radial-gradient(600px circle at var(--x, 0px) var(--y, 0px), hsl(var(--primary-accent) / 0.15), transparent 40%)`,
        }}
      />
      
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-accent/0 group-hover:via-primary-accent/40 to-transparent transition-all duration-700" />

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-center justify-between mb-8">
          <div className="p-3.5 rounded-2xl bg-primary-accent/10 text-primary-accent group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 shadow-lg shadow-primary-accent/5">
            <BookOpen className="w-5 h-5" />
          </div>
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-500 bg-white/5 px-4 py-2 rounded-full border border-white/5">
            <Clock className="w-3.5 h-3.5 text-primary-accent/70" />
            <span>{readTime} MIN</span>
          </div>
        </div>

        <div className="flex-1">
          <h3 className="text-2xl md:text-3xl font-black text-white mb-5 leading-tight group-hover:text-primary-accent transition-colors duration-300">
            {post.title}
          </h3>
          <p className="text-zinc-400 leading-relaxed line-clamp-3 mb-8 group-hover:text-zinc-300 transition-colors duration-300 text-base md:text-lg">
            {post.excerpt}
          </p>
        </div>

        <div className="space-y-8">
          <div className="flex flex-wrap gap-2">
            {post.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="flex items-center gap-1.5 px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-full bg-zinc-800/80 text-zinc-400 border border-white/5 group-hover:border-primary-accent/30 group-hover:text-zinc-200 transition-all duration-300">
                <Tag className="w-3 h-3 text-primary-accent/60" />
                {tag}
              </span>
            ))}
          </div>

          <div className="pt-8 border-t border-white/5 flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-500 uppercase tracking-widest">{formattedDate}</span>
            <div className="flex items-center gap-2 text-primary-accent font-black text-xs uppercase tracking-tighter group/btn">
              <span>Read Story</span>
              <div className="w-8 h-8 rounded-full border border-primary-accent/20 flex items-center justify-center group-hover/btn:bg-primary-accent group-hover/btn:text-black transition-all duration-300">
                <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BlogSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgOverlayRef = useRef<HTMLDivElement>(null);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    align: 'start',
    containScroll: 'trimSnaps',
    dragFree: true
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data, error } = await supabase
          .from('blog_posts')
          .select('*')
          .eq('published', true)
          .order('created_at', { ascending: false });

        if (error || !data || data.length === 0) {
          setPosts(fallbackPosts);
        } else {
          setPosts(data as BlogPost[]);
        }
      } catch (error) {
        console.error('Error fetching blog posts:', error);
        setPosts(fallbackPosts);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  useEffect(() => {
    if (!sectionRef.current || loading) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.blog-heading > *', 
        { y: 60, opacity: 0 }, 
        {
          y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power4.out',
          scrollTrigger: { trigger: '.blog-heading', start: 'top 85%' }
        }
      );
      gsap.fromTo('.blog-carousel-container', 
        { x: 100, opacity: 0 }, 
        {
          x: 0, opacity: 1, duration: 1.2, ease: 'power4.out',
          scrollTrigger: { trigger: '.blog-carousel-container', start: 'top 85%' }
        }
      );
      const bgTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          end: 'bottom 30%',
          scrub: 1,
        }
      });
      
      bgTl.fromTo(bgOverlayRef.current,
        { opacity: 0 },
        { opacity: 0.15, duration: 1, ease: 'none' }
      )
      .to(bgOverlayRef.current, { opacity: 0.08, duration: 1, ease: 'none' })
      .to(bgOverlayRef.current, { opacity: 0, duration: 1, ease: 'none' });
    }, sectionRef);
    return () => ctx.revert();
  }, [loading]);

  return (
    <>
      <section ref={sectionRef} id="blog" className="py-40 bg-black relative overflow-hidden">
        {/* Animated Theme Background Overlay */}
        <div ref={bgOverlayRef} className="absolute inset-0 pointer-events-none bg-primary-accent transition-colors duration-500" />
        
        {/* Ambient background elements */}
        <div className="absolute top-1/4 -right-20 w-[500px] h-[500px] bg-primary-accent/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 -left-20 w-[600px] h-[600px] bg-primary-accent/5 rounded-full blur-[150px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6">
          <div className="blog-heading mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-px bg-primary-accent" />
                <span className="text-primary-accent text-sm font-black uppercase tracking-[0.3em]">Notebook</span>
              </div>
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-none tracking-tighter mb-8">
                LATEST <span className="text-transparent stroke-white" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.3)' }}>INSIGHTS</span>
              </h2>
              <p className="text-zinc-500 text-lg md:text-xl max-w-lg leading-relaxed">
                A collection of technical notes, shared experiences, and explorations in modern software engineering.
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <button 
                onClick={scrollPrev}
                className="group w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-500 text-white"
                aria-label="Previous slide"
              >
                <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={scrollNext}
                className="group w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-500 text-white"
                aria-label="Next slide"
              >
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <div className="blog-carousel-container relative">
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex gap-6">
                {loading ? (
                  Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="flex-[0_0_90%] md:flex-[0_0_40%] lg:flex-[0_0_31%] h-[420px] rounded-[2.5rem] bg-zinc-900/50 border border-white/5 animate-pulse" />
                  ))
                ) : (
                  posts.map((post) => (
                    <div key={post.id} className="flex-[0_0_90%] md:flex-[0_0_45%] lg:flex-[0_0_32%] min-w-0">
                      <BlogCard post={post} onClick={() => setSelectedPost(post)} />
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
          
          <div className="mt-20 flex justify-center">
            <div className="h-px w-full max-w-xs bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>
        </div>
      </section>

      {selectedPost && <BlogModal post={selectedPost} onClose={() => setSelectedPost(null)} />}
      
      <style jsx global>{`
        .stroke-white {
          -webkit-text-fill-color: transparent;
        }
      `}</style>
    </>
  );
}
