'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { supabase, type BlogPost } from '@/lib/supabase';
import { BookOpen, Tag, Clock, ChevronRight, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

function BlogModal({ post, onClose }: { post: BlogPost; onClose: () => void }) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!modalRef.current) return;
    gsap.fromTo(modalRef.current, { y: 40, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.35, ease: 'power3.out' });
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const formattedDate = new Date(post.created_at).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  });

  const readTime = Math.ceil(post.content.split(' ').length / 200);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-md" onClick={onClose}>
      <div
        ref={modalRef}
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-card border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between p-5 bg-card/95 backdrop-blur-sm border-b border-white/5">
          <div className="flex items-center gap-3 text-xs text-zinc-500">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {readTime} min read
            </span>
            <span>·</span>
            <span>{formattedDate}</span>
          </div>
          <button onClick={onClose} className="p-2 text-zinc-500 hover:text-white transition-colors rounded-lg hover:bg-white/5">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 md:p-8">
          <div className="flex flex-wrap gap-1.5 mb-4">
            {post.tags.map((tag) => (
              <span key={tag} className="px-2.5 py-0.5 text-xs rounded-full bg-primary-accent/10 text-primary-accent border border-primary-accent/20">
                {tag}
              </span>
            ))}
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6 leading-tight">{post.title}</h2>
          <div className="prose prose-invert prose-sm max-w-none text-zinc-300 leading-relaxed">
            {post.content.split('\n\n').map((paragraph, i) => {
              if (paragraph.startsWith('## ')) {
                return <h3 key={i} className="text-lg font-bold text-foreground mt-6 mb-3">{paragraph.replace('## ', '')}</h3>;
              }
              if (paragraph.startsWith('```')) {
                const code = paragraph.replace(/```\w*\n?/, '').replace('```', '');
                return (
                  <pre key={i} className="bg-background rounded-lg p-4 text-xs text-primary-accent overflow-x-auto my-4 border border-white/5">
                    <code>{code}</code>
                  </pre>
                );
              }
              return <p key={i} className="mb-4 text-zinc-400 leading-relaxed">{paragraph}</p>;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function BlogSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    supabase
      .from('blog_posts')
      .select('*')
      .eq('published', true)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setPosts(data ?? []);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!sectionRef.current || loading) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.blog-heading', { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.blog-heading', start: 'top 85%' }
      });
      gsap.fromTo('.blog-card', { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: '.blog-card', start: 'top 88%' }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [loading]);

  return (
    <>
      <section ref={sectionRef} id="blog" className="py-32 bg-background relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="blog-heading text-center mb-16">
            <div className="mb-3 text-primary-accent text-sm font-semibold tracking-widest uppercase">Notes</div>
            <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
              Micro-Blog <span className="text-primary-accent">&amp; Notes</span>
            </h2>
            <p className="text-zinc-500 max-w-xl mx-auto">
              Short-form thoughts on things I&apos;ve built, broken, and learned.
            </p>
          </div>

          {loading ? (
            <div className="grid md:grid-cols-3 gap-5">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-64 rounded-2xl bg-card border border-white/5 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-5">
              {posts.map((post) => {
                const readTime = Math.ceil(post.content.split(' ').length / 200);
                const formattedDate = new Date(post.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

                return (
                  <button
                    key={post.id}
                    className="blog-card text-left p-6 rounded-2xl bg-card border border-white/5 hover:border-primary-accent/20 transition-all duration-300 group hover:shadow-[0_0_40px_rgba(var(--primary-accent),0.06)] relative overflow-hidden"
                    onClick={() => setSelectedPost(post)}
                  >
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-accent/0 group-hover:via-primary-accent/40 to-transparent transition-all duration-500" />
                    <div className="flex items-center justify-between mb-4">
                      <BookOpen className="w-5 h-5 text-primary-accent/60" />
                      <div className="flex items-center gap-1 text-xs text-zinc-600">
                        <Clock className="w-3 h-3" />
                        {readTime} min
                      </div>
                    </div>
                    <h3 className="font-bold text-foreground mb-3 leading-tight group-hover:text-primary-accent transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-zinc-500 leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="flex items-center gap-1 px-2 py-0.5 text-xs rounded-full bg-zinc-800 text-zinc-400">
                          <Tag className="w-2.5 h-2.5" />
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-xs text-zinc-600">
                      <span>{formattedDate}</span>
                      <ChevronRight className="w-4 h-4 group-hover:text-primary-accent group-hover:translate-x-1 transition-all" />
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {selectedPost && <BlogModal post={selectedPost} onClose={() => setSelectedPost(null)} />}
    </>
  );
}
