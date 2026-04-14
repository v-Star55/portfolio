import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { gsap } from 'gsap';
import { Palette, Check } from 'lucide-react';

const themes = [
  { id: 'dark', name: 'Midnight', color: 'bg-zinc-950', accent: 'bg-cyan-400' },
  { id: 'light', name: 'Daylight', color: 'bg-white', accent: 'bg-cyan-600' },
  { id: 'theme-purple', name: 'Amethyst', color: 'bg-[#0f0b1e]', accent: 'bg-violet-400' },
  { id: 'theme-emerald', name: 'Emerald', color: 'bg-[#06100c]', accent: 'bg-emerald-400' },
  { id: 'theme-amber', name: 'Amber', color: 'bg-[#1c1208]', accent: 'bg-amber-500' },
  { id: 'theme-designer', name: 'Designer', color: 'bg-[#f3f2eb]', accent: 'bg-[#004d2c]' },
];

export function ThemeSelector() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const handleThemeChange = (newTheme: string, e: React.MouseEvent) => {
    if (newTheme === theme) return;

    const transitionCircle = document.createElement('div');
    transitionCircle.className = `fixed rounded-full pointer-events-none z-[100] ${newTheme} bg-background`;
    transitionCircle.style.width = '0px';
    transitionCircle.style.height = '0px';
    transitionCircle.style.left = `${e.clientX}px`;
    transitionCircle.style.top = `${e.clientY}px`;
    transitionCircle.style.transform = 'translate(-50%, -50%)';
    
    document.body.appendChild(transitionCircle);

    const tl = gsap.timeline({
      onComplete: () => {
        transitionCircle.remove();
      }
    });

    tl.to(transitionCircle, {
      width: '300vw',
      height: '300vw',
      duration: 1,
      ease: 'power2.inOut',
      onStart: () => {
        // Change theme halfway through for a seamless transition
        gsap.delayedCall(0.5, () => setTheme(newTheme));
      }
    }).to(transitionCircle, {
      opacity: 0,
      duration: 0.3,
    });

    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-all flex items-center gap-2"
        aria-label="Open palette"
      >
        <Palette className="w-4 h-4" />
        <span className="text-xs font-medium hidden lg:inline">Theme</span>
      </button>

      {isOpen && (
        <>
          <button 
            className="fixed inset-0 z-[60] w-full h-full cursor-default" 
            onClick={() => setIsOpen(false)} 
            aria-label="Close menu"
          />
          <div className="absolute right-0 mt-2 p-2 bg-zinc-900/90 backdrop-blur-md border border-white/10 rounded-xl shadow-2xl z-[70] min-w-[200px] animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="grid grid-cols-1 gap-1">
              {themes.map((t) => (
                <button
                  key={t.id}
                  onClick={(e) => handleThemeChange(t.id, e)}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg transition-all ${
                    theme === t.id ? 'bg-white/10 text-white' : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full border border-white/10 ${t.color}`} />
                    <div className={`w-2 h-2 rounded-full ${t.accent}`} />
                    <span className="text-sm font-medium">{t.name}</span>
                  </div>
                  {theme === t.id && <Check className="w-3 h-3 text-primary-accent" />}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
