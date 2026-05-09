import { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ThemeCurtain from './ThemeCurtain';

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    const stored = localStorage.getItem('theme');
    if (stored) return stored === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [targetDark, setTargetDark] = useState(false);

  useEffect(() => {
  }, []); // Run once on mount to establish initial classes

  const handleToggle = () => {
    if (isTransitioning) return;
    setTargetDark(!dark);
    setIsTransitioning(true);
  };

  const executeThemeSwap = () => {
    setDark(targetDark);
    const root = document.documentElement;
    if (targetDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
    
    // As soon as the theme is swapped, tell the curtain to exit
    setIsTransitioning(false);
  };

  return (
    <>
      <button
        onClick={handleToggle}
      aria-label="Toggle theme"
      className="relative w-8 h-8 flex items-center justify-center rounded-full border border-text-muted/20 text-text-muted hover:text-text-primary hover:border-text-muted/50 transition-all duration-300 cursor-none overflow-hidden"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={dark ? 'dark' : 'light'}
          initial={{ y: -20, opacity: 0, rotate: -90 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: 20, opacity: 0, rotate: 90 }}
          transition={{ duration: 0.2 }}
        >
          {dark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
        </motion.div>
        </AnimatePresence>
      </button>

      <ThemeCurtain 
        isActive={isTransitioning} 
        targetIsDark={targetDark} 
        onCover={executeThemeSwap} 
      />
    </>
  );
}
