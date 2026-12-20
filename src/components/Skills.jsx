import { motion } from 'framer-motion';
import {
  Sparkles,
  Bot,
  Brain,
  Cloud,
  Code2,
  Layout,
  Server,
  Database,
  Container,
  Wrench,
} from 'lucide-react';
import SectionWrapper, { SectionHeader } from './ui/SectionWrapper';
import GlowCard from './ui/GlowCard';
import { TechPill } from './ui/Primitives';
import { skillCategories } from '../data/skills';

const categoryIcons = {
  'genai-llms': Sparkles,
  'agentic-mcp': Bot,
  'ai-ml': Brain,
  'cloud-infra': Cloud,
  languages: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  devops: Container,
  'tools-integrations': Wrench,
};

export default function Skills() {
  const priorityCategories = skillCategories.filter((c) => c.priority);
  const coreCategories = skillCategories.filter((c) => !c.priority);

  return (
    <SectionWrapper id="skills">
      <SectionHeader
        subtitle="Technical Matrix // Capabilities"
        title="Skills &"
        highlight="Tech Stack"
        description="Consolidated engineering stack spanning Generative AI, Agentic workflows, MCP tooling, Cloud infrastructure, and Full-Stack web development."
      />

      {/* Priority AI, GenAI, Agentic, MCP & Cloud Showcase */}
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-5 font-mono text-xs uppercase tracking-widest text-accent">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span>Primary Specialization // AI, GenAI, Agentic, MCP &amp; Cloud</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {priorityCategories.map((cat, idx) => {
            const Icon = categoryIcons[cat.id] || Sparkles;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <GlowCard glowColor={cat.accent} variant="dark" className="h-full">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/30 flex items-center justify-center text-accent shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-text-base">{cat.title}</h3>
                        <p className="text-xs text-text-muted">{cat.description}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {cat.skills.map((skill) => (
                      <TechPill key={skill} label={skill} />
                    ))}
                  </div>
                </GlowCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Full-Stack, Languages, Databases, DevOps & Tools */}
      <div>
        <div className="flex items-center gap-2 mb-5 font-mono text-xs uppercase tracking-widest text-text-muted">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span>Full-Stack, Databases &amp; Engineering Ecosystem</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {coreCategories.map((cat, idx) => {
            const Icon = categoryIcons[cat.id] || Code2;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
              >
                <GlowCard glowColor={cat.accent} className="h-full">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center text-primary shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-text-base">{cat.title}</h3>
                      <p className="text-[11px] text-text-muted">{cat.description}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {cat.skills.map((skill) => (
                      <TechPill key={skill} label={skill} />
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
