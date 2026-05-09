import { motion } from 'motion/react';
import { Mail, Briefcase, Phone } from 'lucide-react';
import WordReveal from './WordReveal';

export default function Contact() {
  return (
    <section id="contact" className="section-base">
      <div className="section-inner flex flex-col items-center text-center">

        <p className="section-label">What's Next?</p>

        <motion.h2
          initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-display uppercase tracking-tighter mb-8 max-w-3xl"
        >
          Get In Touch
        </motion.h2>

        <WordReveal
          text="Have a question, an opportunity, or just want to say hi? I'll get back to you."
          className="text-text-muted max-w-md mx-auto font-body text-base leading-relaxed mb-12 justify-center"
          delay={0.2}
        />

        <motion.div
          initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ delay: 0.35 }}
          className="flex flex-col sm:flex-row gap-3 mb-20"
        >
          <a
            href="mailto:shaikhmuhammed333@gmail.com"
            className="flex items-center gap-2.5 px-6 py-3 rounded-full border border-text-muted/20 hover:border-text-primary hover:bg-text-primary hover:text-bg-primary transition-all duration-300 font-body uppercase text-xs tracking-wider"
          >
            <Mail className="w-3.5 h-3.5" />
            Say Hello
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-6 py-3 rounded-full border border-text-muted/20 hover:border-text-muted/50 transition-all duration-300 font-body uppercase text-xs tracking-wider text-text-muted hover:text-text-primary"
          >
            <Briefcase className="w-3.5 h-3.5" />
            LinkedIn
          </a>
          <a
            href="tel:+919377440240"
            className="flex items-center gap-2.5 px-6 py-3 rounded-full border border-text-muted/20 hover:border-text-muted/50 transition-all duration-300 font-body uppercase text-xs tracking-wider text-text-muted hover:text-text-primary"
          >
            <Phone className="w-3.5 h-3.5" />
            +91 93774 40240
          </a>
        </motion.div>

        <div className="w-full flex flex-col sm:flex-row justify-between items-center text-text-muted/40 font-body text-xs pt-8 border-t border-text-muted/10 gap-2">
          <p>© 2026 Muhammed Shaikh. All rights reserved.</p>
          <p>Ahmedabad, Gujarat, India</p>
        </div>
      </div>
    </section>
  );
}
