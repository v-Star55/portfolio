'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CircleAlert as AlertCircle, Loader as Loader2, ArrowRight, ExternalLink } from 'lucide-react';
import { personalInfo } from '@/lib/data';

if (globalThis.window !== undefined) {
  gsap.registerPlugin(ScrollTrigger);
}

type FormState = 'idle' | 'loading' | 'success' | 'error';

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [formState, setFormState] = useState<FormState>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Reveal the whole container with a smooth lift
      gsap.fromTo(containerRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.5,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          }
        }
      );

      // Staggered reveal for form rows
      gsap.fromTo('.form-row',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.form-row',
            start: 'top 85%',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('loading');
    setErrorMessage('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to send');
      setFormState('success');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setFormState('error');
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong');
    }
  };

  const inputClasses = `
    peer w-full bg-transparent border-b border-white/10 py-6 
    text-2xl md:text-3xl font-light text-foreground
    placeholder:text-transparent focus:outline-none focus:border-accent
    transition-all duration-500
  `;

  const labelClasses = `
    absolute left-0 top-10 text-2xl md:text-3xl font-light text-muted-foreground/30
    pointer-events-none transition-all duration-500
    peer-focus:top-2 peer-focus:text-xs peer-focus:text-accent peer-focus:tracking-widest peer-focus:uppercase peer-focus:font-bold
    peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-accent peer-[:not(:placeholder-shown)]:tracking-widest peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:font-bold
  `;

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative min-h-screen py-32 flex flex-col justify-center bg-background overflow-hidden"
    >
      {/* Subtle Grain Texture Background */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none grain-texture" />
      
      <div ref={containerRef} className="max-w-5xl mx-auto px-6 md:px-12 w-full relative z-10 opacity-0">
        
        {/* Massive Minimalist Heading */}
        <div className="mb-24 md:mb-32">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent">Status: Available for projects</span>
          </div>
          <h2 className="font-syne text-[clamp(2.5rem,8vw,6rem)] font-bold leading-[1] tracking-tight text-foreground max-w-4xl">
            LET&apos;S START A <br />
            <span className="text-muted-foreground/20">CONVERSATION.</span>
          </h2>
        </div>

        {formState === 'success' ? (
          <div className="py-20 flex flex-col items-start space-y-8 animate-in fade-in slide-in-from-bottom-10 duration-1000">
            <div className="w-24 h-[1px] bg-accent" />
            <h3 className="text-4xl md:text-5xl font-bold">Message Sent.</h3>
            <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-xl">
              Thank you for reaching out. I personally review every message and will get back to you within 24 hours.
            </p>
            <button
              onClick={() => setFormState('idle')}
              className="group flex items-center gap-4 text-accent font-bold text-sm uppercase tracking-[0.3em] overflow-hidden"
            >
              <span className="relative">
                <span>Send Another</span>
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-accent translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-500" />
              </span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-500" />
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-0">
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-0">
              <div className="form-row relative pt-8">
                <input
                  type="text"
                  required
                  id="name"
                  placeholder="name"
                  className={inputClasses}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <label htmlFor="name" className={labelClasses}>YOUR NAME *</label>
              </div>

              <div className="form-row relative pt-8">
                <input
                  type="email"
                  required
                  id="email"
                  placeholder="email"
                  className={inputClasses}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                <label htmlFor="email" className={labelClasses}>EMAIL ADDRESS *</label>
              </div>
            </div>

            <div className="form-row relative pt-8">
              <input
                type="text"
                id="subject"
                placeholder="subject"
                className={inputClasses}
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
              />
              <label htmlFor="subject" className={labelClasses}>SUBJECT</label>
            </div>

            <div className="form-row relative pt-8">
              <textarea
                required
                id="message"
                rows={1}
                placeholder="message"
                className={`${inputClasses} resize-none min-h-[120px] pt-8`}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              <label htmlFor="message" className={labelClasses}>HOW CAN I HELP? *</label>
            </div>

            <div className="form-row pt-16 flex flex-col md:flex-row md:items-center justify-between gap-12">
              <div className="space-y-2">
                {formState === 'error' && (
                  <p className="text-destructive text-xs uppercase tracking-widest font-bold flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    {errorMessage || 'Failed to send message. Please try again.'}
                  </p>
                )}
                <p className="text-muted-foreground/40 text-[10px] uppercase tracking-[0.4em]">
                  * Required fields. All data is processed securely.
                </p>
              </div>

              <button
                type="submit"
                disabled={formState === 'loading'}
                className="group relative flex items-center gap-8 py-4 disabled:opacity-50"
              >
                <div className="text-3xl md:text-4xl font-bold tracking-tight uppercase group-hover:text-accent transition-colors duration-500">
                  {formState === 'loading' ? 'SENDING...' : 'SEND MESSAGE'}
                </div>
                <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:border-accent transition-all duration-500">
                  {formState === 'loading' ? (
                    <Loader2 className="w-6 h-6 animate-spin text-accent" />
                  ) : (
                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:rotate-[-45deg] transition-all duration-500" />
                  )}
                </div>
              </button>
            </div>
          </form>
        )}

            <div className="mt-24 pt-12 flex justify-between border-t border-white/5 gap-12">
              <div className="space-y-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground/40">Inquiries</p>
                <div className="space-y-2">
                  <a href={`mailto:${personalInfo.email}`} className="text-lg hover:text-accent transition-colors block underline-offset-8 decoration-accent/20 hover:underline">
                    SEND AN EMAIL
                  </a>
                  <a href={`tel:${personalInfo.phone}`} className="text-lg hover:text-accent transition-colors block underline-offset-8 decoration-accent/20 hover:underline">
                    {personalInfo.phone}
                  </a>
                </div>
              </div>
              <div className="space-y-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground/40">Say Hello</p>
                <div className="flex flex-col gap-6">
                  <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover:text-accent transition-colors flex items-center gap-1">
                    LINKEDIN <ExternalLink className="w-3 h-3" />
                  </a>
                  <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover:text-accent transition-colors flex items-center gap-1">
                    GITHUB <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
              <div className="space-y-4 md:text-right">
                <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground/40">Location</p>
                <p className="text-lg text-foreground font-light">{personalInfo.location}</p>
              </div>
            </div>

      </div>
    </section>
  );
}
