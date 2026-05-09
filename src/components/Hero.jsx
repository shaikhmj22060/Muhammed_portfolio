import { motion } from 'motion/react';
import { useLenis } from 'lenis/react';
import { Dot } from 'lucide-react';

const heroWords = "Crafting high-performance web experiences and executing data-driven strategies to scale digital growth. Transforming complex problems into elegant solutions.".split(' ');

const wordContainerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.025, delayChildren: 0.45 } }
};
const wordVariants = {
  hidden: { opacity: 0, y: 12, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
};

export default function Hero({ isLoaded = true }) {
  const lenis = useLenis();

  const scrollToNext = (e) => {
    e.preventDefault();
    lenis?.scrollTo('#experience', { offset: -80, duration: 2.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
  };

  return (
    <section className="min-h-[100dvh] flex flex-col px-6 md:px-14 pt-28 md:pt-40 pb-6 md:pb-10 relative overflow-hidden">

      {/* ── Name block — pushed slightly above center for better optical balance ── */}
      <div className="max-w-7xl w-full mx-auto flex-1 flex flex-col gap-0 mt-4 md:mt-12">

        <motion.div
          initial={{ opacity: 0, y: 10, filter: 'blur(8px)' }}
          animate={isLoaded ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 10, filter: 'blur(8px)' }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-[10px] md:text-xs tracking-[0.1em] sm:tracking-[0.3em] md:tracking-[0.45em] uppercase text-text-muted font-body mb-5 md:mb-6 flex flex-wrap items-center sm:gap-x-0 leading-relaxed"
        >
          <span className="flex items-center whitespace-nowrap">
            Web Development <Dot className="text-accent shrink-0 -mx-1 sm:mx-0" size={24}/>
          </span>
          <span className="flex items-center whitespace-nowrap">
            SEO <Dot className="text-accent shrink-0 -mx-1 sm:mx-0" size={24}/>
          </span>
          <span className="whitespace-nowrap">
            Digital Marketing & PR
          </span>
        </motion.div>

        {/* Clipped name reveal */}
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: '102%', filter: 'blur(8px)' }}
            animate={isLoaded ? { y: 0, filter: 'blur(0px)' } : { y: '102%', filter: 'blur(8px)' }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="text-[clamp(3.5rem,11vw,11rem)] leading-[0.85] font-display uppercase tracking-tighter"
          >
            Muhammed<br />
            <span className="text-accent">Shaikh</span>
          </motion.h1>
        </div>

        {/* ── Intro bio — word-by-word reveal — gated by isLoaded ── */}
        <motion.div
          variants={wordContainerVariants}
          initial="hidden"
          animate={isLoaded ? 'visible' : 'hidden'}
          className="mt-12 md:mt-16 max-w-xs sm:max-w-sm md:max-w-md flex flex-wrap"
        >
          {heroWords.map((word, i) => (
            <motion.span key={i} variants={wordVariants} className="mr-[0.25em] mb-0.5 text-text-muted font-body text-[13px] md:text-base leading-relaxed">
              {word}
            </motion.span>
          ))}
        </motion.div>

      </div>

      {/* ── Bottom bar: status | scroll | location ── */}
      <motion.div
        initial={{ opacity: 0, filter: 'blur(8px)' }}
        animate={isLoaded ? { opacity: 1, filter: 'blur(0px)' } : { opacity: 0, filter: 'blur(8px)' }}
        transition={{ delay: 1, duration: 0.8 }}
        className="max-w-7xl mx-auto w-full flex justify-between items-end pt-8 relative"
      >
        {/* Left: Status */}
        <div className="inline-flex items-center gap-2 md:gap-3 pb-2 z-10">
          <span className="relative flex h-1.5 w-1.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-70" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent" />
          </span>
          <span className="text-[9px] font-body tracking-[0.1em] md:tracking-[0.3em] uppercase text-text-primary">Open to work</span>
        </div>

        {/* Center: Scroll indicator (absolute centered) */}
        <div className="absolute left-1/2 bottom-0 -translate-x-1/2 flex flex-col items-center gap-2 z-0">
          <button
            onClick={scrollToNext}
            aria-label="Scroll down"
            className="group flex flex-col items-center gap-2 cursor-none"
          >
            <span className="text-[9px] tracking-[0.2em] md:tracking-[0.45em] uppercase text-text-muted group-hover:text-text-primary transition-colors duration-300 font-body">
              Scroll
            </span>
            <div className="relative h-10 md:h-12 w-px bg-text-muted/20 overflow-hidden">
              <motion.div
                className="absolute top-0 left-0 w-full bg-accent"
                animate={{ height: ['0%', '100%', '0%'] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.4 }}
              />
            </div>
          </button>
        </div>

        {/* Right: CTA */}
        <a 
          href="#contact"
          className="text-[9px] tracking-[0.1em] md:tracking-[0.35em] uppercase text-text-primary font-body text-right pb-2 z-10 hover:text-accent transition-colors underline underline-offset-[6px] decoration-text-muted/30 hover:decoration-accent"
        >
          Let's Talk
        </a>
      </motion.div>

      {/* Subtle bg glow */}
      <div className="absolute top-1/3 right-0 w-[45vw] h-[45vw] bg-accent/5 rounded-full blur-[130px] -z-10 pointer-events-none" />
    </section>
  );
}
