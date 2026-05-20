export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  tags: string[];
  published: boolean;
  created_at: string;
  updated_at: string;
};

export type ContactMessage = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const mockBlogPosts: BlogPost[] = [
  {
    id: 'post-1',
    title: 'Building an Ultra-Fast Portfolio with Next.js & GSAP',
    slug: 'building-portfolio-nextjs-gsap',
    excerpt: 'An in-depth look at crafting high-performance, smooth-scrolling visual portfolios using modern web tools and animation libraries.',
    content: `Building a modern developer portfolio requires balancing performance, aesthetics, and user experience. By combining Next.js 14 and GSAP, we can achieve high-fidelity animations without sacrificing core web vitals.

## Why GSAP?
Unlike CSS transitions, GSAP offers robust control over timeline sequencing and scroll-triggered animations. When paired with React's refs, we can guarantee animations only trigger once the component is fully mounted.

## Optimizing Next.js for Motion
To ensure smooth 60fps animations:
1. Use the 'use client' directive selectively to keep critical landing components lightweight.
2. Leverage GSAP's scrollTrigger.matchMedia to disable heavy timelines on low-end mobile devices.
3. Minimize layout shifts by setting fixed dimensions on animated elements.

\`\`\`javascript
// Sample scrolltrigger configuration
gsap.fromTo(".fade-in", 
  { opacity: 0, y: 30 }, 
  { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
);
\`\`\`

## Conclusion
A premium portfolio isn't just about what you show—it's about how it feels. Dynamic animations and micro-interactions elevate a standard resume into an immersive experience.`,
    tags: ['Next.js', 'GSAP', 'Aesthetics', 'Performance'],
    published: true,
    created_at: '2026-05-18T12:00:00Z',
    updated_at: '2026-05-18T12:00:00Z',
  },
  {
    id: 'post-2',
    title: 'The Art of Clean Code: Structuring Scalable React Applications',
    slug: 'art-of-clean-code-react',
    excerpt: 'Best practices and architectural patterns for organizing directories, managing shared states, and keeping components highly reusable.',
    content: `As React applications grow, file structure and component architecture can quickly become chaotic. Maintaining a clean codebase requires discipline, structured patterns, and atomic design principles.

## Core Directory Architecture
A highly scaleable file structure separates components based on their reuse level:
- **/components/ui**: Atomic elements (buttons, inputs, badges).
- **/components/sections**: Page-level sections (Hero, About, Contact).
- **/hooks**: Custom hook logic separated from presentation.
- **/lib**: Third-party client integrations and utility helpers.

## Keeping Components Focused
A component should ideally do one thing well. If a component contains layout markup, async fetching, and state validation all in one file, it's a prime candidate for refactoring. Extract custom hooks for complex business logic, allowing your JSX to remain clean and readable.

## Conclusion
Investing time in structuring your folder system and defining clear responsibilities for components will pay dividends in developer velocity and code clarity.`,
    tags: ['React', 'Clean Code', 'Architecture'],
    published: true,
    created_at: '2026-05-15T10:30:00Z',
    updated_at: '2026-05-15T10:30:00Z',
  },
  {
    id: 'post-3',
    title: 'Mastering Tailwind CSS: Beyond the Basics',
    slug: 'mastering-tailwind-css',
    excerpt: 'Deep dive into CSS custom properties, arbitrary variants, and dynamic theme customization with Tailwind CSS.',
    content: `Tailwind CSS is much more than utility classes. By unlocking the utility grid and customized properties, you can design highly versatile components.

## Dynamic Themes with CSS Variables
Instead of hardcoding colors like bg-zinc-900, define them using custom CSS variables mapped in your tailwind.config.js:

\`\`\`css
:root {
  --background: 0 0% 100%;
  --primary: 262.1 83.3% 57.8%;
}
\`\`\`

Then reference them inside Tailwind config:
\`\`\`javascript
theme: {
  extend: {
    colors: {
      background: "hsl(var(--background))",
      primary: "hsl(var(--primary))",
    }
  }
}
\`\`\`

## Leveraging Arbitrary Variants
Tailwind's arbitrary variants allow you to target specific child elements directly in your class names, reducing the need for custom CSS files. For example, [&_p]:text-zinc-400 formats all paragraph children of that container!

## Conclusion
By adopting advanced Tailwind patterns, your stylesheets remain tiny, your markup stays expressive, and multi-theme configuration becomes incredibly straightforward.`,
    tags: ['CSS', 'TailwindCSS', 'Web Design'],
    published: true,
    created_at: '2026-05-12T08:15:00Z',
    updated_at: '2026-05-12T08:15:00Z',
  },
];

export const supabase = {
  from: (table: string) => ({
    select: (columns?: string) => ({
      eq: (col: string, val: any) => ({
        order: (col2: string, opts: { ascending: boolean }) => {
          let data = [...mockBlogPosts];
          if (col === 'published') {
            data = data.filter((p) => p.published === val);
          }
          data.sort((a, b) => {
            const timeA = new Date(a.created_at).getTime();
            const timeB = new Date(b.created_at).getTime();
            return opts.ascending ? timeA - timeB : timeB - timeA;
          });
          return Promise.resolve({ data, error: null });
        },
      }),
    }),
  }),
};
