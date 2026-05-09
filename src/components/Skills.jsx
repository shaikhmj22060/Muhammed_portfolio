import { motion } from 'motion/react';

const seoTools = ['Google Analytics (GA4)', 'Google Search Console', 'SEMrush', 'Ahrefs', 'Moz', 'Screaming Frog'];
const seoSkills = ['On-page Optimisation', 'Off-page Optimisation', 'Keyword Research', 'Technical SEO', 'Link Building', 'Schema Markup', 'Core Web Vitals', 'Site Audits'];
const devSkills = ['C#', '.NET MVC', 'Angular', 'TypeScript', 'JavaScript', 'HTML / CSS', 'Bootstrap', 'SQL'];
const softSkills = ['Analytical Thinking', 'Stakeholder Reporting', 'PR Campaigns', 'Cross-team Collaboration', 'Problem Solving', 'Attention to Detail'];

function SkillGroup({ title, items, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay }}
    >
      <p className="text-[9px] tracking-[0.45em] uppercase text-accent font-body mb-4">{title}</p>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="px-3.5 py-1.5 rounded-full border border-text-muted/15 text-text-muted text-xs font-body hover:border-text-muted/40 hover:text-text-primary transition-all duration-300 cursor-default"
          >
            {item}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-base">
      <div className="section-inner">
        <motion.p
          initial={{ opacity: 0, y: 10, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          className="section-label"
        >
          Technical Stack
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="section-heading"
        >
          What I Work With
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 md:gap-14">
          <SkillGroup title="SEO" items={seoSkills} delay={0} />
          <SkillGroup title="SEO Tools" items={seoTools} delay={0.1} />
          <SkillGroup title="Development" items={devSkills} delay={0.2} />
          <SkillGroup title="Soft Skills" items={softSkills} delay={0.3} />
        </div>
      </div>
    </section>
  );
}
