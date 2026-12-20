import { motion } from 'framer-motion';
import { GraduationCap, Layers, Database, Cpu, Cloud } from 'lucide-react';
import SectionWrapper, { SectionHeader } from './ui/SectionWrapper';
import GlowCard from './ui/GlowCard';
import { portfolioData } from '../data/portfolioData';

const pillarIcons = [Layers, Database, Cpu, Cloud];

export default function About() {
  const { about, education } = portfolioData;

  return (
    <SectionWrapper id="about" variant="sub">
      <SectionHeader
        subtitle="System Overview // Identity"
        title="About"
        highlight="Me"
        description={about.headline}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Narrative + Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7 space-y-5"
        >
          <GlowCard variant="dark" hover={false} className="space-y-4">
            {about.paragraphs.map((para, idx) => (
              <p
                key={idx}
                className="text-sm md:text-[15px] text-text-muted leading-relaxed font-sans"
              >
                {para}
              </p>
            ))}
          </GlowCard>

          {/* Education Highlight Card */}
          <GlowCard glowColor="secondary" className="p-5">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-secondary/15 border border-secondary/35 flex items-center justify-center text-secondary shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-text-base uppercase tracking-wide font-mono">
                    Academic Foundation — {education.summary}
                  </h3>
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-secondary/10 text-secondary border border-secondary/30">
                    Computer Applications
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {education.degrees.map((deg) => (
                    <div
                      key={deg.short}
                      className="p-3 rounded-xl bg-bg-sub/60 border border-[var(--edge-1)]"
                    >
                      <div className="text-xs font-bold text-text-base">{deg.degree}</div>
                      <div className="text-[11px] text-text-muted mt-1">{deg.focus}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </GlowCard>
        </motion.div>

        {/* Right: 4 Engineering Pillars (Reference step_PROCESS cards) */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          {about.pillars.map((pillar, idx) => {
            const Icon = pillarIcons[idx % pillarIcons.length];
            return (
              <motion.div
                key={pillar.step}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="group relative p-5 rounded-2xl glass-premium border border-[var(--edge-1)] hover:border-accent/40 transition duration-300 overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-accent to-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono font-bold text-accent">
                    {pillar.step}_PROCESS
                  </span>
                  <Icon className="w-4 h-4 text-text-muted group-hover:text-accent transition-colors" />
                </div>
                <h4 className="font-bold text-text-base text-sm uppercase tracking-tight">
                  {pillar.title}
                </h4>
                <span className="text-[10px] font-mono text-primary block mt-0.5 uppercase">
                  Gate: {pillar.tech}
                </span>
                <p className="text-xs text-text-muted leading-relaxed mt-2">{pillar.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
