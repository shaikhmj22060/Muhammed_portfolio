import { motion } from 'motion/react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.02, delayChildren: 0 }
  }
};

const wordVariants = {
  hidden: { opacity: 0, y: 14, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
  }
};

/**
 * Reveals text word-by-word with a staggered blur + slide-up effect.
 * @param {string} text - The text to animate.
 * @param {string} className - Classes for the wrapper div.
 * @param {number} delay - Optional delay in seconds before stagger starts.
 * @param {string} margin - IntersectionObserver margin (default '-60px').
 */
export default function WordReveal({ text, className = '', delay = 0, margin = '-60px' }) {
  const words = text.split(' ');

  const customContainer = {
    ...containerVariants,
    visible: {
      ...containerVariants.visible,
      transition: {
        ...containerVariants.visible.transition,
        delayChildren: delay,
      }
    }
  };

  return (
    <motion.p
      variants={customContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin }}
      className={`flex flex-wrap ${className}`}
    >
      {words.map((word, i) => (
        <motion.span key={i} variants={wordVariants} className="mr-[0.25em]">
          {word}
        </motion.span>
      ))}
    </motion.p>
  );
}
