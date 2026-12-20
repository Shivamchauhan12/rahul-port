import { motion } from 'framer-motion';
import { GraduationCap, Code, Layers, Bot } from 'lucide-react';
import SectionWrapper, { SectionHeader } from './ui/SectionWrapper';
import GlowCard from './ui/GlowCard';
import { TechPill } from './ui/Primitives';
import { portfolioData } from '../data/portfolioData';

const timelineIcons = [GraduationCap, Code, Layers, Bot];

export default function Experience() {
  return (
    <SectionWrapper id="experience" variant="sub">
      <SectionHeader
        subtitle="Career Progression // 2017 – Present"
        title="Professional"
        highlight="Journey"
        description="Evolution from foundational Computer Applications and PHP backends to Full-Stack engineering, Generative AI, Agentic systems, and MCP development."
      />

      <div className="relative max-w-4xl mx-auto">
        {/* Vertical Glowing Line */}
        <div className="absolute left-5 md:left-8 top-2 bottom-2 w-[2px] bg-gradient-to-b from-secondary via-primary to-accent opacity-50" />

        <div className="space-y-8">
          {portfolioData.experienceTimeline.map((item, idx) => {
            const Icon = timelineIcons[idx % timelineIcons.length];
            const isLatest = idx === portfolioData.experienceTimeline.length - 1;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="relative pl-14 md:pl-20"
              >
                {/* Timeline Node */}
                <div
                  className={`absolute left-1 md:left-4 top-6 w-8 h-8 rounded-full flex items-center justify-center border z-10 ${
                    isLatest
                      ? 'bg-accent/20 border-accent text-accent shadow-[0_0_16px_rgba(12,251,255,0.5)]'
                      : 'bg-bg-base border-primary/50 text-primary'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>

                <GlowCard
                  glowColor={isLatest ? 'accent' : 'primary'}
                  variant="dark"
                  className="p-5 md:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 border border-accent/30 text-[10px] font-mono uppercase tracking-wider text-accent">
                      {item.period}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-text-muted">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-lg md:text-xl font-bold text-text-base">{item.title}</h3>
                  <p className="text-xs font-mono text-primary mt-0.5 mb-4">{item.subtitle}</p>

                  <ul className="space-y-2 mb-4">
                    {item.highlights.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="text-xs md:text-sm text-text-muted leading-relaxed flex items-start gap-2.5"
                      >
                        <span className="text-accent font-mono mt-0.5 shrink-0">&gt;</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--edge-1)]">
                    {item.tags.map((tag) => (
                      <TechPill key={tag} label={tag} />
                    ))}
                  </div>
                </GlowCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
