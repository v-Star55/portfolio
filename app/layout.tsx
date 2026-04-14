import './globals.css';
import type { Metadata } from 'next';
import { Inter, Syne } from 'next/font/google';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { CustomCursor } from '@/components/cursor/CustomCursor';
import { Preloader } from '@/components/ui/Preloader';

const inter = Inter({ subsets: ['latin'] });
const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne',
});

export const metadata: Metadata = {
    title: 'Vaibhav Chauhan — Software Engineer',
    description: 'Software Engineer specializing in React, Next.js, Node.js and React Native. Building fast, scalable, and beautiful digital experiences.',
    openGraph: {
    title: 'Vaibhav Chauhan — Software Engineer',
    description: 'Building fast, scalable, and beautiful digital experiences.',
    images: [{ url: 'https://bolt.new/static/og_default.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: [{ url: 'https://bolt.new/static/og_default.png' }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} ${syne.variable}`}>
        <ThemeProvider 
          attribute="class" 
          defaultTheme="dark" 
          enableSystem={false} 
          disableTransitionOnChange
          themes={['light', 'dark', 'theme-purple', 'theme-emerald', 'theme-amber', 'theme-designer']}
        >
          <Preloader />
          <CustomCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
