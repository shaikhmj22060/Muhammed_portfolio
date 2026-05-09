import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Preloader({ onComplete }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Smooth, realistic easing counter using requestAnimationFrame
    const duration = 2200; // ms
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      // Ease out quart — starts fast, slows down near end
      const eased = 1 - Math.pow(1 - t, 4);
      const value = Math.floor(eased * 100);
      setCount(value);

      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        setCount(100);
        setTimeout(() => {
          setDone(true);
          setTimeout(onComplete, 900);
        }, 500);
      }
    };

    requestAnimationFrame(tick);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-bg-primary flex flex-col overflow-hidden"
        >
          {/* Thin accent line at very top */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: count / 100 }}
            style={{ originX: 0 }}
            transition={{ ease: 'linear', duration: 0 }}
            className="h-[2px] w-full bg-accent absolute top-0 left-0"
          />

          {/* Name — centred vertically */}
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.15 }}
                className="text-[clamp(3.5rem,11vw,11rem)] leading-[0.85] font-display uppercase tracking-tighter text-text-primary text-center"
              >
                Muhammed
              </motion.h1>
            </div>
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.25 }}
                className="text-[clamp(3.5rem,11vw,11rem)] leading-[0.85] font-display uppercase tracking-tighter text-accent text-center"
              >
                Shaikh
              </motion.h1>
            </div>
          </div>

          {/* Bottom bar — label left, percentage right */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex justify-between items-end px-6 md:px-14 pb-6 md:pb-10 pt-4"
          >
            <span className="text-[10px] tracking-[0.4em] uppercase text-text-muted font-body leading-none">
              Loading
            </span>
            <span className="font-display text-4xl md:text-5xl leading-none text-text-primary tabular-nums tracking-tighter">
              {count}
              <span className="text-accent">%</span>
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
