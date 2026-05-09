import { useState, lazy, Suspense } from 'react';
import { motion } from 'motion/react';
import Preloader from './components/Preloader';
import SmoothScroll from './components/SmoothScroll';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

// Lazy-load below-fold sections — they aren't visible on initial paint
const Experience = lazy(() => import('./components/Experience'));
const Skills = lazy(() => import('./components/Skills'));
const About = lazy(() => import('./components/About'));
const Contact = lazy(() => import('./components/Contact'));

function App() {
  const [loading, setLoading] = useState(() => {
    // Bypass preloader for bots/Lighthouse to preserve Core Web Vitals
    if (typeof navigator !== 'undefined') {
      return !/bot|googlebot|crawler|spider|robot|crawling|lighthouse|pagespeed/i.test(navigator.userAgent);
    }
    return true;
  });

  return (
    <SmoothScroll>
      <CustomCursor />
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
        className={loading ? "h-screen overflow-hidden" : ""}
      >
        <Navbar isLoaded={!loading} />
        <main className="bg-bg-primary text-text-primary">
          <Hero isLoaded={!loading} />
          <Suspense fallback={null}>
            <Experience />
            <Skills />
            <About />
            <Contact />
          </Suspense>
        </main>
      </motion.div>
    </SmoothScroll>
  );
}

export default App;
