import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Search, FolderGit2, Sparkles, Layers, Cloud, Brain } from 'lucide-react';
import SectionWrapper, { SectionHeader } from './ui/SectionWrapper';
import GlowCard from './ui/GlowCard';
import { TechPill, ActionButton } from './ui/Primitives';
import { projects, projectCategories } from '../data/projects';

function ProjectVisual({ categories, badge }) {
  const primaryCat = categories[0];
  const Icon =
    primaryCat === 'GenAI'
      ? Sparkles
      : primaryCat === 'AI/ML'
      ? Brain
      : primaryCat === 'Cloud'
      ? Cloud
      : Layers;

  return (
    <div className="relative h-28 rounded-xl mb-4 overflow-hidden border border-[var(--edge-1)] bg-bg-sub/80 blueprint-grid flex items-center justify-between px-4">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-accent/15 pointer-events-none" />
      <div className="relative z-10 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl glass-premium border border-accent/35 flex items-center justify-center text-accent shadow-[0_0_15px_rgba(12,251,255,0.2)]">
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex flex-col">
          <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
            {badge}
          </span>
          <span className="font-mono text-[10px] text-text-muted">
            {categories.join(' · ')}
          </span>
        </div>
      </div>
      <div className="relative z-10 flex gap-1.5">
        <span className="w-2 h-2 rounded-full bg-primary/70" />
        <span className="w-2 h-2 rounded-full bg-secondary/70" />
        <span className="w-2 h-2 rounded-full bg-accent/70" />
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' || project.categories.includes(selectedCategory);
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.implementation.toLowerCase().includes(q) ||
        project.tech.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <SectionWrapper id="projects">
      <SectionHeader
        subtitle="Deployed Systems // Portfolio"
        title="Featured"
        highlight="Projects"
        description="Production platforms, Generative AI pipelines, Agentic systems, and distributed cloud architectures."
      />

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10">
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {projectCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition duration-200 cursor-pointer border ${
                  active
                    ? 'bg-accent text-[#0c0f15] font-bold border-accent shadow-[0_0_15px_rgba(12,251,255,0.35)]'
                    : 'glass-premium text-text-muted border-[var(--edge-1)] hover:text-text-base hover:border-primary/40'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by tech or keyword..."
            aria-label="Search projects"
            className="w-full pl-10 pr-4 py-2.5 rounded-full glass-premium border border-[var(--edge-1)] focus:border-accent/60 focus:outline-none text-xs font-mono text-text-base placeholder:text-text-muted/70"
          />
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="flex"
              >
                <GlowCard glowColor="accent" variant="dark" className="flex flex-col w-full h-full">
                  <ProjectVisual categories={project.categories} badge={project.badge} />

                  <h3 className="text-base font-bold text-text-base leading-snug mb-2">
                    {project.title}
                  </h3>

                  <p className="text-xs text-text-muted leading-relaxed mb-3">
                    {project.description}
                  </p>

                  <div className="p-3 rounded-xl bg-[var(--well)] border border-[var(--edge-1)] mb-4">
                    <span className="block font-mono text-[9px] uppercase tracking-widest text-accent mb-1">
                      Technical Implementation
                    </span>
                    <p className="text-[11px] text-text-muted leading-relaxed">
                      {project.implementation}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-auto mb-4">
                    {project.tech.map((t) => (
                      <TechPill key={t} label={t} />
                    ))}
                  </div>

                  {project.liveUrl && (
                    <div className="pt-3 border-t border-[var(--edge-1)] flex items-center justify-between">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-accent hover:underline"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Platform</span>
                      </a>
                      <span className="text-[10px] font-mono text-text-muted uppercase">
                        Verified URL
                      </span>
                    </div>
                  )}
                </GlowCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="glass-premium-dark rounded-2xl p-10 text-center max-w-md mx-auto space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/30 flex items-center justify-center text-accent mx-auto">
            <FolderGit2 className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-base font-bold text-text-base">No Matching Projects</h3>
            <p className="text-xs text-text-muted mt-1 leading-relaxed">
              No projects matched your current category filter or search term.
            </p>
          </div>
          <ActionButton
            variant="primary"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
          >
            Clear Filters
          </ActionButton>
        </div>
      )}

      {/* Bottom Collaboration Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-16 p-6 md:p-8 glass-premium-dark rounded-3xl border border-[var(--edge-2)] relative overflow-hidden shadow-xl text-center md:text-left"
      >
        <div className="absolute right-0 bottom-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div className="space-y-1.5">
            <h3 className="text-base md:text-lg font-bold text-text-base">
              Interested in building together?
            </h3>
            <p className="text-xs text-text-muted leading-relaxed">
              Open to discussing Full-Stack architectures, Generative AI pipelines, Agentic workflows, and MCP integrations.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0 justify-center">
            <ActionButton variant="secondary" onClick={scrollToContact}>
              Get In Touch
            </ActionButton>
            <ActionButton
              variant="primary"
              href="/Rahul_Verma_Resume.pdf"
              download="Rahul_Verma_Resume.pdf"
            >
              Download Resume
            </ActionButton>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
