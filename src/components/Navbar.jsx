import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Terminal, Sun, Moon } from 'lucide-react';

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'ai-cloud', label: 'AI & Cloud' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ isLight, onToggleTheme, onOpenTerminal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const offsets = navLinks
        .map((item) => {
          const el = document.getElementById(item.id);
          if (!el) return null;
          const rect = el.getBoundingClientRect();
          return { id: item.id, top: rect.top };
        })
        .filter(Boolean);

      const current = offsets.find((o) => o.top >= -120 && o.top <= 340);
      if (current) {
        setActiveId(current.id);
      } else {
        const passed = offsets.filter((o) => o.top < 200);
        if (passed.length > 0) setActiveId(passed[passed.length - 1].id);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 lg:px-8 pt-3 md:pt-4 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className={`max-w-7xl mx-auto pointer-events-auto rounded-2xl transition-all duration-300 ${
          scrolled
            ? 'glass-navbar-premium py-2.5 px-4 md:px-6'
            : 'bg-bg-base/40 backdrop-blur-md border border-[var(--edge-1)] py-3 px-4 md:px-6'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="flex items-center gap-2.5 group select-none"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary/20 via-secondary/15 to-accent/20 border border-primary/40 flex items-center justify-center text-accent group-hover:border-accent group-hover:shadow-[0_0_15px_rgba(12,251,255,0.3)] transition duration-300">
              <Terminal className="w-4 h-4" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-sans font-extrabold text-sm md:text-base tracking-tight text-text-base">
                Rahul<span className="text-accent">.</span>Verma
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-text-muted">
                ~/ai-fullstack
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    className={`relative px-3.5 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition duration-200 ${
                      isActive
                        ? 'text-accent bg-accent/10 border border-accent/30'
                        : 'text-text-muted hover:text-text-base hover:bg-[var(--edge-1)] border border-transparent'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenTerminal}
              title="Open CLI Console (Ctrl+K)"
              aria-label="Open CLI Console"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass-premium border border-[var(--edge-1)] hover:border-accent/50 text-[11px] font-mono text-text-muted hover:text-accent transition cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5 text-accent" />
              <span>CLI</span>
              <kbd className="text-[9px] px-1 py-0.5 rounded bg-bg-sub text-text-muted border border-[var(--edge-1)]">
                ^K
              </kbd>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
              className="p-2 rounded-xl glass-premium border border-[var(--edge-1)] hover:border-primary/50 text-text-muted hover:text-accent transition cursor-pointer"
            >
              {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
              className="lg:hidden p-2 rounded-xl glass-premium border border-[var(--edge-1)] text-text-base hover:text-accent transition cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="pt-4 pb-2 mt-3 border-t border-[var(--edge-1)] flex flex-col gap-1.5">
                {navLinks.map((link) => {
                  const isActive = activeId === link.id;
                  return (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.id);
                      }}
                      className={`px-3.5 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider transition ${
                        isActive
                          ? 'text-accent bg-accent/10 border border-accent/30'
                          : 'text-text-muted hover:text-text-base hover:bg-[var(--edge-1)]'
                      }`}
                    >
                      &gt; {link.label}
                    </a>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenTerminal();
                  }}
                  className="mt-1 px-3.5 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider text-left text-primary bg-primary/10 border border-primary/30 flex items-center gap-2 cursor-pointer"
                >
                  <Terminal className="w-3.5 h-3.5" />
                  Launch Interactive CLI
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
