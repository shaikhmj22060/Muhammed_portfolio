import { motion } from 'motion/react';
import WordReveal from './WordReveal';

const experiences = [
  {
    company: 'News Reach',
    role: 'Operations Executive',
    period: 'Aug 2025 – Jan 2026',
    tags: ['PR Campaigns', 'Stakeholder Reports', 'Media Outreach'],
    desc: 'Managed end-to-end PR campaign operations — media outreach, coordination, and structured performance reporting to support leadership decision-making.',
  },
  {
    company: 'WP-Event Manager / TJF (Germany)',
    role: 'Digital Marketing Executive',
    period: 'May 2025 – Jun 2025',
    tags: ['SEO Audits', 'GA4', 'GSC', 'International Client'],
    desc: 'Short-term international project. Conducted technical SEO audits, keyword research, and on-page optimisation for a Germany-based event platform.',
  },
  {
    company: 'N&T Software',
    role: 'SEO Specialist & Jr. .NET/Angular Dev',
    period: 'Jan 2023 – Apr 2025',
    tags: ['49% Impressions ↑', 'Technical SEO', '.NET MVC', 'Angular', 'GA4'],
    desc: 'Grew organic search impressions by 49% within 2 months across 6+ websites. Conducted technical audits, resolved Core Web Vitals, and built internal admin dashboards and full-stack apps.',
    highlight: true,
  },
];

const education = [
  {
    inst: 'Silver Oak University',
    degree: 'B.Tech — Information Technology',
    year: '2022 – 2025',
  },
  {
    inst: 'Rai University',
    degree: 'Diploma — IT Engineering',
    year: '2019 – 2022',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-base">
      <div className="section-inner">

        <motion.p
          initial={{ opacity: 0, y: 15, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          className="section-label"
        >
          Career
        </motion.p>

        <div className="flex flex-col xl:flex-row gap-20">

          {/* ── Experience ── */}
          <div className="flex-1">
            <motion.h2
              initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="section-heading"
            >
              Experience
            </motion.h2>

            <div className="relative space-y-6 pl-6 before:absolute before:left-0 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-transparent before:via-text-muted/20 before:to-transparent">
              {experiences.map((exp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -24, filter: 'blur(8px)' }}
                  whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.7, delay: i * 0.1 }}
                  className={`relative p-7 rounded-2xl border transition-colors duration-300 group ${
                    exp.highlight
                      ? 'border-accent/25 bg-accent/[0.03] hover:bg-accent/[0.06]'
                      : 'border-text-muted/10 bg-white/[0.02] hover:bg-white/[0.04]'
                  }`}
                >
                  {/* Timeline dot */}
                  <span className="absolute -left-[1.65rem] top-8 w-2.5 h-2.5 rounded-full bg-accent ring-4 ring-bg-primary" />

                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="font-display text-lg md:text-xl leading-tight">{exp.role}</h3>
                      <p className="text-text-muted text-sm font-body mt-0.5">{exp.company}</p>
                    </div>
                    <span className="text-[10px] font-body tracking-[0.3em] uppercase text-accent shrink-0 mt-1">{exp.period}</span>
                  </div>

                  <WordReveal
                    text={exp.desc}
                    className="text-text-muted/80 font-body text-sm leading-relaxed mb-5"
                    delay={0.15 + i * 0.05}
                  />

                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((t) => (
                      <span key={t} className="text-[10px] px-3 py-1 rounded-full border border-text-muted/15 text-text-muted font-body tracking-wide">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── Education ── */}
          <div className="xl:w-[36%] xl:shrink-0">
            <motion.h2
              initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="section-heading"
            >
              Education
            </motion.h2>

            <div className="space-y-6">
              {education.map((edu, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.15 }}
                  className="p-7 rounded-2xl border border-text-muted/10 bg-white/[0.02] hover:border-accent/25 transition-colors duration-300"
                >
                  <span className="text-[10px] tracking-[0.4em] uppercase text-accent font-body mb-3 block">{edu.year}</span>
                  <h3 className="font-display text-2xl mb-1">{edu.inst}</h3>
                  <p className="font-body text-text-muted text-sm">{edu.degree}</p>
                </motion.div>
              ))}

              {/* Languages card */}
              <motion.div
                initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="p-7 rounded-2xl border border-text-muted/10 bg-white/[0.02]"
              >
                <span className="text-[10px] tracking-[0.4em] uppercase text-accent font-body mb-4 block">Languages</span>
                <div className="space-y-2">
                  {[
                    { lang: 'English', level: 'Fluent' },
                    { lang: 'Hindi', level: 'Native' },
                    { lang: 'Gujarati', level: 'Native' },
                    { lang: 'Urdu / Arabic', level: 'Conversational' },
                  ].map(({ lang, level }) => (
                    <div key={lang} className="flex justify-between items-center text-sm font-body">
                      <span className="text-text-primary">{lang}</span>
                      <span className="text-text-muted text-xs">{level}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
