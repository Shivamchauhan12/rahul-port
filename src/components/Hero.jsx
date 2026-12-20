import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  Mail,
  Github,
  Linkedin,
  Cpu,
  Cloud,
  Bot,
  Sparkles,
} from 'lucide-react';
import SectionWrapper from './ui/SectionWrapper';
import { FloatingBadge, ActionButton } from './ui/Primitives';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = portfolioData.typewriterRoles;

  useEffect(() => {
    const currentRole = roles[roleIdx];
    const speed = isDeleting ? 35 : 65;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        setTimeout(() => setIsDeleting(true), 1600);
        return;
      }
      if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setRoleIdx((prev) => (prev + 1) % roles.length);
        return;
      }

      const nextText = isDeleting
        ? currentRole.slice(0, displayText.length - 1)
        : currentRole.slice(0, displayText.length + 1);
      setDisplayText(nextText);
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIdx, roles]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <SectionWrapper
      id="home"
      spacing="none"
      showTicks={true}
      className="flex min-h-screen items-center pt-28 pb-16 md:pt-36 md:pb-24 lg:pt-40 lg:pb-28"
      containerClassName="flex items-center w-full"
    >
      {/* Background Grid & Ambient Glows */}
      <div className="absolute inset-0 select-none pointer-events-none overflow-hidden -z-10">
        <div className="absolute inset-0 bg-grid-pattern opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-base via-transparent to-bg-base" />
      </div>
      <div className="absolute top-1/4 left-1/5 w-[420px] h-[420px] bg-primary/10 rounded-full blur-[140px] animate-pulse-glow -z-20 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/5 w-[420px] h-[420px] bg-accent/10 rounded-full blur-[140px] animate-pulse-glow -z-20 pointer-events-none" />

      <div className="grid w-full items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] xl:gap-16">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="flex w-full flex-col items-center gap-6 text-center lg:items-start lg:text-left"
        >
          <FloatingBadge label="system_online // core_active" color="accent" />

          <div className="flex flex-col gap-2">
            <p className="text-xl font-light leading-tight tracking-tight text-text-base/85 sm:text-2xl lg:text-3xl font-sans">
              Hi There, <span className="font-bold text-text-base">I&apos;m</span>{' '}
              <span
                className="inline-block origin-[70%_70%] animate-[wave-animation_2.2s_infinite]"
                aria-hidden="true"
              >
                👋🏻
              </span>
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-black tracking-tight font-sans bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent pb-1">
              {portfolioData.name}
            </h1>

            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-text-base font-sans tracking-tight">
              {portfolioData.profession}
            </h2>

            <div className="flex items-center justify-center lg:justify-start gap-2 font-mono text-xs sm:text-sm text-accent mt-1 min-h-[24px]">
              <span className="text-primary font-bold">&gt;_</span>
              <span>{displayText}</span>
              <span className="terminal-cursor" aria-hidden="true" />
            </div>
          </div>

          <p className="text-sm md:text-base text-text-muted max-w-2xl leading-relaxed font-sans">
            {portfolioData.heroDescription}
          </p>

          {/* Expertise Badges */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-premium border border-accent/30 text-[11px] font-mono text-accent">
              <Cloud className="w-3.5 h-3.5" /> Cloud Technologies
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-premium border border-primary/35 text-[11px] font-mono text-text-base">
              <Bot className="w-3.5 h-3.5 text-primary" /> Agentic AI
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-premium border border-secondary/40 text-[11px] font-mono text-text-base">
              <Cpu className="w-3.5 h-3.5 text-secondary" /> MCP Development
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1 w-full sm:w-auto">
            <ActionButton variant="primary" onClick={() => scrollToSection('projects')}>
              <span>View Projects</span>
              <ArrowDownRight className="w-4 h-4" />
            </ActionButton>

            <ActionButton
              variant="secondary"
              href="/Rahul_Verma_Resume.pdf"
              download="Rahul_Verma_Resume.pdf"
            >
              <Download className="w-4 h-4 text-accent" />
              <span>Download Resume</span>
            </ActionButton>

            <ActionButton variant="secondary" onClick={() => scrollToSection('contact')}>
              <Mail className="w-4 h-4 text-primary" />
              <span>Contact Me</span>
            </ActionButton>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3 pt-2">
            <a
              href={portfolioData.contact.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile (Placeholder)"
              title="GitHub (Placeholder URL — update with your profile)"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl surface-interactive text-xs font-mono text-text-muted hover:text-accent"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a
              href={portfolioData.contact.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile (Placeholder)"
              title="LinkedIn (Placeholder URL — update with your profile)"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl surface-interactive text-xs font-mono text-text-muted hover:text-accent"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Developer Terminal / Architecture Console */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="w-full max-w-xl mx-auto lg:max-w-none"
        >
          <div className="glass-premium-dark rounded-2xl border border-[var(--edge-2)] overflow-hidden shadow-2xl relative">
            {/* Top Scan Line */}
            <div className="h-[2px] w-full bg-gradient-to-r from-primary via-accent to-secondary" />

            {/* Terminal Title Bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--edge-1)] bg-bg-sub/60">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                rahul_verma@core:~/architecture
              </span>
              <Sparkles className="w-3.5 h-3.5 text-accent animate-pulse" />
            </div>

            {/* Code Body */}
            <div className="p-5 sm:p-6 font-mono text-xs leading-relaxed space-y-4">
              <div className="space-y-1">
                <div className="text-text-muted">
                  <span className="text-secondary">$</span> cat developer_profile.json
                </div>
                <pre className="p-4 rounded-xl bg-[var(--well)] border border-[var(--edge-1)] overflow-x-auto text-[11px] sm:text-xs">
                  <code>
                    <span className="text-text-muted">{'{'}</span>
                    {'\n'}
                    {'  '}
                    <span className="text-accent">&quot;name&quot;</span>:{' '}
                    <span className="text-emerald-400">&quot;Rahul Verma&quot;</span>,{'\n'}
                    {'  '}
                    <span className="text-accent">&quot;education&quot;</span>:{' '}
                    <span className="text-emerald-400">&quot;BCA + MCA&quot;</span>,{'\n'}
                    {'  '}
                    <span className="text-accent">&quot;journey&quot;</span>:{' '}
                    <span className="text-emerald-400">&quot;2017 -&gt; Present&quot;</span>,{'\n'}
                    {'  '}
                    <span className="text-accent">&quot;core_stack&quot;</span>: [
                    <span className="text-amber-300">&quot;React&quot;</span>,{' '}
                    <span className="text-amber-300">&quot;Node.js&quot;</span>,{' '}
                    <span className="text-amber-300">&quot;Python&quot;</span>,{' '}
                    <span className="text-amber-300">&quot;FastAPI&quot;</span>],{'\n'}
                    {'  '}
                    <span className="text-accent">&quot;ai_systems&quot;</span>: [
                    <span className="text-amber-300">&quot;GenAI&quot;</span>,{' '}
                    <span className="text-amber-300">&quot;RAG&quot;</span>,{' '}
                    <span className="text-amber-300">&quot;LangGraph&quot;</span>,{' '}
                    <span className="text-amber-300">&quot;MCP&quot;</span>],{'\n'}
                    {'  '}
                    <span className="text-accent">&quot;cloud_infra&quot;</span>: [
                    <span className="text-amber-300">&quot;AWS&quot;</span>,{' '}
                    <span className="text-amber-300">&quot;Docker&quot;</span>,{' '}
                    <span className="text-amber-300">&quot;Kafka&quot;</span>,{' '}
                    <span className="text-amber-300">&quot;Redis&quot;</span>]
                    {'\n'}
                    <span className="text-text-muted">{'}'}</span>
                  </code>
                </pre>
              </div>

              {/* Telemetry Stats Row */}
              <div className="grid grid-cols-3 gap-3 pt-1">
                <div className="p-3 rounded-xl bg-bg-sub/60 border border-[var(--edge-1)] text-center">
                  <div className="text-base sm:text-lg font-black text-accent font-sans">2017+</div>
                  <div className="text-[9px] uppercase tracking-wider text-text-muted mt-0.5">
                    Coding Journey
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-bg-sub/60 border border-[var(--edge-1)] text-center">
                  <div className="text-base sm:text-lg font-black text-primary font-sans">15+</div>
                  <div className="text-[9px] uppercase tracking-wider text-text-muted mt-0.5">
                    Systems Built
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-bg-sub/60 border border-[var(--edge-1)] text-center">
                  <div className="text-base sm:text-lg font-black text-secondary font-sans">AI + Cloud</div>
                  <div className="text-[9px] uppercase tracking-wider text-text-muted mt-0.5">
                    Core Focus
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
