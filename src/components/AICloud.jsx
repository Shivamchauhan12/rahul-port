import { motion } from 'framer-motion';
import { Bot, Cpu, DatabaseZap, Workflow, CloudCog, ServerCog, ShieldCheck } from 'lucide-react';
import SectionWrapper, { SectionHeader } from './ui/SectionWrapper';
import GlowCard from './ui/GlowCard';
import { portfolioData } from '../data/portfolioData';

const aiIcons = [Cpu, DatabaseZap, Bot, Workflow];
const cloudIcons = [CloudCog, ServerCog, ShieldCheck];

export default function AICloud() {
  const { aiCloudSpecialization } = portfolioData;

  return (
    <SectionWrapper id="ai-cloud" variant="sub" className="relative">
      <div className="absolute inset-0 blueprint-grid opacity-50 pointer-events-none -z-10" />

      <SectionHeader
        subtitle={aiCloudSpecialization.subtitle}
        title={aiCloudSpecialization.title}
        highlight={aiCloudSpecialization.highlight}
        description={aiCloudSpecialization.description}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* AI, GenAI, Agentic & MCP Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between px-1 mb-2">
            <span className="font-mono text-xs uppercase tracking-widest text-accent flex items-center gap-2">
              <Bot className="w-4 h-4" />
              AI / GenAI / Agentic &amp; MCP Systems
            </span>
            <span className="font-mono text-[10px] text-text-muted">NODE_01 // INTELLIGENCE</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {aiCloudSpecialization.aiCapabilities.map((item, idx) => {
              const Icon = aiIcons[idx % aiIcons.length];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.07 }}
                >
                  <GlowCard glowColor="accent" variant="dark" className="h-full p-5">
                    <div className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/30 flex items-center justify-center text-accent mb-3">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-text-base">{item.title}</h3>
                    <span className="inline-block text-[10px] font-mono text-accent/90 mt-1 mb-2">
                      {item.tag}
                    </span>
                    <p className="text-xs text-text-muted leading-relaxed">{item.desc}</p>
                  </GlowCard>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Cloud & Distributed Backend Column */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between px-1 mb-2">
            <span className="font-mono text-xs uppercase tracking-widest text-primary flex items-center gap-2">
              <CloudCog className="w-4 h-4" />
              Cloud &amp; Scalable Infrastructure
            </span>
            <span className="font-mono text-[10px] text-text-muted">NODE_02 // INFRA</span>
          </div>

          <div className="space-y-4">
            {aiCloudSpecialization.cloudCapabilities.map((item, idx) => {
              const Icon = cloudIcons[idx % cloudIcons.length];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                >
                  <GlowCard glowColor="primary" variant="dark" className="p-5">
                    <div className="flex items-start gap-3.5">
                      <div className="w-9 h-9 rounded-lg bg-primary/15 border border-primary/35 flex items-center justify-center text-primary shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-text-base">{item.title}</h3>
                        <span className="inline-block text-[10px] font-mono text-secondary mt-0.5 mb-1.5">
                          {item.tag}
                        </span>
                        <p className="text-xs text-text-muted leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  </GlowCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
