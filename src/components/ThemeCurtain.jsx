import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';

// An SVG curve that sweeps from top to bottom
export default function ThemeCurtain({ isActive, targetIsDark, onCover }) {
  const [windowDimensions, setWindowDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setWindowDimensions({ width: window.innerWidth, height: window.innerHeight });
    const handleResize = () => setWindowDimensions({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (windowDimensions.width === 0) return null;

  // The overlay color will be the destination background color.
  // Dark mode bg: #0a0a0a, Light mode bg: #f2f2f2
  const overlayColor = targetIsDark ? '#0a0a0a' : '#f2f2f2';

  // SVG Path Definitions
  // ViewBox is set to 100x100 but scaled up via preserveAspectRatio="none"
  const curveHeight = 150; // Dynamic curve offset

  // 1. Initial State: Flat top, zero height.
  const initialPath = `
    M 0 0
    Q 50 0 100 0
    L 100 0
    Q 50 0 0 0
    Z
  `;

  // 2. Cover State: Flat top, covers screen, curved bottom pushing downwards.
  const enterPath = `
    M 0 0
    Q 50 0 100 0
    L 100 100
    Q 50 150 0 100
    Z
  `;

  // 3. Exit State: Top edge drops to bottom but curves upwards, bottom flattens out.
  const exitPath = `
    M 0 100
    Q 50 50 100 100
    L 100 100
    Q 50 100 0 100
    Z
  `;

  // We orchestrate the animation manually using Framer Motion variants
  const variants = {
    initial: {
      d: initialPath,
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
    },
    enter: {
      d: enterPath,
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
    },
    exit: {
      d: exitPath,
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
    }
  };

  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          key="curtain"
          className="fixed inset-0 z-[150] pointer-events-none"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { delay: 0.8, duration: 0.1 } }}
        >
          <svg
            className="absolute top-0 left-0 w-full h-[100vh] overflow-visible"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <motion.path
              fill={overlayColor}
              variants={variants}
              initial="initial"
              animate="enter"
              exit="exit"
              onAnimationComplete={(definition) => {
                // When enter animation (the sweep down) completes, we hit 'enter' definition.
                // We then call onCover so the theme swaps underneath.
                if (definition === "enter") {
                  onCover();
                }
              }}
            />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
