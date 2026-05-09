import { motion } from 'motion/react';
import { Download, Mail } from 'lucide-react';

export default function About() {
  const bioText = "Results-driven IT professional with 3+ years of experience across SEO, Semantic SEO, Web Development, Digital PR, and Analytics. Skilled in improving organic visibility, optimizing website performance, and building technical solutions that support business growth.";
  const words = bioText.split(" ");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.02, delayChildren: 0.2 }
    }
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 15, filter: 'blur(8px)' },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <section id="about" className="section-base">
      <div className="section-inner">

        <p className="section-label">About</p>

        <div className="flex flex-col lg:flex-row gap-12 xl:gap-20 items-start">

          {/* ── Photo ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="w-full lg:w-[38%] shrink-0"
          >
            <div className="relative aspect-[3/4] w-full max-w-xs mx-auto lg:mx-0 overflow-hidden rounded-xl">
              <motion.img
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                src="/photo.jpeg"
                alt="Muhammed Shaikh"
                loading="lazy"
                width={400}
                height={533}
                className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-[filter] duration-700"
              />
              <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-bg-primary/50 to-transparent pointer-events-none" />
              <div className="absolute inset-0 border border-text-muted/10 rounded-xl pointer-events-none" />
            </div>
            <div className="mt-4 flex justify-center lg:justify-start items-center text-text-primary text-[10px] uppercase tracking-[0.4em] font-body">
              Muhammed Shaikh
            </div>
          </motion.div>

          {/* ── Content ── */}
          <div className="flex-1">
            <motion.h2 
              initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="section-heading"
            >
             Engineering <br />Digital Growth
            </motion.h2>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="text-text-muted font-body text-base leading-relaxed mb-10 flex flex-wrap"
            >
              {words.map((word, i) => (
                <motion.span key={i} variants={wordVariants} className="mr-[0.25em] mb-1">
                  {word}
                </motion.span>
              ))}
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap gap-3"
            >
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-text-primary text-bg-primary px-6 py-3 rounded-full font-body uppercase tracking-wider text-xs hover:bg-accent hover:text-bg-primary transition-colors duration-300"
              >
                Download CV
                <Download className="w-3.5 h-3.5" />
              </a>
              <a
                href="mailto:shaikhmuhammed333@gmail.com"
                className="inline-flex items-center gap-2.5 border border-text-muted/20 px-6 py-3 rounded-full font-body uppercase tracking-wider text-xs text-text-muted hover:text-text-primary hover:border-text-muted/50 transition-all duration-300"
              >
                Get in Touch
                <Mail className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
