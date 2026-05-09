import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useLenis } from 'lenis/react';
import ThemeToggle from './ThemeToggle';

const links = [
  { label: 'Experience', target: '#experience' },
  { label: 'Skills', target: '#skills' },
  { label: 'About', target: '#about' },
  { label: 'Contact', target: '#contact' },
];

export default function Navbar({ isLoaded = true }) {
  const [scrolled, setScrolled] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (e, target) => {
    e.preventDefault();
    lenis?.scrollTo(target, { offset: -80, duration: 2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={isLoaded ? { y: 0, opacity: 1 } : { y: -80, opacity: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className={`fixed top-0 inset-x-0 z-40 px-6 md:px-14 py-4 transition-all duration-500 ${
        scrolled ? 'bg-bg-primary/90 backdrop-blur-md border-b border-text-muted/10' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        {/* Logo (Interlocking Monogram Vibe) */}
        <div className="flex-1 flex justify-start">
          <a href="/" className="relative flex items-center group font-display leading-none">
            <span className="text-2xl tracking-tighter text-text-primary relative z-10">M</span>
            <span className="text-3xl tracking-tighter text-accent -ml-2 mt-1 relative z-0 group-hover:text-text-primary transition-colors duration-500">S</span>
          </a>
        </div>

        {/* Nav links — hidden on mobile */}
        <nav className="hidden md:flex items-center justify-center gap-8 flex-1">
          {links.map(({ label, target }) => (
            <a
              key={label}
              href={target}
              onClick={(e) => scrollTo(e, target)}
              className="text-[10px] font-body tracking-[0.35em] uppercase text-text-muted hover:text-text-primary transition-colors duration-300"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Right cluster: theme toggle + hire me */}
        <div className="flex items-center justify-end gap-3 flex-1">
          <ThemeToggle />
          <a
            href="mailto:shaikhmuhammed333@gmail.com"
            className="hidden sm:inline-flex text-[10px] font-body tracking-[0.35em] uppercase border border-text-muted/25 rounded-full px-5 py-2 text-text-muted hover:text-text-primary hover:border-text-muted/60 transition-all duration-300"
          >
            Hire Me
          </a>
        </div>
      </div>
    </motion.header>
  );
}
